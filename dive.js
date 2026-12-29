// Opening: fly forward through the stack of slices, into the dark space at the center, then fade to the page.
(()=>{const root=document.documentElement;if(!root.classList.contains("in"))return;
const box=document.getElementById("dive"),cv=box.querySelector("canvas"),cx=cv.getContext("2d",{alpha:false}),N=87,DUR=10000,CX=.488,CY=.475;
let over=false;const f=[];
const done=()=>{if(over)return;over=true;try{sessionStorage.seen=1}catch(e){}box.hidden=true;root.classList.remove("in");f.forEach(b=>b&&b.close&&b.close())};
const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);cv.width=innerWidth*d;cv.height=innerHeight*d};
box.hidden=false;size();addEventListener("resize",()=>over||size());
box.addEventListener("click",done);box.addEventListener("wheel",done,{passive:true});addEventListener("keydown",e=>{if(["Escape","Enter"," ","ArrowDown"].includes(e.key))done()});
let next=0;const load=async()=>{while(next<N&&!over){const i=next++,p=new Image();p.src=`dive/${String(i).padStart(2,"0")}.webp`;try{await p.decode();const b=self.createImageBitmap?await createImageBitmap(p):p;over?b.close&&b.close():f[i]=b}catch(e){f[i]=null}}};
for(let i=0;i<6;i++)load();
let k=0,prev=0,wait=0;const smooth=(a,b,x)=>{x=Math.min(Math.max((x-a)/(b-a),0),1);return x*x*(3-2*x)};
const at=k=>{const x=Math.min(k/.84,1);return -9+89*(.6*x+.4*smooth(0,1,x))},deep=k=>11-7.5*smooth(.5,.8,k);
const draw=()=>{const W=cv.width,H=cv.height,cam=at(k),DEEP=deep(k);
 const push=.5+.75*smooth(0,.6,k)+13*Math.pow(smooth(.72,1.02,k),2.2),base=Math.max(H/900,W/696*.72)*push;
 cx.globalCompositeOperation="source-over";cx.globalAlpha=1;cx.fillStyle="#000";cx.fillRect(0,0,W,H);cx.globalCompositeOperation="lighten";
 for(let i=Math.min(N-1,Math.floor(cam+DEEP));i>=Math.max(0,cam);i--){const b=f[i];if(!b)continue;const z=i-cam,s=base*7/(5+z),w=696*s,h=900*s;
  cx.globalAlpha=Math.min(1,z/2.2)*Math.pow(1-z/DEEP,1.15)*(1-smooth(.9,.99,k));cx.drawImage(b,W/2-w*CX,H/2-h*CY,w,h)}};
const tick=t=>{if(over)return;const dt=prev?Math.min(t-prev,100):0;prev=t;const nk=Math.min(k+dt/DUR,1),need=Math.min(N-1,Math.ceil(at(nk)+deep(nk)));
 let ok=true;for(let i=Math.max(0,need-13);i<=need;i++)if(f[i]===undefined){ok=false;break}
 if(ok){k=nk;wait=0;draw()}else if((wait+=dt)>7000)return done();k<1?requestAnimationFrame(tick):done()};
requestAnimationFrame(tick)})();
