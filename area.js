import {geometry,blocks} from "./area-engine.js";
import {connectPanel} from "./panel.js";
const $=id=>document.getElementById(id);
const token=new URLSearchParams(location.search).get("session");
const dismiss=connectPanel("area",token,()=>dismiss());
let state={active:false},serial=0;
function parseTags(preset,text){
  const tags=Object.create(null);
  if(preset){
    const [k,v]=preset.split("=");
    tags[k]=v;
  }
  const seen=new Set();
  for(const [i,row] of text.split(/\r?\n/).entries()){
    if(!row.trim())continue;
    const at=row.indexOf("="),k=row.slice(0,at).trim(),v=row.slice(at+1).trim();
    if(at<1||!k||!v||k.length>255||v.length>255||["__proto__","prototype","constructor"].includes(k))
      throw Error("请检查第 "+(i+1)+" 行标签。");
    if(seen.has(k))throw Error("第 "+(i+1)+" 行标签重复。");
    seen.add(k);tags[k]=v;
  }
  if(!Object.keys(tags).length)throw Error("请输入区域标签。");
  if(tags.area==="no")throw Error("请移除 area=no。");
  if(!preset&&!tags.area&&!["building","landuse","natural","leisure"].some(k=>tags[k]))tags.area="yes";
  return tags;
}
function shape(){return document.querySelector("[name=shape]:checked").value;}
function number(key,min=0){
  const v=$(key).valueAsNumber;
  if(!Number.isFinite(v)||v<min||v>5000)throw Error(({width:"宽度",radius:"切角半径",setback:"退界"})[key]+"范围为 "+min+"–5000 米。");
  return v;
}
function readOptions(){
  const tags=parseTags($("preset").value,$("tags").value);
  const fill=shape()==="fill",strip=shape()==="box"&&$("method").value==="strip";
  return {shape:shape(),square:$("method").value==="square",strip,width:strip?number("width",.2):0,
    grade:+$("grade").value,setback:fill?number("setback"):0,radius:fill?number("radius"):0,
    tags,density:fill?-1:Number($("density").value)};
}
function display(error=""){
  const fill=shape()==="fill",circle=shape()==="circle",strip=$("method").value==="strip";
  $("boxField").hidden=fill||circle;
  $("widthField").hidden=!strip;
  $("fillField").hidden=!fill;
  $("hint").textContent=fill?(state.active?"点击围合区块":"退界从道路中心线算起"):circle?(state.points?"点击圆周上的一点":"点击圆心和圆周上的一点"):strip?(state.points?"点击终点":"点击中线的起点和终点"):(state.points?"点击对角顶点":"点击对角的两个顶点");
  const preset=$("preset").value;
  $("tags").placeholder=preset==="building=yes"?"building=apartments":preset==="leisure=park"?"name=滨江公园":"key=value";
  let tags;
  try{tags=readOptions().tags;}catch{tags={building:preset==="building=yes"?"yes":""};}
  $("random").hidden=fill||!tags.building||tags.building==="no";
  const manual=!!(tags.height||tags["building:levels"]);
  $("density").disabled=manual;
  $("range").textContent=manual?"使用自定义标签":["","1–3 层 · 3–9 米","4–9 层 · 12–27 米","10–18 层 · 30–54 米","19–40 层 · 57–120 米"][$("density").selectedIndex];
  $("undo").hidden=!state.points;
  $("commit").classList.toggle("running",state.active);
  $("commit").textContent=state.active?"结束绘制":"开始绘制";
  $("status").textContent=error||(state.active&&fill&&state.available===0?"未找到可填充区块。":"")||(state.active&&state.placed?"已绘制 "+state.placed+" 个 · "+state.detail:"");
  $("status").hidden=!$("status").textContent;
  $("status").toggleAttribute("data-error",!!error);
}
async function request(op,payload){
  const reply=await chrome.runtime.sendMessage({type:"tool",token,tool:"area",op,payload});
  if(!reply?.ok)throw Error(reply?.error||"未连接 iD。");
  return reply.value;
}
function selectShape(value){
  if(["circle","box","fill"].includes(value))document.querySelector('[name=shape][value="'+value+'"]').checked=true;
}
async function run(op){
  const ticket=++serial;
  try{
    let payload;
    if(op==="start"||op==="options"){
      payload=readOptions();
      if(payload.shape==="fill"){
        const {state:roads}=await request("roads",{grade:payload.grade});
        const g=await geometry();
        if(ticket!==serial)return;
        payload.blocks=blocks(g,roads.lines,payload.setback,payload.radius);
        payload.revision=roads.revision;
      }
    }
    if(ticket!==serial)return;
    const reply=await request(op,payload);
    if(ticket!==serial)return;
    if(reply.shape)selectShape(reply.shape);
    state=reply.state;display();
  }catch(e){
    if(ticket!==serial)return;
    if(state.active&&op==="options"&&e.message.includes("路网已变化")){
      setTimeout(()=>{if(ticket===serial&&state.active)void run("options");},250);
      return;
    }
    if(state.active&&op==="options")await run("stop");
    display(e.message);
  }
}
document.querySelector("main").addEventListener("change",e=>{
  if(e.target===$("tags"))return;
  display();
  if(state.active)void run("options");
});
$("tags").addEventListener("input",()=>{
  $("tags").removeAttribute("aria-invalid");display();
  if(state.active)void run("options");
});
$("undo").onclick=()=>run("undo");
$("commit").onclick=()=>run(state.active?"stop":"start");
chrome.runtime.onMessage.addListener((msg,sender)=>{
  if(sender.id!==chrome.runtime.id||msg?.type!=="draft-state"||msg.token!==token)return;
  if(msg.value?.shape){selectShape(msg.value.shape);display();if(state.active)void run("options");return;}
  if(!msg.value?.state)return;
  if(msg.value.state.refresh){if(state.active&&shape()==="fill")void run("options");return;}
  state=msg.value.state;display();
});
window.addEventListener("keydown",e=>{
  if(e.key==="Escape"){e.preventDefault();if(state.active)void run("stop");else void dismiss();}
});
display();void run("get");
