import {init,readPolygons} from "./geos-engine.js";
let engine;
export function geometry(binary){
  return engine??=init(binary?{wasmBinary:binary}:{wasmUrl:chrome.runtime.getURL("geos.wasm")});
}
function work(g,fn){
  const m=g.Module,owned=new Set(),reader=g.GEOSWKTReader_create();
  function own(ptr){
    if(!ptr)throw Error("无法计算边界，请检查几何形状。");
    owned.add(ptr);return ptr;
  }
  function free(ptr){if(owned.delete(ptr))g.GEOSGeom_destroy(ptr);}
  function read(wkt){
    const bytes=new TextEncoder().encode(wkt+"\0"),ptr=m._malloc(bytes.length);
    if(!ptr)throw Error("内存不足，请缩小范围。");
    try{m.HEAPU8.set(bytes,ptr);return own(g.GEOSWKTReader_read(reader,ptr));}
    finally{m._free(ptr);}
  }
  try{return fn({read,own,free,m});}
  finally{for(const ptr of owned)free(ptr);g.GEOSWKTReader_destroy(reader);}
}
const list=items=>"("+items.join(",")+")";
const ring=points=>list(points.map(p=>p.join(" ")));
export function union(g,groups){
  return work(g,({read,own})=>{
    const wkts=groups.map(polys=>"MULTIPOLYGON "+list(polys.map(poly=>list(poly.map(ring)))));
    const inputs=wkts.map(read);
    if(inputs.length<2||inputs.some(p=>g.GEOSisValid(p)!==1))throw Error("请选中至少两个有效区域。");
    const connected=new Set([inputs[0]]);
    for(const p of connected)for(const q of inputs)
      if(!connected.has(q)&&g.GEOSIntersects(p,q)===1)connected.add(q);
    if(connected.size!==inputs.length)throw Error("所选区域未全部相连。");
    const result=own(g.GEOSUnaryUnion(read("GEOMETRYCOLLECTION "+list(wkts))));
    if(g.GEOSisValid(result)!==1)throw Error("合并后的边界无效。");
    return readPolygons(g,result);
  });
}
export function blocks(g,lines,setback,radius){
  if(!lines.length)return [];
  const [x,y]=lines[0][0],sy=111195,sx=sy*Math.cos(y*Math.PI/180);
  const segments=new Set();
  for(const line of lines){
    let last;
    for(const [lon,lat] of line){
      const cur=(lon-x)*sx+" "+(lat-y)*sy;
      if(last&&last!==cur)segments.add(list(last<cur?[last,cur]:[cur,last]));
      last=cur;
    }
  }
  if(!segments.size)return [];
  return work(g,({own,read,m,free})=>{
    const roads=read("MULTILINESTRING "+list([...segments]));
    const ptr=m._malloc(4);
    if(!ptr)throw Error("请缩小范围。");
    let faces;
    try{m.HEAPU32[ptr/4]=roads;faces=own(g.GEOSPolygonize(ptr,1));}
    finally{m._free(ptr);}
    const out=[];
    for(let i=0;i<g.GEOSGetNumGeometries(faces);i++){
      const face=g.GEOSGetGeometryN(faces,i);
      // Inset first. A round outward buffer restores the straight edges.
      const core=setback+radius?own(g.GEOSBufferWithStyle(face,-setback-radius,6,2,2,5)):face;
      if(!g.GEOSisEmpty(core)){
        const area=radius?own(g.GEOSBufferWithStyle(core,radius,6,2,1,5)):core;
        // Ignore oversized rings individually so a large outer face cannot
        // prevent drawing the other blocks in this viewport.
        if(!g.GEOSisEmpty(area)&&g.GEOSisValid(area)===1){
          const parts=g.GEOSGetNumGeometries(area);
          for(let j=0;j<parts;j++){
            const poly=g.GEOSGetGeometryN(area,j);
            if(g.GEOSGetNumCoordinates(g.GEOSGetExteriorRing(poly))>2000)continue;
            let large=false;
            for(let k=0;k<g.GEOSGetNumInteriorRings(poly);k++)
              if(g.GEOSGetNumCoordinates(g.GEOSGetInteriorRingN(poly,k))>2000)large=true;
            if(large)continue;
            const [rings]=readPolygons(g,poly);
            out.push(rings.map(r=>r.map(([a,b])=>[x+a/sx,y+b/sy])));
          }
        }
        free(area);
      }
      free(core);
    }
    return out;
  });
}