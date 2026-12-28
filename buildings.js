import {connectPanel} from "./panel.js";
import {makeScene,shapes} from "./building-mesh.js";
import {renderer} from "./building-render.js";

const token=new URL(location.href).searchParams.get("session");
const dismiss=connectPanel("buildings",token,()=>dismiss());
const el=id=>document.getElementById(id);
const canvas=el("view"), painter=renderer(canvas);
const cam={windows:true,focus:-1};
let scene,drag,key,frame,settle,revision=0;
const fmt=n=>Number(n.toFixed(2))+" m";
const bound=(x,a,b)=>Math.max(a,Math.min(b,x));
function reset(top=false){
  Object.assign(cam,{az:top?0:.59,el:top?Math.PI/2:.51,x:0,y:0,zoom:1});
  request();
}
function request(fast=false){
  cancelAnimationFrame(frame);
  clearTimeout(settle);
  frame=requestAnimationFrame(()=>{
    if(!scene||!canvas.clientWidth||!canvas.clientHeight)return;
    const {step,span}=painter.draw(scene,cam,fast);
    el("scale").style.width=span+"px";
    el("scale").textContent=fmt(step);
    el("scale").hidden=!scene.items.length;
    el("north").style.transform="rotate("+Math.atan2(Math.sin(cam.az),Math.cos(cam.az)*Math.sin(cam.el))+"rad)";
  });
  if(fast)settle=setTimeout(()=>request(),140);
}
function focus(index) {
  if(!scene)return;
  const list=scene.items;
  cam.focus=list.length>1?index:-1;
  const item=list.length===1?list[0]:list[index];
  el("parts").value=String(item?list.indexOf(item):-1);
  const estimates=list.filter(i=>i.estimated).length;
  let detail="";
  if(item) {
    el("height").textContent=(item.estimated?"约 ":"")+fmt(item.height);
    el("base").textContent=fmt(item.base);
    el("floors").textContent=item.levels?(item.skip?(item.skip+1)+"–"+item.levels:item.levels+" 层"):"—";
    el("roof").textContent=shapes[item.shape];
    detail=[item.estimated?"高度为估算值":"高度取自 height",item.roof?"屋顶 "+fmt(item.roof):"",item.wallMat,item.roofMat].filter(Boolean).join(" · ");
  }else{
    for(const id of ["height","base","floors","roof"])el(id).textContent="—";
    if(list.length){
      el("height").textContent=fmt(scene.size[2]);
      el("base").textContent=fmt(Math.min(...list.map(i=>i.base)));
      el("roof").textContent=new Set(list.map(i=>i.shape)).size===1?shapes[list[0].shape]:"多种";
      detail="点击模型查看单体信息"+(estimates?" · "+estimates+" 个高度为估算值":"");
    }else detail="支持单选、多选和建筑关系";
  }
  el("status").classList.toggle("warning",!!scene.warnings.length);
  el("status").textContent=[detail,...scene.warnings].join(" · ");
  request();
}
function refresh({state,auto}){
  el("auto").checked=auto;
  const old=scene?.items[cam.focus]?.id;
  scene=makeScene(state);
  const list=scene.items, picker=el("parts");
  el("empty").hidden=!!list.length;
  el("empty").textContent=state.items.length||state.warnings.length?"当前选择没有可显示的建筑面":"请在 iD 中选择建筑或建筑关系";
  picker.replaceChildren();picker.disabled=list.length<2;
  if(list.length!==1)picker.add(new Option(list.length?"全部模型":"等待选择","-1"));
  list.forEach((item,i)=>picker.add(new Option((item.part?"分部 · ":"")+item.name+(item.name!==item.id?"  "+item.id:""),String(i))));
  const parts=list.filter(i=>i.part).length;
  el("count").textContent=parts&&parts===list.length?parts+" 个分部":list.length+" 个模型";
  const change=key!==state.key;
  if(change){reset();key=state.key;}
  focus(change?-1:list.findIndex(i=>i.id===old));
}
function adjust(dx,dy) {
  cam.az+=dx*.011;
  cam.el=bound(cam.el+dy*.009,.025,Math.PI/2);
  request(true);
}
function zoom(f,x=0,y=0){
  const next=bound(cam.zoom*f,.16,25),ratio=next/cam.zoom;
  cam.x=x+(cam.x-x)*ratio;cam.y=y+(cam.y-y)*ratio;cam.zoom=next;
  request(true);
}
canvas.addEventListener("pointerdown",e=>{
  if(drag)return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,move:false,pan:e.button!==0||e.shiftKey};
});
canvas.addEventListener("pointermove",e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.move&&Math.abs(dx)+Math.abs(dy)<3)return;
  drag.move=true;drag.x=e.clientX;drag.y=e.clientY;
  if(drag.pan){cam.x+=dx;cam.y+=dy;request(true);}
  else adjust(dx,dy);
});
canvas.addEventListener("pointerup",e=>{
  if(drag?.id===e.pointerId&&!drag.move&&!drag.pan)focus(painter.pick(e.offsetX,e.offsetY));
});
canvas.addEventListener("lostpointercapture",()=>{drag=null;request();});
canvas.addEventListener("contextmenu",e=>e.preventDefault());
canvas.addEventListener("wheel",e=>{
  e.preventDefault();
  zoom(Math.exp(-bound(e.deltaY*(e.deltaMode?16:1),-220,220)*.0016),e.offsetX-canvas.clientWidth/2,e.offsetY-canvas.clientHeight/2);
},{passive:false});
canvas.addEventListener("keydown",e=>{
  const action={ArrowLeft:()=>adjust(-12,0),ArrowRight:()=>adjust(12,0),ArrowUp:()=>adjust(0,12),
    ArrowDown:()=>adjust(0,-12),"+":()=>zoom(1.2),"=":()=>zoom(1.2),"-":()=>zoom(1/1.2),Home:()=>reset()}[e.key];
  if(action){e.preventDefault();action();}
});
el("top").onclick=()=>reset(true);
el("reset").onclick=()=>reset();
el("parts").onchange=e=>focus(+e.target.value);
el("windows").onchange=e=>{cam.windows=e.target.checked;request();};
window.addEventListener("keydown",e=>{if(e.key==="Escape")void dismiss();});
new ResizeObserver(()=>request()).observe(canvas);
async function call(op,payload){
  const rev=++revision;
  try{
    const result=await chrome.runtime.sendMessage({type:"tool",tool:"buildings",op,payload,token});
    if(!result?.ok)throw Error(result?.error||"无法连接编辑页，请重新打开预览");
    if(rev===revision)refresh(result.value);
  }catch(error){el("status").textContent=error.message;}
}
el("auto").onchange=e=>void call("auto",e.target.checked);
chrome.runtime.onMessage.addListener((m,sender)=>{
  if(sender.id===chrome.runtime.id&&m?.type==="building-state"&&m.token===token){revision++;refresh(m);}
});
void call("get");
