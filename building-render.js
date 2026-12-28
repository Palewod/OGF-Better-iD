// Orthographic CPU depth buffer. No GPU requirement or external tiles.
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
export function renderer(canvas) {
  const ctx=canvas.getContext("2d",{alpha:false,willReadFrequently:true});
  const colourCache=new Map();
  function rgb(s) {
    if(colourCache.has(s))return colourCache.get(s);
    ctx.fillStyle="#b4bdc2";ctx.fillStyle=s;
    const hex=ctx.fillStyle;
    const value=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
    colourCache.set(s,value);
    return value;
  }
  let depth,ids;
  function draw(scene,cam,fast=false) {
    const factor=fast?1:2;
    const w=Math.max(2,canvas.clientWidth*factor),h=Math.max(2,canvas.clientHeight*factor);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    if(!depth||depth.length!==w*h){depth=new Float32Array(w*h);ids=new Int32Array(w*h);}
    depth.fill(-Infinity);ids.fill(-1);
    const ca=Math.cos(cam.az),sa=Math.sin(cam.az),cp=Math.cos(cam.el),sp=Math.sin(cam.el);
    const [cx,cy,cz]=scene.center,[dx,dy,dz]=scene.size;
    const scale=cam.zoom*Math.min(w*.80/Math.max(1,Math.hypot(dx,dy)),h*.80/Math.max(1,Math.hypot(dx,dy)*sp+dz*cp));
    const ox=w/2+cam.x*factor,oy=h/2+cam.y*factor;
    function project(x,y,z){
      const across=(x-cx)*ca+(y-cy)*sa;
      const near=(x-cx)*sa-(y-cy)*ca;
      return [ox+across*scale,oy+(near*sp-(z-cz)*cp)*scale,near*cp+(z-cz)*sp];
    }
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,"#292f34");bg.addColorStop(1,"#383f46");
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    let step=10**Math.floor(Math.log10(52*factor/scale));
    if(step*scale<16*factor)step*=5;
    else if(step*scale<35*factor)step*=2;
    const radius=step*65;
    ctx.strokeStyle="#9daebb2b";ctx.lineWidth=factor*.65;
    ctx.beginPath();
    for(let n=-65;n<=65;n++){
      const s=n*step;
      for(const [a,b] of [[[cx+s,cy-radius],[cx+s,cy+radius]],[[cx-radius,cy+s],[cx+radius,cy+s]]]){
        const p=project(...a,0),q=project(...b,0);
        ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);
      }
    }
    ctx.stroke();
    const shadow=p=>project(p[0]+.42*p[2],p[1]+.28*p[2],0);
    if(!fast&&scene.faces.length<35000){
      ctx.beginPath();
      for(const f of scene.faces) {
        const p=shadow(f.a),q=shadow(f.b),r=shadow(f.c);
        const pos=(q[0]-p[0])*(r[1]-p[1])>(q[1]-p[1])*(r[0]-p[0]);
        ctx.moveTo(p[0],p[1]);
        ctx.lineTo(...(pos?q:r));ctx.lineTo(...(pos?r:q));ctx.closePath();
      }
      ctx.fillStyle="rgba(7,10,14,.35)";ctx.fill();
    }
    const img=ctx.getImageData(0,0,w,h),pixels=img.data;
    const inks=scene.items.map(i=>[rgb(i.wall),rgb(i.cap)]);
    for (const {a,b,c,index,kind} of scene.faces) {
      const item=scene.items[index],roof=kind==="roof";
      const p=project(...a),q=project(...b),r=project(...c);
      const x0=Math.max(0,Math.floor(Math.min(p[0],q[0],r[0]))),x1=Math.min(w-1,Math.ceil(Math.max(p[0],q[0],r[0])));
      const y0=Math.max(0,Math.floor(Math.min(p[1],q[1],r[1]))),y1=Math.min(h-1,Math.ceil(Math.max(p[1],q[1],r[1])));
      if(x1<x0||y1<y0)continue;
      const ux=q[0]-p[0],uy=q[1]-p[1],vx=r[0]-p[0],vy=r[1]-p[1],det=ux*vy-uy*vx;
      if(Math.abs(det)<.00001)continue;
      const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
      const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
      const normal=Math.hypot(nx,ny,nz);
      const light=(-.54*nx-.38*ny+.75*nz)/normal*(det>0?-1:1);
      const shade=kind==="bottom"?.55:clamp(.79+.29*light,.59,1.14);
      const [R,G,B]=inks[index][Number(roof)];
      const on=cam.focus===index;
      const wall=kind==="wall",glass=item.wallMat==="glass";
      const pitch=(item.eaves-item.base)/item.rows;
      const win=wall && cam.windows && (glass||item.windows)&&pitch*scale*cp>3 && pitch>1.3;
      const v1=vy/det,v2=vx/det,u1=ux/det,u2=uy/det;
      for(let y=y0;y<=y1;y++){
        for(let x=x0;x<=x1;x++){
          const i=y*w+x,dx=x+.5-p[0],dy=y+.5-p[1];
          const s=dx*v1-dy*v2,t=dy*u1-dx*u2;
          if(s<-.000001||t<-.000001||s+t>1.000001)continue;
          const z=p[2]+s*(q[2]-p[2])+t*(r[2]-p[2]);
          if(z<depth[i])continue;
          depth[i]=z;ids[i]=index;
          let k=shade,windowMix=0;
          if(wall) {
            const h=a[2]+s*az+t*bz;
            const dist=a[3]+s*(b[3]-a[3])+t*(c[3]-a[3]);
            const phase=(h-item.base)/pitch%1;
            k*=.88+.12*(h-item.base)/Math.max(.1,item.eaves-item.base);
            if(win){
              const u=dist/(glass?1.65:3.15)%1;
              if(glass)k*=u<.055||phase<.08?.74:.94+.14*phase;
              else if(u>.22&&u<.79&&phase>.29&&phase<.82){
                windowMix=.67;k*=phase>.76?.70:1;
              }
            }
          }
          const n=i*4;
          pixels[n]=((1-windowMix)*R+windowMix*85)*k*(on?.81:1);
          pixels[n+1]=((1-windowMix)*G+windowMix*123)*k+(on?19:0);
          pixels[n+2]=((1-windowMix)*B+windowMix*145)*k+(on?9:0);
        }
      }
    }
    ctx.putImageData(img,0,0);
    return {step,scale:scale/factor,span:step*scale/factor};
  }
  return {draw,pick(x,y){return ids?.[Math.floor(y*canvas.height/canvas.clientHeight)*canvas.width+Math.floor(x*canvas.width/canvas.clientWidth)]??-1;}};
}

