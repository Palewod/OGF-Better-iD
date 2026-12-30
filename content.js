"use strict";
(() => {
  // src/shared.ts
  var bridgeName = "ogf-better-id-v1";
  var defaultShortcut = "Alt+S";
  var defaultBasemapShortcut = "Alt+B";
  var defaultRoadShortcut = "Alt+R";
  var imageKey = "basemap.image";
  var settingsKey = "basemap.settings";
  var roadSettingsKey = "road.settings";
  function isEditorPath(path) {
    return path === "/id" || path === "/edit";
  }
  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }
  // src/content.ts
  if (isEditorPath(location.pathname)) {
    const pending = /* @__PURE__ */ new Map();
    let ready = false;
    const readyTimer = window.setTimeout(() => {
      if (ready) return;
      const mount = () => {
        if (ready || !document.body || document.getElementById("ogf-better-id-warning")) return;
        // The outer /edit page and its /id frame both receive the content script.
        // Only the document hosting the editor can report its connection status.
        if (document.querySelector("ogf-better-id") ||
            (!document.querySelector("svg.surface") && document.querySelector('iframe[src*="/id"]'))) return;
        const warning = document.createElement("div");
        warning.id = "ogf-better-id-warning";
        warning.textContent = "OGF Better iD：还没有连接到 iD 编辑器。iD 加载较慢时可以先等一会儿；如果一直看不到顶栏工具按钮，请刷新页面，或检查浏览器是否在该站点禁用了扩展。";
        warning.style.cssText = "position:fixed;z-index:2147483647;left:50%;bottom:84px;transform:translateX(-50%);max-width:520px;padding:8px 12px;border-radius:8px;background:#7a2e23;color:#fff;font:13px/1.5 system-ui,'Microsoft YaHei UI',sans-serif;box-shadow:0 6px 20px #0006;";
        document.body.append(warning);
        window.setTimeout(() => {
          if (ready) {
            const node = document.getElementById("ogf-better-id-warning");
            if (node) node.remove();
          }
        }, 4000);
      };
      mount();
    }, 20000);
    function clearReadyWarning() {
      window.clearTimeout(readyTimer);
      const warning = document.getElementById("ogf-better-id-warning");
      if (warning) warning.remove();
    }
    let opening = false;
    let session;
    let shortcut = "";
    let basemapShortcut = "";
    let widget;
    let shadow;
    let notice;
    let noticeTimer;
    let basemapState = null;
    let roadState = null;
    let roadShortcut = "";
    let saveTimer = 0;
    const elements = {};

    function notify(text) {
      if (!notice) return;
      clearTimeout(noticeTimer);
      notice.textContent = text;
      notice.hidden = false;
      noticeTimer = window.setTimeout(() => {
        if (notice) notice.hidden = true;
      }, 5500);
    }

    function callEditor(request, timeout = 4500) {
      return new Promise((resolve) => {
        const id = crypto.randomUUID();
        const timer = window.setTimeout(() => {
          pending.delete(id);
          resolve({ ok: false, error: "\u65E0\u6CD5\u8FDE\u63A5\u5F53\u524D iD \u4F1A\u8BDD\uFF0C\u8BF7\u5237\u65B0\u7F16\u8F91\u9875\u540E\u91CD\u8BD5\u3002" });
        }, timeout);
        pending.set(id, (result) => {
          clearTimeout(timer);
          resolve(result);
        });
        window.postMessage({ bridge: bridgeName, from: "content", id, request }, location.origin);
      });
    }

    async function askEditor(request, timeout) {
      const result = await callEditor(request, timeout);
      if (!result || !result.ok) throw new Error(result && result.error ? result.error : "\u65E0\u6CD5\u8FDE\u63A5\u5F53\u524D iD \u4F1A\u8BDD\uFF0C\u8BF7\u5237\u65B0\u7F16\u8F91\u9875\u540E\u91CD\u8BD5\u3002");
      return result.value;
    }

    // ---------------------------------------------------------------------
    // 平行线（既有功能）
    // ---------------------------------------------------------------------
    async function openSelected() {
      if (opening) return { ok: true };
      if (showExisting("parallel")) return {ok:true};
      opening = true;
      try {
        const selected = await callEditor({ action: "open-selection" });
        if (!selected.ok) throw new Error(selected.error);
        if (!selected.value || typeof selected.value.token !== "string") throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u7EBF\u3002");
        session = selected.value;
        await mountPanel("parallel");
        return { ok: true };
      } catch (error) {
        const active = session;
        session = void 0;
        if (active) await callEditor({ action: "cancel", token: active.token });
        const message = errorMessage(error);
        notify(message);
        return { ok: false, error: message };
      } finally {
        opening = false;
      }
    }

    // ---------------------------------------------------------------------
    // 自定义底图
    // ---------------------------------------------------------------------
    async function persistImage(prepared) {
      if (!prepared.persisted) {
        await chrome.storage.local.remove(imageKey).catch(() => void 0);
        return false;
      }
      try {
        await chrome.storage.local.set({ [imageKey]: { dataUrl: prepared.dataUrl, name: prepared.name, natural: prepared.natural } });
        return true;
      } catch (error) {
        void error;
        return false;
      }
    }

    function scheduleSave(immediate) {
      if (!basemapState) return;
      clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        const state = basemapState;
        if (!state) return;
        void chrome.storage.local.set({ [settingsKey]: { ...state.settings, adjust: false } }).catch(() => void 0);
      }, immediate ? 0 : 400);
    }

    // The popup only holds controls. The editor document owns the image,
    // state and persistence, so dragging and saving continue after it closes.
    const live = new Set();
    const lastSent = {};
    let restoring;
    async function openTool(tool) {
      try {
        await mountPanel(tool);
        return {ok:true};
      } catch (error) {
        notify(errorMessage(error));
        return {ok:false, error:errorMessage(error)};
      }
    }
    function setState(tool, state) {
      if (tool === "road") roadState = state;
      else basemapState = state;
      const button = tool === "road" ? elements.roadButton : elements.basemapButton;
      button?.classList.toggle("has-data", tool === "road" ? !!state?.settings.enabled : !!state);
      if (!live.has(tool)) return;
      const json = JSON.stringify(state);
      if (lastSent[tool] === json) return;
      lastSent[tool] = json;
      void chrome.runtime.sendMessage({ type:"tool-state", token:panels.get(tool)?.token, state }).catch(()=>{});
    }
    async function restore(tool) {
      try {
        if (tool === "road") {
          const data = await chrome.storage.local.get(roadSettingsKey);
          setState(tool, await askEditor({ action:"road-update", settings:data[roadSettingsKey] || {} }));
        } else {
          const data = await chrome.storage.local.get([imageKey, settingsKey]);
          const image = data[imageKey];
          if (!image?.dataUrl || !Array.isArray(image.natural)) return;
          setState(tool, await askEditor({ action:"basemap-load", dataUrl:image.dataUrl,
            name:image.name, natural:image.natural, settings:{...data[settingsKey],adjust:false} },12000));
        }
      } catch (error) { notify("恢复设置失败，" + errorMessage(error)); }
    }
    async function handleTool(tool, op, payload) {
      await restoring;
      if (op === "get") {
        live.add(tool);
        if (tool === "road" && !roadState) setState(tool, await askEditor({action:"road-get"}));
        return {state:tool === "road" ? roadState : basemapState};
      }
      if (tool === "road" && op === "update") {
        const state = await askEditor({action:"road-update", settings:payload},6000);
        setState(tool,state);
        await chrome.storage.local.set({[roadSettingsKey]:state.settings});
        return {state};
      }
      if (tool !== "basemap" || !["update","fit","locate","load","clear"].includes(op))
        throw new Error("不支持此操作。");
      if (op === "clear") {
        await askEditor({action:"basemap-clear"});
        clearTimeout(saveTimer);
        setState(tool,null);
        await chrome.storage.local.remove([imageKey,settingsKey]);
        return {state:null};
      }
      const request = {action:"basemap-"+op};
      if (op === "load") {
        request.dataUrl = payload.dataUrl;
        request.natural = payload.natural;
        request.name = payload.name;
      } else if (op === "update") request.settings = payload;
      const state = await askEditor(request,12000);
      setState(tool,state);
      let warning = "";
      if (op === "load" && !(await persistImage(payload))) {
        await chrome.storage.local.remove(imageKey).catch(()=>{});
        warning = "图片仅本次有效，刷新后需重新选择。";
      }
      scheduleSave(true);
      return {state,warning};
    }
    let collect=false;
    async function syncCapture(enabled){
      collect=!!enabled;
      publishDraft("templates",{auto:collect});
      if(ready)await askEditor({action:"draft",tool:"templates",op:"auto",payload:collect});
    }
    chrome.storage.onChanged?.addListener((changes,area)=>{
      if(area==="local"&&changes["templates.auto"])void syncCapture(changes["templates.auto"].newValue).catch(()=>{});
    });
    function publishDraft(tool,value){
      const token=panels.get(tool)?.token;
      if(token)void chrome.runtime.sendMessage({type:"draft-state",token,value}).catch(()=>{});
    }
    async function library(op,payload){
      const r=await chrome.runtime.sendMessage({type:"library",op,payload});
      if(!r?.ok)throw Error(r?.error||"无法读取本地模板。");
      return r.value;
    }
    async function saveTemplate(data,group){
      const index=await library("add",{data,group});
      publishDraft("templates",{index});
      notify("已收录模板 · "+index.items[0].name);
      return {index};
    }
    let areaShape="box";
    async function dispatchDraft(panel,op,payload){
      const tool=panel.tool;
      const command=(op,payload)=>askEditor({action:"draft",tool,op,payload},30000);
      if(tool==="templates"){
        if(op==="get"||op==="auto"){
          if(op==="auto")await chrome.storage.local.set({"templates.auto":!!payload});
          await syncCapture(op==="auto"?payload:(await chrome.storage.local.get("templates.auto"))["templates.auto"]);
          return {auto:collect,index:await library("list"),state:await command("get")};
        }
        if(op==="capture")return saveTemplate(await command("capture"),payload?.group);
        if(op==="place"){
          payload=await library("load",payload);
          if(!payload?.data)throw Error("未找到该模板的数据。");
        }else if(op!=="stop"){
          const index=await library(op,payload);
          if(op==="delete"&&(await command("get")).key===payload.key)await command("stop");
          return {index};
        }
      }
      if(panels.get(tool)!==panel)throw Error("窗口已关闭。");
      return {state:await command(op,payload),shape:tool==="area"&&op==="get"?areaShape:undefined};
    }
    function updateTitles() {
      if (elements.parallelButton) elements.parallelButton.title = shortcut ? "\u4E3A\u6240\u9009\u7EBF\u521B\u5EFA\u5E73\u884C\u7EBF\uFF08" + shortcut + "\uFF09" : "\u4E3A\u6240\u9009\u7EBF\u521B\u5EFA\u5E73\u884C\u7EBF";
      for(const [btn,key] of [[elements.basemapButton,basemapShortcut],[elements.roadButton,roadShortcut]]){
        if(!btn||!key)continue;
        btn.setAttribute("data-key",key);
        const tip=btn.querySelector?.("b");if(tip)tip.textContent="快捷键　"+key;
      }
    }

    let selection = {key:"",items:[],warnings:[]}, auto3D=true, manual3D=false, ignoredKey="";
    const autoReady = chrome.storage.local.get("building.auto").then(data=>{
      auto3D=data["building.auto"]!==false;
    }).catch(()=>{});
    function sendBuildings(){
      const p=panels.get("buildings");
      if(p)void chrome.runtime.sendMessage({type:"building-state",token:p.token,state:selection,auto:auto3D}).catch(()=>{});
    }
    let committedPair="";
    async function updateBuildings(state){
      await autoReady;
      if(state.key!==selection.key){
        ignoredKey="";
        if(/^w-?\d+,w-?\d+$/.test(state.key)&&panels.has("curve")&&state.key.split(",").sort().join(",")!==committedPair)publishDraft("curve",{pairSelection:true});
        committedPair="";
      }
      selection=state;
      const p=panels.get("buildings");
      const display=state.items.length||state.warnings.length;
      if(!display && p && !manual3D){unmount(p);return;}
      if(!p && display && auto3D && ignoredKey!==state.key){
        const result=await openTool("buildings");
        if(!result?.ok)return;
        if(!manual3D&&!selection.items.length&&!selection.warnings.length && panels.has("buildings"))unmount(panels.get("buildings"));
      }
      sendBuildings();
    }
    const panels = new Map();
    const openingTools = new Set();
    const labels = {area:"几何",merge:"合并区域",curve:"曲线",templates:"模板",buildings:"3D 建筑预览",parallel:"平行线", basemap:"自定义底图", road:"道路宽度"};
    let layer, topIndex = 0;

    function position(p, x = p.x, y = p.dockY ?? p.y) {
      const width=p.box.offsetWidth*p.scale,height=p.box.offsetHeight*p.scale;
      p.x=Math.max(6,Math.min(x,window.innerWidth-width-6));
      p.y=Math.max(6,Math.min(y,window.innerHeight-height-8));
      p.box.style.left=p.x+"px";
      p.box.style.top=p.y+"px";
    }
    function scalePanel(p,value){
      const max=Math.min(2,(window.innerWidth-12)/Math.max(1,p.box.offsetWidth));
      p.scale=Math.min(max,Math.max(.75,value));
      p.box.style.transform=p.scale===1?"none":"scale("+p.scale+")";
      // Leave the title and bottom handles reachable. Scroll inside tall tools.
      p.frame.style.maxHeight=Math.max(60,Math.floor((window.innerHeight-(p.dockY!=null?72:16))/p.scale)-51)+"px";
    }
    function corners(p){
      const grips=[];
      for(const corner of ["nw","ne","sw","se"]){
        const grip=document.createElement("span");
        grip.className="corner "+corner;
        grip.title="拖动等比例缩放，双击恢复默认大小";
        const left=corner.endsWith("w"),top=corner.startsWith("n");
        grip.addEventListener("pointerdown",e=>{
          if(e.button!==0||p.resize||p.frame.hidden)return;
          e.preventDefault();
          const w=p.box.offsetWidth,h=p.box.offsetHeight;
          p.resize={id:e.pointerId,x:e.clientX,y:e.clientY,w,h,scale:p.scale,
            fixedX:p.x+(left?w*p.scale:0),fixedY:p.y+(top?h*p.scale:0)};
          grip.setPointerCapture(e.pointerId);
        });
        grip.addEventListener("pointermove",e=>{
          const start=p.resize;
          if(!start||start.id!==e.pointerId)return;
          const dx=(e.clientX-start.x)*(left?-1:1),dy=(e.clientY-start.y)*(top?-1:1);
          const {w,h}=start;
          p.dockY=null;
          scalePanel(p,start.scale+(dx*w+dy*h)/(w*w+h*h));
          position(p,start.fixedX-(left?p.box.offsetWidth*p.scale:0),
            start.fixedY-(top?p.box.offsetHeight*p.scale:0));
        });
        const release=e=>{if(p.resize?.id===e.pointerId)p.resize=null;};
        for(const type of ["pointerup","pointercancel","lostpointercapture"])grip.addEventListener(type,release);
        grip.addEventListener("dblclick",()=>{scalePanel(p,1);position(p);});
        grips.push(grip);
      }
      return grips;
    }
    function watchPageZoom(){
      let pixel=window.devicePixelRatio||1, pinch=window.visualViewport?.scale||1,query;
      function update(){
        const next=window.devicePixelRatio||1, visual=window.visualViewport?.scale||1;
        const reset=next!==pixel||pinch!==visual;
        if(next!==pixel){pixel=next;watchResolution();}
        pinch=visual;
        panels.forEach(p=>{
          p.resize=null;
          scalePanel(p,reset?1:p.scale);
          position(p);
        });
      }
      function watchResolution(){
        query?.removeEventListener?.("change",update);
        query=window.matchMedia?.("(resolution: "+pixel+"dppx)");
        query?.addEventListener?.("change",update);
      }
      watchResolution();
      window.addEventListener("resize",update);
      window.visualViewport?.addEventListener("resize",update);
    }
    function fold(p, collapsed) {
      p.frame.hidden = collapsed;
      p.toggle.textContent = collapsed ? "+" : "−";
      p.toggle.title = collapsed ? "展开" : "折叠";
      p.toggle.setAttribute("aria-expanded", String(!collapsed));
      position(p);
    }
    function raise(p) {
      p.box.style.zIndex = String(++topIndex);
    }
    function showExisting(tool) {
      const p = panels.get(tool);
      if (!p) return false;
      fold(p,false);
      raise(p);
      return true;
    }
    function unmount(p) {
      if (panels.get(p.tool) !== p) return;
      if(p.tool==="buildings"){ignoredKey=selection.key;manual3D=false;}
      if(["templates","curve","area","merge"].includes(p.tool))void callEditor({action:"draft",tool:p.tool,op:"stop"});
      panels.delete(p.tool);
      p.box.remove();
      elements[p.tool+"Button"].classList.toggle("active",false);
      live.delete(p.tool);
      delete lastSent[p.tool];
      if (p.tool === "parallel" && session) {
        const token = session.token;
        session = undefined;
        void callEditor({action:"cancel",token});
      }
    }
    async function mountPanel(tool) {
      if (showExisting(tool) || openingTools.has(tool)) return;
      openingTools.add(tool);
      try {
        // A fresh token for each frame, distinct from the editor's selection ID.
        const token = crypto.randomUUID();
        const result = await chrome.runtime.sendMessage({type:"open",tool,token});
        if (!result?.ok || !result.url) throw new Error(result?.error || "无法打开工具窗口。");
        const box = document.createElement("section");
        box.className = "panel "+tool;
        box.setAttribute("role","dialog");
        box.setAttribute("aria-label",labels[tool]);
        const bar = document.createElement("header");
        const title = document.createElement("strong");
        title.textContent = labels[tool];
        title.title = "拖动位置，双击折叠或展开";
        const toggle = document.createElement("button");
        const close = document.createElement("button");
        close.textContent = "×";
        close.title = "关闭";
        const frame = document.createElement("iframe");
        frame.title = labels[tool];
        frame.style.height = ({merge:270,area:495,templates:643,curve:585,buildings:494,road:583,basemap:498,parallel:312})[tool] + "px";
        frame.src = result.url;
        const slot = [0,1,2,3,4,5,6,7].find(i=>![...panels.values()].some(p=>p.slot===i));
        const p = {box,frame,toggle,tool,token,slot,scale:1,dockY:78};
        bar.append(title,toggle,close);
        box.append(bar,frame,...corners(p));
        panels.set(tool,p);
        layer.append(box);
        scalePanel(p,1);
        const step = box.offsetWidth+12;
        const cols = Math.max(1,Math.floor((window.innerWidth-64)/step));
        p.x = window.innerWidth - step * (slot % cols + 1) - 54;
        p.dockY=78+Math.floor(slot/cols)*42;
        if (slot>0) {
          const others=[...panels.values()].filter(q=>q!==p);
          const left=Math.min(...others.map(q=>q.x))-step;
          if(left>=6)p.x=left;
          else {p.x=window.innerWidth-step-54-(slot%3)*24;p.dockY+=slot*36;}
        }
        fold(p,false);
        raise(p);
        elements[tool+"Button"].classList.toggle("active",true);
        box.addEventListener("pointerdown",()=>raise(p),true);
        for (const event of ["pointerdown","mousedown","click","dblclick","wheel","touchstart"])
          box.addEventListener(event,e=>e.stopPropagation());
        toggle.addEventListener("click",()=>fold(p,!frame.hidden));
        title.addEventListener("dblclick",()=>fold(p,!frame.hidden));
        close.addEventListener("click",async()=>{
          // Let inputs flush and any in-flight commit finish before teardown.
          const response = await chrome.runtime.sendMessage({type:"panel-close",token}).catch(()=>null);
          if (!response?.ok) unmount(p);
        });
        let drag;
        title.addEventListener("pointerdown",e=>{
          if (e.button !== 0 || drag) return;
          e.preventDefault();
          title.setPointerCapture(e.pointerId);
          p.dockY=null;
          drag = {id:e.pointerId,dx:e.clientX-p.x,dy:e.clientY-p.y};
        });
        title.addEventListener("pointermove",e=>{
          if (drag && drag.id === e.pointerId) position(p,e.clientX-drag.dx,e.clientY-drag.dy);
        });
        title.addEventListener("lostpointercapture",()=>{drag=null;});
      } finally {
        openingTools.delete(tool);
      }
    }

    const stylesheet = `
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        pointer-events: none;
        font: 15px/1.5 "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
        color: #17322d;
      }
      * { box-sizing: border-box; }
      .layer {
        position: fixed; inset: 0; width: 100vw; height: 100vh; max-width: none; max-height: none;
        margin: 0; border: 0; padding: 0; background: transparent; color: inherit;
        pointer-events: none; overflow: visible;
      }
      .layer::backdrop { background: transparent; pointer-events: none; }
      .panel {
        pointer-events:auto;position:absolute;transform-origin:0 0;width:min(386px,calc(100vw - 12px));background:#222628;
        color:#eef1f4; border:1px solid #454b4e;border-radius:5px;overflow:hidden;
        box-shadow:0 4px 18px #10191e45,0 1px 4px #12181f45;
      }
      .corner{position:absolute;z-index:2;width:15px;height:15px;touch-action:none;user-select:none}
      .corner::after{content:"";position:absolute;inset:3px;border:solid #92a8ba80;border-width:2px 0 0 2px;border-radius:2px 0 0 0}
      .corner:hover::after,.corner:active::after{border-color:#acd6ff}
      .nw{top:0;left:0;cursor:nwse-resize}
      .ne{top:0;right:0;cursor:nesw-resize;transform:rotate(90deg)}
      .sw{bottom:0;left:0;cursor:nesw-resize;transform:rotate(-90deg)}
      .se{bottom:0;right:0;cursor:nwse-resize;transform:rotate(180deg)}
      .panel:has(iframe[hidden]) .corner{display:none}
      .rail {position:absolute;top:338px;right:5px;display:flex;flex-direction:column;
        border-radius:4px;box-shadow:0 0 0 1px #fff2;--side:32px}
      .rail button{position:relative;pointer-events:auto;color:#fff;display:grid;place-items:center;
        padding:0;border:0;width:var(--side);height:var(--side);background:rgba(32,35,37,.78);cursor:pointer}
      .rail button:first-child{border-radius:4px 4px 0 0}
      .rail button:last-child{border-radius:0 0 4px 4px}
      .rail svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
      .rail button:is(:hover,:focus-visible){background:#24282c;outline-color:#9cc7ff}
      .rail button.active{background:#425873;color:#cce6ff}
      .rail button.has-data::after{position:absolute;content:"";height:5px;width:5px;top:4px;right:4px;border-radius:50%;background:#99caff}
      .rail:has(button:is(:hover,:focus-visible)){z-index:2147483646}
      .rail button:is(:hover,:focus-visible){z-index:1}
      .rail span{display:none;position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);
        background:#202427;color:#fff;padding:9px 13px;border:1px solid #444b51;border-radius:4px;
        width:max-content;white-space:nowrap;pointer-events:none;font-size:15px;line-height:1.45;
        font-weight:600;box-shadow:0 2px 8px #15191c55}
      .rail span::after{content:"";position:absolute;left:100%;top:calc(50% - 6px);border:6px solid transparent;border-left-color:#202427}
      .rail button:is(:hover,:focus-visible) span{display:block}
      .rail b{display:none}
      .rail button[data-key] b{display:block;color:#cbd9e8;font-size:14px;font-weight:400;
        border-top:1px solid #495159;margin-top:6px;padding-top:5px}
      .panel.templates{width:min(432px,calc(100vw - 12px))}
      .panel.buildings { width:min(456px,calc(100vw - 12px)); }
      .panel header {display:flex;align-items:center;padding:0 8px 0 16px;user-select:none;
        background:#222628;border-bottom:1px solid #484d50}
      .panel strong {flex:1;line-height:48px;font-size:19px;font-weight:600;cursor:grab;touch-action:none}
      .panel strong:active{cursor:grabbing}
      .panel button{width:32px;height:32px;padding:0;color:#c5cbd0;background:transparent;
        border:0;border-radius:3px;font:19px/1 system-ui;cursor:pointer}
      .panel button:hover{background:#424951;color:white}
      .panel iframe{display:block;width:100%;border:0;max-height:max(60px,calc(100vh - 119px));color-scheme:dark}
      .toolbar{position:absolute;left:55px;top:9px;width:400px;--row:32px}
      .buttons{display:flex;height:var(--row);overflow:hidden;border-radius:4px;box-shadow:0 0 0 1px #ffffff21}
      .toolbar button{
        pointer-events:auto;position:relative;display:flex;align-items:center;justify-content:center;flex:1;
        padding:0 6px;gap:6px;white-space:nowrap;font:600 14px/1 "Segoe UI","Microsoft YaHei UI",sans-serif;
        cursor:pointer;background:#222629;color:#f3f5f6;border:0;border-right:1px solid #101416;
      }
      .toolbar button:last-child{border-right:0}
      .toolbar button:hover{background:#3b4248}
      .toolbar button.active{background:#44566e;color:#cfe4ff;box-shadow:inset 0 -2px #96c3ff}
      .toolbar button:focus-visible{outline:2px solid #8fbdff;outline-offset:-2px}
      .toolbar svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
      .toolbar b, .toolbar:not([data-mode=full]) span{display:none}
      .toolbar:is([data-mode=short],[data-mode=tight]) b{display:block;font-weight:600}
      .toolbar[data-mode=tight] button{gap:3px;font-size:12px;padding:0 2px}
      .buttons button[data-ogf=area]{flex:1.2}
      .toolbar[data-mode=full] .buttons button[data-ogf=merge]{flex:1.46}
      .toolbar svg.chevron{width:10px;height:10px}
      .toolbar[data-mode=icons] .buttons button{min-width:0;padding:0 2px;gap:2px}
      .toolbar[data-mode=icons] .buttons button[data-ogf=area]{flex:1.2}
      .toolbar:has(.area-menu:not([hidden])){z-index:2147483645}
      .toolbar button[aria-expanded=true]{background:#43566c;color:#d9eaff}
      .area-menu{position:absolute;right:0;top:calc(var(--row) + 5px);min-width:126px;
        border:1px solid #50575e;border-radius:4px;background:#222629;padding:4px;box-shadow:0 3px 12px #0005;pointer-events:auto}
      .area-menu button{width:100%;height:35px;justify-content:flex-start;gap:10px;padding:0 12px;border-radius:3px;font-size:15px}
      .signature{text-align:center;color:#fff;font-size:11px;font-weight:600;line-height:17px;text-shadow:0 1px 3px #111,0 0 2px #333}
      .toolbar button.has-data::after{position:absolute;content:"";height:5px;width:5px;top:4px;right:4px;border-radius:50%;background:#99caff}
      .notice {
        z-index: 2147483647; pointer-events: none; position: absolute; left: 50%; bottom: 64px; transform: translateX(-50%); white-space: normal;
        width: max-content; max-width: min(430px, calc(100vw - 45px)); color: white;
        background: #163b30; border-radius: 7px; padding: 7px 11px;
      }
      [hidden] { display:none !important; }
    `;
    const markup = `
      <div class="toolbar" role="group" aria-label="OGF Better iD">
        <div class="buttons">
          <button type="button" data-ogf="parallel" aria-label="平行线" aria-haspopup="dialog" title="平行线"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17 17 3M7 21 21 7M3 13v4h4M17 7h4v4"/></svg><span>平行线</span><b>平行线</b></button>
          <button type="button" data-ogf="curve" aria-label="曲线" aria-haspopup="dialog" title="曲线"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 18C4 5 20 19 20 6"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="4" r="2"/></svg><span>曲线</span><b>曲线</b></button>
          <button type="button" data-ogf="templates" aria-label="模板" aria-haspopup="dialog" title="模板"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17.5h7m-3.5-3.5v7"/></svg><span>模板</span><b>模板</b></button>
          <button type="button" data-ogf="area" aria-label="几何" aria-expanded="false" aria-controls="ogf-area-tools" title="几何"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4h12M20 6v12M18 20H6M4 18V6"/><path d="M2 2h4v4H2zM18 2h4v4h-4zM18 18h4v4h-4zM2 18h4v4H2z"/></svg><span>几何</span><b>几何</b><svg class="chevron" aria-hidden="true" viewBox="0 0 12 12"><path d="m2 4 4 4 4-4"/></svg></button>
          <button type="button" data-ogf="merge" aria-label="合并区域" title="合并区域"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h12v6h6v12H9v-6H3z"/><path stroke-dasharray="2 3" d="M9 15V9h6v6z"/></svg><span>合并区域</span><b>合并</b></button>
        </div>
        <div class="signature">OGF Better iD</div>
        <div id="ogf-area-tools" class="area-menu" hidden>
          <button type="button" data-shape="box" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14"/></svg>方形</button>
          <button type="button" data-shape="circle" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>圆形</button>
          <button type="button" data-shape="fill" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M4 6 17 3 21 16 7 21Z"/></svg>填充</button>
        </div>
      </div>
      <div class="rail" role="group" aria-label="绘图参考">
          <button type="button" data-ogf="basemap" aria-label="自定义底图" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M16 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0"/></svg><span>自定义底图<b></b></span></button>
          <button type="button" data-ogf="road" aria-label="道路宽度" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 3 3 21M17 3l4 18M12 3v3m0 4v4m0 4v3"/></svg><span>道路宽度<b></b></span></button>
          <button type="button" data-ogf="buildings" aria-label="3D 建筑" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 2.8 7v10L12 22l9.2-5V7L12 2ZM3 7l9 5 9-5M12 12v10"/></svg><span>3D 建筑<b></b></span></button>
      </div>
      <div class="notice" role="status" hidden></div>
    `;
    // The iD bar can move when the inspector switches sides. Measure its
    // buttons without reparenting the editor's controls or changing their layout.
    function attachToolbar(dock) {
      if(!document.querySelectorAll || !window.requestAnimationFrame)return;
      const toolbarSelector=".map-toolbar, .top-toolbar, .main-toolbar, #toolbar, #bar, .toolbar, [role=toolbar], .top-bar";
      let next=0, anchor, parent;
      const schedule=()=>{
        if(!next)next=window.requestAnimationFrame(layout);
      };
      const observer=new ResizeObserver(schedule);
      const change=new MutationObserver(schedule);
      const bounds=element=>element.getBoundingClientRect();
      // iD 顶部工具栏右侧的「撤销/重做/保存」组：优先把我们的工具条停靠在它左边
      function rightToolbarGroup(bar){
        if(!bar)return null;
        const barRect=bounds(bar);
        const items=[...bar.querySelectorAll(".toolbar-item")].map(node=>({node,r:bounds(node)}))
          .filter(o=>o.r.width>2&&o.r.height>2&&!/\bspacer\b/i.test(String(o.node.className)));
        if(!items.length)return null;
        // 先按类名锁定撤销/重做/保存（spacer 是弹性占位条，必须排除，否则会被带偏到中间）；
        // 类名变了就退化为“顶栏最右侧 220px 内的一组”。
        const named=items.filter(o=>/(undo-redo|save)/.test(String(o.node.className)));
        let group;
        if(named.length){
          const left=Math.min(...named.map(o=>o.r.left));
          group=items.filter(o=>o.r.right>=left-4);
        }else{
          group=items.filter(o=>o.r.right>barRect.right-220);
          if(!group.length)group=[items[items.length-1]];
        }
        if(!group.length)return null;
        return {
          left:Math.min(...group.map(o=>o.r.left)),
          right:Math.max(...group.map(o=>o.r.right)),
          top:Math.min(...group.map(o=>o.r.top)),
          bottom:Math.max(...group.map(o=>o.r.bottom)),
          height:Math.max(...group.map(o=>o.r.bottom))-Math.min(...group.map(o=>o.r.top))
        };
      }
      function layout(){
        next=0;
        const w=window.innerWidth;
        const rightControls=[...document.querySelectorAll(".map-controls .map-control button, .map-controls .map-control, .map-controls-wrap .map-control, .map-control.help-control")].map(bounds)
          .filter(b=>b.width>=22&&b.width<=60&&b.height>=20&&b.top>=0&&b.right>w*.5&&b.bottom<=window.innerHeight)
          .sort((a,b)=>b.bottom-a.bottom||a.width-b.width);
        const last=rightControls[0];
        const side=last?Math.min(40,Math.max(28,Math.round(last.width))):32;
        const y=(last?.bottom||328)+9;
        const crowded=y+3*side>window.innerHeight-45;
        const rail=elements.rail;
        rail.style.setProperty("--side",side+"px");
        rail.style.right=Math.max(4,Math.round(last?w-last.right:5)+(crowded?side+7:0))+"px";
        rail.style.top=Math.max(64,Math.min(y,window.innerHeight-3*side-47))+"px";
        const bars=[...document.querySelectorAll(toolbarSelector)].filter(node=>{
          const b=bounds(node);
          return b.width>180 && b.height>=24 && b.height<128 && b.top>=-5 && b.top<100;
        }).sort((a,b)=>(b.matches?.(".top-toolbar")?1:0)-(a.matches?.(".top-toolbar")?1:0)||bounds(b).width-bounds(a).width);
        const bar=bars[0];
        const barRect=bar?bounds(bar):null;
        if(bar&&barRect){
          // 右边缘：优先贴住撤销/重做/保存组的左侧；找不到该组时按顶栏右侧预留 200px 自行右对齐
          const group=rightToolbarGroup(bar);
          const rightEdge=group?group.left:barRect.right-200;
          const anchorTop=group?group.top:barRect.top;
          const anchorHeight=group?group.height:barRect.height;
          const rowH=Math.max(28,Math.min(38,Math.round(anchorHeight)));
          const neighbours=[...bar.querySelectorAll("button, [role=button]")].map(bounds)
            .filter(b=>b.height>12&&b.width>5&&b.right<rightEdge-3);
          const freeAfter=Math.max(barRect.left+8,...neighbours.map(b=>b.right+6));
          const room=Math.floor(rightEdge-12-freeAfter);
          if(room>=180){
            const mode=room>=418?"full":room>=370?"short":room>=303?"tight":"icons";
            const width=Math.min(room,mode==="full"?435:mode==="short"?385:mode==="tight"?318:180);
            const total=rowH+17;
            dock.dataset.mode=mode;
            dock.style.left=Math.max(8,Math.round(rightEdge-width-10))+"px";
            dock.style.top=Math.round(anchorTop+Math.max(0,(anchorHeight-total)/2))+"px";
            dock.style.width=width+"px";
            dock.style.setProperty("--row",rowH+"px");
            if(anchor!==bar||parent!==bar){
              observer.disconnect();change.disconnect();
              anchor=bar;parent=bar;
              observer.observe(bar);
              change.observe(bar,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style","hidden"]});
            }
            return;
          }
        }
        const root=bar || document.querySelector(".ideditor, #id-container") || document;
        const controls=[...root.querySelectorAll('button, [role="button"], .toolbar-button, .bar-button')].filter(node=>{
          const b=bounds(node);
          return b.height>=20 && b.height<=64 && b.width>=18 && b.width<195 &&
            b.left>=0 && b.top>=-2 && b.top<(bar?bounds(bar).top+38:35);
        }).sort((a,b)=>bounds(a).left-bounds(b).left);
        const host=bar?bounds(bar):{left:0,top:0,width:w};
        const first=controls.find(c=>/inspect|sidebar|检查|檢查|侧栏|側欄/i.test(
          [c.className,c.title,c.getAttribute("aria-label"),c.parentElement?.className,c.parentElement?.textContent?.trim().slice(0,8)].join(" ")))||
          controls.find(c=>bounds(c).left<host.left+host.width*.22);
        const b=first?bounds(first):null;
        const x=Math.round(b?b.right+10:host.left+55);
        const top=b?b.top:host.top+9,height=b?.height||32;
        const stop=controls.find(c=>bounds(c).left>=x-3&&Math.abs(bounds(c).top-top)<9);
        let room=Math.min(w-x-6,(stop?bounds(stop).left:host.left+host.width*.5-100)-x-10);
        const below=room<180;
        if(below)room=w-24;
        const mode=room>=418?"full":room>=370?"short":room>=303?"tight":"icons";
        const width=Math.min(room,mode==="full"?435:mode==="short"?385:mode==="tight"?318:180);
        dock.dataset.mode=mode;
        dock.style.left=(below?12:x)+"px";
        dock.style.top=Math.round(below?top+height+21:top)+"px";
        dock.style.width=width+"px";
        dock.style.setProperty("--row",Math.round(height)+"px");
        if(anchor!==first||parent!==root){
          observer.disconnect(); change.disconnect();
          anchor=first;parent=root;
          if(root!==document)observer.observe(root);
          if(first)observer.observe(first);
          if(bar)change.observe(bar,{childList:true,subtree:true});
        }
      }
      schedule();
      window.addEventListener("resize",schedule);
      document.addEventListener("scroll",e=>{if(e.target?.classList?.contains("map-controls-wrap"))schedule();},true);
      window.addEventListener("transitionend",e=>{
        if(["width","left","right","transform","margin-left"].includes(e.propertyName))schedule();
      },true);
      // Initialization and D3 redraws may replace the whole bar.
      for(const ms of [250,900,2400,5000])window.setTimeout(schedule,ms);
      window.setInterval(()=>{if(!document.hidden)schedule();},2500);
    }

    function installWidget() {
      if (widget) return;
      if (!document.body) {
        window.setTimeout(installWidget, 120);
        return;
      }
      widget = document.createElement("ogf-better-id");
      shadow = widget.attachShadow({ mode: "closed" });
      if (typeof shadow.adoptedStyleSheets !== "undefined" && typeof CSSStyleSheet === "function") {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(stylesheet);
        shadow.adoptedStyleSheets = [sheet];
      } else {
        const style = document.createElement("style");
        style.textContent = stylesheet;
        shadow.append(style);
      }
      const container = document.createElement("div");
      container.innerHTML = markup;
      layer = container;
      layer.className = "layer";
      layer.setAttribute("popover","manual");
      shadow.append(layer);
      const find = (selector) => shadow.querySelector(selector);
      notice = find(".notice");
      elements.rail=find(".rail");
      const trigger=elements.areaButton=find('[data-ogf="area"]');
      const menu=find(".area-menu"),geometry=find('[data-shape="box"]');
      const showAreaMenu=show=>{
        menu.hidden=!show;
        trigger.setAttribute("aria-expanded",String(show));
      };
      showAreaMenu(false);
      trigger.addEventListener("click",e=>{
        if(!e.isTrusted)return;
        showAreaMenu(menu.hidden);
        if(!menu.hidden&&e.detail===0)geometry.focus();
      });
      trigger.addEventListener("keydown",e=>{
        if(e.key==="ArrowDown"){e.preventDefault();showAreaMenu(true);geometry.focus();}
      });
      for(const shape of ["box","circle","fill"])find('[data-shape="'+shape+'"]').addEventListener("click",e=>{
        if(!e.isTrusted)return;
        areaShape=shape;showAreaMenu(false);publishDraft("area",{shape});void openTool("area");
      });
      layer.addEventListener("pointerdown",e=>{
        if(!menu.hidden&&!e.composedPath().includes(trigger)&&!e.composedPath().includes(menu))showAreaMenu(false);
      },true);
      window.addEventListener("pointerdown",e=>{if(!menu.hidden&&e.target!==widget)showAreaMenu(false);},true);
      window.addEventListener("blur",()=>showAreaMenu(false));
      layer.addEventListener("keydown",e=>{
        if(e.key==="Escape"&&!menu.hidden){e.preventDefault();e.stopPropagation();showAreaMenu(false);trigger.focus();}
      });
      elements.curveButton=find('[data-ogf="curve"]');
      elements.mergeButton=find('[data-ogf="merge"]');
      elements.templatesButton=find('[data-ogf="templates"]');
      elements.parallelButton = find('[data-ogf="parallel"]');
      elements.basemapButton = find('[data-ogf="basemap"]');
      elements.roadButton = find('[data-ogf="road"]');
      elements.buildingsButton = find('[data-ogf="buildings"]');
      elements.buildingsButton.addEventListener("click", event=>{
        if(!event.isTrusted)return;
        manual3D=true;
        void openTool("buildings");
      });
      elements.parallelButton.addEventListener("click", event => { if (event.isTrusted) void openSelected(); });
      for (const tool of ["basemap","road","curve","templates","merge"]) {
        elements[tool+"Button"].addEventListener("click", event => { if (event.isTrusted) void openTool(tool); });
      }
      document.body.append(widget);
      attachToolbar(find(".toolbar"));
      // A non-modal top layer survives clicks and drags anywhere on the map.
      try { layer.showPopover(); } catch { layer.removeAttribute("popover"); }
      watchPageZoom();
      updateTitles();

      void chrome.runtime.sendMessage({ type: "shortcut" }).then((assigned) => {
        const value = assigned && typeof assigned === "object" ? assigned : { parallel: typeof assigned === "string" ? assigned : "" };
        shortcut = typeof value.parallel === "string" ? value.parallel : "";
        basemapShortcut = typeof value.basemap === "string" ? value.basemap : "";
        roadShortcut = typeof value.road === "string" ? value.road : "";
        updateTitles();
      }).catch(() => void 0);
    }

    // ---------------------------------------------------------------------
    // 通信
    // ---------------------------------------------------------------------
    window.addEventListener("keydown", (event) => {
      if (!ready || event.repeat || event.isComposing || !event.isTrusted) return;
      if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.code === "KeyS" && shortcut === defaultShortcut) {
        event.preventDefault();
        event.stopPropagation();
        void openSelected();
        return;
      }
      if (event.code === "KeyB" && basemapShortcut === defaultBasemapShortcut) {
        event.preventDefault();
        event.stopPropagation();
        void openTool("basemap");
        return;
      }
      if (event.code === "KeyR" && roadShortcut === defaultRoadShortcut) {
        event.preventDefault();
        event.stopPropagation();
        void openTool("road");
      }
    }, true);
    window.addEventListener("message", (event) => {
      if (event.source !== window || event.origin !== location.origin) return;
      const message = event.data;
      if (message?.bridge !== bridgeName || message.from !== "editor") return;
      switch (message.event) {
        case "draft-state":
          if(message.value?.committed){committedPair=message.value.committed.slice().sort().join(",");break;}
          if(["curve","templates","area"].includes(message.value?.tool))publishDraft(message.value.tool,{state:message.value});
          break;
        case "template-copy":
          if(collect)void saveTemplate(message.value,"").catch(e=>notify("未收录模板 · "+errorMessage(e)));
          break;
        case "ready":
          ready = true;
          clearReadyWarning();
          installWidget();
          void chrome.storage.local.get("templates.auto").then(r=>syncCapture(r["templates.auto"])).catch(()=>{});
          restoring ??= Promise.all([restore("road"), restore("basemap")]);
          break;
        case "response":
          pending.get(message.value?.id)?.(message.value.result);
          pending.delete(message.value?.id);
          break;
        case "notice":
          if (typeof message.value === "string") notify(message.value);
          break;
        case "buildings":
          if(Array.isArray(message.value?.items)&&Array.isArray(message.value?.warnings))void updateBuildings(message.value);
          break;
        case "basemap-state":
          if (message.value?.settings) {
            setState("basemap",message.value);
            scheduleSave(false);
          }
          break;
        case "road-state":
          if (message.value?.settings) setState("road",message.value);
          break;
      }
    });
    chrome.runtime.onMessage.addListener((message, sender, reply) => {
      if (sender.id !== chrome.runtime.id || !ready) return;
      if (message.type === "toggle-basemap" || message.type === "toggle-road") {
        void openTool(message.type.slice(7)).then(reply);
        return true;
      }
      if (message.type === "open-selection") {
        void openSelected().then(reply);
        return true;
      }
      if (message.type !== "relay") return;
      const { tool, op, payload } = message;
      const panel = panels.get(tool);
      if (!panel || panel.token !== message.token) {
        reply({ok:false,error:"工具已关闭，请重新打开。"});
        return;
      }
      if (op==="size" && Number.isFinite(payload)) {
        panel.frame.style.height=Math.max(80,Math.min(1100,payload))+"px";
        position(panel);
        reply({ok:true});
        return;
      }
      if (op === "raise" || op === "dismiss") {
        reply({ok:true});
        if (op === "raise") raise(panel);
        else unmount(panel);
        return;
      }
      if(tool==="templates"||tool==="curve"||tool==="area"||tool==="merge"){
        void dispatchDraft(panel,op,payload).then(value=>reply({ok:true,value}),e=>reply({ok:false,error:errorMessage(e)}));
        return true;
      }
      if(tool==="buildings"){
        void autoReady.then(async()=>{
          if(op==="auto"){
            auto3D=!!payload;
            if(!auto3D)manual3D=true;
            await chrome.storage.local.set({"building.auto":auto3D});
          }
          reply({ok:true,value:{state:selection,auto:auto3D}});
        }).catch(e=>reply({ok:false,error:errorMessage(e)}));
        return true;
      }
      if (tool !== "parallel") {
        void handleTool(tool,op,payload).then(value=>reply({ok:true,value}),
          error=>reply({ok:false,error:errorMessage(error)}));
        return true;
      }
      const token = session?.token;
      if (!token) {
        reply({ ok: false, error: "\u5730\u56FE\u4F1A\u8BDD\u5DF2\u5173\u95ED\u6216\u5237\u65B0\uFF0C\u8BF7\u91CD\u65B0\u5F00\u59CB\u3002" });
        return;
      }
      if (op === "get") {
        reply({ ok: true, value: session });
        return;
      }
      if (!["preview", "clear", "commit", "cancel"].includes(op)) return;
      void callEditor({ ...message.payload, action: op, token }).then((result) => {
        if ((op === "cancel" || op === "commit" && result.ok) && session?.token === token) session = void 0;
        reply(result);
      });
      return true;
    });
  }
})();
