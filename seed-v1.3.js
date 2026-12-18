/* Seeded bright-ball candidate tracker. Original educational prototype. */
(function(g){
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function blobs(rgba,w,h,c,roi){
 const x0=Math.max(0,Math.floor(roi.x-roi.r)),x1=Math.min(w,Math.ceil(roi.x+roi.r+1)),y0=Math.max(0,Math.floor(roi.y-roi.r)),y1=Math.min(h,Math.ceil(roi.y+roi.r+1));
 const W=x1-x0,H=y1-y0,n=W*H;if(n<=0)return [];
 const mask=new Uint8Array(n),queue=new Int32Array(n),out=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let p=((y+y0)*w+x+x0)*4,r=rgba[p],v=rgba[p+1],b=rgba[p+2];if((r+v+b)/3>=c.bright&&Math.max(r,v,b)-Math.min(r,v,b)<=c.chroma)mask[y*W+x]=1}
 for(let i=0;i<n;i++){if(!mask[i])continue;let a=0,z=1,sx=0,sy=0,l=W,r=0,u=H,d=0;queue[0]=i;mask[i]=0;
 while(a<z){let p=queue[a++],x=p%W,y=(p/W)|0;sx+=x;sy+=y;l=Math.min(l,x);r=Math.max(r,x);u=Math.min(u,y);d=Math.max(d,y);
 for(const q of [x>0?p-1:-1,x<W-1?p+1:-1,y>0?p-W:-1,y<H-1?p+W:-1])if(q>=0&&mask[q]){mask[q]=0;queue[z++]=q}}
 const bw=r-l+1,bh=d-u+1,diam=Math.max(bw,bh);
 if(z>=3&&diam>=c.min&&diam<=c.max&&Math.min(bw,bh)/diam>=.45&&z/(bw*bh)>=.3&&l>0&&r<W-1&&u>0&&d<H-1)out.push({x:sx/z+x0,y:sy/z+y0,d:diam,area:z});
 }
 return out;
}
function locate(rgba,w,h,c,x,y){let pts=blobs(rgba,w,h,c,{x,y,r:Math.max(18,c.max*1.6)}).map(p=>({...p,dist:Math.hypot(p.x-x,p.y-y)})).filter(p=>p.dist<=Math.max(8,p.d*.75)).sort((a,b)=>a.dist-b.dist);return pts.length===1?pts[0]:null;}
function start(p,t){return {points:[{...p,t}],lost:false,misses:0,ambiguous:0,reason:'locked'};}
function next(state,rgba,w,h,c,t){
 if(state.lost)return state;let p=state.points.at(-1),dt=t-p.t;if(dt<=0)return state;
 if(dt>.10){state.lost=true;state.reason='時間缺口';return state;}
 const q=state.points.at(-2),moving=q&&p.t>q.t?{x:(p.x-q.x)/(p.t-q.t),y:(p.y-q.y)/(p.t-q.t)}:{x:0,y:0};
 let px=clamp(p.x+moving.x*dt,0,w-1),py=clamp(p.y+moving.y*dt,0,h-1),r=Math.max(c.max*2,Math.min(w*.28,dt*w*9));
 const pts=blobs(rgba,w,h,c,{x:px,y:py,r}).filter(a=>Math.hypot(a.x-px,a.y-py)<=r*.9&&a.d/p.d>=.45&&a.d/p.d<=2.2);
 if(pts.length>1){state.lost=true;state.ambiguous++;state.reason='多重候選，需重新確認';return state;}
 if(!pts.length){state.misses++;if(state.misses>=3){state.lost=true;state.reason='球體遮擋或離開畫面'}return state;}
 if(state.misses){state.lost=true;state.reason='追蹤缺口，需重新定位';return state;}
 state.points.push({...pts[0],t});state.reason='tracking';return state;
}
function crop(w,h,p,zoom){zoom=clamp(zoom,1,4);const sw=w/zoom,sh=h/zoom;return {x:clamp((p?.x??w/2)-sw/2,0,w-sw),y:clamp((p?.y??h/2)-sh/2,0,h-sh),w:sw,h:sh};}
function prediction(points,w,h){if(points.length<3)return [];const p=points.at(-1),q=points.at(-2),r=points.at(-3),dt=p.t-q.t,du=q.t-r.t;if(dt<=0||du<=0)return [];const vx=(p.x-q.x)/dt,vy=(p.y-q.y)/dt,ax=clamp(2*(vx-(q.x-r.x)/du)/(dt+du),-w*20,w*20),ay=clamp(2*(vy-(q.y-r.y)/du)/(dt+du),-h*20,h*20);let out=[p];for(let i=1;i<=6;i++){let t=i*.015,x=p.x+vx*t+.5*ax*t*t,y=p.y+vy*t+.5*ay*t*t;if(x<0||x>=w||y<0||y>=h)break;out.push({x,y,t:p.t+t})}return out;}
g.SeededBall={blobs,locate,start,next,crop,prediction};
})(typeof module==='object'?module.exports:window);
