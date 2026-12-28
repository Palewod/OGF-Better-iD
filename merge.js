import {connectPanel} from "./panel.js";
import {geometry,union} from "./area-engine.js";
const token=new URLSearchParams(location.search).get("session"),$=key=>document.getElementById(key);
const dismiss=connectPanel("merge",token,()=>dismiss());
let pending;
async function request(op,payload){
  const reply=await chrome.runtime.sendMessage({type:"tool",tool:"merge",op,token,payload});
  if(!reply?.ok)throw Error(reply?.error||"未连接 iD。");
  return reply.value.state;
}
function error(e){
  $("status").hidden=false;$("status").dataset.error="true";$("status").textContent=e.message;
}
async function load(){
  pending=null;
  $("summary").textContent="正在检查边界…";
  $("choices").replaceChildren();
  $("tags").hidden=$("status").hidden=$("commit").disabled=$("load").disabled=true;
  try{
    const {items,revision}=await request("get");
    const polygons=union(await geometry(),items.map(i=>i.polygons));
    const sets=new Map();
    items.forEach(({tags},i)=>{
      const pairs=Object.entries(tags).sort(([a],[b])=>a.localeCompare(b)),key=JSON.stringify(pairs);
      if(!sets.has(key))sets.set(key,{i,text:pairs.map(([k,v])=>k+"="+v).join("\n")||"无标签"});
    });
    pending={revision,polygons,choice:sets.size===1?0:null};
    $("summary").textContent=items.length+" 个区域 → "+(polygons.length>1||polygons[0].length>1?"1 个多边形关系":"1 个区域");
    $("tags").hidden=sets.size===1;
    $("commit").disabled=sets.size!==1;
    for(const {i,text} of sets.values()){
      const label=document.createElement("label"),radio=document.createElement("input");
      radio.type="radio";radio.name="choice";
      radio.onchange=()=>{pending.choice=i;$("commit").disabled=false;};
      label.append(radio,document.createTextNode(text));$("choices").append(label);
    }
  }catch(e){$("summary").textContent="";error(e);}
  finally{$("load").disabled=false;}
}
$("load").onclick=load;
$("commit").onclick=async()=>{
  if(pending?.choice==null)return;
  $("commit").disabled=$("load").disabled=$("tags").disabled=true;
  try{await request("finish",pending);await dismiss();}
  catch(e){error(e);$("load").disabled=false;}
};
window.addEventListener("keydown",e=>{if(e.key==="Escape")void dismiss();});
void load();