import {connectPanel} from "./panel.js";
import {prepareImage} from "./image.js";

const args = new URLSearchParams(location.search);
const tool = args.get("tool"), token = args.get("session");
const road = tool === "road";
if ((!road && tool !== "basemap") || !token) throw new Error("缺少地图会话");
document.title = "OGF Better iD · " + (road ? "道路宽度" : "自定义底图");
const el = id => document.getElementById(id);
const panel = el(tool);
panel.hidden = false;
const status = el("status");
let current = null, pending = {}, timer = 0, jobs = 0, uploading = false;
let queue = Promise.resolve(), warning = "";

function report(message, error=false) {
  status.textContent = message;
  status.toggleAttribute("data-error",error);
}
function value(id, number) {
  const input = el(id);
  if (document.activeElement !== input || input.type !== "number")
    input.value = String(Math.round(number*100)/100);
  if (input.type === "range") label(input);
}
function label(input) {
  const output = document.querySelector('output[for="'+input.id+'"]');
  output.textContent = input.value + (input.id === "cornerRadius" ? " 米" : "%");
}
function draw(state) {
  current = state;
  const s = state?.settings;
  if (road) {
    if (!s) throw new Error("无法读取道路设置。");
    for (const id of ["enabled","showRail","classScale","showLanes","roundCorners","smoothBends"]) el(id).checked = !!s[id];
    el("showRail").disabled=!s.enabled;
    value("laneWidth",s.laneWidth);
    value("cornerRadius",s.cornerRadius);
    for (const id of ["bendStrength","centerOpacity","opacity"]) value(id,s[id]*100);
    el("bendStrength").disabled = !s.smoothBends;
    el("cornerRadius").disabled = !s.roundCorners;
    report(s.enabled ? "已绘制 "+state.ways+" 条道路 · "+(state.railways||0)+" 条铁路" : "尚未启用道路宽度。");
  } else {
    el("imageSettings").disabled = !s;
    el("filename").textContent = el("filename").title = state?.name || "未加载底图";
    el("locked").checked = !s?.adjust;
    el("visible").checked = s?.visible ?? true;
    if (s) {
      value("width",s.size[0]); value("height",s.size[1]); value("rotation",s.rotation);
    } else {
      for (const id of ["width","height","rotation"]) el(id).value = "";
    }
    value("alpha",(s?.opacity ?? 0.7)*100);
    report(warning || (!s ? "选择图片后可调整位置和尺寸。" :
      !s.visible ? "底图已隐藏。" : !state.onScreen ? "底图位于视野外，可点击“定位”。" :
      s.adjust ? "可在地图上拖动、缩放和旋转，按 Esc 锁定。" : "已锁定地图上的拖动、缩放和旋转。"));
  }
  panel.disabled = uploading;
}

// Serialize updates so earlier replies cannot reset a slider mid-drag.
function send(op,payload) {
  jobs++;
  queue = queue.then(async()=>{
    const result = await chrome.runtime.sendMessage({type:"tool", tool, token, op, payload});
    if (!result?.ok) throw new Error(result?.error || "无法连接地图，请从 iD 重新打开窗口。");
    const data = result.value;
    if (op === "load" || op === "clear") warning = data.warning || "";
    current = data.state;
    if (jobs === 1 && !timer) draw(current);
  }).catch(error => {
    if (current && jobs === 1) draw(current);
    report(error.message,true);
  }).finally(()=>{jobs--;});
  return queue;
}
function flush() {
  clearTimeout(timer);
  timer = 0;
  if (Object.keys(pending).length) {
    const data = pending;
    pending = {};
    return send("update",data);
  }
  return queue;
}
function patch(key, val, immediate=false) {
  pending[key] = val;
  if (immediate) return flush();
  clearTimeout(timer);
  timer = setTimeout(flush,85);
}
chrome.runtime.onMessage.addListener((msg,sender)=>{
  if (sender.id !== chrome.runtime.id || msg?.type !== "tool-state" || msg.token !== token) return;
  if (!jobs && !timer && !uploading) draw(msg.state);
});

for (const input of panel.querySelectorAll('input[type="range"]')) {
  input.addEventListener("input",()=>{
    label(input);
    patch(input.id === "alpha" ? "opacity" : input.id, Number(input.value)/(input.id === "cornerRadius" ? 1 : 100));
  });
  input.addEventListener("change",flush);
}
for (const input of panel.querySelectorAll('input[type="checkbox"]')) {
  input.addEventListener("change",()=>{
    if (input.id === "ratio") return;
    if (input.id === "roundCorners") el("cornerRadius").disabled = !input.checked;
    if (input.id === "smoothBends") el("bendStrength").disabled = !input.checked;
    if (input.id === "locked") patch("adjust",!input.checked,true);
    else patch(input.id,input.checked,true);
  });
}
for (const input of panel.querySelectorAll('input[type="number"]')) {
  input.addEventListener("input",()=>{
    if (!input.value || !input.validity.valid) return;
    const v = Number(input.value);
    if (input.id === "width" || input.id === "height") {
      if (!current) return;
      const idx = input.id === "width" ? 0 : 1;
      const size = [...(pending.size || current.settings.size)];
      if (el("ratio").checked) {
        size[1-idx] *= v/size[idx];
        value(idx ? "width" : "height",size[1-idx]);
      }
      size[idx] = v;
      patch("size",size);
    } else patch(input.id,v);
  });
  input.addEventListener("blur",async()=>{
    await flush();
    if (current && !jobs && !timer && !status.hasAttribute("data-error")) draw(current);
  });
  input.addEventListener("keydown",e=>{ if(e.key==="Enter") input.blur(); });
}
async function load(file) {
  if (uploading || !file) return;
  uploading = true;
  panel.disabled = true;
  el("commit").disabled = true;
  await flush();
  report("正在读取图片…");
  try { await send("load",await prepareImage(file)); }
  catch (error) { report(error.message,true); }
  finally {
    uploading = false;
    panel.disabled = false;
    el("commit").disabled = false;
    el("file").value = "";
  }
}
if (!road) {
  el("pick").addEventListener("click",()=>el("file").click());
  el("file").addEventListener("change",()=>load(el("file").files[0]));
  for (const type of ["dragenter","dragover","dragleave","drop"]) {
    el("drop").addEventListener(type,event=>{
      event.preventDefault();
      el("drop").classList.toggle("over",type==="dragenter"||type==="dragover");
      if (type==="drop") void load(event.dataTransfer.files[0]);
    });
  }
  for (const op of ["fit","locate","clear"]) {
    el(op).addEventListener("click",()=>{ flush(); void send(op); });
  }
}
async function finish() {
  if (uploading) return;
  await flush();
  await dismiss();
}
const dismiss = connectPanel(tool, token, finish);
el("commit").addEventListener("click",finish);
window.addEventListener("keydown",event=>{
  if (event.key !== "Escape") return;
  if (!road && current?.settings.adjust) patch("adjust",false,true);
  else void finish();
});
window.addEventListener("pagehide",flush);
void send("get");
