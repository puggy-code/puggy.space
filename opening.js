// Two openings. "across": slices from one ear to the other. "dive": fly down through the slices into the dark center.
(()=>{const root=document.documentElement;if(!root.classList.contains("in"))return;
const me=document.currentScript,mode=me.dataset.mode,base=me.dataset.base||"",dive=mode==="dive",N=dive?87:100,DUR=dive?7500:6000;
const box=document.getElementById("opening"),cv=box.querySelector("canvas"),cx=cv.getContext("2d",{alpha:false}),f=[];let over=false;
const done=()=>{if(over)return;over=true;if(!dive)try{sessionStorage.seen=1}catch(e){}root.classList.remove("in");box.classList.add("out");setTimeout(()=>box.hidden=true,1200);f.forEach(b=>b&&b.close&&b.close())};
const size=()=>{const d=Math.min(devicePixelRatio||1,dive?1.5:2);cv.width=innerWidth*d;cv.height=innerHeight*d};
box.hidden=false;size();addEventListener("resize",()=>over||size());
box.addEventListener("click",done);box.addEventListener("wheel",done,{passive:true});addEventListener("keydown",e=>{if(["Escape","Enter"," ","ArrowDown"].includes(e.key))done()});
let next=0;const load=async()=>{while(next<N&&!over){const i=next++,p=new Image();p.src=`${base}${mode}/${String(i).padStart(2,"0")}.webp`;try{await p.decode();const b=self.createImageBitmap?await createImageBitmap(p):p;over?b.close&&b.close():f[i]=b}catch(e){f[i]=null}}};
for(let i=0;i<6;i++)load();
const smooth=(a,b,x)=>{x=Math.min(Math.max((x-a)/(b-a),0),1);return x*x*(3-2*x)};
const at=k=>{const x=Math.min(k/.84,1);return -9+89*(.6*x+.4*smooth(0,1,x))},deep=k=>11-7.5*smooth(.5,.8,k),slice=k=>(N-1)*(.7*k+.3*smooth(0,1,k));
const need=k=>dive?Math.min(N-1,Math.ceil(at(k)+deep(k))):Math.min(N-1,Math.ceil(slice(k)));
const drawDive=k=>{const W=cv.width,H=cv.height,cam=at(k),D=deep(k),push=.5+.75*smooth(0,.6,k)+13*Math.pow(smooth(.72,1.02,k),2.2),b0=Math.max(H/900,W/696*.72)*push;
 cx.globalCompositeOperation="lighten";
 for(let i=Math.min(N-1,Math.floor(cam+D));i>=Math.max(0,cam);i--){const b=f[i];if(!b)continue;const z=i-cam,s=b0*7/(5+z),w=696*s,h=900*s;
  cx.globalAlpha=Math.min(1,z/2.2)*Math.pow(1-z/D,1.15)*(1-smooth(.9,.99,k));cx.drawImage(b,W/2-w*.488,H/2-h*.475,w,h)}};
const drawAcross=k=>{const W=cv.width,H=cv.height,s=slice(k),a=Math.floor(s),t=s-a,g=Math.min(W*.94/887,H*.86/760),w=887*g,h=760*g,x=(W-w)/2,y=(H-h)/2;
 cx.globalCompositeOperation="lighter";
 for(const [i,o] of [[a,1-t],[a+1,t]])if(f[i]&&o>0){cx.globalAlpha=o;cx.drawImage(f[i],x,y,w,h)}};
let k=0,prev=0,wait=0;const tick=t=>{if(over)return;const dt=prev?Math.min(t-prev,100):0;prev=t;const nk=Math.min(k+dt/DUR,1),n=need(nk);
 let ok=true;for(let i=Math.max(0,n-13);i<=n;i++)if(f[i]===undefined){ok=false;break}
 if(ok){k=nk;wait=0;cx.globalCompositeOperation="source-over";cx.globalAlpha=1;cx.fillStyle="#000";cx.fillRect(0,0,cv.width,cv.height);(dive?drawDive:drawAcross)(k)}else if((wait+=dt)>7000)return done();
 k<1?requestAnimationFrame(tick):done()};
requestAnimationFrame(tick)})();
