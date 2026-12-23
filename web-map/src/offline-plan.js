/** Deterministic Style Spec resource enumeration for bounded Web Mercator regions.
 * No network requests are made here except the supplied metadata loader.
 */
export const error = (code,message)=>Object.assign(new Error(message),{code});
const requireValue=(condition,message)=>{if(!condition)throw error('INVALID_ARGUMENT',message)};
const finite=(n)=>typeof n==='number'&&Number.isFinite(n);
const latitudeLimit=85.051129;
const toY=(lat,z)=>(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*2**z;
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
export function publicURL(value,base=globalThis.location?.href){
  requireValue(typeof value==='string'&&value.trim(),'Resource URL must be nonempty');
  // Keep template placeholders intact until they are expanded.
  const url=new URL(value,base);
  const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  requireValue((url.protocol==='https:'||url.protocol==='http:'&&local)&&!url.username&&!url.password,'Offline resources require a public HTTPS URL (HTTP loopback is allowed for development)');
  url.hash='';
  return url.href;
}
export function normalizeRegion(input,base){
  requireValue(input&&typeof input==='object'&&!Array.isArray(input),'Expected options object');
  const {name,styleURL,bounds,minZoom=0,maxZoom,maxBytes=536870912,pixelRatio=globalThis.devicePixelRatio||1}=input;
  requireValue(typeof name==='string'&&name.trim()&&name.length<=128,'Invalid region name');
  requireValue(Array.isArray(bounds)&&bounds.length===2&&bounds.every(p=>Array.isArray(p)&&p.length===2&&p.every(finite)),'Expected two coordinates');
  const [[w,s],[e,n]]=bounds;
  requireValue(w>=-180&&e<=180&&w<e&&s>=-latitudeLimit&&n<=latitudeLimit&&s<n,'Invalid non-antimeridian bounds');
  requireValue(Number.isInteger(minZoom)&&Number.isInteger(maxZoom)&&minZoom>=0&&maxZoom<=22&&minZoom<=maxZoom,'Zoom levels must be integers 0...22');
  requireValue(Number.isInteger(maxBytes)&&maxBytes>=1048576&&maxBytes<=2147483648,'maxBytes must be 1 MiB...2 GiB');
  requireValue(finite(pixelRatio)&&pixelRatio>=0.5&&pixelRatio<=4,'Invalid pixel ratio');
  let estimated=0;
  for(let z=minZoom;z<=maxZoom;z++){
    const a=tileBox(bounds,z);estimated+=(a.x2-a.x1+1)*(a.y2-a.y1+1);
    requireValue(estimated<=100000,'Region exceeds 100,000 estimated tiles per source');
  }
  let glyphRanges=null;
  if(input.glyphRanges!=null){
    requireValue(Array.isArray(input.glyphRanges)&&input.glyphRanges.length>0&&input.glyphRanges.length<=256&&input.glyphRanges.every(n=>Number.isInteger(n)&&n>=0&&n<=65280&&n%256===0),'glyphRanges must contain up to 256 BMP start codepoints, aligned to 256');
    glyphRanges=[...new Set(input.glyphRanges)].sort((a,b)=>a-b);
  }
  let fontStacks=null;
  if(input.fontStacks!=null){
    requireValue(Array.isArray(input.fontStacks)&&input.fontStacks.length>0&&input.fontStacks.length<=16&&input.fontStacks.every(v=>typeof v==='string'&&v.trim()&&v.length<=256&&!/[/?#]/.test(v)),'fontStacks must contain up to 16 font stack strings');
    fontStacks=[...new Set(input.fontStacks)];
  }
  return {name:name.trim(),styleURL:publicURL(styleURL,base),bounds,minZoom,maxZoom,maxBytes,pixelRatio,glyphRanges,fontStacks};
}
export function tileBox([[west,south],[east,north]],z){
  const max=2**z-1,x=lng=>(lng+180)/360*2**z;
  return {x1:clamp(Math.floor(x(west)),0,max),x2:clamp(Math.ceil(x(east))-1,0,max),
    y1:clamp(Math.floor(toY(north,z)),0,max),y2:clamp(Math.ceil(toY(south,z))-1,0,max)};
}
export function tileUrl(templates,z,x,y,scheme,ratio,base){
  let quad='';
  for(let bit=z;bit>0;bit--){const mask=2**(bit-1);quad+=((x&mask?1:0)+(y&mask?2:0));}
  const edge=20037508.342789244,step=2*edge/2**z;
  const bbox=[-edge+x*step,edge-(y+1)*step,-edge+(x+1)*step,edge-y*step].join(',');
  const template=templates[(x+y)%templates.length];
  requireValue(typeof template==='string','Invalid tile template');
  const value=template.replace(/\{prefix\}/g,(x%16).toString(16)+(y%16).toString(16))
    .replace(/\{z\}/g,String(z)).replace(/\{x\}/g,String(x))
    .replace(/\{y\}/g,String(scheme==='tms'?2**z-y-1:y)).replace(/\{ratio\}/g,ratio>1?'@2x':'')
    .replace(/\{quadkey\}/g,quad).replace(/\{bbox(?:-epsg-3857)?\}/g,bbox);
  requireValue(!/\{[^}]+\}/.test(value),'Unsupported tile template token');
  return publicURL(value,base);
}
function intersect(a,b){
  if(!Array.isArray(b)||b.length!==4||!b.every(finite))return a;
  const [[w,s],[e,n]]=a;const r=[[Math.max(w,b[0]),Math.max(s,b[1])],[Math.min(e,b[2]),Math.min(n,b[3])]];
  return r[0][0]<r[1][0]&&r[0][1]<r[1][1]?r:null;
}
function spriteURL(url,ratio,suffix){
  const value=new URL(url);value.pathname+=(ratio>1?'@2x':'')+suffix;return value.href;
}
export async function tiledSource(source,base,loadJSON){
  let metadata={},sourceBase=base;
  if(source.url){sourceBase=publicURL(source.url,base);metadata=await loadJSON(sourceBase);}
  const spec={...metadata,...source};
  requireValue(Array.isArray(spec.tiles)&&spec.tiles.length>0&&spec.tiles.length<=64,'Tile source needs explicit XYZ/TMS templates');
  requireValue(!spec.tileMatrixSet&&!spec.scheme||!spec.tileMatrixSet&&['xyz','tms'].includes(spec.scheme),'Only Web Mercator XYZ/TMS tiled sources are supported');
  const min=spec.minzoom??0,max=spec.maxzoom??22,size=spec.tileSize??512;
  requireValue(Number.isInteger(min)&&Number.isInteger(max)&&min>=0&&max>=min&&max<=30,'Invalid source zoom range');
  requireValue([256,512].includes(size),'Offline tiled source tileSize must be 256 or 512');
  return {...spec,minzoom:min,maxzoom:max,tileSize:size,base:sourceBase};
}
export function tileResources(spec,region,{limit=100000,prefetch=false}={}){
  const b=intersect(region.bounds,spec.bounds);
  if(!b)return [];
  const offset=spec.tileSize===256?1:0;
  const lo=clamp(region.minZoom+offset,spec.minzoom,spec.maxzoom);
  const hi=clamp(region.maxZoom+offset,spec.minzoom,spec.maxzoom);
  const list=[];
  for(let z=lo;z<=hi;z++){
    const box=tileBox(b,z);
    const count=(box.x2-box.x1+1)*(box.y2-box.y1+1);
    if(list.length+count>limit){
      if(prefetch)return list;
      throw error('REGION_TOO_LARGE','Offline tile plan exceeds resource limit');
    }
    for(let x=box.x1;x<=box.x2;x++)for(let y=box.y1;y<=box.y2;y++)
      list.push(tileUrl(spec.tiles,z,x,y,spec.scheme,region.pixelRatio,spec.base));
  }
  return list;
}
/** Includes style, source TileJSON, GeoJSON/image data, tiles, sprites and bounded glyph ranges.
 * Metadata loader is also responsible for storing the metadata response in the region.
 */
export async function planRegion(region,loadJSON){
  const seen=new Set([region.styleURL]),resources=[],tileURLs=new Set();
  const add=url=>{if(!seen.has(url)){if(seen.size>=100000)throw error('REGION_TOO_LARGE','Offline plan exceeds 100,000 unique resources');seen.add(url);resources.push(url);}};
  const style=await loadJSON(region.styleURL);
  requireValue(style?.version===8&&style.sources&&Array.isArray(style.layers),'Expected Style Spec v8');
  if(style.imports?.length||style['font-faces']||style.projection&&(typeof style.projection==='string'?style.projection!=='mercator':style.projection.type!=='mercator'))
    throw error('UNSUPPORTED_STYLE','Offline plan supports Web Mercator styles without imported styles or remote font-face files');
  if(style.sprite){
    const sprites=typeof style.sprite==='string'?[{url:style.sprite}]:style.sprite;
    requireValue(Array.isArray(sprites),'Invalid sprite');
    for(const sprite of sprites){const base=publicURL(sprite.url,region.styleURL);for(const suffix of ['.json','.png'])add(spriteURL(base,region.pixelRatio,suffix));}
  }
  for(const source of Object.values(style.sources)){
    if(['vector','raster','raster-dem'].includes(source.type)){
      const spec=await tiledSource(source,region.styleURL,async url=>{seen.add(url);return loadJSON(url);});
      for(const url of tileResources(spec,region,{limit:100000-seen.size})){tileURLs.add(url);add(url);}
    }else if(source.type==='geojson'){
      if(typeof source.data==='string')add(publicURL(source.data,region.styleURL));
      else requireValue(source.data&&typeof source.data==='object','Invalid GeoJSON source');
    }else if(source.type==='image')add(publicURL(source.url,region.styleURL));
    else throw error('UNSUPPORTED_STYLE','Offline source type unsupported: '+source.type);
  }
  const symbols=style.layers.filter(l=>l.type==='symbol'&&l.layout?.['text-field']!=null);
  if(style.glyphs&&symbols.length){
    const inferred=new Set();let dynamic=false;
    for(const layer of symbols){
      const font=layer.layout?.['text-font'];
      if(font==null)inferred.add('Open Sans Regular,Arial Unicode MS Regular');
      else if(Array.isArray(font)&&font.length&&font.every(v=>typeof v==='string')&&!['get','match','case','coalesce','step','interpolate','concat','format','let','var'].includes(font[0]))inferred.add(font.join(','));
      else if(Array.isArray(font)&&font[0]==='literal'&&Array.isArray(font[1])&&font[1].every(v=>typeof v==='string'))inferred.add(font[1].join(','));
      else dynamic=true;
    }
    if(dynamic&&!region.fontStacks)throw error('OFFLINE_FONT_PLAN_REQUIRED','Dynamic text-font requires explicit fontStacks');
    const fonts=region.fontStacks??[...inferred];
    // Default scope is the Basic Multilingual Plane, explicit narrower ranges are encouraged.
    const ranges=region.glyphRanges??Array.from({length:256},(_,i)=>i*256);
    for(const font of fonts)for(const begin of ranges){
      const url=style.glyphs.replace('{fontstack}',font).replace('{range}',begin+'-'+(begin+255));
      add(publicURL(url,region.styleURL));
    }
  }
  return {resources,tileURLs,requiredResources:seen.size,style,coverage:{glyphs:style.glyphs&&symbols.length?(region.glyphRanges?'specified-ranges':'BMP'): 'none',bounds:region.bounds,pixelRatio:region.pixelRatio}};
}
