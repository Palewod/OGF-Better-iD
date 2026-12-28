"use strict";
(() => {
  // src/shared.ts
  var origin = "https://opengeofiction.net";
  var commandName = "offset-selection";
  var basemapCommandName = "toggle-basemap";
  var roadCommandName = "toggle-road";
  function isEditorPath(path) {
    return path === "/id" || path === "/edit";
  }

  // src/background.ts
  var popupUrl = chrome.runtime.getURL("popup.html");
  async function activeTabId() {
    const tabs = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    return tabs[0]?.id;
  }
  async function openSelection(tabId) {
    tabId ??= await activeTabId();
    if (tabId === void 0) return;
    try {
      const result = await chrome.tabs.sendMessage(tabId, { type: "open-selection" });
      if (!result) throw new Error("\u672A\u627E\u5230\u53EF\u8FDE\u63A5\u7684 iD \u7F16\u8F91\u5668\u3002");
      await chrome.action.setBadgeText({ tabId, text: "" });
      await chrome.action.setTitle({ tabId, title: "OGF Better iD \xB7 \u4E3A\u6240\u9009\u7EBF\u521B\u5EFA\u5E73\u884C\u7EBF" });
    } catch {
      await chrome.action.setBadgeBackgroundColor({ tabId, color: "#9a5624" });
      await chrome.action.setBadgeText({ tabId, text: "!" });
      await chrome.action.setTitle({ tabId, title: "\u8BF7\u767B\u5F55 OpenGeofiction\uFF0C\u6253\u5F00\u6216\u5237\u65B0 iD \u7F16\u8F91\u9875\u3002\u6B64\u9875\u9762\u5C1A\u672A\u8FDE\u63A5\u3002" });
    }
  }
  async function toggleBasemap(tabId) {
    tabId ??= await activeTabId();
    if (tabId === void 0) return;
    await chrome.tabs.sendMessage(tabId, { type: "toggle-basemap" }).catch(() => void 0);
  }
  async function toggleRoad(tabId) {
    tabId ??= await activeTabId();
    if (tabId === void 0) return;
    await chrome.tabs.sendMessage(tabId, { type: "toggle-road" }).catch(() => void 0);
  }
  chrome.commands.onCommand.addListener((name, tab) => {
    if (name === commandName) void openSelection(tab?.id);
    else if (name === basemapCommandName) void toggleBasemap(tab?.id);
    else if (name === roadCommandName) void toggleRoad(tab?.id);
  });
  chrome.action.onClicked.addListener((tab) => {
    void openSelection(tab.id);
  });
  function editorSender(sender) {
    if (!sender.url) return false;
    const url = new URL(sender.url);
    return url.origin === origin && isEditorPath(url.pathname) && sender.tab?.id !== void 0;
  }
  const toolUrl = chrome.runtime.getURL("tools.html");
  // One IndexedDB transaction serializes edits from different OGF tabs.
  // The list never needs to load the geometry of unrelated templates.
  async function library(op,p={}){
    const db=await new Promise((resolve,reject)=>{
      const req=indexedDB.open("ogf-better-id-templates",1);
      req.onupgradeneeded=()=>req.result.createObjectStore("library");
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(req.error);
    });
    try{
      return await new Promise((resolve,reject)=>{
        const tx=db.transaction("library",["list","load"].includes(op)?"readonly":"readwrite");
        const store=tx.objectStore("library");
        let result, error;
        tx.oncomplete=()=>resolve(result);
        tx.onabort=()=>reject(error||tx.error||new Error("模板存储失败。"));
        const req=store.get("index");
        req.onsuccess=()=>{
          try{
            const index=req.result||{items:[],groups:[]};
            const {items,groups}=index;
            const item=items.find(i=>i.key===p.key);
            const group=groups.find(g=>g.key===p.group);
            const name=()=>{const value=String(p.name||"").trim().slice(0,80);if(!value)throw Error("请输入名称。");return value;};
            if(op==="list"){result=index;return;}
            if(op==="add"){
              const data=p.data;
              if(!data?.entities?.length||!data?.roots?.length||!Array.isArray(data.anchor))throw Error("模板没有可用要素。");
              const key=crypto.randomUUID(),count=data.roots.length;
              const title=String(data.name||"组合").slice(0,52);
              const label=title+(count>1?" 等 "+count+" 项":"");
              let value=label, n=1;
              const names=new Set(items.map(i=>i.name));
              while(names.has(value))value=label+" ("+(++n)+")";
              const coords=new Map(), used=new Set();
              for(const e of data.entities)if(e.type==="node")coords.set(e.id,e.loc);
              const [x,y]=data.anchor,k=Math.cos(y*Math.PI/180);
              let size=1e-10;
              for(const loc of coords.values())size=Math.max(size,Math.abs((loc[0]-x)*k),Math.abs(loc[1]-y));
              const xy=loc=>Math.round(28+(loc[0]-x)*k*23/size)+" "+Math.round(28-(loc[1]-y)*23/size);
              let path="",budget=320;
              for(const e of data.entities){
                if(!budget)break;
                if(e.type!=="way")continue;
                const step=Math.max(1,Math.ceil(e.nodes.length/90));
                for(let i=0;i<e.nodes.length&&budget;i++){
                  const id=e.nodes[i];used.add(id);
                  if(i%step&&i!==e.nodes.length-1)continue;
                  path+=(i?"L":"M")+xy(coords.get(id));budget--;
                }
              }
              for(const [id,loc] of coords){
                if(!budget)break;
                if(!used.has(id)){path+="M"+xy(loc)+"h.1";budget--;}
              }
              items.unshift({key,name:value,count,nodes:coords.size,group:group?.key||"",path});
              store.put(data,"body:"+key);
            }else if(op==="addGroup"){
              groups.push({key:crypto.randomUUID(),name:name()});
            }else if(op==="renameGroup"||op==="deleteGroup"){
              if(!group)throw Error("分组已不存在。");
              if(op==="renameGroup")group.name=name();
              else{
                groups.splice(groups.indexOf(group),1);
                for(const i of items)if(i.group===group.key)i.group="";
              }
            }else{
              if(!item)throw Error("模板已不存在。");
              if(op==="load"){
                const body=store.get("body:"+item.key);
                body.onsuccess=()=>{result={key:item.key,name:item.name,data:body.result};};
                return;
              }
              if(op==="delete"){store.delete("body:"+item.key);items.splice(items.indexOf(item),1);}
              else if(op==="rename")item.name=name();
              else if(op==="move")item.group=group?.key||"";
              else if(op==="sort"){
                const from=items.indexOf(item),to=items.findIndex(i=>i.key===p.target);
                if(to>=0&&from!==to){items.splice(from,1);items.splice(to,0,item);}
              }else throw Error("未知模板操作。");
            }
            result=index;store.put(index,"index");
          }catch(e){error=e;tx.abort();}
        };
      });
    }finally{db.close();}
  }
  const toolOps = {
    merge:["get","finish","stop"],
    area:["get","roads","start","options","undo","stop"],
    curve:["loop","pair","side","sizePair","focusPair","remove","straight","get","start","selection","options","undo","finish","stop"],
    templates:["get","auto","capture","place","stop","list","rename","delete","move","sort","addGroup","renameGroup","deleteGroup"],
    buildings: ["get","auto"],
    road: ["get", "update"],
    basemap: ["get", "update", "load", "clear", "fit", "locate"]
  };
  toolOps.parallel = ["get", "preview", "clear", "commit", "cancel"];
  function panelUrl(token, tool, target) {
    const page = tool==="merge"?chrome.runtime.getURL("merge.html"):tool==="area" ? chrome.runtime.getURL("area.html") : (tool==="curve"||tool==="templates") ? chrome.runtime.getURL("draft.html") : tool === "parallel" ? popupUrl : tool === "buildings" ? chrome.runtime.getURL("buildings.html") : toolUrl;
    return page + "?session=" + token + "&tool=" + tool + "&target=" + encodeURIComponent(target);
  }
  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (sender.id !== chrome.runtime.id) return;
    if(message?.type==="library" && editorSender(sender)){
      void library(message.op,message.payload).then(value=>reply({ok:true,value}),e=>reply({ok:false,error:e.message}));
      return true;
    }
    if (message?.type === "shortcut" && editorSender(sender)) {
      void chrome.commands.getAll().then((commands) => {
        const assigned = (name) => commands.find((command) => command.name === name)?.shortcut ?? "";
        reply({ parallel: assigned(commandName), basemap: assigned(basemapCommandName), road: assigned(roadCommandName) });
      }, () => reply({ parallel: "", basemap: "", road: "" }));
      return true;
    }
    if (!/^[a-f0-9-]{36}$/.test(message?.token ?? "")) return;
    const { token, type, op, payload } = message;
    const tool = message.tool ?? "parallel";
    if (!Object.hasOwn(toolOps, tool)) return;
    if (type === "open" && editorSender(sender) && sender.documentId) {
      reply({ok:true, url:panelUrl(token,tool,sender.documentId)});
      return;
    }
    // The frame and editor must share a tab. Never accept a caller-provided tab ID.
    if (!sender.url || sender.tab?.id == null || !sender.frameId) return;
    const target = new URL(sender.url).searchParams.get("target");
    if (!target || sender.url !== panelUrl(token,tool,target)) return;
    if (type === "panel") {
      if (!["dismiss","raise","size"].includes(op)) return;
    } else if (type !== (tool === "parallel" ? "popup" : "tool") || !toolOps[tool].includes(op)) return;
    void chrome.tabs.sendMessage(sender.tab.id, {type:"relay",token,tool,op,payload}, {documentId:target})
      .then(reply, () => reply({ok:false,error:"原地图已关闭或刷新，请从地图重新打开工具。"}));
    return true;
  });
})();
