import {connectPanel} from "./panel.js";
import {defaultQuickPreset, quickPresets} from "./vendor/ofmp-quick-presets.js";
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const tool=query.get("tool"),token=query.get("session");
const dismiss=connectPanel(tool,token,()=>dismiss());
let index={groups:[],items:[]},state={},activeKey="";
$(tool).hidden=false;
function status(text=""){
  $("status").textContent=text;
  $("status").toggleAttribute("data-error",!!text);
}
async function run(op,payload){
  status();
  try{
    const reply=await chrome.runtime.sendMessage({type:"tool",token,tool,op,payload});
    if(!reply?.ok)throw Error(reply?.error||"未连接 iD。");
    update(reply.value);
    return true;
  }catch(e){status(e.message);return false;}
}
function update(value){
  if(value.state)state=value.state;
  if(tool==="curve"){
    $("start").textContent=state.active?"重新绘制":"开始绘制";
    $("undo").disabled=!state.points||!!state.selected;
    $("preset").disabled=!!state.selected&&$("replace").checked;
    $("cancel").disabled=!state.active;
    $("commit").disabled=!state.count;
    $("summary").textContent=!state.active||!state.points?"":(state.points+" 个控制点"+
      (state.count?"  ·  "+state.count+" 个节点"+(state.radius?"  ·  最小半径 "+state.radius+" m":""):""));
    explain();status(state.error);
    return;
  }
  if(value.auto!==undefined)$("auto").checked=value.auto;
  $("auto").disabled=state.hook===false;
  if(state.hook===false)status("当前 iD 未提供复制接口，可手动收录选择。");
  $("stop").hidden=!state.active;
  $("placementBar").hidden=!state.active;
  $("placement").textContent=state.active?state.name+" · 已放置 "+state.placed+" 份，Esc 退出":"";
  if(value.index){
    index=value.index;
    const prev=$("group").value;
    $("group").replaceChildren(new Option("全部模板","*"),...groupOptions());
    $("group").value=[...$("group").options].some(o=>o.value===prev)&&prev?prev:"*";
    if(prev===""&&loaded)$("group").value="";
    loaded=true;
  }
  if(value.index||activeKey!==state.key){activeKey=state.key;render();}
}
let loaded=false;
const groupOptions=()=>[new Option("未分组",""),...index.groups.map(g=>new Option(g.name,g.key))];
function promptEdit(text,initial,save,move=false){
  const dialog=$("dialog");
  $("question").textContent=text;
  $("name").hidden=initial===null||move;
  $("name").value=initial??"";
  $("target").hidden=!move;
  $("target").replaceChildren(...groupOptions());
  $("target").value=initial;
  dialog.returnValue="";
  dialog.onclose=()=>{
    if(dialog.returnValue==="ok")save(move?$("target").value:$("name").value.trim());
  };
  dialog.showModal();
  if(!$("name").hidden)$("name").select();
}
$("back").onclick=()=>$("dialog").close("cancel");
const make=(tag,cls,text)=>{
  const element=document.createElement(tag);element.className=cls;
  if(text!==undefined)element.textContent=text;
  return element;
};
const paths={
  up:"M5 14l7-7 7 7M12 7v13", down:"M5 10l7 7 7-7M12 17V4",
  rename:"M15 5l4 4M4 16L17 3a1.5 1.5 0 0 1 2 0l2 2a1.5 1.5 0 0 1 0 2L8 20l-5 1zM13 21h8",
  group:"M3 19V5a1 1 0 0 1 1-1h6l2.5 3H20a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM8 13h8m-3-3 3 3-3 3",
  delete:"M3 6h18M9 6V3h6v3M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7M14 10v7"
};
function iconButton(btn,name,label){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");
  const path=document.createElementNS(svg.namespaceURI,"path");
  path.setAttribute("d",paths[name]);svg.append(path);
  btn.replaceChildren(svg);btn.dataset.tip=label;btn.dataset.icon=name;
  btn.setAttribute("aria-label",label);
}
// Keep one hint outside the scrolling list so first and last rows don't clip it.
const hint=make("div","tool-tip");
hint.hidden=true;hint.setAttribute("aria-hidden","true");
document.body.append(hint);
let hintTarget;
function hideHint(){hint.hidden=true;hintTarget=null;}
function showHint(e){
  const btn=e.target.closest?.("button[data-tip]");
  if(!btn||btn.disabled)return;
  hintTarget=btn;
  hint.textContent=btn.dataset.tip;
  hint.hidden=false;
  const r=btn.getBoundingClientRect(),w=hint.offsetWidth,h=hint.offsetHeight;
  hint.style.left=Math.max(5,Math.min(innerWidth-w-6,r.left+(r.width-w)/2))+"px";
  hint.style.top=(r.top>h+9?r.top-h-7:r.bottom+7)+"px";
}
document.addEventListener("pointerover",showHint);
document.addEventListener("focusin",showHint);
for(const type of ["pointerout","focusout","pointerdown","scroll","keydown"])document.addEventListener(type,hideHint,true);
window.addEventListener("resize",()=>{if(hintTarget?.isConnected)showHint({target:hintTarget});});
function render(){
  hideHint();
  const group=$("group").value,q=$("search").value.trim().toLowerCase();
  const list=$("library"),fragment=document.createDocumentFragment();
  const filtered=index.items.filter(i=>(group==="*"||i.group===group)&&i.name.toLowerCase().includes(q));
  $("editGroup").disabled=$("deleteGroup").disabled=!group||group==="*";
  $("total").textContent=filtered.length+" 个模板";
  if(!filtered.length){
    const blank=make("div","empty");
    blank.append(make("strong","",q?"未找到匹配的模板":"这里还没有模板"),
      q?"换个名称或分组试试。":"在地图上选中一个或多个要素，点击「收录当前选择」，或开启自动收录后在 iD 中复制。");
    fragment.append(blank);
  }
  filtered.forEach((item,i)=>{
    const {key,name}=item;
    const row=make("div","item"+(activeKey===key?" current":""));
    const pick=make("button","pick");pick.title="预览并连续放置 · "+name;
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 56 56");
    const path=document.createElementNS(svg.namespaceURI,"path");
    for(const [k,v] of Object.entries({d:item.path,stroke:"#a3d1ff",fill:"none","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round"}))path.setAttribute(k,v);
    svg.append(path);
    const label=make("span","");
    label.append(make("strong","",name),make("small","",(index.groups.find(g=>g.key===item.group)?.name||"未分组")+" · "+item.count+" 项 · "+item.nodes+" 点"));
    pick.append(svg,label);pick.onclick=()=>run("place",{key});
    const actions=make("div","actions");
    function action(text,fn,disabled=false,title=text){
      const btn=make("button","");iconButton(btn,text,title);btn.setAttribute("aria-label",title+" · "+name);
      btn.disabled=disabled;btn.onclick=fn;actions.append(btn);
    }
    action("up",()=>run("sort",{key,target:filtered[i-1].key}),i===0,"上移");
    action("down",()=>run("sort",{key,target:filtered[i+1].key}),i===filtered.length-1,"下移");
    action("rename",()=>promptEdit("重命名模板",name,name=>run("rename",{key,name})),false,"改名");
    action("group",()=>promptEdit("移动到分组",item.group,group=>run("move",{key,group}),true),false,"分组");
    action("delete",()=>promptEdit("删除模板「"+name+"」？",null,()=>run("delete",{key})),false,"删除");
    row.append(pick,actions);fragment.append(row);
  });
  list.replaceChildren(fragment);
}
function options(){
  return {kind:document.querySelector("[name=kind]:checked").value,radius:$("radius").value,tolerance:$("tol").value,preset:$("preset").value,replace:$("replace").checked,continuous:$("arcMode").value==="chain",
    quickControl:$("quickControl").value,quickRate:$("quickRate").value,
    quickLength:$("quickLength").value,quickTangent:$("quickTangent").value,quickBranch:$("quickBranch").value,
    quickRadiusStep:$("quickRadiusStep").value};
}
let initialRadius=$("radius").value, quickRadius="";
function applyQuickPreset(name) {
  const preset = quickPresets.get(name);
  if (!preset) return;
  const { radius, length, tangent, step } = preset;
  $("radius").value = quickRadius = String(radius);
  $("quickRate").value = String(Number((1e6 / (radius * length)).toPrecision(10)));
  $("quickLength").value = String(length);
  $("quickTangent").value = String(tangent);
  $("quickRadiusStep").value = step ?? "";
}
const dual=()=>options().kind==="arc"&&$("arcMode").value==="pair";
let lastDual=false,manualPreset="",pairPreset="auto";
function explain(){
  const {kind,continuous,quickControl}=options();
  const arc=kind==="arc",quick=kind==="quick",pair=dual(),chain=arc&&continuous;
  $("curve").classList.toggle("quick-mode",quick);
  $("quickFields").hidden=!quick;
  $("quickRateField").hidden=quickControl==="length";
  $("quickLengthField").hidden=quickControl!=="length";
  $("selection").hidden=quick;
  if(quick)$("radiusField").firstChild.nodeValue="最小半径（米）";
  if(pair!==lastDual){
    if(pair)manualPreset=$("preset").value;else pairPreset=$("preset").value;
    $("preset").value=pair?pairPreset:manualPreset;
    lastDual=pair;
  }
  $("autoRamp").hidden=!pair;
  $("arcField").hidden=!arc;
  $("pairField").hidden=!pair;
  $("manual").hidden=pair;
  $("replacement").hidden=pair||quick;
  $("radiusField").hidden=arc&&!pair;
  $("straight").hidden=!chain||!state.chain||state.points<3;
  $("straight").disabled=!state.count;
  $("straight").textContent=state.line?"改接圆弧":"接直线";
  $("undo").textContent=pair?"移除此弧":"退一点";
  $("undo").disabled=pair?!state.pairs?.length:!state.points||!!state.selected;
  $("instructions").textContent=pair?(state.pairs?.length?"拖动圆点调整半径":"请选择两条单行线"):
    quick?(state.points?"继续落点 · Enter 完成 · Ctrl+Z 退一点":"点地图起点，光标旁可输入半径"):
    !arc?"点击起点、转角和终点绘制":state.line?"点击直线终点":chain&&state.chain&&state.points>=3?
    (state.count?"沿切线接直线，偏离后接圆弧":"点击圆弧终点"):"点击起点、经过点和终点绘制";
  if(!pair)return;
  const list=state.pairs||[],cur=list[state.index];
  const inferred=cur?.inferred==="motorway_link"?"高速公路匝道":cur?.inferred==="trunk_link"?"干线连接道":"无";
  $("autoRamp").textContent=cur?"自动 · "+inferred:"自动识别";
  $("shortArc").disabled=$("longArc").disabled=!cur;
  $("shortArc").checked=!cur?.loop;
  $("longArc").checked=!!cur?.loop;
  if(cur?.extended)$("instructions").textContent="已沿原线端点补齐直线";
  $("side").hidden=!cur||cur.total<2;
  $("side").title=cur?cur.from+" → "+cur.to:"";
  $("pair").textContent=cur?"再加一条":"添加所选双线";
  $("radiusField").firstChild.nodeValue=cur?"当前半径（米）":"目标半径（米）";
  if(cur&&document.activeElement!==$("radius"))$("radius").value=cur.radius;
  $("radius").title=cur?"可调范围 "+cur.min.toFixed(2)+"–"+cur.max.toFixed(2)+" 米":"初始半径";
  $("rampList").replaceChildren(...list.map((r,i)=>{
    const btn=make("button","", (i+1)+(r.loop?" ↻ ":" · ")+r.radius+" m");
    btn.setAttribute("aria-pressed",String(i===state.index));
    btn.onclick=()=>run("focusPair",{index:i});return btn;
  }));
  $("summary").textContent=cur?list.length+" 条圆弧 · "+state.count+" 个节点":"";
  if(cur)$("summary").title="通行方向 "+cur.from+" → "+cur.to;
}
if(tool==="curve"){
  const preset = $("quickPreset");
  preset.replaceChildren(...Array.from(quickPresets, ([id, { label }]) => new Option(label, id)), new Option("自定义", "custom"));
  preset.value = defaultQuickPreset;
  applyQuickPreset(preset.value);
  $("pair").title="按所选线的通行方向连接";
  explain();
  $("curve").onchange=async e=>{
    const key=e.target;
    if(key.name==="span"){await run("loop");return;}
    if(key.name==="kind"||key.id==="arcMode"){
      if(state.active)await run("stop");
      $("radius").value=options().kind==="quick"?quickRadius:initialRadius;
      $("radiusField").firstChild.nodeValue="目标半径（米）";
      $("radius").title="";
      explain();
      if(dual())await run("pair",options());
      else if(options().kind==="quick")await run("start",options());
      return;
    }
    if(key.id==="radius"){
      if(dual()&&state.pairs?.length){
        if(!key.value||+key.value<=0){status("请输入有效半径。");return;}
        const ok=await run("sizePair",{radius:+key.value});
        if(ok&&state.pairs){
          const actual=state.pairs[state.index].radius;
          if(Math.abs(actual-Number(key.value))>.01)status("已取最近可用半径 "+actual+" 米。");
          key.value=actual;
        }
        return;
      }
      if(options().kind==="quick")quickRadius=key.value;else initialRadius=key.value;
    }
    if (key.id === "quickPreset") applyQuickPreset(key.value);
    if (options().kind === "quick" && ["radius", "quickRate", "quickLength", "quickTangent", "quickRadiusStep"].includes(key.id)) {
      preset.value = "custom";
    }
    explain();if(state.active)void run("options",options());
  };
  for(const op of ["start","selection","undo","pair","side","straight"])$(op).onclick=()=>run(op,options());
  $("commit").onclick=()=>run("finish");
  $("cancel").onclick=()=>run("stop");
}else{
  iconButton($("editGroup"),"rename","分组改名");
  iconButton($("deleteGroup"),"delete","删除分组");
  $("auto").onchange=async()=>{if(!await run("auto",$("auto").checked))$("auto").checked=!$("auto").checked;};
  $("capture").onclick=()=>run("capture",{group:$("group").value});
  $("group").onchange=render;
  $("search").oninput=render;
  $("stop").onclick=()=>run("stop");
  $("addGroup").onclick=()=>promptEdit("新建分组","",async name=>{
    if(await run("addGroup",{name})){$("group").value=index.groups.at(-1).key;render();}
  });
  $("editGroup").onclick=()=>{
    const g=index.groups.find(g=>g.key===$("group").value);
    if(g)promptEdit("重命名分组",g.name,name=>run("renameGroup",{group:g.key,name}));
  };
  $("deleteGroup").onclick=()=>promptEdit("删除此分组？组内模板将移至未分组。",null,()=>run("deleteGroup",{group:$("group").value}));
}
chrome.runtime.onMessage.addListener((msg,sender)=>{
  if(sender.id!==chrome.runtime.id||msg?.type!=="draft-state"||msg.token!==token)return;
  if(msg.value?.pairSelection){if(tool==="curve"&&dual())void run("pair",{...options(),radius:initialRadius});return;}
  update(msg.value);
});
window.addEventListener("keydown",e=>{
  if($("dialog").open)return;
  if (tool === "curve" && state.active && options().kind === "quick" &&
      (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "z" &&
      !e.target.closest("input,textarea,select,[contenteditable=true]")) {
    e.preventDefault();
    void run("undo");
    return;
  }
  if(e.key==="Enter"&&tool==="curve"&&state.count&&e.target===document.body){e.preventDefault();void run("finish");return;}
  if(e.key==="Escape"){
    e.preventDefault();if(state.active)void run("stop");else void dismiss();
  }
});
if (tool === "curve") void run("start", options());
else void run("get");
