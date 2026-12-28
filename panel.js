// Run in the extension frame. Keep settings and editing messages off the host DOM.
export function connectPanel(tool, token, onClose) {
  const send = (op,payload) => chrome.runtime.sendMessage({type:"panel", tool, token, op, payload}).catch(()=>{});
  window.addEventListener("pointerdown",()=>void send("raise"),true);
  chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
    if (sender.id !== chrome.runtime.id || msg?.type !== "panel-close" || msg.token !== token) return;
    reply({ok:true});
    void onClose();
  });
  // Measure content, not the iframe viewport. A tall form is still capped by the editor.
  if(typeof ResizeObserver==="function"){
    const main=document.querySelector("main");
    let previous=0;
    const size=new ResizeObserver(()=>{
      const height=Math.ceil(main.getBoundingClientRect().bottom)+2;
      if(height>48&&height!==previous){previous=height;void send("size",height);}
    });
    if(main)size.observe(main);
  }
  return () => send("dismiss");
}
