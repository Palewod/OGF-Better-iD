import earcut from "./earcut.js";

const materials = {
  brick:"#b57560", red_brick:"#aa5b49", stone:"#beb6a5", sandstone:"#d3b58c",
  concrete:"#c9c9c4", concrete_plates:"#b6bcbe", cement_block:"#c5c2ba", plaster:"#eee3d2",
  render:"#e4dfd5", wood:"#ae8361", timber_framing:"#9a7353", glass:"#82afbe",
  metal:"#99a7ae", steel:"#8495a0", aluminium:"#b8c5cc", metal_sheet:"#879ba3", zinc:"#89999c",
  copper:"#78a698", slate:"#5c6a7e", roof_tiles:"#b96850", tiles:"#ba705a", tile:"#ba705a",
  asphalt:"#747e84", tar_paper:"#68727c", grass:"#83a26b", green_roof:"#83a26b",
  plants:"#799961", thatch:"#b79866", marble:"#dddcd5", plastic:"#d8deda", earth:"#a48d74"
};
export const shapes={flat:"平顶",gabled:"双坡",skillion:"单坡",hipped:"四坡",pyramidal:"攒尖",
  gambrel:"折线双坡",mansard:"折线四坡",round:"拱顶",dome:"穹顶",cone:"圆锥",onion:"洋葱顶",
  "half-hipped":"半四坡",saltbox:"不对称双坡"};
const number=s=>/^\d+(?:\.\d+)?$/.test(String(s).trim())?Number(s):undefined;
export function meters(value){
  const s=String(value??"").trim().toLowerCase().replace(",",".").replace(/[′’]/g,"'").replace(/″/g,'"');
  let m=/^(\d+(?:\.\d+)?)\s*(?:'|ft|feet|foot)(?:\s*(\d+(?:\.\d+)?)\s*(?:"|in)?)?$/.exec(s);
  if(m)return +m[1]*.3048+(+m[2]||0)*.0254;
  m=/^(\d+(?:\.\d+)?)\s*(m|meters?|metres?|米|cm|mm)?$/.exec(s);
  return m?+m[1]*(m[2]==="cm"?.01:m[2]==="mm"?.001:1):undefined;
}
const safe=(n,max)=>n>=0&&n<=max?n:undefined;
function colour(value,material,fallback){
  const s=String(value||"").trim().toLowerCase().replaceAll("_","");
  const hex=/^[0-9a-f]{6}$/.test(s)?"#"+s:s;
  if(/^#[0-9a-f]{3}([0-9a-f]{3})?$/.test(hex) ||
    (/^[a-z]+$/.test(hex)&&hex!=="transparent" && globalThis.CSS?.supports("color",hex)))return hex;
  return Object.hasOwn(materials,material)?materials[material]:fallback;
}
function basis(r,t) {
  const bearings=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  const direction=String(t["roof:direction"]??"").trim().toUpperCase().replace("°","");
  const index=bearings.indexOf(direction);
  const deg=index>=0?index*22.5:number(direction);
  let u,v;
  if(deg!=null) {
    const a=deg*Math.PI/180;
    v=[Math.sin(a),Math.cos(a)];u=[v[1],-v[0]];
  } else {
    let longest=0;
    for(let i=0;i<r.length;i++){
      const p=r[i],q=r[(i+1)%r.length],dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy);
      if(d>longest){longest=d;u=[dx/d,dy/d];}
    }
    if(!u)throw Error("退化的轮廓");
    v=[-u[1],u[0]];
    if(t["roof:orientation"]==="across")[u,v]=[v,u];
  }
  const range=axis=>{
    const dot=p=>p[0]*axis[0]+p[1]*axis[1],a=r.map(dot),min=Math.min(...a),max=Math.max(...a);
    return {width:Math.max(.001,max-min),at:p=>dot(p)-min};
  };
  return [range(u),range(v)];
}
export function dimensions(t,span=10) {
  const warnings=[];
  let shape=String(t["roof:shape"]||"flat").toLowerCase().replace("half_hipped","half-hipped");
  if(!Object.hasOwn(shapes,shape)){warnings.push("未知屋顶按平顶显示");shape="flat";}
  const levels=safe(number(t["building:levels"]??t.levels),1000)||0;
  const skip=safe(number(t["building:min_level"]),1000)||0;
  const measured=safe(meters(t.height),10000)||0;
  const minimum=safe(meters(t.min_height),10000);
  const floor=3;
  const raised=minimum??skip*floor;
  const angle=safe(number(String(t["roof:angle"]).replace("°","")),89);
  const roofLevels=safe(number(t["roof:levels"]),100);
  const run=span*(shape==="skillion"?1:.5);
  const specified=safe(meters(t["roof:height"]),1000);
  const slope=angle?run*Math.tan(angle*Math.PI/180):undefined;
  let roof=specified??slope??(roofLevels?roofLevels*floor:undefined)??
    (shape==="flat"?0:shape==="dome"?run:Math.min(6,run*.5));
  const roofOnly=t.building==="roof"||t["building:part"]==="roof";
  let height=measured || (levels?levels*floor+roof:0) || safe(meters(t.est_height),10000) ||
    raised+roof+(roofOnly?.25:["garage","garages","shed","hut","kiosk"].includes(t.building)?3:6);
  let base=minimum??(skip&&levels&&measured ? skip*(height-roof)/levels : raised);
  if(roofOnly && !skip && minimum==null)base=Math.max(0,height-roof-.25);
  if(skip && levels && skip>=levels && minimum==null)throw Error("起始楼层不低于总层数");
  if(base<0||height<=base)throw Error("顶部高度须大于最低高度");
  if(roof>height-base){
    warnings.push("屋顶高度超出可用空间，已缩小");
    roof=specified!=null?height-base:(height-base)*.35;
  }
  if(t.height && !measured)warnings.push("height 无效，改用估算");
  if(!measured&&!levels&&!t.est_height)warnings.push("缺少高度和层数，按默认值估算");
  const eaves=height-roof;
  const skipped=skip || (minimum&&levels&&eaves>0?Math.min(levels-1,Math.round(levels*minimum/eaves)):0);
  const wallMat=t["building:material"]||t.material||"",roofMat=t["roof:material"]||"";
  const wall=colour(t["building:colour"]||t["building:color"]||t.colour||t.color,wallMat,"#e3ddd1");
  const cap=colour(t["roof:colour"]||t["roof:color"],roofMat,shape==="flat"?"#a4b1b9":"#b56b53");
  return {height,base,eaves,roof,shape,wall,cap,wallMat,roofMat,levels,skip,
    rows:Math.max(1,levels?levels-skipped:Math.round((eaves-base)/floor)),estimated:!measured,warnings,
    windows:!roofOnly && !["no","none"].includes(t["building:windows"]) && !["garage","garages","shed","industrial","warehouse","silo","tank"].includes(t.building)};
}
const mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
function clip(poly,dist){
  const out=[];
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length],x=dist(a),y=dist(b);
    if(x>=-1e-8)out.push(a);
    if((x< -1e-8)!==(y< -1e-8))out.push(mix(a,b,x/(x-y)));
  }
  return out;
}
function mesh(rings,info,bounds,faces,index){
  const {base,eaves,roof,height,shape}=info;
  const [u,v]=bounds, w=u.width,d=v.width;
  const all=rings.flat(),holes=[];
  let count=rings[0].length;
  for(const r of rings.slice(1)){holes.push(count);count+=r.length;}
  const triangles=earcut(all.flat(),holes,2);
  if(!triangles.length)throw Error("建筑面无法剖分");
  const face=(a,b,c,kind)=>faces.push({a,b,c,index,kind});
  const quad=(a,b,c,d,k)=>{face(a,b,c,k);face(a,c,d,k);};
  const at=(p,z,s=0)=>[p[0],p[1],z,s];
  const outer=rings[0];
  const radialShape=roof>0&&["dome","onion","cone"].includes(shape);
  const signs=new Set();
  if(radialShape)for(let j=0;j<outer.length;j++){
    const a=outer[j],b=outer[(j+1)%outer.length],c=outer[(j+2)%outer.length];
    const turn=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
    if(Math.abs(turn)>1e-6)signs.add(Math.sign(turn));
  }
  const radial=radialShape&&rings.length===1&&signs.size===1;
  if(radialShape&&!radial)info.warnings.push("复杂轮廓的曲面屋顶以分坡近似");
  const flat=shape==="flat"||roof<=0;
  const split=shape==="saltbox"?.34:.5;
  // A roof is the lower envelope of its slopes. Clip each footprint triangle
  // independently, so courtyards and concave edges remain cut out.
  let planes=[p=>v.at(p)/(d*split),p=>(d-v.at(p))/(d*(1-split))];
  if(shape==="skillion")planes=[p=>1-v.at(p)/d];
  if(["hipped","mansard","half-hipped","pyramidal","dome","cone","onion"].includes(shape)){
    const half=shape==="half-hipped"?.48:0;
    const run=["hipped","half-hipped"].includes(shape)?Math.min(d,w)/2:w/2;
    planes.push(p=>half+u.at(p)/run,p=>half+(w-u.at(p))/run);
  }
  const stops=shape==="round"?Array.from({length:13},(_,i)=>1-Math.cos(i*Math.PI/24)):
    ["gambrel","mansard"].includes(shape)?[0,.33,1]:[0,1];
  const profile=t=>shape==="round"?Math.sqrt(Math.max(0,t*(2-t))):
    ["gambrel","mansard"].includes(shape)?Math.min(2*t,.66+(t-.33)*.34/.67):t;
  const z=(t)=>eaves+roof*profile(Math.max(0,Math.min(1,t)));
  for(let i=0;i<triangles.length;i+=3){
    const tri=[all[triangles[i]],all[triangles[i+1]],all[triangles[i+2]]];
    if(base>0)face(...tri.map(p=>at(p,base)),"bottom");
    if(flat){face(...tri.map(p=>at(p,height)),"roof");continue;}
    if(radial)continue;
    for(const plane of planes){
      let poly=tri;
      for(const other of planes)if(other!==plane)poly=clip(poly,p=>other(p)-plane(p));
      if(poly.length<3)continue;
      for(let k=1;k<stops.length;k++){
        let piece=stops.length===2?poly:clip(clip(poly,p=>plane(p)-stops[k-1]),p=>stops[k]-plane(p));
        const pts=piece.map(p=>at(p,z(plane(p))));
        for(let j=2;j<pts.length;j++)face(pts[0],pts[j-1],pts[j],"roof");
      }
    }
  }
  if(radial){
    const center=outer.reduce((a,p)=>[a[0]+p[0]/outer.length,a[1]+p[1]/outer.length],[0,0]);
    const steps=shape==="cone"?1:14;
    let prev=outer.map(p=>at(p,eaves));
    for(let k=1;k<=steps;k++){
      const t=k/steps, r=shape==="cone"?0:shape==="dome"?Math.cos(t*Math.PI/2):
        (1-t)*(1+.78*Math.sin(t*Math.PI*1.45));
      const next=outer.map(p=>at(mix(center,p,r),eaves+roof*(shape==="dome"?Math.sin(t*Math.PI/2):t)));
      prev.forEach((a,i)=>{const j=(i+1)%outer.length;quad(a,prev[j],next[j],next[i],"roof");});
      prev=next;
    }
  }
  for (const ring of rings)for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(len<.001)continue;
    if(eaves>base)quad(at(a,base),at(b,base,len),at(b,eaves,len),at(a,eaves),"wall");
    if(!roof||radial)continue;
    if(flat){quad(at(a,eaves),at(b,eaves),at(b,height),at(a,height),"roof");continue;}
    const splits=[0,1];
    function cut(f){
      const x=f(a),y=f(b);
      if(x*y<0)splits.push(x/(x-y));
    }
    for(const [j,f] of planes.entries()){
      for(const g of planes.slice(j+1))cut(p=>f(p)-g(p));
      for(const s of stops.slice(1,-1))cut(p=>f(p)-s);
    }
    splits.sort((a,b)=>a-b);
    const top=p=>z(Math.min(...planes.map(f=>f(p))));
    for(let j=1;j<splits.length;j++){
      const p=mix(a,b,splits[j-1]),q=mix(a,b,splits[j]);
      if(top(p)>eaves+.00001||top(q)>eaves+.00001)
        quad(at(p,eaves),at(q,eaves),at(q,top(q)),at(p,top(p)),"gable");
    }
  }
}

export function makeScene(state) {
  const faces=[],items=[],warnings=new Set(state.warnings);
  const origin=state.items[0]?.polygons[0][0][0]||[0,0];
  const north=6371008.8*Math.PI/180,east=north*Math.cos(origin[1]*Math.PI/180);
  const local=([x,y])=>[((x-origin[0]+540)%360-180)*east,(y-origin[1])*north];
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity,z1=0;
  for(const obj of state.items){
    for(const [pi,poly] of obj.polygons.entries()){
      const tags=obj.perPolygon?.[pi]??obj.tags;
      const start=faces.length;
      try{
        const rings=poly.map(r=>r.slice(0,-1).map(local));
        const bounds=basis(rings[0],tags);
        const info=dimensions(tags,bounds[1].width);
        if(tags.location==="underground"){warnings.add("未显示纯地下分部");continue;}
        mesh(rings,info,bounds,faces,items.length);
        for(const p of rings[0]){
          x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);
        }
        z1=Math.max(z1,info.height);
        items.push({...info,id:obj.id,part:obj.part,owner:obj.owner,name:tags["name:zh"]||tags.name||obj.id});
        info.warnings.forEach(w=>warnings.add(w));
      }catch(e){faces.length=start;warnings.add(obj.id+" · "+e.message);}
    }
  }
  return {faces,items,warnings:[...warnings],size:items.length?[x1-x0,y1-y0,z1]:[1,1,1],
    center:items.length?[(x0+x1)*.5,(y0+y1)*.5,z1*.5]:[0,0,0]};
}

