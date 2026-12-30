const {app,BrowserWindow}=require("electron");
const http=require("node:http"),fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
// Run with Electron. The local fixture supplies an in-memory OSM graph;
// mouse and keyboard input use Chromium's normal event path.
const root=path.resolve(__dirname,".."),out=process.argv[2];
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
app.commandLine.appendSwitch('force-device-scale-factor','1');
app.setPath('userData',path.join(process.env.TEMP,'ogf-quick-'+process.pid));
const fixture=`<!doctype html><meta charset=utf-8>
<style>body{margin:0;font:15px system-ui;background:#eee;color:#293840}header{height:45px;display:flex;align-items:center;padding:0 16px;background:#fff;border-bottom:1px solid #bbb}.map{width:840px;height:590px;position:relative;background:#f1f0eb}svg{display:block}iframe{position:absolute;left:860px;top:60px;width:386px;height:585px;border:0;background:#24292d}</style>
<header>OGF Better iD · 快捷绘制交互测试</header>
<div class="map"><div class="supersurface"><svg width="840" height="590"><rect width="840" height="590" fill="#f1f0eb"/><path d="M200 50L200 550" stroke="#dbd6cc" stroke-width="13" /><path id="targetWay" d="M20 458 L810 458" stroke="#c7bfb0" stroke-width="13" /><circle id="anchor" cx="58" cy="180" r="8" fill="#789" /></svg></div></div>
<iframe src="/draft.html?tool=curve&session=integration"></iframe>
${manifest.content_scripts.find(x=>x.world==='MAIN').js.map(x=>'<script src="/'+x+'"></script>').join('')}
<script>
const map = {on(){}, dimensions(){return [840,590]}, center(){return [0,0]}};
let ids=0,mode={id:'browse'};
const source={id:'n123',type:'node',loc:[0,0],tags:{}};
const contactNodes=[{id:'n201',type:'node',loc:[(20-58)/111195,(180-458)/111195]},{id:'n202',type:'node',loc:[(810-58)/111195,(180-458)/111195]}];
const targetWay={id:'w100',type:'way',tags:{highway:'primary'},nodes:['n201','n202']};

function updatable(way) { return {...way,update(data){return updatable({...this,...data})}} }
const opposite=updatable({...targetWay,id:'w101',nodes:['n202','n201'],tags:{boundary:'administrative'}});
const coincidentNodes=contactNodes.map((n,i)=>({...n,id:'n30'+i}));
const coincident=updatable({...targetWay,id:'w102',nodes:coincidentNodes.map(n=>n.id),tags:{highway:'primary',layer:'-1'}});
const original=new Map([['n123',source],...contactNodes.map(n=>[n.id,n]),...coincidentNodes.map(n=>[n.id,n]),
 ['w100',updatable(targetWay)],['w101',opposite],['w102',coincident]]);

let entities=new Map(original);
function graph(g){ return {hasEntity:id=>g.get(id),parentWays:e=>[...g.values()].filter(w=>w.type==='way'&&w.nodes.includes(e.id)),replace(e){g.set(e.id,e);return this}} }
const projection=loc=>[58+loc[0]*111195,180-loc[1]*111195];
projection.invert=q=>[(q[0]-58)/111195,(180-q[1])/111195];
const changes=[];
window.changes=changes;
window.lastWay=()=>[...entities.values()].filter(e=>e.type==='way'&&e.id.startsWith('w-')).at(-1);
window.track=(id='w100')=>entities.get(id);
window.lastLocations=()=>lastWay()?.nodes.map(n=>entities.get(n).loc);
window.undo=()=>{entities=new Map(original)};
window.lastState=null;
window.installInterchange=()=>{
  const group=document.querySelector("svg");
  group.querySelectorAll("path,circle").forEach(e=>e.remove());
  entities=new Map();
  const build=(number,point,angle,color,reverse=false)=>{
    const u=[Math.cos(angle),Math.sin(angle)];
    const xy=[-450,420].map(s=>point.map((p,i)=>p+u[i]*s));
    if(reverse)xy.reverse();
    const nodes=xy.map((position,i)=>({type:'node',id:'n'+number+'0'+i,loc:projection.invert(position)}));
    const way=updatable({type:'way',id:'w'+number,nodes:nodes.map(n=>n.id),tags:{highway:'motorway',oneway:reverse?'-1':'yes'}});
    for(const node of nodes)entities.set(node.id,node);
    entities.set(way.id,way);
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d','M'+xy[0].join(',')+'L'+xy[1].join(','));
    path.setAttribute('stroke',color);
    path.setAttribute('stroke-width','12');
    path.__data__={type:'Feature',properties:{target:true,entity:way}};
    group.append(path);
  };
  build(110,[420,304],-1.486,'#9e8d66');
  build(111,[396,304],Math.PI-1.486,'#ad9d78');
  build(112,[580,344],2.983,'#b24f42',true);
  build(113,[580,366],2.983+Math.PI,'#cb7869');
};
document.querySelector('#anchor').__data__={type:'Feature',properties:{target:true,entity:source}};
document.querySelector('#targetWay').__data__={type:'Feature',properties:{target:true,entity:targetWay}};
window.iD={
 coreContext:()=>({graph:()=>graph(entities),projection,editable:()=>true,inIntro:()=>false,mode:()=>mode,enter:m=>{mode=m},
   surface:()=>({node:()=>document.querySelector('svg')}),map:()=>map,history:()=>({intersects:()=>[...entities.values()]}),selectedIDs:()=>[], on(){},
   perform(action,title){action(graph(entities));changes.push(title)} }),
 osmNode:function(data){Object.assign(this,{type:'node',id:'n-'+ ++ids},data)},
 osmWay:function(data){Object.assign(this,{type:'way',id:'w-'+ ++ids},data)},
 geoExtent:(lower,upper)=>[lower,upper],
 actionChangeTags(){},actionReverse(){},modeSelect:()=>({id:'select'})
};
window.iD.coreContext();
const send=async (op,payload)=>new Promise(resolve=>{
 const id=Math.random().toString(16);
 const on=e=>{if(e.data.event==='response'&&e.data.value.id===id){removeEventListener('message',on);resolve(e.data.value.result)}};addEventListener('message',on);
 window.postMessage({bridge:'ogf-better-id-v1',from:'content',id,request:{action:'draft',tool:'curve',op,payload}},location.origin);
});
window.send=send;
window.addEventListener('message',event=>{
 if(event.data.event==='draft-state'){
   window.lastState=event.data.value;
   document.querySelector('iframe').contentWindow.emit?.({type:'draft-state',token:'integration',value:{state:lastState}});
 }
});
</script>`;
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/id'){res.setHeader('Content-Type','text/html');res.end(fixture);return}
 const file=path.resolve(root,url.pathname.slice(1));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);res.end();return}
 if(file.endsWith('.html')){
   res.setHeader('Content-Type','text/html');
   const shim=`<script>window.emit=()=>{};window.chrome={runtime:{id:'local',onMessage:{addListener(fn){const old=window.emit;window.emit=m=>{old(m);fn(m,{id:'local'},()=>{})}}},sendMessage:async msg=>{if(msg.type!=='tool')return {};const response=await parent.send(msg.op,msg.payload);return response.ok?{ok:true,value:{state:response.value}}:response}}};</script>`;
   res.end(fs.readFileSync(file,'utf8').replace('<head>','<head>'+shim));return
 }
 res.setHeader('Content-Type',file.endsWith('.css')?'text/css':'application/javascript');
 res.end(fs.readFileSync(file));
});
const wait=(n=390)=>new Promise(r=>setTimeout(r,n));
app.whenReady().then(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const w=new BrowserWindow({show:false,width:1280,height:720,useContentSize:true,webPreferences:{backgroundThrottling:false}});
 const web=w.webContents;
 web.on("console-message", (event, details) => {
   if (details.level === "error") console.error(details.message);
 });
 await w.loadURL('http://127.0.0.1:'+server.address().port+'/id');await wait(600);
 const js=s=>web.executeJavaScript(s);
 const move=async(x,y)=>{web.sendInputEvent({type:'mouseMove',x,y});await wait()};
 const click=async(x,y)=>{await move(x,y);for(const type of ['mouseDown','mouseUp'])web.sendInputEvent({type,x,y,button:'left',clickCount:1});await wait()};
 const key=async(keyCode,modifiers=[])=>{web.sendInputEvent({type:"keyDown",keyCode,modifiers});if(!modifiers.length&&(/^[0-9]$/.test(keyCode)||keyCode==="Space"))web.sendInputEvent({type:"char",keyCode:keyCode==="Space"?" ":keyCode,modifiers});web.sendInputEvent({type:"keyUp",keyCode,modifiers});await wait(75)};
 const selector='input[aria-label="快捷绘制半径（米）"]';
 const input=()=>js(`document.querySelector('${selector}')?.value`);
 const panelValue = id => js("document.querySelector('iframe').contentDocument.getElementById(" + JSON.stringify(id) + ").value");
 const setPanelValue = (id, value) => js(`(() => {
   const field = document.querySelector("iframe").contentDocument.getElementById(${JSON.stringify(id)});
   field.value = ${JSON.stringify(value)};
   field.dispatchEvent(new Event("change", { bubbles: true }));
 })()`);
 assert.equal(await js("document.querySelector('iframe').contentDocument.querySelector('[name=kind]:checked').value"),'quick');
 assert.equal(await js('lastState?.active'),true);
 assert.equal(await js('lastState.points'),0);
 assert.equal(await panelValue('tol'),'.15');
 assert.equal(await panelValue('quickPreset'),'ramp-normal');
 assert.equal(await panelValue('radius'),'90');
 await setPanelValue('quickPreset','metro');
 assert.equal(await panelValue('radius'),'350');
 assert.equal(await panelValue('quickLength'),'50');
 assert.equal(await panelValue('quickTangent'),'30');
 assert.equal(await panelValue('quickRadiusStep'),'10');
 assert.ok(Math.abs(Number(await panelValue('quickRate')) - 1e6 / (350 * 50)) < 1e-7);
 await setPanelValue('quickPreset','ramp-normal');
 await setPanelValue('preset','motorway_link');
 const checkPanel = () => {
   const frame = document.querySelector('iframe');
   const doc = frame.contentDocument;
   const bottom = doc.querySelector('#commit').getBoundingClientRect().bottom;
   return {
     bottom, height:frame.clientHeight, contentWidth:doc.documentElement.scrollWidth, width:frame.clientWidth,
   };
 };
 const panel = await js('(' + checkPanel + ')()');
 assert.ok(panel.bottom <= panel.height && panel.contentWidth <= panel.width, JSON.stringify(panel));
 await click(58,226);
 await click(340,226);
 assert.equal(await js('lastState.points'),2);
 await move(585,305); await web.capturePage(); await wait(550);

 assert.ok(Number(await input())>0);
 assert.equal(await js(`document.activeElement.matches('${selector}')`),true);
 await move(590,313); await web.capturePage(); await wait(450);
 const selection=await js("(()=>{const i=document.activeElement;return [i.selectionStart,i.selectionEnd,i.value.length]})()");
 assert.ok(selection[2]>0);
 assert.deepEqual(selection,[0,selection[2],selection[2]]);
 await key('5');
 await move(592,317);
 assert.equal(await input(),'5');
 await key('0');await move(597,320);await key('0');
 assert.equal(await input(),'500');
 await key('Space');await key('3');await key('0');await key('0');
 assert.equal(await input(),'500 300');
 const drawingPanel = await js('(' + checkPanel + ')()');
 assert.ok(drawingPanel.bottom <= drawingPanel.height && drawingPanel.contentWidth <= drawingPanel.width, JSON.stringify(drawingPanel));
 if(out){
   fs.mkdirSync(out,{recursive:true});
   await web.capturePage();await wait(850);
   fs.writeFileSync(path.join(out,'quick-draw.png'),(await web.capturePage()).toPNG());
 }
 await click(597,320);
 assert.equal(await input(),'300');
 assert.equal(await js('lastState.points'),3);
 await key('Enter');
 assert.equal(await js("changes.length"),1);
 assert.equal(await js("lastWay().nodes[0]"),'n123');
 assert.ok((await js("lastWay().nodes.length"))>4);
 assert.deepEqual(await js('lastWay().tags'),{highway:'motorway_link',oneway:'yes'});
 assert.equal(await js('lastState.active'),true);
 assert.equal(await js('lastState.points'),0);
 assert.equal(await js(`document.querySelector('${selector}').hidden`),true);
 assert.equal(await panelValue('preset'),'motorway_link');
 const locs=await js('lastLocations()');
 assert.ok(locs.every(loc=>loc.every(Number.isFinite)));
 await click(120,330);await click(320,330);await move(590,440);
 await web.capturePage();await wait(450);
 assert.equal(await js('lastState.points'),2);
 await js("document.querySelector('input[aria-label^=快捷绘制半径]')?.focus()");
 assert.equal(await js(`document.activeElement.matches('${selector}')`),true);
 await key('Z',['control']);
 assert.equal(await js('lastState.points'),1);
 await key('Escape');
 assert.equal(await js('lastState.active'),false);
 assert.equal(await js('changes.length'),1);

 await js("document.querySelector('iframe').contentDocument.querySelector('#start').click()");
 await wait();

 // The starting point hits the GeoJSON wrapper. An off-axis click should
 // produce a clothoid/curve immediately, and share the midpoint with both ways.
 await click(390,504);await move(620,380);await web.capturePage();await wait(450);
 assert.ok(Number(await input())>0,'the first segment from a wrapped way should curve');
 if(out)fs.writeFileSync(path.join(out,'ogf-quick-snap.png'),(await web.capturePage()).toPNG());
 await click(620,380);
 assert.equal(await js('lastState.points'),2);
 assert.ok(await js('lastState.count')>3);
 await key('Enter');
 assert.equal(await js('changes.length'),2);
 assert.equal(await js('track().nodes.length'),3);
 const edgeId=await js('track().nodes[1]');
 assert.equal(await js('lastWay().nodes[0]'),edgeId);
 assert.equal(await js("track('w101').nodes[1]"),edgeId);
 assert.deepEqual(await js("track('w102').nodes"),['n300','n301']);
 console.log('PASS off-axis first segment from a wrapped way and one midpoint for both parent ways');

 await js("document.querySelector('iframe').contentDocument.querySelector('#start').click()");
 await wait();
 // At y496 the pointer misses the SVG stroke, but is within snapping distance.
 await click(690,496);await click(515,365);await key('Enter');
 assert.equal(await js('changes.length'),3);
 assert.equal(await js('track().nodes.length'),4);
 const fallbackId=await js('lastWay().nodes[0]');
 assert.ok((await js('track().nodes')).includes(fallbackId));
 assert.ok((await js("track('w101').nodes")).includes(fallbackId));
 assert.deepEqual(await js("track('w102').nodes"),['n300','n301']);
 console.log('PASS geometric hit near the way even without a DOM target');

 await js("document.querySelector('iframe').contentDocument.querySelector('#start').click()");
 await wait();
 await move(550,504);
 for(const type of ['mouseDown','mouseUp'])
   web.sendInputEvent({type,x:550,y:504,button:'left',clickCount:1,modifiers:['alt']});
 await wait();
 await click(710,395);await key('Enter');
 assert.equal(await js('changes.length'),4);
 assert.equal(await js('track().nodes.length'),4);
 assert.ok(!(await js('track().nodes')).includes(await js('lastWay().nodes[0]')));
 assert.equal(await js('lastWay().nodes.length'),2);
 console.log('PASS Alt disables snapping and keeps an unconnected straight start');

 for (const kind of ['spiral','arc']){
   await js(`document.querySelector('iframe').contentDocument.querySelector('[value=${kind}]').click()`);
   await wait();
   await js("document.querySelector('iframe').contentDocument.querySelector('#start').click()");
   await wait();
   await click(210,250);await click(380,155);await click(580,255);
   assert.equal(await js('lastState.points'),3);
   assert.ok((await js('lastState.count'))>3);
   await key('Enter');
   assert.equal(await js('changes.at(-1)'),'绘制曲线');
 }
 assert.equal(await js('changes.length'),6);

 await js("document.querySelector('iframe').contentDocument.querySelector('[value=quick]').click()");
 await wait();
 await click(90,330);await click(310,330);await click(750,504);
 assert.equal(await js('lastState.points'),3);
 await key('Enter');
 const finalNode=await js("lastWay().nodes.at(-1)");
 assert.ok((await js("track().nodes")).includes(finalNode));
 assert.ok((await js("track('w101').nodes")).includes(finalNode));
 assert.ok(!(await js("track('w102').nodes")).includes(finalNode));
 assert.equal(await js('changes.length'),7);
 console.log('PASS terminal contact updates both original ways using the exact same node ID');

 await js("installInterchange()");
 await js("document.querySelector('iframe').contentDocument.querySelector('#start').click()");
 await wait();
 await click(420,350);await move(580,390);await web.capturePage();await wait(650);
 assert.ok(Number(await input())>0,"loop should show a solved radius");
 if(out)fs.writeFileSync(path.join(out,'ogf-cloverleaf-preview.png'),(await web.capturePage()).toPNG());
 await click(580,390);
 assert.equal(await js('lastState.points'),2);
 await key('Enter');
 assert.equal(await js('changes.length'),8);
 const loop = await js('lastWay()');
 assert.ok((await js("track('w110').nodes")).includes(loop.nodes[0]));
 assert.ok((await js("track('w112').nodes")).includes(loop.nodes.at(-1)));
 assert.equal((await js("track('w111').nodes")).length,2);
 assert.equal((await js("track('w113').nodes")).length,2);
 const line = await js('lastLocations()');
 const headings=line.slice(1).map(([x,y],i)=>Math.atan2(line[i][1]-y,x-line[i][0]));
 const difference = (a,b) => Math.atan2(Math.sin(a-b),Math.cos(a-b));
 const sweep=headings.slice(1).reduce((total,angle,i)=>total+difference(angle,headings[i]),0);
 assert.ok(Math.abs(difference(headings[0],-1.486))<.12);
 assert.ok(Math.abs(difference(headings.at(-1),2.983))<.12);
 assert.ok(sweep>Math.PI*1.35,"saved curve must turn around the loop");
 console.log('PASS skewed cloverleaf loop, one-way flow and exact node IDs after commit');
 const linkTags = [
   ['trunk_link', {highway:'trunk_link',oneway:'yes'}],
   ['primary_link', {highway:'primary_link'}],
   ['secondary_link', {highway:'secondary_link'}],
   ['tertiary_link', {highway:'tertiary_link'}],
   ['rail', {railway:'rail'}],
   ['', {}],
 ];
 for (const [preset, tags] of linkTags) {
   await setPanelValue('preset',preset);
   await click(120,130);await click(300,130);await key('Enter');
   assert.deepEqual(await js('lastWay().tags'),tags);
   assert.equal(await js('lastState.active'),true);
   assert.equal(await js('lastState.points'),0);
 }
 assert.equal(await js('changes.length'),8+linkTags.length);
 console.log('PASS presets, one-way tags, repeated drawing without Start, and Ctrl+Z in the focused radius field');
 console.log('PASS legacy spiral and three-point arc through the original curve panel');
 console.log('PASS quick draw: live pointer, 5/0/0 between moves, next radius, shared node, single graph transaction, draft undo and cancel');
 app.exit(0);
}).catch(error=>{console.error(error);app.exit(1)});
