"use strict";
(() => {
  // src/shared.ts
  var bridgeName = "ogf-better-id-v1";
  var maxNodes = 2e3;
  var maxCopies = 20;
  function pathsOf(shape) {
    if (shape.kind === "area") return shape.polygons.flat();
    return shape.kind === "loop" ? shape.paths : [shape.path];
  }
  function counterclockwise(path) {
    const [x0, y0] = path[0];
    return path.slice(1).reduce((area, [x, y], i) => area + (path[i][0] - x0) * (y - y0) - (path[i][1] - y0) * (x - x0), 0) > 0;
  }
  function isLeftOffset(shape, side) {
    return side === "left" !== (shape.kind === "loop" && !counterclockwise(shape.paths[0]));
  }
  function validPath(path, closed, limit = maxNodes) {
    if (!Array.isArray(path) || path.length < (closed ? 4 : 2) || path.length > limit || !path.every(isPoint)) return false;
    const first = path[0];
    const last = path[path.length - 1];
    return (first[0] === last[0] && first[1] === last[1]) === closed;
  }
  function usesRightHandTraffic(markOneway, sourceOneway) {
    return markOneway && (!sourceOneway || ["no", "0", "false"].includes(sourceOneway));
  }
  function isPoint(value) {
    return Array.isArray(value) && value.length === 2 && Number.isFinite(value[0]) && Math.abs(value[0]) <= 180 && Number.isFinite(value[1]) && Math.abs(value[1]) <= 85.051129;
  }
  function isEditorPath(path) {
    return path === "/id" || path === "/edit";
  }
  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }

  // src/editor.ts
  function isCopyShape(value, kind) {
    const shape = value;
    if (!shape || shape.kind !== kind) return false;
    if (shape.kind === "line") return validPath(shape.path, false);
    if (shape.kind === "loop") return Array.isArray(shape.paths) && shape.paths.length > 0 && shape.paths.every((path) => validPath(path, true));
    return Array.isArray(shape.polygons) && shape.polygons.length > 0 && shape.polygons.every((polygon) => Array.isArray(polygon) && polygon.length > 0 && polygon.every((ring) => validPath(ring, true)));
  }
  if (isEditorPath(location.pathname)) {
    const host = window;
    function hookId(id) {
      if (!id || typeof id.coreContext !== "function" || id.__ogfBetterIdHook) return id;
      const original = id.coreContext;
      const wrapped = Object.create(id);
      Object.defineProperty(wrapped, "coreContext", { value: function(...args) {
        const context = original.apply(id, args);
        queueMicrotask(() => attach(id, context));
        return context;
      } });
      try {
        Object.defineProperty(wrapped, "__ogfBetterIdHook", { value: true });
      } catch (error) {
        void error;
      }
      return wrapped;
    }
    let namespace;
    try {
      Object.defineProperty(host, "iD", {
        configurable: true,
        get() {
          return namespace;
        },
        set(value) {
          namespace = hookId(value);
        }
      });
    } catch (error) {
      void error;
    }
    let attempts = 0;
    const hookTimer = window.setInterval(() => {
      const current = host.iD;
      if (current && current.__ogfBetterIdHook) {
        clearInterval(hookTimer);
        return;
      }
      if (current && typeof current.coreContext === "function") {
        host.iD = hookId(current);
        clearInterval(hookTimer);
        return;
      }
      if (++attempts > 240) clearInterval(hookTimer);
    }, 50);
    document.addEventListener("DOMContentLoaded", () => {
      if (!document.getElementById("id-container")) return;
      const current = host.iD;
      if (current && typeof current.coreContext === "function" && !current.__ogfBetterIdHook) host.iD = hookId(current);
    }, { capture: true, once: true });
  }
  // Read from the current iD graph, including unsaved entities. Never edit it.
  function buildingSelection(context, ids) {
    const graph = context.graph();
    const get = id => graph.hasEntity(id);
    const has = v => !!v && v !== "no";
    const isPart = e => has(e?.tags?.["building:part"]);
    const building = e => has(e?.tags?.building) || isPart(e);
    const multi = e => e?.tags?.type === "multipolygon";
    const group = e => e?.tags?.type === "building";
    const parents = e => graph.parentRelations?.(e) || [];
    // Some older multipolygons carry the building attributes on their outer way.
    function oldOuters(e) {
      if(!multi(e)||building(e))return [];
      return e.members.filter(m=>m.role!=="inner").map(m=>get(m.id)).filter(building);
    }
    function buildingTags(source){
      const tags={};
      for(const [k,v] of Object.entries(source)){
        if(/^(building(:.*)?|roof:.*|height|min_height|name(:zh)?|colou?r|material|levels|est_height|location)$/.test(k))
          tags[k]=String(v).slice(0,150);
      }
      return tags;
    }
    const data = new Map(), visited = new Set(), warnings = new Set();
    let vertices = 0, relevant = false;
    function polygons(e) {
      if (e.type === "way") {
        const ns = e.nodes;
        if (ns.length < 4 || ns[0] !== ns.at(-1)) return [];
        return [[ns.map(n=>get(n)?.loc)]];
      }
      if (multi(e)) {
        if (e.members.some(m=>!get(m.id))) return [];
        return e.multipolygon(graph);
      }
      return [];
    }
    function valid(ps) {
      return ps?.length && ps.every(poly=>poly.length && poly.every(r=>r.length>=4 &&
        r.every(isPoint) && r[0][0]===r.at(-1)[0] && r[0][1]===r.at(-1)[1]));
    }
    function add(e,ps,part=false,owner=null) {
      if (data.has(e.id)) return true;
      relevant = true;
      if (!valid(ps)) {warnings.add("有边界未闭合或尚未载入");return false;}
      const count = ps.reduce((n,p)=>p.reduce((m,r)=>m+r.length,n),0);
      if (data.size>=300 || vertices+count>30000) {warnings.add("仅显示前 300 个对象或 3 万个节点");return false;}
      vertices+=count;
      const outers=oldOuters(e);
      const tags=buildingTags({...outers[0]?.tags,...e.tags});
      const perPolygon=outers.length>1?ps.map(([ring])=>{
        const vertices=new Set(ring.map(p=>p.join(",")));
        const owner=outers.find(o=>o.nodes?.slice(0,2).every(n=>vertices.has(get(n)?.loc?.join(","))));
        return buildingTags({...owner?.tags,...e.tags});
      }):null;
      data.set(e.id,{id:e.id,tags,polygons:ps,perPolygon,part:part||isPart(e)||has(tags["building:part"]),owner});
      return true;
    }
    function inside(p,ring) {
      let hit=false;
      for(let i=1;i<ring.length;i++){
        const [x,y]=ring[i-1],[u,v]=ring[i];
        if(Math.abs((p[1]-y)*(u-x)-(p[0]-x)*(v-y))<1e-15 &&
           (p[0]-x)*(p[0]-u)<=1e-16 && (p[1]-y)*(p[1]-v)<=1e-16) return true;
        if((y>p[1])!==(v>p[1]) && p[0]<(u-x)*(p[1]-y)/(v-y)+x)hit=!hit;
      }
      return hit;
    }
    function contained(parts,outs) {
      return parts.every(([ring])=>outs.some(([outer,...holes])=>
        ring.every(p=>inside(p,outer)&&!holes.some(h=>inside(p,h)))));
    }
    function nearby(e){
      try {
        const extent=e.extent(graph);
        return context.history().intersects(extent)||[];
      } catch {return [];}
    }
    function read(e) {
      try {return polygons(e);} catch {return [];}
    }
    function visit(e,depth=0,force=false) {
      if(!e || visited.has(e.id) || e.type==="node")return;
      if(depth>12 || visited.size>2500){warnings.add("关系过大，已限制展开范围");return;}
      visited.add(e.id);
      if (group(e)) {
        relevant=true;
        const parts=[],outlines=[];
        for (const m of e.members) {
          const item=get(m.id);
          if(!item){warnings.add("部分关系成员尚未载入");continue;}
          if(group(item)){visit(item,depth+1);continue;}
          if(item.type==="node")continue;
          if(m.role==="part" || isPart(item))parts.push(item);
          else if(m.role==="outline" || building(item))outlines.push(item);
        }
        let shown=false;
        for (const obj of parts) if (add(obj,read(obj),true,e.id)) shown=true;
        if (shown) {
          for(const outer of outlines) if(!isPart(outer)&&!parts.includes(outer))data.delete(outer.id);
        } else for (const outer of outlines) add(outer,read(outer),false,e.id);
        return;
      }
      if (e.type==="relation" && !multi(e)) {
        for (const m of e.members) {
          const item=get(m.id);
          if (item && (building(item)||item.type==="relation")) resolve(item,depth+1);
        }
        return;
      }
      if(e.tags?.area==="no" || (!building(e) && !force && !oldOuters(e).length))return;
      relevant=true;
      const ps=read(e);
      if(!isPart(e)&&valid(ps)) {
        let found=false;
        for(const obj of nearby(e)){
          if(!isPart(obj)||obj.id===e.id||parents(obj).some(r=>group(r)||multi(r)&&isPart(r)))continue;
          const sub=read(obj);
          if(valid(sub)&&contained(sub,ps)&&add(obj,sub,true,e.id))found=true;
        }
        if(found)return;
      }
      add(e,ps);
    }
    function resolve(e,depth=0){
      if(!e || e.type==="node" || depth>12)return;
      const direct=parents(e);
      const mp=direct.filter(r=>multi(r)&&(building(r)||parents(r).some(group)||
        (building(e)&&r.members.some(m=>m.id===e.id && m.role!=="inner"))));
      const groups=[...direct,...mp.flatMap(parents)].filter(group);
      if(groups.length)for (const r of groups)visit(r,depth);
      else if(mp.length)for (const r of mp)visit(r,depth,true);
      else visit(e,depth);
    }
    for (const id of ids) {
      try {resolve(get(id));} catch {warnings.add("部分对象无法读取");}
    }
    if(relevant&&!data.size&&!warnings.size)warnings.add("未找到已加载的建筑面");
    return {key:ids.join(","),items:[...data.values()],warnings:relevant?[...warnings]:[]};
  }

  function watchBuildings(context, notify) {
    let prevKey="",prevGraph,last="",dirty=true,timer;
    function check(){
      clearTimeout(timer);
      if(document.hidden)return;
      try{
        const ids=context.selectedIDs?.() || [];
        const key=ids.join(",");
        const graph=context.graph();
        if(key===prevKey && (!key || (graph===prevGraph&&!dirty)))return;
        const state=buildingSelection(context,ids);
        prevKey=key;prevGraph=graph;dirty=false;
        const text=JSON.stringify(state);
        if(text!==last){last=text;notify("buildings",state);}
      }catch{ /* The editor may be between modes. Try again on the next tick. */ }
    }
    const changed=()=>{dirty=true;clearTimeout(timer);timer=setTimeout(check,80);};
    for(const [obj,event] of [[context,"enter"],[context,"select"],[context.history?.(),"change"]]){
      try{obj?.on?.(event+".ogf-buildings",changed);}catch{}
    }
    document.addEventListener("visibilitychange",changed);
    window.setInterval(check,350);
    changed();
  }
  function drawingTools(id, context, notify, snapshot) {
    // OFMP, Copyright (c) 2026 ofoa, MIT (licenses/ofmp.txt).
    // src/editor/geometry/{engineering-connector,smooth-line}.js
    const GL = [
      [-0.9602898564975363, 0.1012285362903763],
      [-0.7966664774136267, 0.2223810344533745],
      [-0.525532409916329, 0.3137066458778873],
      [-0.1834346424956498, 0.362683783378362],
      [0.1834346424956498, 0.362683783378362],
      [0.525532409916329, 0.3137066458778873],
      [0.7966664774136267, 0.2223810344533745],
      [0.9602898564975363, 0.1012285362903763],
    ];
    
    function eulerEnd(start, distance, k0, k1) {
      // Eight-point quadrature per at most half turn retains accuracy for large
      // circles and long loops without sampling hundreds of visible points.
      const count = Math.max(1, Math.ceil(distance * Math.max(Math.abs(k0), Math.abs(k1)) / Math.PI));
      let x = start.x, y = start.y;
      for (let segment = 0; segment < count; segment++) {
        const from = distance * segment / count, to = distance * (segment + 1) / count;
        for (const [node, weight] of GL) {
          const s = from + (node + 1) * (to - from) / 2;
          const angle = start.angle + k0 * s + (k1 - k0) * s * s / (2 * distance);
          x += weight * (to - from) * Math.cos(angle) / 2;
          y += weight * (to - from) * Math.sin(angle) / 2;
        }
      }
      return { x, y, angle: start.angle + distance * (k0 + k1) / 2 };
    }
    
    function spiralArcSpiral(heading, turn, radius, pointCount = 0) {
      const curvature = Math.sign(turn) / radius;
      const spiral = radius * Math.abs(turn) * 0.25;
      const arc = radius * Math.abs(turn) - spiral;
      const pieces = [[spiral, 0, curvature], [arc, curvature, curvature],
        [spiral, curvature, 0]];
      let pose = { x: 0, y: 0, angle: heading };
      const points = pointCount ? [{ x: 0, y: 0 }] : null;
      const intervals = pointCount - 1;
      const sideCount = Math.max(2, Math.floor(intervals / 5));
      const counts = [sideCount, intervals - 2 * sideCount, sideCount];
      let chordError = 0;
      for (const [index, [length, k0, k1]] of pieces.entries()) {
        if (points) {
          const count = counts[index];
          chordError = Math.max(chordError, length * length / (count * count * radius * 8));
          for (let i = 1; i <= count; i++) {
            const s = length * i / count;
            const q = eulerEnd(pose, s, k0, k0 + (k1 - k0) * i / count);
            points.push({ x: q.x, y: q.y });
          }
        }
        pose = eulerEnd(pose, length, k0, k1);
      }
      return { pose, points, chordError };
    }

    const metre = Math.PI * 6371008.8 / 180;
    const cosine = lat => Math.cos(lat * Math.PI / 180);
    const valid = p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]) &&
      Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 85.05113;
    const fail = msg => { throw new Error(msg); };
    const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
    // Sample clothoids with 1/9 of the error budget, then take the
    // longest chord whose sampled deviation fits the remaining budget.
    function thin(points,tol,anchor){
      const result=[points[0]];
      let i=0;
      while(i<points.length-1){
        const end=i<anchor?anchor:points.length-1;
        let j=i+1;
        for(;j<end;j++){
          const a=points[i],b=points[j+1],dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
          let ok=d>0;
          for(let k=i+1;ok&&k<=j;k++){
            const x=points[k].x-a.x,y=points[k].y-a.y;
            const t=Math.max(0,Math.min(1,(dx*x+dy*y)/d));
            ok=Math.hypot(x-t*dx,y-t*dy)<=tol*8/9;
          }
          if(!ok)break;
        }
        result.push(points[j]);i=j;
      }
      return result;
    }
    // A three-point fit alone does not constrain the incoming heading.
    // Continue with tangent arcs through both picks, preserving their IDs.
    function sagitta(mode,radius){
      if(mode==="sparse")return Math.min(3,radius*(1-Math.cos(Math.PI/16)));
      return mode;
    }
    function angularStep(mode,radius){
      return 4*Math.asin(Math.sqrt(Math.min(.5,sagitta(mode,radius)/(2*radius))));
    }
    function chainFit(points,opts,preview=false){
      const locs=[points[0].loc],refs=[points[0].id];
      let radius=null,heading;
      const headingTo=(a,b,scale)=>Math.atan2(b[1]-a[1],(b[0]-a[0])*scale);
      function append(p){locs.push(p.loc);refs.push(p.id);}
      function tangentLeg(p){
        const a=locs.at(-1),scale=cosine(a[1]),b=p.loc;
        const length=metre*Math.hypot((b[0]-a[0])*scale,b[1]-a[1]);
        if(length<.1)fail("相邻控制点太近。");
        const delta=headingTo(a,b,scale)-heading;
        const turn=2*Math.atan2(Math.sin(delta),Math.cos(delta));
        if(Math.abs(turn)>Math.PI*1.01)fail("转角过大，请调整取点。");
        if(Math.abs(turn)>1e-7){
          const signed=length/(2*Math.sin(turn/2)),r=Math.abs(signed);
          const step=angularStep(opts.tolerance,r);
          const n=Math.max(1,Math.ceil(Math.abs(turn)/step));
          if(n+locs.length>2000)fail("节点过多，请分段绘制。");
          for(let j=1;j<n;j++){
            const t=heading+turn*j/n;
            locs.push([a[0]+signed*(Math.sin(t)-Math.sin(heading))/(metre*scale),
              a[1]+signed*(Math.cos(heading)-Math.cos(t))/metre]);
            refs.push(undefined);
          }
          radius=Math.min(radius??Infinity,r);
          heading+=turn;
        }
        append(p);
      }
      for(let i=1;i<points.length;){
        const a=points[i-1].loc,b=points[i].loc;
        if(points[i].line){
          heading=headingTo(a,b,cosine(a[1]));
          append(points[i++]);
        }else if(i>1&&!points[i].free&&!points[i+1]?.free){
          tangentLeg(points[i++]);
          if(i===points.length){
            if(!preview)return null;
          }else tangentLeg(points[i++]);
        }else{
          if(i+1===points.length)return null;
          const part=fitCurve(points.slice(i-1,i+2),opts);
          locs.push(...part.locs.slice(1));refs.push(...part.refs.slice(1));
          radius=Math.min(radius??Infinity,part.radius);
          const c=points[i+1].loc,k=cosine(a[1]);
          heading=headingTo(a,c,k)+headingTo(b,c,k)-headingTo(a,b,k);
          i+=2;
        }
        if(locs.length>2000)fail("节点过多，请分段绘制。");
      }
      if(!locs.every(valid))fail("曲线超出地图范围。");
      return {locs,refs,heading,radius:radius==null?null:+radius.toFixed(2)};
    }
    function chainPoint(p,free,forceArc){
      const pts=active.controls,n=pts.length;
      if(!active.chain||n<3)return p;
      const next={...p,line:!!active.line,free:!!free};
      if(free||p.id)return next;
      const q=project(p.loc),c=project(pts.at(-1).loc);
      const d=minus(q,c);
      if(active.fit&&!forceArc&&(active.line||!pts.at(-1).line)){
        const h=active.fit.heading;
        const dir=[Math.cos(h),-Math.sin(h)],reach=scalar(d,dir);
        if(reach>0&&Math.abs(cross(d,dir))<=Math.min(32,reach*.24)){
          const loc=context.projection.invert(plus(c,dir,reach));
          if(valid(loc))return {loc,line:true,snapped:true};
        }
      }else if(!active.fit&&pts[n-2].line&&!pts[n-1].free){
        const a=project(pts[n-3].loc),b=project(pts[n-2].loc);
        const dir=minus(b,a),normal=[-dir[1],dir[0]],v=minus(c,b),den=2*scalar(normal,v);
        if(den&&scalar(dir,v)>0){
          const center=plus(b,normal,scalar(v,v)/den),radial=minus(q,center);
          const hit=plus(center,radial,norm(minus(b,center))/norm(radial));
          if(norm(minus(hit,q))<=Math.min(7,norm(d)*.15))
            return {loc:context.projection.invert(hit),snapped:true};
        }
      }
      return next;
    }
    // Each candidate is a pair of finite rays from the intersection of
    // the supporting lines. Limit radii to keep both tangencies on-map.
    const plus=(a,b,t=1)=>[a[0]+t*b[0],a[1]+t*b[1]];
    const minus=(a,b)=>plus(a,b,-1);
    const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
    const scalar=(a,b)=>a[0]*b[0]+a[1]*b[1];
    const norm=a=>Math.hypot(...a);
    const unit=a=>a.map(x=>x/norm(a));
    const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
    function pairPreview(opts){
      const graph=context.graph(),keys=context.selectedIDs();
      if(keys.length!==2)fail("请选中两条开放线。");
      const ways=keys.map(key=>graph.hasEntity(key));
      if(ways.some(w=>w?.type!=="way"||w.nodes.length<2||w.nodes[0]===w.nodes.at(-1)))fail("请选中两条开放线。");
      const flow=ways.map(flowSign);
      if(flow.includes(0))fail("请选择两条通行方向明确的单行线。");
      const nodes=ways.map(w=>w.nodes.map(k=>graph.hasEntity(k)||fail("原线未完整加载。")));
      const [lon,lat]=nodes[0][0].loc,sx=metre*cosine(lat);
      const xy=([x,y])=>[(x-lon)*sx,(y-lat)*metre];
      const loc=([x,y])=>[lon+x/sx,lat+y/metre];
      const segments=nodes.map((ns,k)=>ns.slice(1).map((node,i)=>{
        const start=xy(ns[i].loc),end=xy(node.loc),vec=minus(end,start);
        return {way:ways[k],i,start,end,len:norm(vec),dir:unit(vec)};
      }).filter(s=>s.len>.1));
      const options=[];
      const r=viewport(),center=xy(context.projection.invert([r.width/2,r.height/2]));
      // Anchor both directed rays at the same interchange, even when the
      // viewport centre is over the loop instead of the crossing.
      let junction,nearest=Infinity;
      for(const a of segments[0])for(const b of segments[1]){
        if(Math.max(a.start[0],a.end[0])<Math.min(b.start[0],b.end[0])||
           Math.min(a.start[0],a.end[0])>Math.max(b.start[0],b.end[0])||
           Math.max(a.start[1],a.end[1])<Math.min(b.start[1],b.end[1])||
           Math.min(a.start[1],a.end[1])>Math.max(b.start[1],b.end[1]))continue;
        const det=cross(a.dir,b.dir);
        if(Math.abs(det)<1e-5)continue;
        const delta=minus(b.start,a.start),u=cross(delta,b.dir)/det,v=cross(delta,a.dir)/det;
        if(u< -1e-6||u>a.len+1e-6||v< -1e-6||v>b.len+1e-6)continue;
        const point=plus(a.start,a.dir,u),d=norm(minus(point,center));
        if(d<nearest){junction={point,at:[a.i+u/a.len,b.i+v/b.len]};nearest=d;}
      }
      const focus=junction?.point||center;
      // Keep a bounded local search while retaining both sides of the junction.
      for(const arr of segments)if(arr.length>192){
        const distance=s=>norm(minus(focus,plus(s.start,s.dir,clamp(scalar(minus(focus,s.start),s.dir),0,s.len))));
        for(const seg of arr)seg.distance=distance(seg);
        arr.sort((a,b)=>a.distance-b.distance);arr.length=192;
      }
      for(const a of segments[0])for(const b of segments[1]){
        const det=cross(a.dir,b.dir);
        if(Math.abs(det)<1e-5)continue;
        const origin=plus(a.start,a.dir,cross(minus(b.start,a.start),b.dir)/det);
        for(const reverse of [false,true]){
          const sa=reverse?flow[0]:-flow[0],sb=reverse?-flow[1]:flow[1];
          if(junction&&((sa>0?a.i+1-junction.at[0]:junction.at[0]-a.i)<1e-8||
                         (sb>0?b.i+1-junction.at[1]:junction.at[1]-b.i)<1e-8))continue;
          const dirs=[a.dir.map(x=>sa*x),b.dir.map(x=>sb*x)];
          const angle=Math.acos(clamp(scalar(...dirs),-1,1)),factor=Math.tan(angle/2);
          const limits=[a,b].map((s,i)=>[s.start,s.end].map(q=>scalar(minus(q,origin),dirs[i])*factor).sort((x,y)=>x-y));
          const low=Math.max(.5,limits[0][0],limits[1][0]),high=Math.min(100000,limits[0][1],limits[1][1]);
          if(low>high)continue;
          const axis=unit(plus(...dirs)),ratio=1/Math.sin(angle/2)-1;
          const priority=norm(minus(origin,focus));
          const loopHigh=Math.min(100000,...[a,b].map((seg,i)=>{
            const forward=scalar(dirs[i],seg.dir)>0;
            const terminal=forward?seg.i+2===seg.way.nodes.length:seg.i===0;
            return terminal?100000:limits[i][1];
          }));
          options.push({origin,axis,ratio,dirs,low,high,loopHigh,priority,reverse,loc,xy,segments:[a,b],factor});
        }
      }
      if(!options.length)fail("两线无可用切点，请调整线段。");
      // Group adjacent segments by traffic movement. A segment boundary
      // changes the local tangent, not the user's ramp or its radius range.
      const groups=[[],[]];
      for(const o of options)groups[Number(o.reverse)].push(o);
      const pair={groups:groups.filter(g=>g.length),options:[],index:0,ways,nodes,loop:false};
      for(const i of pair.groups.keys()){
        pair.index=i;
        resolveRadius(pair,opts.radius);
      }
      pair.index=0;
      if(pair.options.length===2&&Math.abs(pair.options[1].radius-opts.radius)+.01<Math.abs(pair.options[0].radius-opts.radius))pair.index=1;
      return pair;
    }
    function pairLimit(pair,o){
      return pair.loop?o.loopHigh:o.high;
    }
    function resolveRadius(pair,wanted,handle){
      const group=pair.groups[pair.index];
      let best,score=Infinity;
      for(const o of group){
        const scale=o.ratio+(pair.loop?2:0);
        const target=handle?scalar(minus(handle,o.origin),o.axis)/scale:wanted;
        const radius=clamp(target,o.low,pairLimit(pair,o));
        const err=handle?norm(minus(plus(o.origin,o.axis,radius*scale),handle)):Math.abs(radius-wanted);
        const cost=err+o.priority*.00001+Math.max(0,radius-o.high)*.0001;
        if(cost<score){best={...o,radius};score=cost;}
      }
      if(!best)fail("两线无可用切点。");
      pair.options[pair.index]=best;
      return best;
    }
    function flowSign(way){
      const t=way.tags||{},v=String(t.oneway??"").trim().toLowerCase();
      if(v==="-1")return -1;
      if(["yes","true","1"].includes(v))return 1;
      if(!v&&(t.highway==="motorway"||t.junction==="roundabout"))return 1;
      return 0;
    }
    function arcFit(pair,tolerance){
      const o=pair.options[pair.index],{origin,axis,ratio,dirs,radius,factor,loc}=o;
      // The same two tangencies bound two arcs. Their handles sit on
      // opposite sides of the centre, one radius along the bisector.
      const center=plus(origin,axis,radius*(ratio+1));
      const mid=loc(plus(origin,axis,radius*(ratio+(pair.loop?2:0))));
      const ends=dirs.map(dir=>plus(origin,dir,radius/factor));
      const endpoints=ends.map((pos,i)=>{
        const seg=o.segments[i];
        const raw=scalar(minus(pos,seg.start),seg.dir)/seg.len,t=clamp(raw,0,1);
        const a=pair.nodes[i][seg.i],b=pair.nodes[i][seg.i+1];
        const node=t*seg.len<.02?a:(1-t)*seg.len<.02?b:null;
        return {loc:node?node.loc:loc(pos),id:node?.id,seg,t,extend:Math.abs(raw-t)*seg.len>.02};
      });
      const u=minus(ends[0],center),v=minus(ends[1],center);
      const small=Math.atan2(cross(u,v),scalar(u,v));
      const turn=pair.loop?small-Math.sign(small)*2*Math.PI:small;
      const step=angularStep(tolerance,radius);
      // Shorter first and last chords keep the heading close to the parent roads.
      const tapered=tolerance==="sparse";
      const count=Math.max(2,Math.ceil(Math.abs(turn)/step-1e-9)+(tapered?1:0));
      if(count+1+endpoints.filter(e=>e.extend).length>2000)fail("节点过多，请降低精度。");
      const locs=Array.from({length:count+1},(_,i)=>{
        const fraction=tapered&&i>0&&i<count?(i-.5)/(count-1):i/count;
        const a=turn*fraction,c=Math.cos(a),s=Math.sin(a);
        return loc(plus(center,[u[0]*c-u[1]*s,u[1]*c+u[0]*s]));
      });
      // Only extend outward at a terminal vertex. The straight lead belongs
      // to the ramp, leaving the original way's length and tags unchanged.
      if(endpoints[0].extend)locs.unshift(endpoints[0].loc);
      if(endpoints[1].extend)locs.push(endpoints[1].loc);
      locs[0]=endpoints[0].loc;locs[locs.length-1]=endpoints[1].loc;
      if(!locs.every(valid))fail("圆弧超出地图范围。");
      // The complementary arc traverses the tangencies in the opposite order.
      if(o.reverse!==pair.loop){locs.reverse();endpoints.reverse();}
      return {locs,endpoints,mid,radius,extended:endpoints.some(e=>e.extend)};
    }
    function updatePairs(){
      const a=active;
      a.error="";
      for(const pair of a.pairs){
        try{pair.fit=arcFit(pair,a.opts.tolerance);}
        catch(e){pair.fit=null;a.error=e.message;}
      }
      schedule();send("curve");
    }
    function pairState(){
      const {pairs,index,error}=active;
      return {tool:"curve",active:true,pairs:pairs.map(p=>{
        const o=p.options[p.index];
        const group=p.groups[p.index],reverse=o.reverse!==p.loop;
        const min=Math.min(...group.map(q=>q.low)),max=Math.max(...group.map(q=>pairLimit(p,q)));
        return {inferred:curveTags("auto",p.ways).highway||"",radius:+o.radius.toFixed(2),side:p.index+1,total:p.groups.length,min,max,
          from:p.ways[reverse?1:0].id,to:p.ways[reverse?0:1].id,reverse,loop:p.loop,extended:p.fit?.extended};
      }),index,error,count:error?0:pairs.reduce((n,p)=>n+p.fit.locs.length,0)};
    }
    function drawPairs(g){
      const {pairs,index}=active;
      const labels=[],width=viewport().width;
      g.save();g.setLineDash([7,5]);g.strokeStyle="#48758a99";g.lineWidth=1.5;
      for(const pair of pairs)for(const seg of pair.options[pair.index].segments){
        g.beginPath();g.moveTo(...project(pair.nodes[seg.way===pair.ways[0]?0:1][seg.i].loc));
        g.lineTo(...project(pair.nodes[seg.way===pair.ways[0]?0:1][seg.i+1].loc));g.stroke();
      }
      g.restore();
      pairs.forEach(({fit},i)=>{
        if(!fit)return;
        g.globalAlpha=index===i?1:.78;
        const path=fit.locs.map(project);
        paintLine(g,path);g.globalAlpha=1;
        // Chevrons follow the actual node order that will be committed.
        const cumulative=[0];
        for(let j=1;j<path.length;j++)cumulative.push(cumulative[j-1]+norm(minus(path[j],path[j-1])));
        const length=cumulative.at(-1);
        if(length>32)for(const fraction of [.22,.78]){
          const along=length*fraction,j=cumulative.findIndex(t=>t>=along);
          const dir=unit(minus(path[j],path[j-1])),side=[-dir[1],dir[0]];
          const tip=plus(path[j-1],dir,along-cumulative[j-1]+4),tail=plus(tip,dir,-8);
          g.beginPath();g.moveTo(...plus(tail,side,5));g.lineTo(...tip);g.lineTo(...plus(tail,side,-5));
          g.lineWidth=5;g.strokeStyle="#133749";g.stroke();
          g.lineWidth=2.5;g.strokeStyle="#f4fcff";g.stroke();
        }
        for(const p of fit.endpoints)dot(g,...project(p.loc));
        const [x,y]=project(fit.mid);
        dot(g,x,y,9);
        g.fillStyle=index===i?"#e18a13":"#236798";
        g.beginPath();g.arc(x,y,6,0,2*Math.PI);g.fill();
        const text=(i+1)+" · R "+(+fit.radius.toFixed(1))+" m";
        g.font='bold 13px "Segoe UI",sans-serif';
        const w=g.measureText(text).width+14;
        const left=x+12+w>width?x-w-12:x+12;
        let top=y-13;
        while(labels.some(l=>Math.abs(l.y-top)<27&&l.x<left+w&&l.x+l.w>left))top+=27;
        labels.push({x:left,y:top,w});
        g.fillStyle="#172631ef";g.fillRect(left,top,w,25);
        g.fillStyle="#f3fbff";g.fillText(text,left+7,top+17);
      });
    }
    function curveTags(preset,ways){
      if(preset==="rail")return {railway:"rail"};
      let highway=preset;
      if(preset==="auto"||preset==="road"){
        const roads=ways?.map(w=>w.tags.highway?.replace(/_link$/,""))||[];
        highway=roads.includes("motorway")?"motorway_link":roads.includes("trunk")?"trunk_link":"";
      }
      const majorLink = highway === "motorway_link" || highway === "trunk_link";
      if (!majorLink && !["primary_link", "secondary_link", "tertiary_link"].includes(highway)) return {};
      return majorLink || ways ? { highway, oneway: "yes" } : { highway };
    }
    function commitPairs(){
      editable();
      const {pairs,opts}=active,graph=context.graph();
      if(active.error)fail(active.error);
      const additions=new Map(),entities=[],arcs=[],seen=new Set();
      for(const {ways,nodes,fit} of pairs){
        if(ways.some(w=>w!==graph.hasEntity(w.id))||nodes.some(ns=>ns.some(n=>graph.hasEntity(n.id)!==n)))
          fail("原线已变化，请重新选线。");
        const signature=fit.locs.map(coordKey).sort().join(";");
        if(seen.has(signature))fail("圆弧重复，请调整半径。");
        seen.add(signature);
        const ids=fit.locs.map((loc,i)=>{
          const end=i===0?fit.endpoints[0]:i===fit.locs.length-1?fit.endpoints[1]:null;
          if(end?.id)return end.id;
          let list;
          if(end){
            const {way}=end.seg;
            if(!additions.has(way))additions.set(way,[]);
            list=additions.get(way);
            const reuse=list.find(v=>v.i===end.seg.i&&Math.abs(v.t-end.t)*end.seg.len<.02);
            if(reuse)return reuse.id;
          }
          const node=new id.osmNode({loc});entities.push(node);
          if(end)list.push({i:end.seg.i,t:end.t,id:node.id});
          return node.id;
        });
        const tags=curveTags(opts.preset,ways);
        arcs.push(new id.osmWay({nodes:ids,tags}));
      }
      for(const [way,list] of additions){
        const nodes=way.nodes.slice();
        for(const v of list.sort((a,b)=>b.i-a.i||b.t-a.t))nodes.splice(v.i+1,0,v.id);
        if(nodes.length>2000)fail("原线节点过多，请先分割。");
        entities.push(way.update({nodes}));
      }
      insert([...entities,...arcs],"双线定弧");stop();
      const ids=arcs.map(w=>w.id);
      if(ids.length===2)notify("draft-state",{tool:"curve",committed:ids});
      try{context.enter(id.modeSelect(context,ids));}catch{}
    }
    function fitCurve(controls,opts) {
      if(controls.length>2000)fail("控制点过多，请分段绘制。");
      if (controls.length < 3) fail("至少需要三个控制点。");
      const [lon,lat] = controls[0].loc, sx = metre*cosine(lat);
      const p = controls.map(({loc})=>({x:(loc[0]-lon)*sx,y:(loc[1]-lat)*metre}));
      for(let i=1;i<p.length;i++) if(dist(p[i],p[i-1])<0.1) fail("相邻控制点太近。");
      const out = [p[0]];
      const refs=[controls[0].id];
      let minR = Infinity;
      if(opts.kind==="arc") {
        if(p.length!==3) fail("圆弧需要起点、经过点和终点。");
        const [a,b,c] = p, det = b.x*c.y-b.y*c.x;
        if(Math.abs(det)<1e-7*dist(a,b)*dist(a,c) || !det) fail("三个点不能重合或共线。");
        const bb=b.x*b.x+b.y*b.y, cc=c.x*c.x+c.y*c.y;
        const o={x:(bb*c.y-cc*b.y)/(2*det),y:(cc*b.x-bb*c.x)/(2*det)};
        const angle=q=>Math.atan2(q.y-o.y,q.x-o.x);
        const sign=Math.sign(det), tau=2*Math.PI;
        minR=dist(o,a);
        const step=angularStep(opts.tolerance,minR);
        for(const q of [b,c]){
          const start=angle(out.at(-1)), turn=sign*((sign*(angle(q)-start)+tau)%tau);
          const n=Math.max(1,Math.ceil(Math.abs(turn)/step));
          if(n+out.length>2000) fail("节点过多，请降低精度或分段绘制。");
          for(let j=1;j<n;j++){
            const t=start+turn*j/n;
            out.push({x:o.x+minR*Math.cos(t),y:o.y+minR*Math.sin(t)});
          }
          refs[out.length]=q===b?controls[1].id:controls[2].id;
          out.push(q);
        }
      } else {
        for(let i=1;i<p.length-1;i++){
          const a=p[i-1], b=p[i], c=p[i+1], l=dist(a,b), r=dist(b,c);
          const h=Math.atan2(b.y-a.y,b.x-a.x), diff=Math.atan2(c.y-b.y,c.x-b.x)-h;
          const turn=Math.atan2(Math.sin(diff),Math.cos(diff));
          if(Math.abs(turn)<1e-5){if(opts.replace||Math.abs(turn)*Math.min(l,r)>sagitta(opts.tolerance,opts.radius)){refs[out.length]=controls[i].id;out.push(b);}continue;}
          if(Math.abs(turn)>Math.PI*.98) fail("转折接近折返，请增加过渡控制点。");
          const unit=spiralArcSpiral(h,turn,1).pose;
          const factor=Math.hypot(unit.x,unit.y)/(2*Math.cos(turn/2));
          const radius=Math.min(opts.radius,Math.min(l*(i===1?.96:.48),r*(i===p.length-2?.96:.48))/factor);
          minR=Math.min(minR,radius);
          const tol=sagitta(opts.tolerance,radius);
          const count=5*Math.max(2,Math.ceil(.25*Math.abs(turn)*Math.sqrt(radius/(8*tol/9))))+1;
          if(count>30000) fail("节点过多，请降低精度或分段绘制。");
          const t=radius*factor, x=b.x-t*Math.cos(h), y=b.y-t*Math.sin(h);
          if(t*Math.abs(turn)<tol) { refs[out.length]=controls[i].id;out.push(b);continue; }
          const from=out.length;
          const dense=spiralArcSpiral(h,turn,radius,count).points;
          const anchor=controls[i].id&&opts.replace?Math.floor((count-1)/2):-1;
          const reduced=thin(dense,tol,anchor);
          for(const q of reduced){
            const v={x:x+q.x,y:y+q.y};
            if(dist(out.at(-1),v)>.025 && dist(v,p.at(-1))>.025)out.push(v);
          }
          if(out.length>from)refs[anchor>=0?from+reduced.indexOf(dense[anchor]):Math.floor((from+out.length-1)/2)]=controls[i].id;
          if(out.length>=2000)fail("节点过多，请分段绘制。");
        }
        refs[out.length]=controls.at(-1).id;out.push(p.at(-1));
      }
      const locs=out.map(q=>[lon+q.x/sx,lat+q.y/metre]);
      locs[0]=controls[0].loc;
      locs[locs.length-1]=controls.at(-1).loc;
      if(!locs.every(valid))fail("曲线超出地图范围。");
      if(opts.replace||opts.kind==="arc"){
        const original=new Map(p.map((pt,i)=>[pt,controls[i].loc]));
        out.forEach((pt,i)=>{if(original.has(pt))locs[i]=original.get(pt);});
      }
      return {locs,refs,radius:Number.isFinite(minR)?Math.round(minR*100)/100:null};
    }

    // Capture only the downward closure of the copied roots, once per entity.
    function capture(graph,ids){
      if(!ids?.length)fail("请先在 iD 中选择要素。");
      const seen=new Set(), entities=[], todo=[...ids];
      let left=180,right=-180,bottom=90,top=-90;
      for(let i=0;i<todo.length;i++){
        const key=todo[i];
        if(seen.has(key))continue;
        seen.add(key);
        const e=graph.hasEntity(key);
        if(!e)fail("组合有未加载的成员，请先加载完整数据。");
        const item={id:e.id,type:e.type,tags:{...e.tags}};
        if(e.type==="node"){
          if(!valid(e.loc))fail("节点坐标不合法。");
          const [x,y]=item.loc=e.loc.slice(0,2);
          left=Math.min(left,x); right=Math.max(right,x);
          bottom=Math.min(bottom,y); top=Math.max(top,y);
        } else if(e.type==="way"){
          item.nodes=e.nodes.slice();
          for(const n of item.nodes)todo.push(n);
        } else if(e.type==="relation"){
          item.members=e.members.map(({id,type,role})=>({id,type,role:role||""}));
          for(const m of item.members)todo.push(m.id);
        } else fail("不支持该要素类型。");
        entities.push(item);
      }
      if(left>right||right-left>180)fail("无法确定模板范围。");
      const first=entities[0], tags=first.tags;
      return {entities, roots:ids.slice(),anchor:[(left+right)/2,(bottom+top)/2],
        name:tags.name||tags["name:zh"]||tags.ref||({node:"点",way:first.nodes?.[0]===first.nodes?.at(-1)?"面":"线",relation:"关系"})[first.type]};
    }
    let auto=false;
    const original=context.copyIDs;
    if(typeof original==="function"){
      context.copyIDs=function(...args){
        const result=original.apply(this,args);
        if(auto && Array.isArray(args[0]) && args[0].length){
          const ids=args[0].slice(), graph=context.copyGraph?.()||context.graph();
          queueMicrotask(()=>{
            try { notify("template-copy",capture(graph,ids)); }
            catch(e){ notify("notice","未收录模板 · "+e.message); }
          });
        }
        return result;
      };
    }

    function editable(){
      if(!context.editable() || context.inIntro?.())fail("请先放大到 iD 可编辑级别。");
      if(!["browse","select"].includes(context.mode()?.id))fail("请先结束 iD 当前的绘制或移动。");
    }
    function insert(entities,title){
      context.perform(graph=>graph.update ? graph.update(g=>{
        for(const e of entities)g.replace(e);
      }) : entities.reduce((g,e)=>g.replace(e),graph), title);
    }
    function materialize(data,at){
      const ids=new Map(), nodes=[], ways=[], relations=[];
      const ref=key=>ids.get(key)||fail("模板成员不完整。");
      const ratio=cosine(data.anchor[1])/cosine(at[1]);
      for(const item of data.entities){
        const tags={...item.tags};
        if(item.type==="node"){
          const loc=[at[0]+(item.loc[0]-data.anchor[0])*ratio,at[1]+item.loc[1]-data.anchor[1]];
          if(!valid(loc))fail("放置超出地图范围。");
          const n=new id.osmNode({loc,tags});
          ids.set(item.id,n.id);
          nodes.push(n);
        } else if(item.type==="way") ways.push(item);
        else {
          if(!id.osmRelation)fail("此 iD 版本无法新建关系。");
          ids.set(item.id,new id.osmRelation({members:[]}).id);
          relations.push(item);
        }
      }
      const lines=ways.map(e=>{
        const way=new id.osmWay({tags:{...e.tags},nodes:e.nodes.map(ref)});
        ids.set(e.id,way.id);
        return way;
      });
      const groups=relations.map(e=>new id.osmRelation({id:ref(e.id),tags:{...e.tags},
        members:e.members.map(m=>({...m,id:ref(m.id)}))}));
      return [...nodes,...lines,...groups];
    }

    let active=null, canvas=null, pointer=null, frame=0, down=null, space=false;
    const surface=()=>context.surface().node();
    const project=p=>context.projection(p);
    const state=tool=>active?.pairs&&tool==="curve"?pairState():active?.tool!==tool?{tool,active:false,hook:typeof original==="function"}:
      {tool,active:true,chain:!!active.chain,line:!!active.line,available:active.opts?.blocks?.length,points:active.controls?.length,placed:active.placed,detail:active.detail,name:active.name,key:active.key,
        selected:!!active.source,count:active.fit?.locs.length,radius:active.fit?.radius,error:active.error,hook:typeof original==="function"};
    const send=tool=>notify("draft-state",state(tool));
    function stop(){
      if(!active)return;
      const tool=active.tool;
      if(active.opts?.shape==="fill"){clearTimeout(refreshTimer);roadGraph=null;}
      active.radiusInput?.remove();
      drag=null;suppressClick=false;active=null; pointer=null; down=null; space=false;
      canvas?.remove();canvas=null;
      send(tool);
    }
    function begin(obj){
      editable(); stop();
      canvas=document.createElement("canvas");
      canvas.style.cssText="pointer-events:none!important;position:fixed;left:0;top:0;z-index:500;transform-origin:0 0;will-change:transform";
      canvas.setAttribute("aria-hidden","true");
      document.body.append(canvas);
      active=obj;
      schedule();
    }
    // iD changes its projection immediately and temporarily transforms the
    // entire .supersurface until the next full draw. Its parent stays still.
    function viewport(){
      const svg=surface();
      const host=svg.closest?.(".supersurface")?.parentElement;
      const rect=(host||svg).getBoundingClientRect();
      const size=context.map().dimensions?.();
      const width=size?.[0]||svg.clientWidth||rect.width;
      const height=size?.[1]||svg.clientHeight||rect.height;
      const sx=host&&host.offsetWidth?rect.width/host.offsetWidth:1;
      const sy=host&&host.offsetHeight?rect.height/host.offsetHeight:1;
      return {left:rect.left+(host?.clientLeft||0)*sx,top:rect.top+(host?.clientTop||0)*sy,
        width,height,sx:sx||1,sy:sy||1};
    }
    function locationAt(point,r){
      const xy=[(point.x-r.left)/r.sx,(point.y-r.top)/r.sy];
      if(active?.quick) return quickLocationAt(point, r, xy);
      if(point.id){
        const loc=context.graph().hasEntity(point.id)?.loc;
        if(loc){
          const q=project(loc);
          if(Math.hypot((q[0]-xy[0])*r.sx,(q[1]-xy[1])*r.sy)<=10)
            return {loc:loc.slice(),id:point.id};
        }
      }
      return {loc:context.projection.invert(xy)};
    }

    function quickLocationAt(point, r, xy) {
      const loc = context.projection.invert(xy);
      if (point.free) return { loc };
      const graph = context.graph();
      const closest = entities => ogfQuickDraw.closestContact(graph, entities, project, xy, r.sx, r.sy);
      let hit = point.id || point.way ? closest([graph.hasEntity(point.id || point.way)].filter(Boolean)) : null;
      if (!hit) {
        const history = context.history?.();
        if (history?.intersects) {
          const x = ogfQuickDraw.snapPixels / r.sx, y = ogfQuickDraw.snapPixels / r.sy;
          const bounds = typeof id.geoExtent === "function" ?
            id.geoExtent(context.projection.invert([xy[0] - x, xy[1] + y]),
              context.projection.invert([xy[0] + x, xy[1] - y])) :
            context.map().extent?.();
          if (bounds) hit = closest(history.intersects(bounds) || []);
        }
      }
      if (!hit) return { loc };
      return hit.id ? { loc: hit.loc, id: hit.id } : { loc: context.projection.invert(hit.screen), edge: hit.edge };
    }
    function cursor(e){
      const point={x:e.clientX,y:e.clientY,free:e.altKey,forceArc:e.shiftKey};
      if(active.tool==="curve"&&!e.altKey){
        for(const target of e.composedPath()){
          const d=ogfQuickDraw.targetEntity(target.__data__);
          if(d?.type==="node"){point.id=d.id;break;}
          if(active.quick&&d?.type==="way"&&!point.way)point.way=d.id;
          if(target===surface())break;
        }
      }
      return point;
    }
    // Geometry is computed in the iD projection. Persist only the closed ring,
    // never the centre of a circle or any construction lines.
    const grades={track:0,service:1,living_street:2,residential:3,unclassified:3,road:3,
      tertiary:4,secondary:5,primary:6,trunk:7,motorway:8};
    let roadsRevision=0,roadGraph,refreshTimer;
    function roads(grade){
      editable();
      const graph=context.graph(),extent=context.map().extent?.();
      let items=context.history?.()?.intersects?.(extent?.padByMeters?.(500)||extent);
      if(!items){
        const src=graph.entities||graph._entities;
        items=src?.values?[...src.values()]:[];
        if(!src?.values)for(const key in src)items.push(src[key]);
      }
      const lines=[];
      for(const w of items){
        if(w?.type!=="way")continue;
        const t=w.tags||{},level=grades[t.highway?.replace(/_link$/,"")];
        if(!Number.isInteger(level)||level<grade||t.area==="yes"||Number(t.layer||0)!==0||
          (t.bridge&&t.bridge!=="no")||(t.tunnel&&t.tunnel!=="no")||["underground","overground"].includes(t.location))continue;
        const line=w.nodes.map(n=>graph.hasEntity(n)?.loc);
        if(line.length>1&&line.every(valid))lines.push(line);
      }
      roadGraph=graph;
      return {lines,revision:++roadsRevision};
    }
    function refreshBlocks(){
      if(active?.opts?.shape!=="fill")return;
      clearTimeout(refreshTimer);
      const current=active;
      refreshTimer=setTimeout(()=>{
        if(active===current&&active.opts.shape==="fill")notify("draft-state",{...state("area"),refresh:true});
      },220);
    }
    function containsPoint([x,y],ring){
      let hit=false;
      for(let i=0,j=ring.length-1;i<ring.length;j=i++){
        const [a,b]=ring[i],[c,d]=ring[j];
        if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
      }
      return hit;
    }
    function blockAt(loc){
      if(active.opts.graph!==context.graph())return;
      return active.opts.blocks.find(({rings,bounds:[a,b,c,d]})=>loc[0]>=a&&loc[1]>=b&&loc[0]<=c&&loc[1]<=d&&
        containsPoint(loc,rings[0])&&!rings.slice(1).some(r=>containsPoint(loc,r)));
    }
    const coordKey=([x,y])=>x.toFixed(10)+","+y.toFixed(10);
    function polygonEntities(polys,tags,oldNodes=new Map(),survivor){
      if(!polys?.length||polys.some(poly=>!poly.length))fail("区域边界为空。");
      const multi=polys.length>1||polys[0].length>1;
      if(multi&&!id.osmRelation)fail("当前编辑器不支持多边形关系。");
      const entities=[],members=[];
      for(const poly of polys)for(const [i,ring] of poly.entries()){
        if(ring.length<4||ring.length>2000||!ring.every(valid)||coordKey(ring[0])!==coordKey(ring.at(-1)))fail("区域边界无效。");
        const nodes=ring.map(loc=>{
          const key=coordKey(loc);
          if(!oldNodes.has(key)){
            const node=new id.osmNode({loc});
            oldNodes.set(key,node);entities.push(node);
          }
          return oldNodes.get(key).id;
        });
        if(new Set(nodes).size!==nodes.length-1)fail("边界包含重复节点。");
        const attrs={nodes,tags:multi?{}:tags};
        const way=!multi&&survivor?.type==="way"?survivor.update(attrs):new id.osmWay(attrs);
        entities.push(way);members.push({type:"way",id:way.id,role:i?"inner":"outer"});
      }
      if(multi){
        const attrs={members,tags:{...tags,type:"multipolygon"}};
        entities.push(survivor?.type==="relation"?survivor.update(attrs):new id.osmRelation(attrs));
      }
      return entities;
    }
    function fillBlock(loc){
      const target=blockAt(loc);
      if(!target)fail("此处没有可填充区块。");
      const key=JSON.stringify(target.rings[0].map(coordKey).sort());
      if(active.filled.has(key)&&context.graph().hasEntity(active.filled.get(key)))fail("区块已填充。");
      const entities=polygonEntities([target.rings],areaTags(active.opts));
      insert(entities,"填充街区");
      active.filled.set(key,entities.at(-1).id);
      active.opts.graph=roadGraph=context.graph();
      active.placed++;active.detail="填充";
      send("area");schedule();
    }
    let mergeSession,mergeRevision=0;
    function mergeCommand(op,p){
      if(op==="stop"){mergeSession=null;return {};}
      editable();
      const graph=context.graph(),ids=context.selectedIDs();
      const changed="选择或边界已变化，请重新读取。";
      if(op==="get"){
        mergeSession=null;
        if(ids.length<2)fail("请选中至少两个区域。");
        const parts=ids.map(key=>snapshot(key));
        const deps=new Set(parts.flatMap(part=>[...part.dependencies]));
        for(const {entity:e,shape} of parts){
          if(shape.kind!=="area")fail("请选择闭合区域。");
          if(graph.parentRelations(e).length)fail("所选区域属于其他关系。");
          if(e.type==="relation"&&(e.tags.type!=="multipolygon"||e.members.some(m=>{
            const w=graph.hasEntity(m.id);
            return w?.type!=="way"||!["","outer","inner"].includes(m.role||"")||
              Object.keys(w.tags).length||graph.parentRelations(w).some(r=>r.id!==e.id);
          })))fail("关系含独立标签或共用边界，无法合并。");
        }
        const items=parts.map(({entity,shape})=>{
          const tags={...entity.tags};
          if(entity.type==="relation")delete tags.type;
          return {tags,polygons:shape.polygons,id:entity.id};
        });
        mergeSession={graph,parts,deps,items,revision:++mergeRevision};
        return {items,revision:mergeRevision};
      }
      const s=mergeSession;
      if(op!=="finish"||!s||s.revision!==p?.revision||graph!==s.graph||ids.length!==s.parts.length||
        !s.parts.every(({entity})=>ids.includes(entity.id))||!s.items[p.choice])fail(changed);
      const nodes=new Map(),ways=[],relations=[];
      for(const e of s.deps){
        if(graph.hasEntity(e.id)!==e)fail(changed);
        if(e.type==="node"){
          const key=coordKey(e.loc),prev=nodes.get(key);
          if(prev){
            const fixed=n=>Object.keys(n.tags).length||graph.parentRelations(n).length||graph.parentWays(n).some(w=>!s.deps.has(w));
            if(fixed(prev)&&fixed(e))fail("重合节点各有连接，请先合并节点。");
            if(fixed(prev))continue;
          }
          nodes.set(key,e);
        }else (e.type==="way"?ways:relations).push(e);
      }
      const tags={...s.items[p.choice].tags};
      const multi=p.polygons.length>1||p.polygons[0]?.length>1;
      const originals=s.parts.map(part=>part.entity).filter(e=>e.type===(multi?"relation":"way"));
      const keep=originals.find(e=>e.id===s.items[p.choice].id)||originals[0];
      if(!Object.keys(tags).length&&!multi)tags.area="yes";
      const result=polygonEntities(p.polygons,tags,nodes,keep),target=result.at(-1);
      const used=new Set(result.filter(e=>e.type==="way").flatMap(e=>e.nodes));
      const remove=[...relations,...ways].filter(e=>e.id!==target.id);
      for(const n of s.deps)if(n.type==="node"&&!used.has(n.id)&&!Object.keys(n.tags).length&&
        !graph.parentRelations(n).length&&graph.parentWays(n).every(w=>s.deps.has(w)))remove.push(n);
      stop();
      context.perform(before=>before.update(g=>{
        for(const e of result)g.replace(e);
        for(const e of remove)g.remove(e);
      }),"合并区域");
      mergeSession=null;
      try{context.enter(id.modeSelect(context,[target.id]));}catch{}
      return {id:target.id};
    }
    function areaShape(a,b,opts){
      const [x,y]=project(a), [u,v]=project(b), dx=u-x,dy=v-y;
      const scale=metre*cosine((a[1]+b[1])/2);
      const w=Math.abs(b[0]-a[0])*scale,h=Math.abs(b[1]-a[1])*metre;
      const length=Math.hypot(w,h);
      if(Math.abs(a[0]-b[0])>180)fail("区域超出地图范围。");
      if(length<.3)fail("两点距离过短。");
      let points,measure;
      if(opts.shape==="circle"){
        const count=Math.max(16,Math.min(512,4*Math.ceil(Math.PI/(4*Math.acos(1-.08/length)))));
        points=Array.from({length:count},(_,i)=>{
          const t=-i*Math.PI*2/count;
          return [x+dx*Math.cos(t)-dy*Math.sin(t),y+dx*Math.sin(t)+dy*Math.cos(t)];
        });
        measure="半径 "+length.toFixed(1)+" 米";
      }else if(opts.strip){
        const f=opts.width/(2*length),a=-dy*f,b=dx*f;
        points=[[x+a,y+b],[u+a,v+b],[u-a,v-b],[x-a,y-b]];
        measure=length.toFixed(1)+" × "+opts.width+" 米";
      }else if(opts.square){
        const cx=(x+u)/2,cy=(y+v)/2;
        points=[[x,y],[cx-dy/2,cy+dx/2],[u,v],[cx+dy/2,cy-dx/2]];
        measure="边长 "+(length/Math.SQRT2).toFixed(1)+" 米";
      }else{
        if(Math.min(w,h)<.2)fail("请点选对角。");
        points=[[x,y],[x,v],[u,v],[u,y]];
        if(dx*dy<0)[points[1],points[3]]=[points[3],points[1]];
        measure=w.toFixed(1)+" × "+h.toFixed(1)+" 米";
      }
      const locs=points.map(p=>context.projection.invert(p));
      if(opts.shape==="circle")locs[0]=b;
      else if(!opts.strip){locs[0]=a;locs[2]=b;}
      if(!locs.every(valid))fail("区域超出地图范围。");
      return {locs,points,measure};
    }
    function areaOptions(p){
      const entries=Object.entries(p?.tags||{});
      if(!entries.length||entries.some(([k,v])=>!k.trim()||typeof v!=="string"||!v.trim()||
        k.length>255||v.length>255||["__proto__","prototype","constructor"].includes(k)))fail("请检查区域标签。");
      const tags=Object.fromEntries(entries);
      const density=Number.isInteger(p.density)&&p.density>=0&&p.density<=3?p.density:-1;
      if(p.shape==="fill"){
        if(p.revision!==roadsRevision||roadGraph!==context.graph())fail("路网已变化，请重新绘制。");
        const blocks=p.blocks.map(rings=>{
          const xs=rings[0].map(q=>q[0]),ys=rings[0].map(q=>q[1]);
          return {rings,bounds:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
        });
        return {shape:"fill",tags,density:-1,graph:roadGraph,blocks};
      }
      if(p.strip&&!(p.width>=.2&&p.width<=5000))fail("请检查宽度。");
      return {shape:p.shape==="circle"?"circle":"box",square:!!p.square,strip:!!p.strip,width:p.width,tags,density};
    }
    function areaTags(opts){
      const tags={...opts.tags};
      if(opts.density>=0&&tags.building&&tags.building!=="no"&&!tags.height&&!tags["building:levels"]){
        const [low,high]=[[1,3],[4,9],[10,18],[19,40]][opts.density];
        const floors=low+Math.floor(Math.random()*(high-low+1));
        tags["building:levels"]=String(floors);
        tags.height=String(floors*3);
      }
      return tags;
    }
    function areaClick(p){
      if(active.opts.shape==="fill")return fillBlock(p.loc);
      if(!active.controls.length){
        active.controls.push(p);
      }else{
        const shape=areaShape(active.controls[0].loc,p.loc,active.opts);
        const nodes=shape.locs.map(loc=>new id.osmNode({loc}));
        const ids=nodes.map(n=>n.id);ids.push(ids[0]);
        const tags=areaTags(active.opts);
        const way=new id.osmWay({nodes:ids,tags});
        insert([...nodes,way],"绘制区域");
        active.placed++;
        active.controls=[];
        active.detail=tags.height&&tags["building:levels"]?tags["building:levels"]+" 层 · "+tags.height+" 米":shape.measure;
      }
      pointer=null;send("area");schedule();
    }
    function drawArea(g,hover,r){
      if(active.opts.shape==="fill"){
        const face=hover&&blockAt(hover.loc);
        if(!face)return;
        g.beginPath();
        for(const ring of face.rings){
          g.moveTo(...project(ring[0]));
          for(let i=1;i<ring.length;i++)g.lineTo(...project(ring[i]));
          g.closePath();
        }
        g.fillStyle="rgba(80,166,237,.32)";g.fill("evenodd");
        g.strokeStyle="#2381bd";g.lineWidth=2;g.stroke();return;
      }
      const first=active.controls[0]?.loc;
      if(!first){if(hover)dot(g,...project(hover.loc));return;}
      const [x,y]=project(first);
      if(hover){
        const [u,v]=project(hover.loc);
        g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.setLineDash([5,4]);
        g.strokeStyle="#377094";g.lineWidth=1.5;g.stroke();g.setLineDash([]);
        let shape;
        try{shape=areaShape(first,hover.loc,active.opts);}catch{}
        if(shape){
          paintLine(g,[...shape.points,shape.points[0]],true);
          g.font='14px "Microsoft YaHei UI", sans-serif';
          const w=g.measureText(shape.measure).width+18;
          const shift=Math.hypot(u-x,v-y)<w+25?-40:-14;
          const left=Math.max(2,Math.min(r.width-w-2,(x+u-w)/2)),top=Math.max(3,Math.min(r.height-30,(y+v)/2+shift));
          g.fillStyle="#18232deb";g.fillRect(left,top,w,27);g.fillStyle="#eff7ff";
          g.fillText(shape.measure,left+9,top+19);
        }
        dot(g,u,v);
      }
      dot(g,x,y);
    }
    function paintLine(g,points,closed=false){
      if(!points.length)return;
      g.beginPath();
      for(const [x,y] of points)g.lineTo(x,y);
      if(closed){g.fillStyle="#52caff38";g.fill("evenodd");}
      for(const [color,width] of [["#133749",4.5],["#6fe4ff",2.4]]){
        g.strokeStyle=color;g.lineWidth=width;g.stroke();
      }
    }
    function dot(g,x,y,r=4){
      g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle="#ecfdff";g.fill();
      g.strokeStyle="#165577";g.lineWidth=1.8;g.stroke();
    }
    function bitmap(w,h){
      const density=Math.min(window.devicePixelRatio||1,2048/Math.max(w,h));
      canvas.width=Math.max(1,Math.ceil(w*density));canvas.height=Math.max(1,Math.ceil(h*density));
      canvas.style.width=w+"px";canvas.style.height=h+"px";
      const g=canvas.getContext("2d");
      g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.lineJoin=g.lineCap="round";
      return g;
    }
    // Cache only a bounded raster. Moving the cursor changes its CSS translation.
    function stamp(data,scale){
      const coords=new Map(), loose=new Set();
      let dx=0,dy=0;
      for(const e of data.entities)if(e.type==="node"){
        const x=(e.loc[0]-data.anchor[0])*cosine(data.anchor[1])*scale;
        const y=(data.anchor[1]-e.loc[1])*scale;
        dx=Math.max(dx,Math.abs(x));dy=Math.max(dy,Math.abs(y));
        coords.set(e.id,[x,y]);loose.add(e.id);
      }
      dx=Math.ceil(dx)+9;dy=Math.ceil(dy)+9;
      const g=bitmap(dx*2,dy*2);g.translate(dx,dy);
      for(const e of data.entities)if(e.type==="way"){
        const pts=e.nodes.map(n=>{loose.delete(n);return coords.get(n);});
        paintLine(g,pts,e.nodes.length>3&&e.nodes[0]===e.nodes.at(-1));
      }
      for(const n of loose)dot(g,...coords.get(n));
      g.strokeStyle="#fdca55";g.lineWidth=2;g.beginPath();
      g.moveTo(-6,0);g.lineTo(6,0);g.moveTo(0,-6);g.lineTo(0,6);g.stroke();
      return {dx,dy,scale};
    }
    function draw(){
      frame=0;
      if(!active || !surface())return;
      const r=viewport();
      if(!r.width||!r.height)return;
      const hover=pointer?locationAt(pointer,r):null;
      if(active.tool==="templates"){
        const loc=hover?.loc||context.projection.invert([r.width/2,r.height/2]);
        const [x,y]=project(loc);
        const scale=Math.abs(project([loc[0]+.001,loc[1]])[0]-x)*1000/cosine(loc[1]);
        if(!(scale>0))return;
        if(!active.cache||Math.abs(scale/active.cache.scale-1)>.001)
          active.cache=stamp(active.data,scale);
        canvas.style.transform="translate3d("+(r.left+(x-active.cache.dx)*r.sx)+"px,"+(r.top+(y-active.cache.dy)*r.sy)+"px,0) scale("+r.sx+","+r.sy+")";
        return;
      }
      const g=bitmap(r.width,r.height);
      canvas.style.transform="translate("+r.left+"px,"+r.top+"px) scale("+r.sx+","+r.sy+")";
      if(active.tool==="area")return drawArea(g,hover,r);
      if(active.pairs)return drawPairs(g);
      if(active.quick)return drawQuick(g,hover,r);
      const controls=active.controls.slice();
      let fit=active.fit;
      if(active.chain&&!fit&&controls.length>=4){
        try{fit=chainFit(controls,active.opts,true);}catch{}
      }
      if(hover && !active.fromSelection && (active.chain||active.opts.kind!=="arc"||controls.length<3)){
        const next=chainPoint(hover,pointer.free,pointer.forceArc);
        controls.push(next);
        if(next.snapped){
          const [x,y]=project(next.loc);
          dot(g,x,y,8);
          g.fillStyle="#1b3446";g.fillRect(x+10,y-12,46,24);
          g.font='13px "Microsoft YaHei UI",sans-serif';g.fillStyle="#fff";
          g.fillText(next.line?"直线":"相切",x+19,y+5);
        }
        try{fit=active.chain&&controls.length>=3?chainFit(controls,active.opts,true)||fit:fitCurve(controls,active.opts);}catch{}
      }
      const pts=controls.map(p=>project(p.loc));
      g.setLineDash([5,4]);g.strokeStyle="#b37214";g.lineWidth=2;g.beginPath();
      for(const [x,y] of pts)g.lineTo(x,y);
      g.stroke();g.setLineDash([]);
      if(active.fit && fit!==active.fit)paintLine(g,active.fit.locs.map(project));
      if(fit){
        if(active.fit && fit!==active.fit)g.globalAlpha=.48;
        paintLine(g,fit.locs.map(project));
        g.globalAlpha=1;
      }
      // Keep the first and last handles visible even at low zoom.
      let last=null;
      pts.forEach(([x,y],i)=>{
        if(i===0||i===pts.length-1||!last||Math.hypot(x-last[0],y-last[1])>=10){
          dot(g,x,y,i===0||i===pts.length-1?4:2.8);last=[x,y];
        }
      });
    }
    function setQuickRadiusFromCursor(hover, result, r) {
      if (!hover || !active.controls.length) return;
      const input = active.radiusInput;
      input.hidden = false;
      if (active.radiusEditing) return;
      const at = result?.segment?.end ? active.quickFrame.toLoc(result.segment.end) : hover.loc;
      const [x, y] = project(at);
      input.style.left = Math.max(r.left + 5, Math.min(r.left + r.width * r.sx - 98, r.left + x * r.sx + 14)) + "px";
      input.style.top = Math.max(r.top + 5, Math.min(r.top + r.height * r.sy - 34, r.top + y * r.sy + 12)) + "px";
      const value = result?.radius ? String(Number(result.radius.toFixed(2))) : "";
      const focused = document.activeElement === input;
      const replaceSuggestion = focused && input.selectionStart === 0 && input.selectionEnd === input.value.length;
      if (input.value !== value) input.value = value;
      if (result?.radius && (!active.radiusFocused || !focused)) {
        if (!focused && document.activeElement?.matches("input, textarea, select, iframe, [contenteditable=true]")) return;
        active.radiusFocused = true;
        input.focus({ preventScroll: true });
        input.select();
      } else if (replaceSuggestion) {
        input.select();
      }
    }

    function openQuickRadius() {
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.maxLength = 32;
      input.hidden = true;
      input.placeholder = "自动";
      input.title = "当前半径；空格后可输入下一段半径";
      input.setAttribute("aria-label", "快捷绘制半径（米）");
      input.style.cssText = "position:fixed;z-index:501;width:90px;height:28px;box-sizing:border-box;" +
        "padding:3px 7px;border:1px solid #4e768b;border-radius:4px;background:#f4fbff;color:#132a36;" +
        "font:13px system-ui,sans-serif;box-shadow:0 2px 8px #0003";
      active.radiusInput = input;
      input.addEventListener("pointerdown", event => event.stopPropagation());
      input.addEventListener("input", () => {
        active.radiusEditing = true;
        const value = ogfQuickDraw.radiusEntry(input.value);
        input.setAttribute("aria-invalid", String(!value));
        input.style.borderColor = value ? "#4e768b" : "#b73938";
        active.radiusEntry = value;
        active.quickPreview = null;
        schedule();
      });
      input.addEventListener("keydown", event => {
        event.stopPropagation();
        if (isDraftUndo(event)) {
          event.preventDefault();
          undoQuick();
        } else if (event.key === "Escape") {
          event.preventDefault();
          stop();
        } else if (event.key === "Enter") {
          event.preventDefault();
          try { finish(); } catch (error) { notify("notice", error.message); }
        }
      });
      document.body.append(input);
    }

    function quickPoses(node) {
      const graph = context.graph();
      const poses = [];
      const add = (edge, way, slide) => {
        const tags = way.tags || {};
        const road = !!tags.highway;
        const flow = road ? flowSign(way) : 0;
        for (const pose of ogfQuickDraw.linePoses(edge, active.quickFrame, node.point, flow, road, slide)) {
          const same = poses.findIndex(existing => Math.cos(existing.angle - pose.angle) > 0.999999);
          if (same < 0) poses.push(pose);
          else if (pose.flow > poses[same].flow) poses[same] = pose;
        }
      };
      if (node.edge) {
        const way = graph.hasEntity(node.edge.way);
        if (way) add(node.edge, way, true);
        return poses;
      }
      const entity = node.id && graph.hasEntity(node.id);
      if (!entity || !graph.parentWays) return poses;
      for (const way of graph.parentWays(entity)) {
        if (way.geometry?.(graph) === "area" || way.tags?.area === "yes") continue;
        for (let i = 1; i < way.nodes.length && poses.length < 8; i++) {
          const nodes = [way.nodes[i - 1], way.nodes[i]];
          if (!nodes.includes(node.id)) continue;
          const locs = nodes.map(id => graph.hasEntity(id)?.loc);
          if (locs.every(Boolean)) add({ nodes, locs }, way, false);
        }
        if (poses.length >= 8) break;
      }
      return poses;
    }

    function previewQuick(hover, r, free) {
      if (!hover || !active.quickFrame) return null;
      const point = active.quickFrame.toPoint(hover.loc);
      const previous = active.pieces.at(-1);
      const entry = active.radiusEntry;
      const prior = active.quickPreview;
      const contact = hover.id || hover.edge?.nodes.join(",");
      if (prior && prior.contact === contact && prior.free === free &&
          ogfQuickDraw.distance(prior.raw, point) < 1e-6) return prior;
      const [x] = project(hover.loc);
      const [m] = project(active.quickFrame.toLoc({ x: point.x + 1, y: point.y }));
      const pixelsPerMetre = Math.max(1e-6, Math.abs(x - m) * r.sx);
      const origin = active.controls[0];
      const starts = previous ? [previous.end] : active.quickStarts;
      const target = { ...hover, point };
      const ends = quickPoses(target);
      const result = ogfQuickDraw.solve({
        start: previous?.end || origin.point,
        starts,
        target: point,
        ends,
        settings: active.opts.quick,
        lock: entry?.lock,
        previous: hasQuickContact(active.controls.at(-1)) ? null : previous,
        prior: prior?.free === free && prior.contact === contact ? prior : null,
        pixelsPerMetre,
        snapping: !free,
        anchored: hasQuickContact(hover),
      });
      const segment = result.segment;
      const startContact = !previous && segment && ogfQuickDraw.resolvedContact(origin,
        segment.pieces[0].start, starts, active.quickFrame);
      const endContact = segment && ogfQuickDraw.resolvedContact(target,
        segment.end, starts.length ? ends : [], active.quickFrame);
      return active.quickPreview = { ...result, contact, free, startContact, endContact };
    }

    const hasQuickContact = point => Boolean(point?.id || point?.edge);

    function quickFit(pieces, controls, tolerance) {
      const path = ogfQuickDraw.samplePieces(pieces, tolerance, maxNodes);
      const references = new Map();
      for (const contact of controls.filter(hasQuickContact)) {
        const endpoint = contact.pieceIndex === 0 ? pieces[0]?.start : pieces[contact.pieceIndex - 1]?.end;
        if (!endpoint || ogfQuickDraw.distance(endpoint, contact.point) > 0.0005)
          fail("无法保留已吸附的接点。");
        references.set(endpoint, contact);
      }
      const refs = [];
      const locs = path.map(point => {
        const match = references.get(point);
        refs.push(match);
        const loc = match?.loc || active.quickFrame.toLoc(point);
        if (!valid(loc)) fail("曲线超出地图范围。");
        return loc;
      });
      const arc = pieces.findLast(piece =>
        piece.start.curvature !== 0 && piece.start.curvature === piece.end.curvature);
      return { locs, refs, radius: arc ? Number((1 / Math.abs(arc.end.curvature)).toFixed(2)) : null };
    }

    function resetQuickRadius(next = null) {
      const input = active.radiusInput;
      active.radiusEntry = { lock: next, next: null };
      active.radiusEditing = next !== null;
      active.radiusFocused = next !== null;
      input.value = next === null ? "" : String(next);
      input.setAttribute("aria-invalid", "false");
      input.style.borderColor = "#4e768b";
      if (next === null) input.blur();
      else {
        input.focus({ preventScroll: true });
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }

    function placeQuick(hover, r, free) {
      if (!active.controls.length) {
        active.quickFrame = ogfQuickDraw.metreFrame(hover.loc);
        const start = { ...hover, point: active.quickFrame.toPoint(hover.loc), pieceIndex: 0 };
        active.controls.push(start);
        active.quickStarts = quickPoses(start);
      } else {
        if (!active.radiusEntry) fail("请输入有效半径。");
        const { segment, startContact, endContact } = previewQuick(hover, r, free) || {};
        if (!segment) return;
        const previous = active.pieces.at(-1);
        const start = active.pieces.length - Number(!!segment.previous);
        const pieces = active.pieces.slice(0, start);
        if (segment.previous) pieces.push(segment.previous);
        pieces.push(...segment.pieces);
        if (!previous && hasQuickContact(active.controls[0]) && !startContact)
          fail("当前线形无法沿起点的线路方向引出，请调整落点或半径。");
        if (hasQuickContact(hover) && !endContact)
          fail("当前线形无法沿目标方向接入。请移动接点、切换圆弧方向或调整半径。");
        const anchor = endContact ? { ...endContact, pieceIndex: pieces.length } : { point: segment.end };
        const controls = [...active.controls, anchor];
        const previousOrigin = !previous && startContact ? controls[0] : null;
        if (previousOrigin) controls[0] = { ...startContact, pieceIndex: 0 };
        const fit = quickFit(pieces, controls, active.opts.tolerance);
        active.quickHistory.push({ start, previous: segment.previous ? previous : null, previousOrigin });
        active.pieces = pieces;
        active.controls = controls;
        active.fit = fit;
        resetQuickRadius(active.radiusEntry.next);
      }
      active.quickPreview = null;
      active.error = "";
      schedule();
      send("curve");
    }

    function isDraftUndo(event) {
      return (event.ctrlKey || event.metaKey) && !event.shiftKey &&
        !event.altKey && event.key.toLowerCase() === "z";
    }

    function undoQuick() {
      if (!active.controls.length) return;
      const change = active.quickHistory.pop();
      if (change) {
        active.pieces.length = change.start;
        if (change.previous) active.pieces.push(change.previous);
        if (change.previousOrigin) active.controls[0] = change.previousOrigin;
      }
      active.controls.pop();
      active.fit = active.pieces.length ? quickFit(active.pieces, active.controls, active.opts.tolerance) : null;
      if (!active.controls.length) {
        active.quickFrame = null;
        active.radiusInput.hidden = true;
      }
      resetQuickRadius();
      active.quickPreview = null;
      schedule();
      send("curve");
    }

    function drawQuick(g, hover, r) {
      const { quickFrame, fit, opts, radiusEntry } = active;
      const result = hover && quickFrame ? previewQuick(hover, r, pointer.free) : null;
      const segment = result?.segment;
      if (fit && !segment?.previous) paintLine(g, fit.locs.map(project));
      if (quickFrame) active.controls.forEach(({ point }, index) => {
        const anchor = index === 0 && result?.startContact ? result.startContact.point : point;
        dot(g, ...project(quickFrame.toLoc(anchor)), 3);
      });
      if (!hover) return;
      if (!quickFrame) {
        dot(g, ...project(hover.loc), hasQuickContact(hover) ? 6 : 4);
        return;
      }
      if (segment) {
        const screen = p => project(quickFrame.toLoc(p));
        const first = quickFrame.toPoint(context.projection.invert([0, 0]));
        const last = quickFrame.toPoint(context.projection.invert([r.width, r.height]));
        const view = { x: Math.min(first.x, last.x), y: Math.min(first.y, last.y),
          w: Math.abs(first.x - last.x), h: Math.abs(first.y - last.y) };
        g.save();
        g.strokeStyle = "rgba(49, 137, 232, .64)";
        g.lineWidth = 2;
        for (const preview of ogfQuickDraw.continuations(segment, opts.quick, radiusEntry?.next ?? null, view)) {
          g.beginPath();
          for (const point of preview) g.lineTo(...screen(point));
          g.stroke();
        }
        g.restore();
        // If the solver trimmed the last tangent or arc, replace the old tail
        // in the preview, just as it will be replaced on click.
        const pieces = segment.previous ?
          [...active.pieces.slice(0, -1), segment.previous, ...segment.pieces] : segment.pieces;
        try {
          paintLine(g, ogfQuickDraw.samplePieces(pieces, opts.tolerance, maxNodes).map(screen));
        } catch (error) {
          // The commit path reports the node-limit error without changing iD.
        }
        dot(g, ...screen(segment.end), 4);
        const missed = hasQuickContact(hover) && !result.endContact;
        const warning = result.radius !== null && result.radius < opts.quick.radius - 0.001;
        active.radiusInput.title = missed ? "当前线形无法接到吸附点" :
          warning ? "低于最小半径，仍可绘制" : "当前半径；空格后可输入下一段半径";
        if (result.endContact) dot(g, ...project(result.endContact.loc), 6);
        if (!active.radiusEditing) active.radiusInput.style.borderColor = warning ? "#be8d22" : "#4e768b";
      }
      setQuickRadiusFromCursor(hover, result, r);
    }

    function schedule(){if(active&&!frame)frame=window.requestAnimationFrame(draw);}
    // A replacement keeps the way and every original node ID. Tagged nodes,
    // junctions, relation members and repeated vertices are fixed anchors.
    function lockedNodes(g,w){
      const repeated=new Set(),seen=new Set();
      for(const key of w.nodes){if(seen.has(key))repeated.add(key);seen.add(key);}
      if(!g.parentWays||!g.parentRelations)fail("无法检查节点连接。");
      return w.nodes.map((key,i)=>i===0||i===w.nodes.length-1||repeated.has(key)||
        Object.keys(g.hasEntity(key).tags||{}).length>0||
        g.parentWays(g.hasEntity(key)).some(v=>v.id!==w.id)||
        g.parentRelations(g.hasEntity(key)).length>0);
    }
    function replacementFit(){
      const {source,controls,opts}=active;
      const locked=lockedNodes(context.graph(),source.way);
      const locs=[controls[0].loc], refs=[controls[0].id];
      let start=0,radius=null;
      for(let i=1;i<controls.length;i++){
        if(!locked[i]||opts.kind==="arc"&&i<controls.length-1)continue;
        const segment=controls.slice(start,i+1);
        const part=segment.length===2?{locs:segment.map(c=>c.loc),refs:segment.map(c=>c.id)}:
          fitCurve(segment,opts);
        if(part.radius!=null)radius=radius==null?part.radius:Math.min(radius,part.radius);
        locs.push(...part.locs.slice(1));refs.push(...part.refs.slice(1));
        start=i;
        if(locs.length>2000)fail("节点过多，请降低精度。");
      }
      const reused=refs.filter(Boolean);
      if(reused.some((key,i)=>key!==source.way.nodes[i])||reused.length!==source.way.nodes.length)fail("请调整半径或控制点。");
      if(locs.length===controls.length&&locs.every((p,i)=>p.every((v,k)=>v===controls[i].loc[k])))
        fail("没有可调整的弯道。");
      return {locs,refs,locked,radius};
    }
    function replaceWay(){
      const {source,fit}=active, g=context.graph(), w=source.way;
      const selected=context.selectedIDs();
      if(selected.length!==1||selected[0]!==w.id||g.hasEntity(w.id)!==w||
        source.nodes.some(n=>g.hasEntity(n.id)!==n)||
        lockedNodes(g,w).some((flag,i)=>flag!==fit.locked[i]))fail("原线已变化，请重新点选。");
      const changes=[];
      const ids=fit.locs.map((loc,i)=>{
        const key=fit.refs[i];
        if(!key){
          const fresh=new id.osmNode({loc});
          changes.push(fresh);return fresh.id;
        }
        const node=g.hasEntity(key);
        if(node.loc[0]!==loc[0]||node.loc[1]!==loc[1])changes.push(node.move(loc));
        return key;
      });
      insert([...changes,w.update({nodes:ids})],"替换为曲线");
      stop();
      notify("notice","已替换原线 · "+ids.length+" 个节点");
    }
    function refresh(){
      active.fit=null;active.error="";
      if(active.controls.length>=3){
        try{active.fit=active.source&&active.opts.replace?replacementFit():active.chain?chainFit(active.controls,active.opts):fitCurve(active.controls,active.opts);}
        catch(e){active.error=e.message;}
      }
      pointer=null;schedule();send("curve");
    }
    function settings(p){
      return {kind:p.kind==="quick"?"quick":p.kind==="arc"?"arc":"spiral",quick:ogfQuickDraw.options(p),radius:Math.max(1,Math.min(100000,+p.radius||100)),
        tolerance:p.tolerance==="sparse"?"sparse":+p.tolerance>0?clamp(+p.tolerance,.01,5):ogfQuickDraw.defaultTolerance,
        preset:p.preset,replace:!!p.replace};
    }
    function startManualCurve(opts, chain) {
      if (opts.kind === "quick") {
        begin({tool:"curve",quick:true,controls:[],opts,pieces:[],quickHistory:[],radiusEntry:{lock:null,next:null}});
        openQuickRadius();
        send("curve");
      } else {
        begin({tool:"curve",controls:[],opts,chain});
        refresh();
      }
    }
    function finish(){
      editable();
      if(!active.fit)fail(active.error||(active.quick?"请先绘制至少一段线。":"请先设置至少三个控制点。"));
      if(active.quick&&!active.radiusEntry)fail("请输入有效半径。");
      if(active.source&&active.opts.replace)return replaceWay();
      const {controls,fit,opts}=active, nodes=[], contacts=[], midpoints=new Map();
      const ids=fit.locs.map((loc,i)=>{
        const end=active.quick?fit.refs[i]:
          i===0?controls[0]:i===fit.locs.length-1?controls.at(-1):active.chain&&fit.refs[i]?{id:fit.refs[i],loc}:null;
        if(end?.id){
          const old=context.graph().hasEntity(end.id);
          if(!old||old.loc[0]!==loc[0]||old.loc[1]!==loc[1])fail("端点已变化，请重新绘制。");
          return end.id;
        }
        if(end?.edge){
          const key=ogfQuickDraw.midpointKey(end.edge);
          if(midpoints.has(key))return midpoints.get(key).id;
          const node=new id.osmNode({loc});
          midpoints.set(key,node);
          contacts.push({edge:end.edge,node});
          return node.id;
        }
        const n=new id.osmNode({loc});nodes.push(n);return n.id;
      });
      const tags=curveTags(opts.preset);
      const way=new id.osmWay({nodes:ids,tags});
      const connectedWays=contacts.length?ogfQuickDraw.midpointWays(context.graph(),contacts,maxNodes):[];
      const { chain, fromSelection, quick } = active;
      insert([...nodes,...midpoints.values(),...connectedWays,way],quick?"快捷绘制":"绘制曲线");
      stop();
      try{const mode=id.modeSelect(context,[way.id]);mode.newFeature?.(true);context.enter(mode);}catch{}
      if (!fromSelection) startManualCurve(opts, chain);
      notify("notice","曲线已加入 iD · "+ids.length+" 个节点");
    }
    function accept({tool,op,payload:p}){
      if(tool==="merge")return mergeCommand(op,p);
      if(tool==="area"&&op==="roads")return roads(p.grade);
      if(tool==="curve"&&(op==="pair"||active?.pairs&&!["get","stop","selection","start"].includes(op)))return pairAction(op,p);
      if(op==="auto"){auto=!!p;return state("templates");}
      if(op==="capture")return capture(context.graph(),context.selectedIDs());
      if(op==="get")return state(tool);
      if(op==="stop"){if(active?.tool===tool)stop();return state(tool);}
      if(tool==="area"){
        if(op==="start")begin({tool,opts:areaOptions(p),filled:new Map(),controls:[],placed:0});
        else if(active?.tool===tool){
          if(op==="undo")active.controls=[];
          if(op==="options"){
            const next=areaOptions(p);
            if(next.shape!==active.opts.shape||next.strip!==active.opts.strip)active.controls=[];
            active.opts=next;
          }
        }
        schedule();send(tool);return state(tool);
      }
      if(tool==="templates" && op==="place"){
        begin({tool,data:p.data,key:p.key,name:p.name,placed:0});
        send(tool);
      }else if(tool==="curve" && (op==="start"||op==="selection")){
        const opts=settings(p);
        if (op === "start") {
          startManualCurve(opts, opts.kind === "arc" && p.continuous !== false);
          return state(tool);
        }
        if(opts.kind==="quick")fail("快捷绘制请在地图上取点。");
        const ids=context.selectedIDs(),g=context.graph(),w=g.hasEntity(ids[0]);
        if(ids.length!==1||w?.type!=="way"||w.nodes.length<3||w.nodes[0]===w.nodes.at(-1))fail("请选中一条至少有三个节点的开放线。");
        if(opts.kind==="arc"&&w.nodes.length!==3)fail("圆弧模式需要正好三个节点。");
        const nodes=w.nodes.map(key=>g.hasEntity(key)||fail("原线未完整加载。"));
        const controls=nodes.map(node=>({loc:node.loc,id:node.id}));
        begin({tool,controls,opts,source:{way:w,nodes},fromSelection:true});
        refresh();
      }else if(tool==="curve"&&active?.tool===tool){
        if(active.quick){
          if(op==="options"){
            const opts=settings(p);
            const fit=active.pieces.length?quickFit(active.pieces,active.controls,opts.tolerance):null;
            active.opts=opts;
            active.fit=fit;
            active.quickPreview=null;
            schedule();
            send(tool);
          }
          if(op==="undo")undoQuick();
          if(op==="finish")finish();
          return state(tool);
        }
        if(op==="options")active.opts=settings(p);
        if(op==="straight"&&active.chain&&active.fit)active.line=!active.line;
        if(op==="undo"&&!active.source){active.controls.pop();active.line=false;}
        if(op==="finish")finish();else refresh();
      }
      return state(tool);
    }

    function pairAction(op,p){
      if(op==="pair"){
        editable();
        const opts=settings(p),pair=pairPreview(opts);
        // Prefer a different quadrant if the first handle is occupied.
        const occupied=q=>active?.pairs?.some(p=>p.fit&&norm(minus(project(p.fit.mid),project(q.mid)))<1);
        const preferred=pair.index;
        for(let i=0;i<pair.options.length;i++){
          pair.index=(preferred+i)%pair.options.length;
          try{pair.fit=arcFit(pair,opts.tolerance);}catch{pair.fit=null;continue;}
          if(!occupied(pair.fit))break;
        }
        if(!pair.fit)fail("无有效圆弧，请调整线段。");
        if(occupied(pair.fit)){
          const o=pair.options[pair.index],start=o.radius;
          for(const factor of [1.3,.7,1.6,.4,2,.2]){
            resolveRadius(pair,start*factor);
            pair.fit=arcFit(pair,opts.tolerance);
            if(!occupied(pair.fit))break;
          }
          if(occupied(pair.fit))fail("此方向已存在圆弧。");
        }
        if(!active?.pairs)begin({tool:"curve",pairs:[],opts,index:0});
        active.index=active.pairs.push(pair)-1;
      }else if(op==="finish"){commitPairs();return state("curve");}
      else if(op==="undo"||op==="remove"){
        active.pairs.splice(active.index,1);
        if(!active.pairs.length){stop();return state("curve");}
        active.index=Math.min(active.index,active.pairs.length-1);
      }else if(op==="focusPair"){
        if(active.pairs[p.index])active.index=p.index;
      }else if(op==="options")active.opts=settings(p);
      else{
        const pair=active.pairs[active.index],o=pair.options[pair.index];
        if(op==="side"){
          pair.index=(pair.index+1)%pair.options.length;
          resolveRadius(pair,o.radius);
        }
        if(op==="loop"){
          pair.loop=!pair.loop;
          if(pair.groups.length===2)pair.index=1-pair.index;
          resolveRadius(pair,o.radius);
        }
        if(op==="sizePair"&&Number.isFinite(p.radius))resolveRadius(pair,p.radius);
      }
      updatePairs();return state("curve");
    }
    let drag=null,suppressClick=false;
    function handleAt(e){
      const r=viewport();
      const candidates=active.pairs.map((p,i)=>{
        if(!p.fit)return {i,d:Infinity};
        const [x,y]=project(p.fit.mid);
        return {i,d:Math.hypot(e.clientX-r.left-x*r.sx,e.clientY-r.top-y*r.sy)};
      }).filter(c=>c.d<14);
      candidates.sort((a,b)=>a.d-b.d||Number(b.i===active.index)-Number(a.i===active.index));
      return candidates[0]?.i;
    }
    function handleEvent(e){
      if(e.type==="pointerdown"){
        suppressClick=false;
        const i=handleAt(e);
        if(i===undefined)return;
        active.index=i;
        const pair=active.pairs[i],o=pair.options[pair.index];
        drag={pair,o,pointer:e.pointerId,start:o.xy(locationAt({x:e.clientX,y:e.clientY},viewport()).loc),radius:o.radius};
        suppressClick=true;
        try{surface().setPointerCapture(e.pointerId);}catch{}
        send("curve");schedule();
      }
      if(suppressClick||drag)block(e);
      if(e.type==="pointerup"||e.type==="pointercancel")drag=null;
      if(e.type==="click")suppressClick=false;
    }
    window.addEventListener("pointermove",e=>{
      if(!drag||!active?.pairs||drag.pointer!==e.pointerId)return;
      block(e);
      const {o,pair,start,radius}=drag;
      const delta=minus(o.xy(locationAt({x:e.clientX,y:e.clientY},viewport()).loc),start);
      const initial=plus(o.origin,o.axis,radius*(o.ratio+(pair.loop?2:0)));
      resolveRadius(pair,radius,plus(initial,delta));
      try{pair.fit=arcFit(pair,active.opts.tolerance);active.error=active.pairs.some(p=>!p.fit)?"请调整半径。":"";}
      catch(err){pair.fit=null;active.error=err.message;}
      schedule();
      if(!active.pending){
        const a=active;a.pending=true;
        window.requestAnimationFrame(()=>{a.pending=false;if(a===active)send("curve");});
      }
    },true);
    window.addEventListener("pointercancel",()=>{drag=null;suppressClick=false;},true);
    function mapEvent(e){
      if(!active||!e.isTrusted||space)return false;
      const path=e.composedPath(),s=surface();
      return path.includes(s)||path.includes(s?.closest?.(".supersurface"));
    }
    const block=e=>{e.stopImmediatePropagation();e.preventDefault();};
    window.addEventListener("mousemove",e=>{
      if(!mapEvent(e)){
        if(pointer&&active?.tool!=="templates"){pointer=null;schedule();}
        return;
      }
      if(active.pairs)return;
      pointer=cursor(e);schedule();
    },true);
    for(const type of ["pointerdown","mousedown","mouseup","pointerup","dblclick","click"]){
      window.addEventListener(type,e=>{
        if(active?.pairs&&e.isTrusted&&!space&&e.button===0){
          if(drag||mapEvent(e))handleEvent(e);
          return;
        }
        if(e.button!==0||!mapEvent(e))return;
        block(e);
        if(type==="pointerdown"||type==="mousedown"){
          // The editor and its floating tools live in different documents.
          // Return keyboard focus even when cancelling native map selection.
          if(document.activeElement && document.activeElement!==document.body && document.activeElement!==active.radiusInput){
            document.activeElement.blur?.();
            window.focus?.();
          }
          down=[e.clientX,e.clientY];
        }
        if(type!=="click")return;
        const start=down;down=null;
        if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5||e.detail>1)return;
        try{
          editable();
          const point=cursor(e),p=locationAt(point,viewport());
          if(!valid(p.loc))return;
          if(active.tool==="area"){areaClick(p);return;}
          if(active.quick){pointer=point;placeQuick(p,viewport(),point.free);return;}
          if(active.tool==="templates"){
            insert(materialize(active.data,p.loc),"放置模板 · "+active.name);
            active.placed++;pointer=point;send("templates");schedule();
          } else {
            if(active.fromSelection)fail("正在预览所选线，重新绘制可手动取点。");
            if(!active.chain&&active.opts.kind==="arc"&&active.controls.length>=3)fail("圆弧已取三点，按 Enter 确认。");
            const last=active.controls.at(-1);
            if(last&&Math.hypot(...project(last.loc).map((v,i)=>v-project(p.loc)[i]))<1)return;
            const next=chainPoint(p,e.altKey,e.shiftKey);
            if(active.chain&&active.controls.length>=3)chainFit([...active.controls,next],active.opts,true);
            active.controls.push(next);active.line=false;refresh();
          }
        }catch(err){notify("notice",err.message);}
      },true);
    }
    window.addEventListener("keydown",e=>{
      if(!active||!e.isTrusted||e.altKey||
        e.target?.closest?.("input,textarea,select,[contenteditable=true],button"))return;
      if(e.ctrlKey||e.metaKey){
        if(active.quick&&isDraftUndo(e)){
          block(e);
          undoQuick();
        }
        return;
      }
      if(e.key===" "){block(e);space=true;pointer=null;schedule();return;}
      if(e.key==="Escape"){block(e);stop();return;}
      if(active.tool==="area"&&e.key==="Backspace"){block(e);accept({tool:"area",op:"undo"});return;}
      if(active.tool==="curve" && ["Enter","Backspace"].includes(e.key)){
        block(e);
        try{accept({tool:"curve",op:e.key==="Enter"?"finish":"undo"});}
        catch(err){notify("notice",err.message);}
      }
    },true);
    window.addEventListener("keyup",e=>{if(e.key===" ")space=false;},true);
    window.addEventListener("blur",()=>{space=false;down=null;drag=null;suppressClick=false;});
    context.on?.("enter.ogf-draft",mode=>{
      if(active&&mode?.id&&!["browse","select"].includes(mode.id))stop();
    });
    context.map().on("move.ogf-draft",()=>{schedule();refreshBlocks();});
    context.history?.()?.on?.("change.ogf-blocks",refreshBlocks);
    context.map().on("drawn.ogf-draft",()=>{schedule();if(active?.opts?.shape==="fill"&&active.opts.graph!==context.graph())refreshBlocks();});
    window.addEventListener("resize",schedule);
    window.addEventListener("scroll",schedule,true);
    return {accept};
  }

  function attach(id, context) {
    if (typeof context.graph !== "function" || typeof context.perform !== "function" || typeof id.osmNode !== "function" || typeof id.osmWay !== "function" || typeof id.actionChangeTags !== "function" || typeof id.actionReverse !== "function") {
      console.warn("OGF Better iD：当前 iD 版本缺少预期接口（graph/perform/osmNode/osmWay/actionChangeTags/actionReverse），已跳过接入。");
      return;
    }
    let session;
    let plan;
    let lastRevision = -1;
    let group;
    function notify(event, value) {
      window.postMessage({ bridge: bridgeName, from: "editor", event, value }, location.origin);
    }
    const basemap = attachBasemap(context, notify);
    const road = attachRoadWidth(context, notify);
    const drafting = drawingTools(id, context, notify, snapshot);
    function snapshot(entityId, token) {
      const graph = context.graph();
      const entity = graph.hasEntity(entityId);
      if (!entity) throw new Error("\u6240\u9009\u8981\u7D20\u5DF2\u79FB\u9664\u3002");
      const dependencies = /* @__PURE__ */ new Set([entity]);
      function loadWay(way) {
        if (way.type !== "way" || !way.nodes || way.nodes.length < 2 || way.nodes.length > maxNodes) {
          throw new Error("\u8BF7\u9009\u62E9\u6709\u6548\u7684\u7EBF\u6216\u9762\u3002");
        }
        dependencies.add(way);
        return way.nodes.map((nodeId) => {
          const node = graph.hasEntity(nodeId);
          if (!node || !isPoint(node.loc)) throw new Error("\u8981\u7D20\u7684\u8282\u70B9\u5C1A\u672A\u5B8C\u6574\u52A0\u8F7D\u3002");
          dependencies.add(node);
          return [...node.loc];
        });
      }
      let shape;
      if (entity.type === "way") {
        const path = loadWay(entity);
        const closed = entity.nodes[0] === entity.nodes.at(-1);
        if (!validPath(path, closed)) throw new Error("\u6240\u9009\u8981\u7D20\u7684\u8FB9\u754C\u6216\u8282\u70B9\u65E0\u6548\u3002");
        shape = !closed ? { kind: "line", path } : entity.geometry(graph) === "area" ? { kind: "area", polygons: [[path]] } : { kind: "loop", paths: [path] };
      } else if (entity.type === "relation" && entity.multipolygon && entity.geometry(graph) === "area") {
        const members = entity.members.filter((member) => !member.role || member.role === "outer" || member.role === "inner");
        for (const member of members) {
          const way = graph.hasEntity(member.id);
          if (!way) throw new Error("\u591A\u8FB9\u5F62\u8FB9\u754C\u5C1A\u672A\u5B8C\u6574\u52A0\u8F7D\u3002");
          loadWay(way);
        }
        const outers = id.osmJoinWays(members.filter((member) => member.role !== "inner"), graph);
        const inners = id.osmJoinWays(members.filter((member) => member.role === "inner"), graph);
        if (!outers.length || [...outers, ...inners].some((ring) => ring.nodes.length < 4 || ring.nodes[0].id !== ring.nodes.at(-1)?.id)) {
          throw new Error("\u591A\u8FB9\u5F62\u7684\u8FB9\u754C\u672A\u95ED\u5408\u3002");
        }
        const polygons = entity.multipolygon(graph);
        if (polygons.length !== outers.length || polygons.reduce((sum, rings) => sum + rings.length - 1, 0) !== inners.length) {
          throw new Error("\u591A\u8FB9\u5F62\u7684\u5185\u73AF\u672A\u7EC4\u6210\u6709\u6548\u7684\u9762\u3002");
        }
        shape = { kind: "area", polygons };
      } else {
        throw new Error("\u8BF7\u9009\u62E9\u4E00\u6761\u7EBF\u3001\u95ED\u5408\u7EBF\u6216\u4E00\u4E2A\u9762\u3002");
      }
      const road = shape.kind !== "area" && !!entity.tags.highway;
      return { entity, dependencies, shape, road, oneway: entity.tags.oneway, token };
    }
    function resetSession() {
      session = void 0;
      plan = void 0;
      lastRevision = -1;
      drawPreview();
    }
    function requireSession(token) {
      if (!session || session.token !== token) throw new Error("\u9884\u89C8\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u56DE\u5230\u5730\u56FE\u91CD\u65B0\u5F00\u542F\u3002");
      return session;
    }
    function verifySource(source) {
      const graph = context.graph();
      if ([...source.dependencies].some((entity) => {
        const current = graph.hasEntity(entity.id);
        if (current === entity) return false;
        if (!current || current.type !== entity.type) return true;
        const state = (item) => [
          item.loc,
          item.nodes,
          item.members?.map(({ id: id2, type, role }) => [id2, type, role]),
          Object.entries(item.tags).sort(([first], [second]) => first.localeCompare(second))
        ];
        return JSON.stringify(state(current)) !== JSON.stringify(state(entity));
      })) {
        resetSession();
        throw new Error("\u539F\u8981\u7D20\u5DF2\u4FEE\u6539\u6216\u79FB\u9664\uFF0C\u8BF7\u5173\u95ED\u7A97\u53E3\u5E76\u91CD\u65B0\u9009\u62E9\u3002");
      }
    }
    function accept(request) {
      switch (request.action) {
        case "draft": return drafting.accept(request);
        case "open-selection": {
          if (session) throw new Error("\u5E73\u884C\u7EBF\u8BBE\u7F6E\u7A97\u53E3\u5DF2\u6253\u5F00\u3002");
          if (!context.editable() || context.inIntro()) throw new Error("\u8BF7\u5148\u8FDB\u5165\u53EF\u7F16\u8F91\u7684\u5730\u56FE\u7F29\u653E\u7EA7\u522B\u3002");
          const selected = context.selectedIDs();
          if (context.mode()?.id !== "select" || selected.length !== 1) {
            throw new Error("\u8BF7\u7ED3\u675F\u7ED8\u5236\uFF0C\u5E76\u4E14\u53EA\u9009\u4E2D\u4E00\u4E2A\u7EBF\u6216\u9762\u8981\u7D20\u3002");
          }
          session = snapshot(selected[0], crypto.randomUUID());
          const { token, shape, road, oneway } = session;
          return { token, shape, road, oneway };
        }
        case "cancel":
          if (session?.token === request.token) resetSession();
          return;
        case "clear":
          requireSession(request.token);
          if (typeof request.revision !== "number" || request.revision < lastRevision) return;
          lastRevision = request.revision;
          plan = void 0;
          drawPreview();
          return;
        case "preview": {
          const source = requireSession(request.token);
          verifySource(source);
          const { copies, revision, oneway, copyTags, side } = request;
          if (typeof revision !== "number" || !Number.isSafeInteger(revision) || side !== "left" && side !== "right" || !Array.isArray(copies) || copies.length < 1 || copies.length > maxCopies || !copies.every((shape) => isCopyShape(shape, source.shape.kind))) {
            throw new Error("\u9884\u89C8\u5750\u6807\u65E0\u6548\u3002");
          }
          if (revision < lastRevision) return;
          lastRevision = revision;
          const markOneway = source.road && oneway === true;
          plan = {
            copies,
            revision,
            oneway: markOneway,
            copyTags: copyTags === true,
            reverseSource: !isLeftOffset(source.shape, side) && usesRightHandTraffic(markOneway, source.oneway)
          };
          drawPreview();
          return;
        }
        case "commit": {
          let createWay2 = function(path, closed, wayTags) {
            const nodes = (closed ? path.slice(0, -1) : path).map((loc) => new id.osmNode({ loc }));
            const nodeIds = nodes.map((node) => node.id);
            if (closed) nodeIds.push(nodeIds[0]);
            const way = new id.osmWay({ nodes: nodeIds, tags: { ...wayTags } });
            created.push(...nodes, way);
            return way;
          };
          var createWay = createWay2;
          const source = requireSession(request.token);
          verifySource(source);
          if (!plan || request.revision !== plan.revision) throw new Error("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u8BBE\u7F6E\u7684\u9884\u89C8\u3002");
          const mode = context.mode()?.id;
          if (!context.editable() || context.inIntro() || mode !== "select" && mode !== "browse") {
            throw new Error("\u8BF7\u56DE\u5230\u5730\u56FE\u7ED3\u675F\u5F53\u524D\u64CD\u4F5C\uFF0C\u5E76\u4FDD\u6301\u5728\u53EF\u7F16\u8F91\u7F29\u653E\u7EA7\u522B\u3002");
          }
          const tags = plan.copyTags ? { ...source.entity.tags } : {};
          if (!source.road) delete tags.oneway;
          if (plan.oneway && tags.oneway !== "-1") tags.oneway = "yes";
          const created = [];
          const ids = [];
          for (const copy of plan.copies) {
            if (copy.kind !== "area") {
              for (const path of pathsOf(copy)) ids.push(createWay2(path, copy.kind === "loop", tags).id);
            } else if (source.entity.type === "way" && copy.polygons.length === 1 && copy.polygons[0].length === 1) {
              ids.push(createWay2(copy.polygons[0][0], true, plan.copyTags ? tags : { area: "yes" }).id);
            } else {
              const members = copy.polygons.flatMap((polygon) => polygon.map((ring, index) => ({ id: createWay2(ring, true, {}).id, type: "way", role: index === 0 ? "outer" : "inner" })));
              const relation = new id.osmRelation({ members, tags: { ...tags, type: "multipolygon" } });
              created.push(relation);
              ids.push(relation.id);
            }
          }
          const sourceId = source.entity.id;
          const reverseSource = plan.reverseSource ? id.actionReverse(sourceId) : void 0;
          const markSource = plan.oneway && source.oneway !== "yes" && source.oneway !== "-1";
          context.perform((graph) => {
            let updated = reverseSource ? reverseSource(graph) : graph;
            if (markSource) {
              const original = updated.hasEntity(sourceId);
              updated = id.actionChangeTags(sourceId, { ...original.tags, oneway: "yes" })(updated);
            }
            for (const entity of created) updated = updated.replace(entity);
            return updated;
          }, "\u521B\u5EFA\u5E73\u884C\u7EBF");
          resetSession();
          try {
            const next = id.modeSelect(context, ids);
            next.newFeature?.(ids.length === 1);
            context.enter(next);
            context.validator().validate();
          } catch (error) {
            console.warn("OGF \u5E73\u884C\u7EBF\u5DF2\u521B\u5EFA\uFF0CiD \u754C\u9762\u672A\u5207\u6362\u3002", error);
          }
          notify("notice", "\u504F\u79FB\u5DF2\u6DFB\u52A0\u5230 iD\uFF0C\u53EF\u64A4\u9500\u3002");
          return ids;
        }
        default:
          throw new Error("\u672A\u77E5\u7684\u5E73\u884C\u7EBF\u64CD\u4F5C\u3002");
      }
    }
    window.addEventListener("message", (event) => {
      if (event.source !== window || event.origin !== location.origin) return;
      const message = event.data;
      if (message?.bridge !== bridgeName || message.from !== "content" || typeof message.id !== "string" || typeof message.request?.action !== "string") return;
      let result;
      try {
        const action = message.request.action;
        const value = action.indexOf("basemap-") === 0 ? basemap.accept(message.request) : action.indexOf("road-") === 0 ? road.accept(message.request) : accept(message.request);
        result = { ok: true, value };
      } catch (error) {
        result = { ok: false, error: errorMessage(error) };
      }
      notify("response", { id: message.id, result });
    });
    function drawPreview() {
      if (!plan) {
        group?.remove();
        group = void 0;
        return;
      }
      const surface = context.surface().node();
      if (!surface) return;
      if (group?.parentNode !== surface) {
        group?.remove();
        group = svg("g", { class: "ogf-parallel-preview", "pointer-events": "none", "aria-hidden": "true" });
        surface.append(group);
      }
      group.replaceChildren(...plan.copies.flatMap((copyShape) => pathsOf(copyShape).map((line) => {
        const points = line.map((loc) => context.projection(loc));
        const path = points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join("");
        const copy = svg("g", { class: "ogf-parallel-copy" });
        copy.append(
          svg("path", { d: path, fill: "none", stroke: "#112723", "stroke-width": "7", "stroke-linecap": "round" }),
          svg("path", { d: path, fill: "none", stroke: "#50f5c1", "stroke-width": "3", "stroke-linecap": "round", "stroke-dasharray": "8 5" })
        );
        if (copyShape.kind !== "area") {
          if (session?.road && plan.copyTags && session.oneway === "-1") points.reverse();
          copy.append(svg("path", { d: directionArrow(points), fill: "#50f5c1", stroke: "#112723", "stroke-width": "1.5", "stroke-linejoin": "round" }));
        }
        return copy;
      })));
      if (plan.oneway && session) {
        const points = pathsOf(session.shape)[0].map((loc) => context.projection(loc));
        if (plan.reverseSource || session.oneway === "-1") points.reverse();
        group.append(svg("path", { d: directionArrow(points), fill: "#ffd278", stroke: "#112723", "stroke-width": "1.5", "stroke-linejoin": "round" }));
      }
    }
    context.map().on("drawn.ogf-parallel-line", drawPreview);
    notify("ready");
    watchBuildings(context, notify);
  }
  var svgNamespace = "http://www.w3.org/2000/svg";
  var earthRadius = 6371008.8;
  var roadHighways = ["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "service", "track", "road", "motorway_link", "trunk_link", "primary_link", "secondary_link", "tertiary_link"];
  var laneWidthByClass = { motorway: 3.75, trunk: 3.75, primary: 3.5, secondary: 3.5, tertiary: 3.5, unclassified: 3.25, residential: 3.25, living_street: 3, service: 3, track: 3, road: 3.25, motorway_link: 3.75, trunk_link: 3.75, primary_link: 3.5, secondary_link: 3.5, tertiary_link: 3.5 };
  const railwayTypes=new Set(["rail","light_rail","subway","tram","narrow_gauge","funicular","monorail"]);
  var roadDefaults = { enabled: true, showRail:true, laneWidth: 3.5, classScale: true, showLanes: true, roundCorners: true, cornerRadius: 5, smoothBends: true, bendStrength: 0.8, centerOpacity: 0.32, opacity: 1 };
  var maxRoadWays = 4e3;
  var minRoadPixels = 2;
  var maxRoadWidth = 60;
  const dashMeters = 15, gapMeters = 12;
  var roadSurfaceColor = "#818b96";
  var roadEdgeColor = "#d9dde1";
  const majorHighways = new Set(["motorway", "trunk", "primary", "secondary", "tertiary"]);
  function distanceMeters(first, second) {
    const radians = Math.PI / 180;
    const dLat = (second[1] - first[1]) * radians;
    const dLng = (second[0] - first[0]) * radians;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(first[1] * radians) * Math.cos(second[1] * radians) * Math.sin(dLng / 2) ** 2;
    return 2 * earthRadius * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function screenMetersPerPixel(context) {
    const projection = context.projection;
    if (typeof projection !== "function" || typeof projection.invert !== "function") return 0;
    const frame = typeof context.map === "function" ? context.map() : null;
    let center = frame && typeof frame.center === "function" ? frame.center() : null;
    if (!isPoint(center)) {
      const loc = projection.invert([innerWidth / 2, innerHeight / 2]);
      center = isPoint(loc) ? loc : null;
    }
    if (!center) return 0;
    const point = projection(center);
    if (!point || !Number.isFinite(point[0]) || !Number.isFinite(point[1])) return 0;
    const right = projection.invert([point[0] + 1, point[1]]);
    const down = projection.invert([point[0], point[1] + 1]);
    const values = [];
    if (isPoint(right)) values.push(distanceMeters(center, right));
    if (isPoint(down)) values.push(distanceMeters(center, down));
    if (!values.length) return 0;
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    return Number.isFinite(average) && average > 0 ? average : 0;
  }
  function attachRoadWidth(context, notify) {
    let settings = { ...roadDefaults };
    let group;
    let renderedWays = 0, renderedRail = 0;
    let renderedLaneLines = 0;
    const map = () => typeof context.map === "function" ? context.map() : null;

    function accept(request) {
      switch (request.action) {
        case "road-get":
          return state();
        case "road-update":
          update(request.settings);
          return state();
        default:
          throw new Error("\u672A\u77E5\u7684\u8DEF\u5BBD\u64CD\u4F5C\u3002");
      }
    }
    function readSettings(source) {
      const value = source && typeof source === "object" ? source : {};
      const result = {};
      if(typeof value.showRail==="boolean")result.showRail=value.showRail;
      if (typeof value.enabled === "boolean") result.enabled = value.enabled;
      if (Number.isFinite(value.laneWidth)) result.laneWidth = Math.min(4.5, Math.max(2, Number(value.laneWidth)));
      if (typeof value.classScale === "boolean") result.classScale = value.classScale;
      if (typeof value.smoothBends === "boolean") result.smoothBends = value.smoothBends;
      for (const key of ["bendStrength", "centerOpacity"]) {
        if (Number.isFinite(value[key])) result[key] = Math.min(1, Math.max(0, value[key]));
      }
      if (typeof value.roundCorners === "boolean") result.roundCorners = value.roundCorners;
      if (Number.isFinite(value.cornerRadius)) result.cornerRadius = Math.max(0.5, Math.min(20, Math.round(value.cornerRadius * 2) / 2));
      if (typeof value.showLanes === "boolean") result.showLanes = value.showLanes;
      if (Number.isFinite(value.opacity)) result.opacity = Math.min(1, Math.max(0.1, Number(value.opacity)));
      return result;
    }
    function update(source) {
      settings = { ...settings, ...readSettings(source) };
      render();
    }
    function state() {
      return { settings: { ...settings }, ways: renderedWays, railways: renderedRail, laneLines: renderedLaneLines, mpp: Math.round(screenMetersPerPixel(context) * 1e6) / 1e6 };
    }
    function surfaceNode() {
      if (typeof context.surface !== "function") return null;
      const selection = context.surface();
      const node = selection && typeof selection.node === "function" ? selection.node() : selection;
      return node && node.namespaceURI === svgNamespace ? node : null;
    }
    function graph() {
      return typeof context.graph === "function" ? context.graph() : null;
    }
    function candidateEntities() {
      const current = graph();
      if (!current) return [];
      const frame = map();
      const history = typeof context.history === "function" ? context.history() : null;
      if (history && typeof history.intersects === "function" && frame && typeof frame.extent === "function") {
        try {
          const result = history.intersects(frame.extent());
          if (Array.isArray(result)) return result;
        } catch (error) {
          void error;
        }
      }
      const source = current.entities || current._entities;
      if (!source) return [];
      if (typeof source.values === "function") return Array.from(source.values()).filter(Boolean);
      const list = [];
      for (const key in source) if (source[key]) list.push(source[key]);
      return list;
    }
    // A long motorway may cross the viewport with neither endpoint loaded.
    // Keep adjacent loaded vertices together, never bridge missing data.
    function roadRuns(way,current){
      const runs=[];
      let ids=[],points=[];
      function flush(){
        if(ids.length>1&&cleanPoints(points))runs.push({way:{id:way.id,tags:way.tags,nodes:ids},points});
        ids=[];points=[];
      }
      for(const key of way.nodes){
        let pt;
        try{
          const loc=current.hasEntity(key)?.loc;
          if(loc&&isPoint(loc))pt=context.projection(loc);
        }catch{}
        if(!pt||!Number.isFinite(pt[0])||!Number.isFinite(pt[1])){flush();continue;}
        ids.push(key);points.push([pt[0],pt[1]]);
      }
      flush();return runs;
    }
    function visibleWays(svg,current){
      const all=new Map();
      function add(w){
        if(w?.type==="way"&&(roadHighways.includes(w.tags?.highway)||(settings.showRail&&railwayTypes.has(w.tags?.railway))))all.set(w.id,w);
      }
      for(const w of candidateEntities())add(w);
      // Also use iD's visible way IDs when the history index lags a redraw.
      for(const path of svg.querySelectorAll("path.line, path.way, path.tag-railway, path.tag-highway, .layer-lines path")){
        const datum=path.__data__;
        const key=datum?.id??datum?.entity?.id??datum?.properties?.id??path.getAttribute?.("class")?.match(/(?:^|\s)(w-?\d+)(?=\s|$)/)?.[1];
        if(key&&!all.has(key))add(current.hasEntity(key));
      }
      const ways=[...all.values()];
      if(ways.length>maxRoadWays)ways.sort((a,b)=>(a.tags.highway?roadHighways.indexOf(a.tags.highway):6)-(b.tags.highway?roadHighways.indexOf(b.tags.highway):6));
      return ways;
    }
    function parseCount(value) {
      const number = Number(String(value == null ? "" : value).trim());
      return Number.isInteger(number) && number >= 1 && number <= 12 ? number : 0;
    }
    function parseWidth(value) {
      const match = /^\s*([0-9]+(?:[.,][0-9]+)?)\s*(?:m|meter|meters|\u7C73)?\s*$/.exec(String(value == null ? "" : value));
      if (!match) return 0;
      const number = Number(match[1].replace(",", "."));
      return Number.isFinite(number) && number >= 0.5 && number <= maxRoadWidth ? number : 0;
    }
    function laneCount(tags) {
      const direct = parseCount(tags.lanes);
      if (direct) return direct;
      const forward = parseCount(tags["lanes:forward"]);
      const backward = parseCount(tags["lanes:backward"]);
      if (forward || backward) return Math.min(12, Math.max(1, forward + backward));
      return 0;
    }
    function isOneWay(tags) {
      const oneway = String(tags.oneway == null ? "" : tags.oneway).toLowerCase();
      const junction = String(tags.junction == null ? "" : tags.junction).toLowerCase();
      const explicitTwoWay = ["no", "false", "0"].includes(oneway);
      return !explicitTwoWay && (["yes", "true", "1", "-1"].includes(oneway) ||
        junction === "roundabout" || junction === "circular" || (!oneway && tags.highway === "motorway"));
    }
    function defaultLaneCount(tags, single) {
      if (["living_street", "service", "track"].includes(tags.highway)) return 1;
      return (single ? 1 : 2) * (majorHighways.has(tags.highway) ? 2 : 1);
    }
    function roadInfo(tags, highway, mpp) {
      const taggedWidth = parseWidth(tags.width) || parseWidth(tags["width:carriageway"]);
      const taggedLanes = laneCount(tags);
      const oneway = isOneWay(tags);
      const lanes = taggedLanes || defaultLaneCount(tags, oneway);
      const classLaneWidth = settings.classScale ? laneWidthByClass[highway] || settings.laneWidth : settings.laneWidth;
      const width = taggedWidth || lanes * classLaneWidth;
      const widthPx = width / mpp;
      if (widthPx < minRoadPixels) return null;
      return { lanes, oneway, width: Math.min(maxRoadWidth, Math.max(1.2, width)) };
    }
    function formatPoint(point) {
      return Math.round(point[0] * 10) / 10 + " " + Math.round(point[1] * 10) / 10;
    }
    function openPath(points) {
      let path = "";
      for (let index = 0; index < points.length; index++) path += (index ? "L" : "M") + formatPoint(points[index]);
      return path;
    }
    function ringPath(points) {
      if (points.length < 3) return "";
      let path = "M" + formatPoint(points[0]);
      for (let index = 1; index < points.length; index++) path += "L" + formatPoint(points[index]);
      return path + "Z";
    }
    function cleanPoints(points) {
      const clean = [];
      for (const point of points) {
        const last = clean[clean.length - 1];
        if (!last || Math.hypot(point[0] - last[0], point[1] - last[1]) > 0.05) clean.push(point);
      }
      return clean.length >= 2 ? clean : null;
    }
    // 单侧偏移：斜接连接；过尖的转角退化为斜切（bevel），避免出现长尖刺
    function offsetSide(points, offset) {
      const clean = cleanPoints(points);
      if (!clean) return null;
      const normals = [];
      for (let index = 1; index < clean.length; index++) {
        const dx = clean[index][0] - clean[index - 1][0];
        const dy = clean[index][1] - clean[index - 1][1];
        const length = Math.hypot(dx, dy);
        if (!(length > 1e-6)) return null;
        normals.push([-dy / length, dx / length]);
      }
      const miterLimit = 2;
      const shifted = [];
      for (let index = 0; index < clean.length; index++) {
        if (index === 0 || index === clean.length - 1) {
          const normal = normals[index === 0 ? 0 : normals.length - 1];
          shifted.push([clean[index][0] + normal[0] * offset, clean[index][1] + normal[1] * offset]);
          continue;
        }
        const a = normals[index - 1];
        const b = normals[index];
        const scale = 1 + a[0] * b[0] + a[1] * b[1];
        if (scale < 0.05) {
          shifted.push([clean[index][0] + b[0] * offset, clean[index][1] + b[1] * offset]);
          continue;
        }
        const nx = (a[0] + b[0]) / scale;
        const ny = (a[1] + b[1]) / scale;
        if (Math.hypot(nx, ny) > miterLimit) {
          shifted.push([clean[index][0] + a[0] * offset, clean[index][1] + a[1] * offset]);
          shifted.push([clean[index][0] + b[0] * offset, clean[index][1] + b[1] * offset]);
        } else {
          shifted.push([clean[index][0] + nx * offset, clean[index][1] + ny * offset]);
        }
      }
      return shifted;
    }
    // 路面是一条闭合环：左侧偏移点正序 + 右侧偏移点逆序 + Z
    function ribbonPath(points, halfWidth) {
      const left = offsetSide(points, halfWidth);
      const right = offsetSide(points, -halfWidth);
      if (!left || !right) return "";
      return ringPath(left.concat(right.slice().reverse()));
    }
    // Ground lengths follow the same projection as the road. Never restart
    // the dash at intermediate vertices, including samples on rounded bends.
    function laneMarkings(road, id, mpp, dash, output) {
      const { lanes, oneway } = road.info;
      const sections = markedSections(road);
      if (!sections.length) return;
      const lane = road.half * 2 / lanes;
      const paths = {white:"", yellow:"", double:""};
      function add(type, offset) {
        for (const section of sections) {
          const side = offset === 0 ? section : offsetSide(section, offset);
          if (side) paths[type] += openPath(side);
        }
      }
      for (let i = 1; i < lanes; i++) {
        if (oneway || 2 * i !== lanes) {
          add("white", (i - lanes / 2) * lane);
        } else if (lanes === 2) {
          add(majorHighways.has(road.way.tags.highway) ? "yellow" : "white", 0);
        } else {
          // Keep the pair distinct at low zoom without crossing adjacent lines.
          const offset = Math.min(lane * 0.24, Math.max(0.9, 0.21 / mpp));
          add("double", -offset);
          add("double", offset);
        }
      }
      for (const [type, d] of Object.entries(paths)) {
        if (!d) continue;
        const white = type === "white";
        const color = white ? "#ffffff" : "#ffea80";
        const width = Math.min(lane * 0.3, Math.max(white ? 0.8 : 1, (white ? 0.15 : 0.18) / mpp)).toFixed(3);
        const pattern = type === "double" ? "none" : dash;
        output.push('<path class="ogf-road-lanes" data-way="' + id + '" data-marking="' + type + '" d="' + d +
          '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-dasharray="' + pattern +
          '" stroke-linecap="butt" style="fill:none !important;stroke:' + color + ' !important;stroke-opacity:1 !important;' +
          'stroke-width:' + width + 'px !important;stroke-dasharray:' + pattern + ' !important;stroke-linecap:butt !important"/>');
      }
      if (paths.white || paths.yellow || paths.double) renderedLaneLines += lanes - 1;
    }
    // A circular fillet between adjacent straight segments. Keep the actual way
    // untouched, including the pick geometry. Never move a shared junction.
    function railwayInfo(tags,mpp){
      // One deck per mapped track. Use the widest gauge for mixed track.
      let gauge=0;
      for(const value of String(tags.gauge??"").split(";")){
        const match=value.trim().match(/^(\d+(?:\.\d+)?)\s*(mm|m)?$/i);
        if(!match)continue;
        const mm=Number(match[1])*(match[2]?.toLowerCase()==="m"?1000:1);
        if(mm>=250&&mm<=3000)gauge=Math.max(gauge,mm);
      }
      gauge ||= 1435;
      const width=gauge/1000+1.8;
      return width/mpp<minRoadPixels?null:{width,gauge,lanes:0};
    }
    function drawRail(roads,caps,mpp){
      // Paint the full deck first so adjoining ways cannot cover the track.
      const ties=[],rails=[];
      function stroke(kind,d,color,width,dash="none"){
        const w=width.toFixed(3);
        return '<path class="ogf-rail-'+kind+'" d="'+d+'" fill="none" stroke="'+color+
          '" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linecap="'+(kind==="ties"?"butt":"round")+
          '" stroke-linejoin="round" style="fill:none!important;stroke:'+color+'!important;stroke-width:'+w+
          'px!important;stroke-dasharray:'+dash+'!important;stroke-opacity:1!important"/>';
      }
      for(const {points,info} of roads){
        const gap=info.gauge/1000/mpp;
        const left=offsetSide(points,gap/2),right=offsetSide(points,-gap/2);
        if(!left||!right)continue;
        // A wide dashed stroke creates transverse sleepers without per-tie DOM nodes.
        if(0.60/mpp>=4){
          const dash=(0.22/mpp).toFixed(3)+" "+(0.38/mpp).toFixed(3);
          ties.push(stroke("ties",openPath(points),"#9da5ad",gap+1.05/mpp,dash));
        }
        const d=openPath(left)+openPath(right);
        const width=Math.min(gap*0.7,Math.max(0.85,0.105/mpp));
        rails.push(stroke("steel",d,"#505c68",width));
        if(width>=2.5)rails.push(stroke("head",d,"#b9c2ca",width*0.38));
      }
      const fill=' fill="#c6cbd0" style="fill:#c6cbd0 !important;fill-opacity:1 !important;fill-rule:nonzero !important;stroke:none !important"';
      return roads.map(({way,info,surface})=>'<path class="ogf-rail-deck" data-way="'+
        String(way.id).replace(/[^a-zA-Z0-9_-]/g,"")+'" data-gauge="'+info.gauge+'" data-width="'+
        info.width.toFixed(3)+'" d="'+surface+'"'+fill+'/>').join("")+
        (caps.length?'<path class="ogf-rail-deck" d="'+caps.join("")+'"'+fill+'/>':"")+ties.join("")+rails.join("");
    }
    // Smooth both sides together before separating bridge/tunnel paint layers.
    function joinEnds(roads,shared,mpp){
      const visits=new Map();
      for(const road of roads){
        smoothRoad(road,shared,mpp);
        road.ids=road.ids.slice();
        for(let i=0;i<road.ids.length;i++){
          const id=road.ids[i];
          if(id==null||!shared.has(id))continue;
          const list=visits.get(id)||[];
          list.push({road,start:i===0,end:i===road.ids.length-1});
          visits.set(id,list);
        }
      }
      for(const [id,list] of visits){
        if(list.length!==2||list.some(v=>!(v.start||v.end)||v.road.signals.has(id)))continue;
        const [a,b]=list;
        if(a.road===b.road)continue;
        const half=Math.min(a.road.half,b.road.half);
        const p=a.road.points.at(a.start?0:-1);
        const one=a.road.points.at(a.start?1:-2),two=b.road.points.at(b.start?1:-2);
        const probe={points:[one,p,two],half,way:{nodes:[null,id,null]}};
        smoothRoad(probe,new Set(),mpp);
        if(probe.points.length>3){
          // Split on a sample chord so both faces share an exact end normal.
          const pts=probe.points.slice(1,-1),k=Math.floor(pts.length/2);
          const u=pts[k-1],v=pts[k],mid=[(u[0]+v[0])/2,(u[1]+v[1])/2];
          function replaceEnd({road,start},tail){
            const keys=tail.map(()=>null);keys[keys.length-1]=id;
            if(start){
              road.points.splice(0,1,...tail.reverse());
              road.ids.splice(0,1,...keys.reverse());
            }else{
              road.points.splice(-1,1,...tail);
              road.ids.splice(-1,1,...keys);
            }
          }
          replaceEnd(a,[...pts.slice(0,k),mid]);
          replaceEnd(b,[...pts.slice(k).reverse(),mid]);
        }
        // Ordinary same-level intersections already receive a cap.
        if(!a.road.rail&&a.road.bucket===b.road.bucket)continue;
        const q=a.road.points.at(a.start?0:-1);
        const r=half.toFixed(3);
        const arc="A"+r+" "+r+" 0 0 0 ";
        const left=formatPoint([q[0]-half,q[1]]),right=formatPoint([q[0]+half,q[1]]);
        const base=a.road.bucket.level<b.road.bucket.level?a.road:b.road;
        base.bucket.caps.push("M"+left+arc+right+arc+left+"Z");
      }
    }
    function smoothRoad(road, shared, mpp) {
      const { points, half, way } = road;
      road.ids = way.nodes;
      if (!settings.smoothBends || !settings.bendStrength || points.length < 3) return;
      const next = [points[0]], ids = [way.nodes[0]];
      for (let i = 1; i < points.length - 1; i++) {
        const a = points[i-1], p = points[i], b = points[i+1];
        const inX = p[0]-a[0], inY = p[1]-a[1], outX = b[0]-p[0], outY = b[1]-p[1];
        const l = Math.hypot(inX,inY), r = Math.hypot(outX,outY);
        const turn = Math.atan2(inX*outY-inY*outX, inX*outX+inY*outY);
        const angle = Math.abs(turn), tangent = Math.tan(angle/2);
        // Limit displacement from the editable node. Adjacent arcs never overlap.
        const reach = Math.min(0.49*Math.min(l,r), 30/mpp, 0.8*half/Math.tan(angle/4)) * settings.bendStrength;
        const radius = reach/tangent;
        if (shared.has(way.nodes[i]) || angle < 0.025 || angle > 2.35 ||
            reach < 0.25 || radius <= half*1.02 || !Number.isFinite(radius)) {
          next.push(p); ids.push(way.nodes[i]); continue;
        }
        const ux = inX/l, uy = inY/l;
        const startX = p[0]-ux*reach, startY = p[1]-uy*reach;
        const signed = Math.sign(turn)*radius;
        const cx = startX-uy*signed, cy = startY+ux*signed;
        const steps = Math.min(24, Math.max(3, Math.ceil(angle*Math.sqrt((radius+half)/1.6))));
        for (let k = 0; k <= steps; k++) {
          const t = turn*k/steps;
          next.push([cx+signed*(uy*Math.cos(t)+ux*Math.sin(t)),
                     cy+signed*(uy*Math.sin(t)-ux*Math.cos(t))]);
          ids.push(null);
        }
      }
      next.push(points.at(-1)); ids.push(way.nodes.at(-1));
      road.points = next;
      road.ids = ids;
    }
    // Only shared OSM nodes connect roads. Coordinate crossings (e.g. bridges) don't.
    function indexRoad(road, nodes) {
      const { points, way } = road;
      road.distance = [0];
      road.cuts = [];
      for (let i = 0; i < points.length; i++) {
        const key = road.ids[i];
        if (i) road.distance.push(road.distance[i - 1] + Math.hypot(
          points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
        if (key == null) continue;
        let joint = nodes.get(key);
        if (!joint) nodes.set(key, joint = { count: 0, visits: [] });
        if(road.signals.has(key))joint.signal=road.signals.get(key);
        joint.count += (i > 0) + (i < points.length - 1);
        joint.visits.push({ road, i });
      }
    }
    // Measure an approach up to its next junction, end, or significant bend.
    // Extra collinear survey nodes should not reduce the available radius.
    function approach(road, i, step, nodes) {
      const { points, distance } = road;
      const [x, y] = points[i];
      let arm;
      for (let k = i + step; k >= 0 && k < points.length; k += step) {
        const dx = points[k][0] - x, dy = points[k][1] - y;
        const len = Math.hypot(dx, dy);
        if (len < 0.05) continue;
        if (!arm) {
          arm = { x: dx / len, y: dy / len, half: road.half, trim: 0, road, at: distance[i], step };
        } else if (Math.abs(dx * arm.y - dy * arm.x) > Math.min(1, road.half * 0.06) ||
                   dx * arm.x + dy * arm.y <= arm.span) break;
        const target=nodes.get(road.ids[k]);
        const junction = target?.count >= 3 || target?.signal!=null;
        arm.span = len;
        arm.limit = len * (junction ? 0.5 : 0.98);
        if (junction) break;
      }
      return arm;
    }
    function corner(origin, a, b, radius) {
      const sin = a.x * b.y - a.y * b.x;
      const cos = a.x * b.x + a.y * b.y;
      // Skip reflex, nearly straight and extremely acute wedges.
      if (sin < 0.06 || cos > 0.96) return "";
      // Intersect the two facing kerbs, then set out a tangent circular arc.
      const da = (b.half + cos * a.half) / sin;
      const db = (a.half + cos * b.half) / sin;
      const scale = (1 + cos) / sin;
      const reach = Math.min(radius * scale, a.limit - da, b.limit - db);
      // An obtuse corner on a broad through road can fall behind the node.
      // Its opposite arm supplies the missing part of the same straight kerb.
      const rounded = reach > 0.25 && da >= -a.back && db >= -b.back;
      const ta = da + (rounded ? reach : 0), tb = db + (rounded ? reach : 0);
      a.trim = Math.max(a.trim, Math.min(ta, a.span));
      b.trim = Math.max(b.trim, Math.min(tb, b.span));
      if (!rounded) return "";
      const r = Math.round(100 * reach / scale) / 100;
      function edge(arm, t, h) {
        return formatPoint([origin[0] + arm.x * t - arm.y * h, origin[1] + arm.y * t + arm.x * h]);
      }
      // Extend inside both roads so antialiasing never leaves a bright join.
      return "M" + edge(a, ta, a.half) + "A" + r + " " + r + " 0 0 0 " + edge(b, tb, -b.half) +
        "L" + edge(b, tb, -b.half * 0.65) + "L" + formatPoint(origin) +
        "L" + edge(a, ta, a.half * 0.65) + "Z";
    }
    function edgePoint(o,a,t,h) {
      return [o[0]+a.x*t-a.y*h,o[1]+a.y*t+a.x*h];
    }
    // A pair of unequal road ends, or the two outer kerbs of a fork.
    // Start on the broad cap and meet the smaller carriageway tangentially.
    function taper(o,wide,thin,side,mpp) {
      const delta=wide.half-thin.half;
      if(delta<0.15/mpp || wide.x*thin.x+wide.y*thin.y>-.72)return "";
      const len=Math.min(thin.limit,Math.max(6/mpp,4.5*delta));
      if(len<.5/mpp)return "";
      const a=edgePoint(o,wide,0,side*wide.half);
      const b=edgePoint(o,thin,len,-side*thin.half);
      const lead=Math.min(len*.42,Math.hypot(b[0]-a[0],b[1]-a[1])*.4);
      const p=edgePoint(o,wide,-lead,side*wide.half);
      const q=edgePoint(o,thin,len-lead,-side*thin.half);
      const inset=edgePoint(o,wide,Math.min(wide.limit*.4,.35/mpp),side*wide.half);
      const f=formatPoint;
      return "M"+f(inset)+"L"+f(a)+"C"+f(p)+" "+f(q)+" "+f(b)+
        "L"+f(edgePoint(o,thin,len,0))+"L"+f(o)+"L"+f(edgePoint(o,wide,.01,0))+"Z";
    }
    function transitions(origin,arms,mpp,patches) {
      if(arms.length!==2 && arms.length!==3)return;
      const [wide,...rest]=[...arms].sort((a,b)=>b.half-a.half);
      if(arms.some(a=>a.at!==0 && a.at!==a.road.distance.at(-1)))return;
      if(rest.length===1){
        for(const side of [-1,1]){
          const path=taper(origin,wide,rest[0],side,mpp);
          if(path)patches.push(path);
        }
        return;
      }
      const [a,b]=rest;
      if(a.x*b.x+a.y*b.y<.28 || rest.some(q=>q.x*wide.x+q.y*wide.y>-.72))return;
      // The positive normal of the wide arm faces one branch, the negative the other.
      rest.sort((a,b)=>wide.x*(b.y-a.y)-wide.y*(b.x-a.x));
      for(let j=0;j<2;j++){
        const path=taper(origin,wide,rest[j],j===0?1:-1,mpp);
        if(path)patches.push(path);
      }
    }

    function roadLevel(tags){
      const active=v=>!!v&&!["no","0","false","none"].includes(String(v).toLowerCase());
      const tunnel=active(tags.tunnel);
      const layer=String(tags.layer??"").trim();
      const level=/^[+-]?\d+(?:\.\d+)?$/.test(layer)?Number(layer):tunnel?-1:active(tags.bridge)?1:0;
      return {level,tunnel};
    }
    function signalAt(tags) {
      if(!tags || !(tags.highway==="traffic_signals" || tags.traffic_signals==="signal"))return null;
      if(["no","none","dismantled","disused","proposed"].includes(tags.traffic_signals))return null;
      const value=tags["traffic_signals:direction"]||tags.direction;
      return value==="forward"?1:value==="backward"?-1:0;
    }
    function armAllows(a,dir) {
      // step points away from the node. Traffic approaching it moves the other way.
      return (!dir || dir===-a.step) && (!a.road.info.oneway ||
        (a.road.way.tags.oneway==="-1"?-1:1)===-a.step);
    }
    function cut(arm,reach) {
      const end=arm.at+arm.step*reach;
      arm.road.cuts.push([Math.min(arm.at,end),Math.max(arm.at,end)]);
    }
    // White stripes run parallel to the way. A stop bar only spans incoming lanes.
    function zebra(origin,arm,start,length,stop,mpp,output) {
      const h=arm.half, width=2*h;
      if(length<1.1/mpp||width<2.5)return;
      const n=Math.max(2,Math.round(width*mpp/.92));
      const pitch=(width-Math.min(.48/mpp,width*.15))/n;
      let path="";
      function bar(t1,t2,u,v){
        path+=ringPath([[t1,u],[t2,u],[t2,v],[t1,v]].map(([t,d])=>edgePoint(origin,arm,t,d)));
      }
      for(let i=0;i<n;i++){
        const u=(i-(n-1)*.5)*pitch;
        bar(start,start+length,u-pitch*.245,u+pitch*.245);
      }
      if(stop){
        const end=start+length;
        const pad=Math.min(.28/mpp,h*.12);
        bar(end+.75/mpp,end+1.15/mpp,-h+pad,arm.road.info.oneway?h-pad:-pad*.35);
      }
      output.push('<path class="ogf-zebra" data-way="'+String(arm.road.way.id).replace(/[^a-zA-Z0-9_-]/g,"")+
        '" data-approach="'+(-arm.step===1?"forward":"backward")+'" d="'+path+
        '" fill="#f8fafb" stroke="none" style="fill:#f8fafb!important;stroke:none!important;fill-opacity:1!important"/>');
    }
    function signalCrossings(origin,arms,dir,mpp,output){
      if(dir===null || !arms.length)return;
      if(arms.length<=2){
        // A separately mapped signal along a road gets one crossing, even at a way split.
        const incoming=arms.filter(a=>armAllows(a,dir));
        if(dir&&!incoming.length)return;
        const ref=incoming[0]||arms[0];
        const other=arms.find(a=>a!==ref);
        const back=other?Math.min(2/mpp,other.limit*.75):0;
        const front=Math.min((other?2:4)/mpp,ref.limit*.75);
        if(front+back<1.1/mpp)return;
        zebra(origin,ref,-back,front+back,incoming.includes(ref)&&ref.limit>front+1.2/mpp,mpp,output);
        if(other&&incoming.includes(other)&&other.limit>back+1.2/mpp){
          const h=other.half,pad=Math.min(.28/mpp,h*.12);
          const d=ringPath([[.75,-h+pad],[1.15,-h+pad],[1.15,-pad*.35],[.75,-pad*.35]]
            .map(([t,u])=>edgePoint(origin,other,back+t/mpp,u)));
          output.push('<path class="ogf-stop" d="'+d+'" fill="#f8fafb" stroke="none" style="fill:#f8fafb!important;stroke:none!important"/>');
        }
        for(const a of arms)cut(a,(a===ref?front:back)+1.55/mpp);
        return;
      }
      for(const a of arms) {
        const stop=armAllows(a,dir);
        if(dir&&!stop)continue;
        // Leave the rounded corners free, and split short blocks between the two ends.
        let clearance=0;
        for(const other of arms){
          const sin=Math.abs(a.x*other.y-a.y*other.x);
          if(sin>.52)clearance=Math.max(clearance,other.half/sin);
        }
        const start=Math.max(clearance,a.trim)+.55/mpp;
        const room=a.limit-start;
        if(room<1.1/mpp)continue;
        const withStop=stop&&room>=3.2/mpp;
        const len=Math.min(4.4/mpp,room-(withStop?1.3/mpp:0));
        zebra(origin,a,start,len,withStop,mpp,output);
        cut(a,start+len+(withStop?1.55:.3)/mpp);
      }
    }
    function junctions(nodes, mpp, crossings) {
      const patches = [];
      const radius = settings.roundCorners ? settings.cornerRadius / mpp : 0;
      for (const joint of nodes.values()) {
        const dir=joint.signal??null;
        if (dir===null && (joint.count < 2 || joint.visits.length < 2)) continue;
        const arms = [];
        for (const { road, i } of joint.visits) {
          for (const step of [-1, 1]) {
            const arm = approach(road, i, step, nodes);
            if (arm) arms.push(arm);
          }
        }
        if (!arms.length) continue;
        const { road, i } = joint.visits[0];
        const origin = road.points[i];
        const h = Math.min(...arms.map(a => a.half));
        transitions(origin,arms,mpp,patches);
        if(arms.length<3)signalCrossings(origin,arms,dir,mpp,crossings);
        if(arms.length<2)continue;
        // Fill the gap on the outside of a bend where two ways end.
        if (joint.visits.every(v => v.i === 0 || v.i === v.road.points.length - 1)) {
          const left = formatPoint([origin[0] - h, origin[1]]);
          const right = formatPoint([origin[0] + h, origin[1]]);
          const arc = "A" + h.toFixed(2) + " " + h.toFixed(2) + " 0 0 0 ";
          patches.push("M" + left + arc + right + arc + left + "Z");
        }
        if (arms.length < 3) continue;
        for (const a of arms) {
          const opposite = arms.find(b => a.x * b.x + a.y * b.y < -0.9995 && Math.abs(b.half - a.half) < 0.1);
          a.back = opposite ? opposite.limit : 0;
        }
        arms.sort((a,b) => Math.atan2(a.y,a.x) - Math.atan2(b.y,b.x));
        for (let j = 0; j < arms.length; j++) {
          const patch = corner(origin, arms[j], arms[(j + 1) % arms.length], radius);
          if (patch) patches.push(patch);
        }
        signalCrossings(origin,arms,dir,mpp,crossings);
        for (const arm of arms) cut(arm,Math.max(h, arm.trim));
      }
      return patches;
    }

    // Remove the union of all junction intervals before offsetting lane lines.
    function markedSections({ points, distance, cuts }) {
      if (!cuts.length) return [points];
      const result = [];
      let k = 1, from = 0;
      function pointAt(d) {
        const t = (d - distance[k - 1]) / (distance[k] - distance[k - 1] || 1);
        return points[k - 1].map((v,j) => v + t * (points[k][j] - v));
      }
      function emit(to) {
        if (to - from < 0.5) return;
        while (k < distance.length - 1 && distance[k] <= from) k++;
        const section = [pointAt(from)];
        while (k < distance.length - 1 && distance[k] < to) section.push(points[k++]);
        section.push(pointAt(to));
        result.push(section);
      }
      cuts.sort((a,b) => a[0] - b[0]);
      for (const [start, end] of cuts) {
        emit(start);
        from = Math.max(from, end);
      }
      emit(distance[distance.length - 1]);
      return result;
    }
    // Presentation attributes alone lose to host rules such as ".layer-osm path {fill:none}".
    // Keep the paint on the actual paths, including the junction infill. Group opacity
    // remains adjustable, and the manifest stylesheet covers pages blocking inline CSS.
    const asphaltStyle = ' style="fill:' + roadSurfaceColor +
      ' !important;fill-opacity:1 !important;fill-rule:nonzero !important;stroke:none !important"';
    function drawRoads(roads, patches, mpp, crossings) {
      const outlines = [], fills = [], markings = [];
      const dash = (dashMeters / mpp).toFixed(3) + " " + (gapMeters / mpp).toFixed(3);
      const shortDash=(8 / mpp).toFixed(3)+" "+(7 / mpp).toFixed(3);
      for (const road of roads) {
        const { way, info, surface } = road;
        const id = String(way.id).replace(/[^a-zA-Z0-9_-]/g, "");
        outlines.push(road.curb ?? surface);
        fills.push('<g class="ogf-road" data-way="' + id + '" data-lanes="' + info.lanes +
          '" data-width="' + (Math.round(info.width * 100) / 100) +
          '"><path class="ogf-road-surface" d="' + surface + '" fill="' + roadSurfaceColor + '"' + asphaltStyle + '/></g>');
        if (!settings.showLanes || info.lanes < 2) continue;
        laneMarkings(road, id, mpp, majorHighways.has(way.tags.highway)?dash:shortDash, markings);
      }
      // Stroke every edge first, then cover all internal seams with opaque asphalt.
      // Group opacity is applied once, including at intersections.
      const curb = Math.min(6, Math.max(0.85, 0.38 / mpp));
      const joints = patches.join("");
      const curbStyle = ' style="fill:none !important;stroke:' + roadEdgeColor + ' !important;stroke-width:' +
        (2 * curb).toFixed(2) + 'px !important;stroke-opacity:1 !important;stroke-dasharray:none !important;stroke-linejoin:round !important"';
      return '<path class="ogf-road-curb" fill="none" stroke="' + roadEdgeColor +
        '" stroke-linejoin="round" stroke-width="' + (2 * curb).toFixed(2) + '" d="' + outlines.join("") + joints +
        '"' + curbStyle + '/>' + fills.join("") + (joints ? '<path class="ogf-road-junction" fill="' + roadSurfaceColor +
        '" fill-rule="nonzero" d="' + joints + '"' + asphaltStyle + '/>' : '') + markings.join("") + crossings.join("");
    }

    // Use iD's OSM line stack. Leave the original geometry in place for picking,
    // but adjust the ink only for ways rendered in this particular frame.
    const muted = new Set();
    let styledSurface;
    function mount(svg, roads) {
      if (styledSurface !== svg) styledSurface?.style?.removeProperty("--ogf-road-center");
      styledSurface = svg;
      svg.style?.setProperty("--ogf-road-center",String(settings.centerOpacity));
      const osm = svg.querySelector("g.layer-osm") || svg.querySelector("g.data-layer.osm") || svg;
      const lines = osm.querySelector("g.layer-lines, g.layer-line");
      const parent = lines?.parentNode || osm;
      const before = lines || parent.querySelector(":scope > .layer-hit, :scope > .layer-label, :scope > .layer-vertices") ||
        (parent === svg ? svg.querySelector(":scope > .data-layer") : parent.firstElementChild);
      if (!group) {
        group = svg.ownerDocument.createElementNS(svgNamespace, "g");
        group.setAttribute("class", "ogf-road-width");
        group.setAttribute("pointer-events", "none");
        group.setAttribute("aria-hidden", "true");
      }
      if (before !== group && (group.parentNode !== parent || group.nextElementSibling !== before)) {
        parent.insertBefore(group, before);
      }
      const ids = new Map(roads.map(r => [String(r.way.id),r.tunnel?"tunnel":""]));
      const keep = new Set();
      // iD builds can keep stroke, casing and hit paths in different sibling groups.
      // Match only the road IDs painted in this frame. Opacity leaves hit testing intact.
      const paths = svg.querySelectorAll("path.line, path.way, .layer-lines path, .layer-line path, path.tag-railway, path.tag-highway, path.casing, path.stroke, path.shadow, path[class*=' w'], path[class^='w']");
      for (const path of paths) {
        if (path.closest(".ogf-road-width, .layer-touch, .layer-label, .layer-labels, .layer-vertices, .layer-midpoints, .onewaygroup, .midpoint, .vertex") ||
            path.matches(".oneway, .arrow, .labelpath, .area, .direction, .point")) continue;
        const datum = path.__data__;
        const entityId = datum?.id ?? datum?.entity?.id ?? datum?.properties?.id;
        const classId = path.getAttribute("class")?.match(/(?:^|\s)(w-?\d+)(?=\s|$)/)?.[1];
        const ink=ids.get(String(entityId))??ids.get(classId)??ids.get(String(path.parentNode?.__data__?.id));
        if(ink===undefined)continue;
        if(path.getAttribute("data-ogf-road-ink")!==ink)path.setAttribute("data-ogf-road-ink",ink);
        keep.add(path);
      }
      for (const path of muted) if (!keep.has(path)) path.removeAttribute("data-ogf-road-ink");
      muted.clear();
      for (const path of keep) muted.add(path);
    }
    function render() {
      const svg = surfaceNode();
      if (!settings.enabled || !svg) return teardown();
      const mpp = screenMetersPerPixel(context);
      if (!(mpp > 0)) return teardown();
      const roads = [], levels = new Map(), current=graph();
      const groups=[0,1].map(()=>({items:[],seen:new Set(),shared:new Set()}));
      for (const source of visibleWays(svg,current)) {
        if (!source || source.type !== "way") continue;
        const tags = source.tags || {};
        const rail=!roadHighways.includes(tags.highway);
        if(tags.area==="yes"||(rail&&(!settings.showRail||!railwayTypes.has(tags.railway))))continue;
        const {items,seen,shared}=groups[Number(rail)];
        if (roads.length >= maxRoadWays) break;
        if (source.nodes?.[0]===source.nodes?.at(-1)&&typeof source.geometry === "function") {
          try {
            if (source.geometry(graph()) === "area") continue;
          } catch { continue; }
        }
        if (!Array.isArray(source.nodes) || source.nodes.length < 2) continue;
        const info = rail?railwayInfo(tags,mpp):roadInfo(tags, tags.highway, mpp);
        if (!info) continue;
        for(const {way,points} of roadRuns(source,current)){
          const half = info.width / (2 * mpp);
          const signals=new Map();
          for (const id of way.nodes) {
            const signal=rail?null:signalAt(current.hasEntity(id)?.tags);
            if(signal!==null){signals.set(id,signal);shared.add(id);}
            if (seen.has(id)) shared.add(id);
            seen.add(id);
          }
          const {level,tunnel}=roadLevel(tags);
          const key=level+"/"+tunnel+"/"+rail;
          if(!levels.has(key))levels.set(key,{level,tunnel,rail,shared,caps:[],roads:[],nodes:new Map()});
          const road={way,points,info,half,signals,tunnel,rail,bucket:levels.get(key)};
          items.push(road);
          roads.push(road);
          levels.get(key).roads.push(road);
        }
      }
      if (!roads.length) return teardown();
      for(const {items,shared} of groups)joinEnds(items,shared,mpp);
      mount(svg, roads);
      renderedLaneLines=0;
      group.setAttribute("opacity",settings.opacity);
      const layers=[...levels.values()].sort((a,b)=>a.level-b.level||Number(b.tunnel)-Number(a.tunnel)||Number(a.rail)-Number(b.rail));
      group.innerHTML=layers.map(({roads,nodes,level,tunnel,rail,shared,caps})=>{
        for(const road of roads){
          road.surface=ribbonPath(road.points,road.half);
          if(rail)continue;
          // Avoid transverse kerbs at bridge/tunnel ends and other layer boundaries.
          const start=shared.has(road.ids[0]),end=shared.has(road.ids.at(-1));
          if(layers.length>1 && (start||end)){
            const left=offsetSide(road.points,road.half);
            const right=offsetSide(road.points,-road.half);
            if(left&&right)road.curb=openPath(left)+openPath(right)+
              (start?"":openPath([left[0],right[0]]))+
              (end?"":openPath([left.at(-1),right.at(-1)]));
          }
          indexRoad(road,nodes);
        }
        const crossings=[];
        const patches=rail?[]:junctions(nodes,mpp,crossings).concat(caps);
        return '<g class="ogf-road-level" data-layer="'+level+'" data-tunnel="'+tunnel+'" opacity="'+(tunnel ? 0.43 : 1)+'">'+
          (rail?drawRail(roads,caps,mpp):drawRoads(roads,patches,mpp,crossings))+'</g>';
      }).join("");
      renderedWays = new Set(groups[0].items.map(r=>r.way.id)).size;
      renderedRail = new Set(groups[1].items.map(r=>r.way.id)).size;
    }
    function teardown() {
      for (const path of muted) path.removeAttribute("data-ogf-road-ink");
      muted.clear();
      styledSurface?.style?.removeProperty("--ogf-road-center");
      styledSurface = null;
      if (group) group.remove();
      group = void 0;
      renderedWays = renderedRail = renderedLaneLines = 0;
    }
    function scheduleNotify() {
      if (notifyTimer) return;
      notifyTimer = window.setTimeout(() => {
        notifyTimer = 0;
        notify("road-state", state());
      }, 120);
    }
    let notifyTimer = 0;
    const frame = map();
    if (frame && typeof frame.on === "function") frame.on("drawn.ogf-better-id-road", () => {
      if (!settings.enabled) return;
      render();
      scheduleNotify();
    });
    return { accept };
  }
  var minBasemapSize = 0.5;
  var maxBasemapSize = 2e5;
  var maxBasemapEdge = 2e4;
  var handleSize = 13;
  var rotateDistance = 30;
  function attachBasemap(context, notify) {
    let state;
    let group;
    let picture;
    let uiRoot;
    let hitEl;
    let frameEl;
    let stemEl;
    let rotateEl;
    let handleEls = {};
    let drag;
    let emitTimer = 0;
    let renderedHref = "";
    let mapRef = typeof context.map === "function" ? context.map() : null;
    let subscribed = false;

    function map() {
      if (!mapRef && typeof context.map === "function") mapRef = context.map();
      return mapRef || null;
    }
    function ensureSubscribed() {
      const frame = map();
      if (subscribed || !frame || typeof frame.on !== "function") return;
      frame.on("drawn.ogf-better-id-basemap", render);
      subscribed = true;
    }

    function accept(request) {
      switch (request.action) {
        case "basemap-load":
          return loadBasemap(request);
        case "basemap-update":
          return updateBasemap(request.settings);
        case "basemap-fit":
          return fitBasemap(request.padding);
        case "basemap-locate":
          return locateBasemap();
        case "basemap-clear":
          clearBasemap();
          return {};
        case "basemap-state":
          return snapshot();
        default:
          throw new Error("\u672A\u77E5\u7684\u5E95\u56FE\u64CD\u4F5C\u3002");
      }
    }
    function requireState() {
      if (!state) throw new Error("\u5C1A\u672A\u52A0\u8F7D\u5E95\u56FE\u3002");
      return state;
    }
    function surfaceNode() {
      if (typeof context.surface !== "function") return null;
      const selection = context.surface();
      const node = selection && typeof selection.node === "function" ? selection.node() : selection;
      return node && node.namespaceURI === svgNamespace ? node : null;
    }
    function viewport() {
      let width = 0;
      let height = 0;
      const frame = map();
      if (frame && typeof frame.dimensions === "function") {
        const dimensions = frame.dimensions();
        if (Array.isArray(dimensions)) {
          width = Number(dimensions[0]);
          height = Number(dimensions[1]);
        }
      }
      if (!(width > 0 && height > 0)) {
        const node = surfaceNode();
        const rect = node ? node.getBoundingClientRect() : null;
        width = rect && rect.width > 0 ? rect.width : innerWidth;
        height = rect && rect.height > 0 ? rect.height : innerHeight;
      }
      return [width, height];
    }
    function projectionInvert(point) {
      const projection = context.projection;
      if (typeof projection !== "function" || typeof projection.invert !== "function") return null;
      return projection.invert(point);
    }
    function mapCenter() {
      const frame = map();
      if (frame && typeof frame.center === "function") {
        const center = frame.center();
        if (isPoint(center)) return [center[0], center[1]];
      }
      const [width, height] = viewport();
      const loc = projectionInvert([width / 2, height / 2]);
      return isPoint(loc) ? [loc[0], loc[1]] : [0, 0];
    }
    function sphereDistance(first, second) {
      const radians = Math.PI / 180;
      const dLat = (second[1] - first[1]) * radians;
      const dLng = (second[0] - first[0]) * radians;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(first[1] * radians) * Math.cos(second[1] * radians) * Math.sin(dLng / 2) ** 2;
      return 2 * earthRadius * Math.asin(Math.min(1, Math.sqrt(a)));
    }
    function metersPerScreenPixel(center) {
      const projection = context.projection;
      if (typeof projection !== "function" || typeof projection.invert !== "function") return 1;
      const point = projection(center);
      if (!point || !Number.isFinite(point[0]) || !Number.isFinite(point[1])) return 1;
      const horizontal = projection.invert([point[0] + 1, point[1]]);
      const vertical = projection.invert([point[0], point[1] + 1]);
      const values = [];
      if (isPoint(horizontal)) values.push(sphereDistance(center, horizontal));
      if (isPoint(vertical)) values.push(sphereDistance(center, vertical));
      if (!values.length) return 1;
      const average = values.reduce((sum, value) => sum + value, 0) / values.length;
      return Number.isFinite(average) && average > 0 ? average : 1;
    }
    function normalizedAngle(value) {
      let angle = (value % 360 + 360) % 360;
      if (angle > 180) angle -= 360;
      return Math.round(angle * 1e6) / 1e6;
    }
    function clampSize(value) {
      return Math.min(maxBasemapSize, Math.max(minBasemapSize, value));
    }
    function round(value, digits = 4) {
      const factor = 10 ** digits;
      return Math.round(value * factor) / factor;
    }
    function readSettings(value) {
      const source = value && typeof value === "object" ? value : {};
      return {
        center: isPoint(source.center) ? [Number(source.center[0]), Number(source.center[1])] : null,
        size: Array.isArray(source.size) && source.size.length === 2 && Number.isFinite(source.size[0]) && Number.isFinite(source.size[1]) && source.size[0] > 0 && source.size[1] > 0 ? [clampSize(source.size[0]), clampSize(source.size[1])] : null,
        rotation: Number.isFinite(source.rotation) ? normalizedAngle(source.rotation) : null,
        opacity: Number.isFinite(source.opacity) ? Math.min(1, Math.max(0, source.opacity)) : null,
        visible: typeof source.visible === "boolean" ? source.visible : null,
        adjust: typeof source.adjust === "boolean" ? source.adjust : null
      };
    }
    function fitSize(center, natural, fraction, rotation) {
      const [viewWidth, viewHeight] = viewport();
      const mpp = metersPerScreenPixel(center);
      const radians = rotation * Math.PI / 180;
      const cos = Math.abs(Math.cos(radians));
      const sin = Math.abs(Math.sin(radians));
      const aspect = natural[1] / natural[0];
      const maxWidth = Math.max(1, fraction * viewWidth * mpp);
      const maxHeight = Math.max(1, fraction * viewHeight * mpp);
      const widthFromWidth = maxWidth / (cos + aspect * sin);
      const widthFromHeight = maxHeight / (sin + aspect * cos);
      const width = clampSize(Math.min(widthFromWidth, widthFromHeight));
      return [width, clampSize(width * aspect)];
    }
    function initialSettings(source, natural) {
      const read = readSettings(source);
      const center = read.center || mapCenter();
      return {
        center,
        size: read.size || fitSize(center, natural, 0.6, read.rotation === null ? 0 : read.rotation),
        rotation: read.rotation === null ? 0 : read.rotation,
        opacity: read.opacity === null ? 0.7 : read.opacity,
        visible: read.visible === null ? true : read.visible,
        adjust: read.adjust === null ? true : read.adjust
      };
    }
    function copySettings() {
      return {
        center: [state.settings.center[0], state.settings.center[1]],
        size: [state.settings.size[0], state.settings.size[1]],
        rotation: state.settings.rotation,
        opacity: state.settings.opacity,
        visible: state.settings.visible,
        adjust: state.settings.adjust
      };
    }
    function matrixOf(settings, natural, mpp) {
      const [imageWidth, imageHeight] = natural;
      const projection = context.projection;
      const center = projection(settings.center);
      const scaleX = settings.size[0] / (mpp * imageWidth);
      const scaleY = settings.size[1] / (mpp * imageHeight);
      const radians = settings.rotation * Math.PI / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      const a = scaleX * cos;
      const b = scaleX * sin;
      const c = -scaleY * sin;
      const d = scaleY * cos;
      const e = center[0] - (a * imageWidth / 2 + c * imageHeight / 2);
      const f = center[1] - (b * imageWidth / 2 + d * imageHeight / 2);
      return { matrix: [a, b, c, d, e, f], center: [center[0], center[1]] };
    }
    function computeGeometry() {
      if (!state) return null;
      const projection = context.projection;
      if (typeof projection !== "function") return null;
      const center = state.settings.center;
      const projected = projection(center);
      if (!projected || !Number.isFinite(projected[0]) || !Number.isFinite(projected[1])) return null;
      const mpp = metersPerScreenPixel(center);
      const geometry = matrixOf(state.settings, state.natural, mpp);
      if (!geometry.matrix.every(Number.isFinite)) return null;
      return { matrix: geometry.matrix, center: geometry.center, mpp };
    }
    function pointOf(matrix, x, y) {
      return [matrix[0] * x + matrix[2] * y + matrix[4], matrix[1] * x + matrix[3] * y + matrix[5]];
    }
    function matrixAttribute(matrix) {
      return "matrix(" + matrix.map((value) => round(value)).join(",") + ")";
    }
    function ensureNodes(svg) {
      const doc = svg.ownerDocument;
      if (!picture) {
        picture = doc.createElementNS(svgNamespace, "image");
        picture.setAttribute("class", "ogf-basemap-image");
        picture.setAttribute("preserveAspectRatio", "none");
        picture.setAttribute("pointer-events", "none");
        picture.style.pointerEvents = "none";
      }
      if (!group) {
        group = doc.createElementNS(svgNamespace, "g");
        group.setAttribute("class", "ogf-basemap");
        group.setAttribute("pointer-events", "none");
        group.style.pointerEvents = "none";
        group.setAttribute("aria-hidden", "true");
      }
      if (picture.parentNode !== group) group.append(picture);
      if (group.parentNode !== svg) svg.insertBefore(group, svg.firstChild);
    }
    function ensureUi(svg) {
      if (uiRoot) return;
      const doc = svg.ownerDocument;
      uiRoot = doc.createElementNS(svgNamespace, "g");
      uiRoot.setAttribute("class", "ogf-basemap-ui");
      uiRoot.setAttribute("pointer-events", "none");
      uiRoot.style.pointerEvents = "none";
      uiRoot.setAttribute("aria-hidden", "true");
      uiRoot.style.touchAction = "none";
      hitEl = doc.createElementNS(svgNamespace, "rect");
      hitEl.setAttribute("class", "ogf-basemap-hit");
      hitEl.setAttribute("fill", "#ffffff");
      hitEl.setAttribute("fill-opacity", "0");
      hitEl.setAttribute("pointer-events", "all");
      hitEl.style.pointerEvents = "all";
      hitEl.style.cursor = "move";
      frameEl = doc.createElementNS(svgNamespace, "rect");
      frameEl.setAttribute("class", "ogf-basemap-frame");
      frameEl.setAttribute("fill", "none");
      frameEl.setAttribute("stroke", "#0a7f68");
      frameEl.setAttribute("stroke-width", "1.5");
      frameEl.setAttribute("stroke-dasharray", "7 5");
      frameEl.setAttribute("pointer-events", "none");
      frameEl.style.pointerEvents = "none";
      stemEl = doc.createElementNS(svgNamespace, "line");
      stemEl.setAttribute("class", "ogf-basemap-stem");
      stemEl.setAttribute("stroke", "#0a7f68");
      stemEl.setAttribute("stroke-width", "1.5");
      stemEl.setAttribute("pointer-events", "none");
      stemEl.style.pointerEvents = "none";
      rotateEl = doc.createElementNS(svgNamespace, "circle");
      rotateEl.setAttribute("class", "ogf-basemap-rotate");
      rotateEl.setAttribute("r", "7");
      rotateEl.setAttribute("fill", "#0a7f68");
      rotateEl.setAttribute("stroke", "#ffffff");
      rotateEl.setAttribute("stroke-width", "1.5");
      rotateEl.setAttribute("pointer-events", "all");
      rotateEl.style.pointerEvents = "all";
      rotateEl.style.cursor = "grab";
      uiRoot.append(hitEl, frameEl, stemEl, rotateEl);
      handleEls = {};
      ["tl", "tr", "br", "bl"].forEach((corner) => {
        const handle = doc.createElementNS(svgNamespace, "rect");
        handle.setAttribute("class", "ogf-basemap-handle");
        handle.setAttribute("data-corner", corner);
        handle.setAttribute("width", String(handleSize));
        handle.setAttribute("height", String(handleSize));
        handle.setAttribute("fill", "#ffffff");
        handle.setAttribute("stroke", "#0a7f68");
        handle.setAttribute("stroke-width", "1.5");
        handle.setAttribute("pointer-events", "all");
        handle.style.pointerEvents = "all";
        handle.style.cursor = corner === "tl" || corner === "br" ? "nwse-resize" : "nesw-resize";
        handleEls[corner] = handle;
        uiRoot.append(handle);
      });
      uiRoot.addEventListener("pointerdown", onPointerDown, true);
      uiRoot.addEventListener("click", swallowOverlayClick, true);
      uiRoot.addEventListener("dblclick", swallowOverlayClick, true);
      uiRoot.addEventListener("contextmenu", swallowOverlayClick, true);
    }
    function swallowOverlayClick(event) {
      if (!isInteractiveTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
    }
    function removeUi() {
      if (uiRoot) uiRoot.remove();
      uiRoot = void 0;
      hitEl = void 0;
      frameEl = void 0;
      stemEl = void 0;
      rotateEl = void 0;
      handleEls = {};
    }
    function teardownVisual() {
      removeUi();
      if (group) group.remove();
      group = void 0;
      picture = void 0;
      renderedHref = "";
    }
    function render() {
      ensureSubscribed();
      if (!state) {
        teardownVisual();
        return;
      }
      const svg = surfaceNode();
      if (!svg) return;
      if (!state.settings.visible) {
        teardownVisual();
        return;
      }
      const geometry = computeGeometry();
      if (!geometry) {
        teardownVisual();
        return;
      }
      ensureNodes(svg);
      if (renderedHref !== state.dataUrl) {
        picture.setAttribute("href", state.dataUrl);
        renderedHref = state.dataUrl;
      }
      picture.setAttribute("width", String(state.natural[0]));
      picture.setAttribute("height", String(state.natural[1]));
      picture.setAttribute("transform", matrixAttribute(geometry.matrix));
      picture.style.opacity = String(state.settings.opacity);
      drawUi(svg, geometry);
    }
    function drawUi(svg, geometry) {
      if (!state.settings.adjust) {
        removeUi();
        return;
      }
      ensureUi(svg);
      const transform = matrixAttribute(geometry.matrix);
      const [imageWidth, imageHeight] = state.natural;
      [hitEl, frameEl].forEach((element) => {
        element.setAttribute("transform", transform);
        element.setAttribute("x", "0");
        element.setAttribute("y", "0");
        element.setAttribute("width", String(imageWidth));
        element.setAttribute("height", String(imageHeight));
      });
      const corners = { tl: [0, 0], tr: [imageWidth, 0], br: [imageWidth, imageHeight], bl: [0, imageHeight] };
      for (const corner of Object.keys(corners)) {
        const [x, y] = pointOf(geometry.matrix, corners[corner][0], corners[corner][1]);
        const handle = handleEls[corner];
        if (!handle) continue;
        handle.setAttribute("x", String(round(x - handleSize / 2, 2)));
        handle.setAttribute("y", String(round(y - handleSize / 2, 2)));
      }
      const topMid = pointOf(geometry.matrix, imageWidth / 2, 0);
      const center = geometry.center;
      let dirX = topMid[0] - center[0];
      let dirY = topMid[1] - center[1];
      const length = Math.hypot(dirX, dirY);
      if (length > 0.5) {
        dirX /= length;
        dirY /= length;
      } else {
        dirX = 0;
        dirY = -1;
      }
      const knob = [topMid[0] + dirX * rotateDistance, topMid[1] + dirY * rotateDistance];
      stemEl.setAttribute("x1", String(round(topMid[0], 2)));
      stemEl.setAttribute("y1", String(round(topMid[1], 2)));
      stemEl.setAttribute("x2", String(round(knob[0], 2)));
      stemEl.setAttribute("y2", String(round(knob[1], 2)));
      rotateEl.setAttribute("cx", String(round(knob[0], 2)));
      rotateEl.setAttribute("cy", String(round(knob[1], 2)));
      if (svg.lastChild !== uiRoot) svg.append(uiRoot);
    }
    function surfacePoint(event) {
      const svg = surfaceNode();
      const matrix = svg && typeof svg.getScreenCTM === "function" ? svg.getScreenCTM() : null;
      if (!matrix) return [event.clientX, event.clientY];
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      return [point.x, point.y];
    }
    function onPointerDown(event) {
      if (!state || !state.settings.adjust || event.button !== 0 || event.isPrimary === false) return;
      const target = event.target;
      if (!isInteractiveTarget(target)) return;
      const corner = target.getAttribute("data-corner");
      const rotating = target.classList.contains("ogf-basemap-rotate");
      const moving = target.classList.contains("ogf-basemap-hit");
      if (!corner && !rotating && !moving) return;
      const geometry = computeGeometry();
      if (!geometry) return;
      drag = {
        kind: corner ? "scale" : rotating ? "rotate" : "move",
        corner,
        pointerId: event.pointerId,
        start: surfacePoint(event),
        settings: copySettings(),
        geometry,
        mpp: geometry.mpp
      };
      event.preventDefault();
      event.stopPropagation();
      if (uiRoot && typeof uiRoot.setPointerCapture === "function") {
        try {
          uiRoot.setPointerCapture(event.pointerId);
        } catch (error) {
          void error;
        }
      }
      window.addEventListener("pointermove", onPointerMove, true);
      window.addEventListener("pointerup", onPointerUp, true);
      window.addEventListener("pointercancel", onPointerUp, true);
      window.addEventListener("wheel", onWheelDuringDrag, { capture: true, passive: false });
    }
    function onPointerMove(event) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const point = surfacePoint(event);
      event.preventDefault();
      event.stopPropagation();
      if (drag.kind === "move") moveBy(point);
      else if (drag.kind === "scale") scaleBy(point);
      else rotateBy(point, event.shiftKey);
      render();
      scheduleEmit();
    }
    function onPointerUp(event) {
      if (!drag) return;
      if (event.pointerId !== void 0 && event.pointerId !== drag.pointerId) return;
      const pointerId = drag.pointerId;
      cancelDrag();
      if (uiRoot && typeof uiRoot.releasePointerCapture === "function") {
        try {
          uiRoot.releasePointerCapture(pointerId);
        } catch (error) {
          void error;
        }
      }
      event.stopPropagation();
      if (emitTimer) {
        clearTimeout(emitTimer);
        emitTimer = 0;
      }
      if (state) notify("basemap-state", snapshot());
    }
    function cancelDrag() {
      if (!drag) return;
      drag = void 0;
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("pointerup", onPointerUp, true);
      window.removeEventListener("pointercancel", onPointerUp, true);
      window.removeEventListener("wheel", onWheelDuringDrag, true);
    }
    function onWheelDuringDrag(event) {
      if (!drag) return;
      event.preventDefault();
      event.stopPropagation();
    }
    function isInteractiveTarget(target) {
      if (!target || typeof target.getAttribute !== "function" || !target.classList) return false;
      return Boolean(target.getAttribute("data-corner")) || target.classList.contains("ogf-basemap-hit") || target.classList.contains("ogf-basemap-rotate");
    }
    function moveBy(point) {
      const start = drag.geometry.center;
      const loc = projectionInvert([start[0] + point[0] - drag.start[0], start[1] + point[1] - drag.start[1]]);
      if (isPoint(loc)) state.settings.center = [loc[0], loc[1]];
    }
    function scaleBy(point) {
      const [imageWidth, imageHeight] = state.natural;
      const startSize = drag.settings.size;
      const matrix = drag.geometry.matrix;
      const determinant = matrix[0] * matrix[3] - matrix[1] * matrix[2];
      if (!determinant) return;
      const opposite = { tl: "br", tr: "bl", br: "tl", bl: "tr" }[drag.corner];
      if (!opposite) return;
      const corners = { tl: [0, 0], tr: [imageWidth, 0], br: [imageWidth, imageHeight], bl: [0, imageHeight] };
      const anchorLocal = corners[opposite];
      const anchor = pointOf(matrix, anchorLocal[0], anchorLocal[1]);
      const deltaX = point[0] - anchor[0];
      const deltaY = point[1] - anchor[1];
      const localX = (matrix[3] * deltaX - matrix[2] * deltaY) / determinant;
      const localY = (-matrix[1] * deltaX + matrix[0] * deltaY) / determinant;
      const widthMeters = Math.abs(localX) * startSize[0] / imageWidth;
      const heightMeters = Math.abs(localY) * startSize[1] / imageHeight;
      const aspect = startSize[1] / startSize[0];
      const factor = (widthMeters / startSize[0] + heightMeters / startSize[1]) / 2;
      if (!Number.isFinite(factor) || factor <= 0) return;
      let nextWidth = startSize[0] * factor;
      let nextHeight = nextWidth * aspect;
      const limit = Math.min(1, maxBasemapSize / nextWidth, maxBasemapSize / nextHeight);
      nextWidth = Math.max(minBasemapSize, nextWidth * limit);
      nextHeight = Math.max(minBasemapSize, nextHeight * limit);
      const radians = drag.settings.rotation * Math.PI / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      const scaleX = nextWidth / (drag.mpp * imageWidth);
      const scaleY = nextHeight / (drag.mpp * imageHeight);
      const a = scaleX * cos;
      const b = scaleX * sin;
      const c = -scaleY * sin;
      const d = scaleY * cos;
      const e = anchor[0] - (a * anchorLocal[0] + c * anchorLocal[1]);
      const f = anchor[1] - (b * anchorLocal[0] + d * anchorLocal[1]);
      const center = [a * (imageWidth / 2) + c * (imageHeight / 2) + e, b * (imageWidth / 2) + d * (imageHeight / 2) + f];
      const loc = projectionInvert(center);
      if (!isPoint(loc)) return;
      state.settings.size = [nextWidth, nextHeight];
      state.settings.center = [loc[0], loc[1]];
    }
    function rotateBy(point, snap) {
      const center = drag.geometry.center;
      const from = Math.atan2(drag.start[1] - center[1], drag.start[0] - center[0]);
      const to = Math.atan2(point[1] - center[1], point[0] - center[0]);
      let degrees = drag.settings.rotation + (to - from) * 180 / Math.PI;
      if (snap) degrees = Math.round(degrees / 15) * 15;
      state.settings.rotation = normalizedAngle(degrees);
    }
    function onScreen(geometry) {
      const [viewWidth, viewHeight] = viewport();
      const [imageWidth, imageHeight] = state.natural;
      const corners = [[0, 0], [imageWidth, 0], [imageWidth, imageHeight], [0, imageHeight]].map(([x, y]) => pointOf(geometry.matrix, x, y));
      const left = Math.min(...corners.map((corner) => corner[0]));
      const right = Math.max(...corners.map((corner) => corner[0]));
      const top = Math.min(...corners.map((corner) => corner[1]));
      const bottom = Math.max(...corners.map((corner) => corner[1]));
      return right >= 0 && left <= viewWidth && bottom >= 0 && top <= viewHeight;
    }
    function snapshot() {
      requireState();
      const geometry = computeGeometry();
      return {
        settings: copySettings(),
        natural: [state.natural[0], state.natural[1]],
        name: state.name,
        onScreen: geometry ? onScreen(geometry) : false
      };
    }
    function scheduleEmit() {
      if (emitTimer) return;
      emitTimer = window.setTimeout(() => {
        emitTimer = 0;
        if (state) notify("basemap-state", snapshot());
      }, 90);
    }
    function loadBasemap(request) {
      if (typeof request.dataUrl !== "string" || !/^data:image\/[a-zA-Z0-9.+-]+[;,]/.test(request.dataUrl)) {
        throw new Error("\u5E95\u56FE\u6587\u4EF6\u65E0\u6548\uFF0C\u8BF7\u9009\u62E9\u56FE\u7247\u6587\u4EF6\u3002");
      }
      const natural = request.natural;
      if (!Array.isArray(natural) || natural.length !== 2 || !natural.every((value) => Number.isFinite(value) && value > 0 && value <= maxBasemapEdge)) {
        throw new Error("\u5E95\u56FE\u5C3A\u5BF8\u65E0\u6548\u3002");
      }
      const size = [Math.round(natural[0]), Math.round(natural[1])];
      state = {
        dataUrl: request.dataUrl,
        name: typeof request.name === "string" && request.name.trim() ? request.name.trim().slice(0, 80) : "\u5E95\u56FE",
        natural: size,
        settings: initialSettings(request.settings, size)
      };
      render();
      if (!group) {
        window.setTimeout(render, 300);
        window.setTimeout(render, 1200);
      }
      notify("basemap-state", snapshot());
      return snapshot();
    }
    function updateBasemap(settings) {
      requireState();
      if (!settings || typeof settings !== "object") return snapshot();
      const read = readSettings(settings);
      if (read.adjust === false || read.visible === false) cancelDrag();
      const current = state.settings;
      state.settings = {
        center: read.center || current.center,
        size: read.size || current.size,
        rotation: read.rotation === null ? current.rotation : read.rotation,
        opacity: read.opacity === null ? current.opacity : read.opacity,
        visible: read.visible === null ? current.visible : read.visible,
        adjust: read.adjust === null ? current.adjust : read.adjust
      };
      render();
      return snapshot();
    }
    function fitBasemap(padding) {
      requireState();
      const fraction = Number.isFinite(padding) ? Math.min(0.95, Math.max(0.2, padding)) : 0.8;
      const center = mapCenter();
      state.settings.center = center;
      state.settings.size = fitSize(center, state.natural, fraction, state.settings.rotation);
      render();
      notify("basemap-state", snapshot());
      return snapshot();
    }
    function locateBasemap() {
      requireState();
      const target = state.settings.center;
      const frame = map();
      if (frame && typeof frame.center === "function") {
        try {
          frame.center([target[0], target[1]]);
        } catch (error) {
          void error;
        }
      }
      render();
      notify("basemap-state", snapshot());
      return snapshot();
    }
    function clearBasemap() {
      state = void 0;
      cancelDrag();
      if (emitTimer) {
        clearTimeout(emitTimer);
        emitTimer = 0;
      }
      teardownVisual();
    }
    function onKeyDown(event) {
      if (!state || !state.settings.adjust || event.key !== "Escape" || event.repeat) return;
      const target = event.composedPath ? event.composedPath()[0] : event.target;
      if (isTextEntry(target) && !isOwnPanel(target)) return;
      event.preventDefault();
      event.stopPropagation();
      cancelDrag();
      state.settings.adjust = false;
      render();
      notify("basemap-state", snapshot());
    }
    function isTextEntry(element) {
      if (!element || typeof element.tagName !== "string") return false;
      if (element.isContentEditable === true) return true;
      if (element.tagName === "TEXTAREA" || element.tagName === "SELECT") return true;
      if (element.tagName !== "INPUT") return false;
      const type = String(element.getAttribute("type") || "text").toLowerCase();
      return !["checkbox", "radio", "range", "button", "submit", "reset", "file", "color"].includes(type);
    }
    function isOwnPanel(element) {
      if (!element || typeof element.getRootNode !== "function") return false;
      const root = element.getRootNode();
      const host = root && root.host;
      return Boolean(host && String(host.tagName || "").toLowerCase() === "ogf-better-id");
    }
    window.addEventListener("keydown", onKeyDown, true);
    ensureSubscribed();
    window.setTimeout(ensureSubscribed, 200);
    window.setTimeout(ensureSubscribed, 1500);
    return { accept };
  }
  function svg(tag, attrs) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    return element;
  }
  function directionArrow(points) {
    let bestLength = 0;
    let path = "";
    for (let index = 1; index < points.length; index++) {
      const [ax, ay] = points[index - 1];
      const [bx, by] = points[index];
      const x = (ax + bx) / 2;
      const y = (ay + by) / 2;
      const length = Math.hypot(bx - ax, by - ay);
      if (length <= bestLength || x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
      bestLength = length;
      const east = (bx - ax) / length;
      const south = (by - ay) / length;
      path = `M${x + 8 * east} ${y + 8 * south}L${x - 7 * east - 5 * south} ${y - 7 * south + 5 * east}L${x - 7 * east + 5 * south} ${y - 7 * south - 5 * east}Z`;
    }
    return path;
  }
})();
