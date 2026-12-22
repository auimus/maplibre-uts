import Foundation
import MapLibre

/// Registered handlers are process-wide and stateless. Do not retain a component or native map.
public enum NativeMapExtensions {
    public typealias Handler = (MLNMapView, Bool, String) -> String
    private static let lock = NSLock()
    private static var handlers: [String: Handler] = [:]

    public static func register(_ name: String, _ handler: @escaping Handler) -> Bool {
        guard name.hasPrefix("ext."), name.count > 4, name.count <= 128 else { return false }
        lock.lock()
        defer { lock.unlock() }
        guard handlers[name] == nil else { return false }
        handlers[name] = handler
        return true
    }

    public static func unregister(_ name: String) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        return handlers.removeValue(forKey: name) != nil
    }

    static func run(_ name: String, _ map: MLNMapView, _ ready: Bool, _ args: String) -> String? {
        lock.lock()
        let handler = handlers[name]
        lock.unlock()
        // Never execute caller code while holding the lock.
        guard let handler = handler else { return nil }
        let response = handler(map, ready, args)
        guard let object = (try? JSONSerialization.jsonObject(with: Data(response.utf8))) as? MapJSON,
              (try? MapArguments.bool(object["ok"], "ok")) != nil else {
            return NativeMapCommands.error("INVALID_OPERATION", "Extension must return an object with a boolean ok field")
        }
        return response
    }
}
