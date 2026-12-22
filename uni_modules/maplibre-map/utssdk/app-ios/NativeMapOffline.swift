import UIKit
import MapLibre

/// Offline packs are explicitly created inactive; only resumeOfflineRegion starts downloads.
final class NativeMapOffline {
    static let commands: Set<String> = ["createOfflineRegion","listOfflineRegions","getOfflineRegionStatus",
        "resumeOfflineRegion","pauseOfflineRegion","deleteOfflineRegion"]
    private static let namespace = "maplibre-uts-v1"
    private static var owners: [String:NativeMapOffline] = [:]
    private static var deleting: Set<String> = []
    // The SDK invalidates pack objects immediately on removePack. Skip those pointers before reading any property.
    private static let invalidPacks = NSHashTable<MLNOfflinePack>(options: [.weakMemory, .objectPointerPersonality])
    private static var pending: Set<String> = []
    private let emit: (String,MapJSON)->Void
    private var active: [String:MLNOfflinePack] = [:]
    private var observers: [String:[NSObjectProtocol]] = [:]
    private var statusObservers: [String:NSObjectProtocol] = [:]
    private var statusRegions: [String:String] = [:]
    private var disposed = false
    private var storage: MLNOfflineStorage { MLNOfflineStorage.shared }
    init(emit:@escaping (String,MapJSON)->Void) { self.emit=emit }

    private func metadata(_ pack:MLNOfflinePack) -> MapJSON? {
        guard !Self.invalidPacks.contains(pack) else{return nil}
        guard let meta=(try? JSONSerialization.jsonObject(with:pack.context)) as? MapJSON,
              meta["namespace"] as? String == Self.namespace, let id=meta["id"] as? String,!id.isEmpty else{return nil}
        return meta
    }
    private func describe(_ pack:MLNOfflinePack) -> MapJSON {
        var meta=metadata(pack) ?? [:];meta["nativeId"]=pack.regionId?.stringValue as Any? ?? NSNull();return meta
    }
    private func status(_ pack:MLNOfflinePack,_ id:String) -> MapJSON {
        let p=pack.progress
        return ["id":id,"active":pack.state == .active,"complete":pack.state == .complete,
                "completedResources":p.countOfResourcesCompleted,"requiredResources":p.countOfResourcesExpected,
                "completedBytes":p.countOfBytesCompleted,"completedTiles":p.countOfTilesCompleted,
                "requiredResourcesPrecise":p.maximumResourcesExpected == p.countOfResourcesExpected]
    }
    private func result(_ op:String,_ data:Any) {
        guard !disposed else{return};emit("offlineresult",["operationId":op,"response":["ok":true,"data":data]])
    }
    private func fail(_ op:String,_ message:String,_ code:String="INVALID_OPERATION") {
        guard !disposed else{return};emit("offlineresult",["operationId":op,"response":["ok":false,"code":code,"message":message]])
    }
    private func create(_ op:String,_ a:MapJSON) throws {
        let name=try MapArguments.string(a["name"],"name")
        guard name.count<=128 else{throw MapCommandError("Invalid region name")}
        let url=try MapArguments.url(a["styleURL"],"styleURL")
        guard url.scheme=="http"||url.scheme=="https" else{throw MapCommandError("Offline styleURL requires HTTP(S)")}
        guard let b=a["bounds"] as? [Any],b.count==2 else{throw MapCommandError("Expected two bounds coordinates")}
        let (w,s)=try MapArguments.pair(b[0],"sw"),(e,n)=try MapArguments.pair(b[1],"ne")
        guard w<e,s<n else{throw MapCommandError("Invalid bounds")}
        let bounds=MLNCoordinateBoundsMake(try NativeMapCommands.coordinate(w,s),try NativeMapCommands.coordinate(e,n))
        let minimum=try MapArguments.number(a["minZoom"],"minZoom",fallback:0)
        let maximum=try MapArguments.number(a["maxZoom"],"maxZoom")
        guard (0...22).contains(minimum),(minimum...22).contains(maximum),minimum.rounded()==minimum,maximum.rounded()==maximum else{throw MapCommandError("Invalid offline zoom range")}
        let maxBytes=try MapArguments.number(a["maxBytes"],"maxBytes",fallback:536870912)
        guard (1048576...2147483648).contains(maxBytes),maxBytes.rounded()==maxBytes else{throw MapCommandError("maxBytes must be 1 MiB...2 GiB")}
        if a["pixelRatio"] != nil {throw MapCommandError("iOS offline uses device pixel ratio; omit pixelRatio",code:"UNSUPPORTED_ARGUMENT")}
        var tiles=0.0
        for z in Int(minimum)...Int(maximum) {
            let size=pow(2.0,Double(z))
            func y(_ lat:Double)->Double{((1-log(tan(lat*Double.pi/180)+1/cos(lat*Double.pi/180))/Double.pi)/2)*size}
            tiles+=(ceil((e+180)/360*size)-floor((w+180)/360*size)+1)*(ceil(y(s))-floor(y(n))+1)
        }
        guard tiles<=100000 else{throw MapCommandError("Region exceeds 100,000 estimated tiles per source; narrow bounds or zoom")}
        let meta:MapJSON=["namespace":Self.namespace,"id":UUID().uuidString,"name":name,"bounds":b,
                          "styleURL":url.absoluteString,"minZoom":minimum,"maxZoom":maximum,"maxBytes":maxBytes]
        let context=try JSONSerialization.data(withJSONObject:meta)
        let region=MLNTilePyramidOfflineRegion(styleURL:url,bounds:bounds,fromZoomLevel:minimum,toZoomLevel:maximum)
        storage.addPack(for:region,withContext:context){[weak self] pack,error in
            guard let self=self,!self.disposed else{return}
            if let pack=pack{self.result(op,self.describe(pack))}
            else{self.fail(op,error?.localizedDescription ?? "Could not create region")}
        }
    }
    private func lookup(_ op:String,_ id:String,_ work:(MLNOfflinePack)throws->Void) {
        guard !Self.deleting.contains(id),!Self.pending.contains(id) else{fail(op,"Region operation is pending","REGION_IN_USE");return}
        if let owner=Self.owners[id],owner !== self {fail(op,"Region is being downloaded by another component","REGION_IN_USE");return}
        guard let packs=storage.packs else{fail(op,"Offline storage is still loading","MAP_NOT_READY");return}
        guard let pack=active[id] ?? packs.first(where:{metadata($0)?["id"] as? String == id}) else{fail(op,"Offline region not found");return}
        do{try work(pack)}catch{fail(op,error.localizedDescription)}
    }
    private func pause(_ id:String,_ pack:MLNOfflinePack){
        if let tokens=observers.removeValue(forKey:id){for token in tokens{NotificationCenter.default.removeObserver(token)}}
        active.removeValue(forKey:id)
        if Self.owners[id] === self{Self.owners.removeValue(forKey:id)}
        if pack.state == .active {pack.suspend()}
    }
    private func requestStatus(_ op:String,_ id:String,_ pack:MLNOfflinePack,_ work:@escaping (MLNOfflinePack)->Void) {
        if pack.state != .unknown {work(pack);return}
        Self.pending.insert(id)
        statusRegions[op]=id
        let token=NotificationCenter.default.addObserver(forName:.MLNOfflinePackProgressChanged,object:pack,queue:.main) {[weak self,weak pack] _ in
            guard let self=self,let pack=pack,!self.disposed,pack.state != .unknown else{return}
            guard let token=self.statusObservers.removeValue(forKey:op) else{return}
            NotificationCenter.default.removeObserver(token)
            self.statusRegions.removeValue(forKey:op);Self.pending.remove(id)
            work(pack)
        }
        statusObservers[op]=token
        pack.requestProgress()
        DispatchQueue.main.asyncAfter(deadline:.now()+10){[weak self] in
            guard let self=self,let token=self.statusObservers.removeValue(forKey:op) else{return}
            NotificationCenter.default.removeObserver(token)
            self.statusRegions.removeValue(forKey:op);Self.pending.remove(id)
            self.fail(op,"Offline progress timed out")
        }
    }
    private func resume(_ op:String,_ id:String,_ pack:MLNOfflinePack){
        if active[id] != nil {result(op,true);return}
        let limit=(metadata(pack)?["maxBytes"] as? NSNumber)?.uint64Value ?? 536870912
        requestStatus(op,id,pack){[weak self] pack in
            guard let self=self,!self.disposed else{return}
            if let owner=Self.owners[id],owner !== self{self.fail(op,"Region is in use","REGION_IN_USE");return}
            if pack.state == .complete || pack.progress.countOfBytesCompleted>=limit{
                var payload=self.status(pack,id);payload["limitReached"]=pack.state != .complete
                self.emit("offlineprogress",payload);self.result(op,true);return
            }
            Self.owners[id]=self;self.active[id]=pack
            let center=NotificationCenter.default
            let progress=center.addObserver(forName:.MLNOfflinePackProgressChanged,object:pack,queue:.main){[weak self,weak pack] _ in
                guard let self=self,let pack=pack,!self.disposed,self.active[id] === pack else{return}
                var data=self.status(pack,id)
                if pack.state == .complete || pack.progress.countOfBytesCompleted>=limit {
                    let complete=pack.state == .complete
                    self.pause(id,pack);data["active"]=false;data["limitReached"] = !complete
                }
                self.emit("offlineprogress",data)
            }
            let error=center.addObserver(forName:.MLNOfflinePackError,object:pack,queue:.main){[weak self] notification in
                guard let self=self,!self.disposed else{return}
                let message=notification.userInfo?.values.compactMap{$0 as? NSError}.first?.localizedDescription ?? "Offline download error"
                self.emit("offlineerror",["id":id,"message":message])
            }
            self.observers[id]=[progress,error]
            pack.resume();self.result(op,true)
        }
    }
    func execute(_ command:String,_ json:String)->String {
        guard !disposed else{return NativeMapCommands.error("MAP_DISPOSED","Map was disposed")}
        let op=UUID().uuidString
        do{
            let a=try MapArguments.object(JSONSerialization.jsonObject(with:Data(json.utf8)),"arguments")
            switch command {
            case "createOfflineRegion":try create(op,MapArguments.object(a["options"],"options"))
            case "listOfflineRegions":
                // Defer result to let the synchronous/JS caller receive its operation ID.
                DispatchQueue.main.async{[weak self] in
                    guard let self=self,!self.disposed else{return}
                    guard let packs=self.storage.packs else{self.fail(op,"Offline storage is still loading","MAP_NOT_READY");return}
                    self.result(op,packs.filter{self.metadata($0) != nil}.map{self.describe($0)})
                }
            default:
                let id=try MapArguments.id(a["id"])
                DispatchQueue.main.async{[weak self] in
                    guard let self=self,!self.disposed else{return}
                    self.lookup(op,id){pack in
                        switch command {
                        case "getOfflineRegionStatus":self.requestStatus(op,id,pack){[weak self] pack in guard let self=self else{return};self.result(op,self.status(pack,id))}
                        case "resumeOfflineRegion":self.resume(op,id,pack)
                        case "pauseOfflineRegion":self.pause(id,pack);self.result(op,true)
                        case "deleteOfflineRegion":
                            self.pause(id,pack);Self.deleting.insert(id)
                            Self.invalidPacks.add(pack)
                            self.storage.removePack(pack,withCompletionHandler:{[weak self] error in
                                Self.deleting.remove(id)
                                if let error=error{self?.fail(op,error.localizedDescription)}else{self?.result(op,true)}
                            })
                        default:self.fail(op,"Unsupported offline operation","UNSUPPORTED_COMMAND")
                        }
                    }
                }
            }
            return NativeMapCommands.response(["ok":true,"data":["operationId":op]])
        }catch let failure as MapCommandError{return NativeMapCommands.error(failure.code,failure.message)}
        catch{return NativeMapCommands.error("INVALID_ARGUMENT",error.localizedDescription)}
    }
    func dispose(){
        disposed=true
        for token in statusObservers.values{NotificationCenter.default.removeObserver(token)}
        statusObservers.removeAll()
        for id in statusRegions.values {Self.pending.remove(id)}
        statusRegions.removeAll()
        for (id,pack) in Array(active){pause(id,pack)}
    }
}
