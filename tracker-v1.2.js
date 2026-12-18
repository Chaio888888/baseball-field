/* Original educational prototype. No sensor exposure timestamps or 3D measurement. */
(function(g){
'use strict';
function candidates(rgba,prev,w,h,c){
 if(!prev)return [];
 const n=w*h, mask=new Uint8Array(n), queue=new Int32Array(n), out=[];
 for(let i=0;i<n;i++){let j=i*4;const r=rgba[j],v=rgba[j+1],b=rgba[j+2],l=(r+v+b)/3;
 if(l>=c.bright&&Math.max(r,v,b)-Math.min(r,v,b)<=c.chroma&&l-(prev[j]+prev[j+1]+prev[j+2])/3>=c.diff)mask[i]=1;}
 for(let i=0;i<n;i++){if(!mask[i])continue;let a=0,z=1,sx=0,sy=0,x0=w,x1=0,y0=h,y1=0;queue[0]=i;mask[i]=0;
 while(a<z){const p=queue[a++],x=p%w,y=(p/w)|0;sx+=x;sy+=y;x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
 for(const q of [x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&mask[q]){mask[q]=0;queue[z++]=q}}
 const bw=x1-x0+1,bh=y1-y0+1,d=Math.max(bw,bh);
 if(z>=3&&d>=c.min&&d<=c.max&&Math.min(bw,bh)/d>=.35&&z/(bw*bh)>=.25)out.push({x:sx/z,y:sy/z,d,area:z});
 }
 return out;
}
function track(frames,w,dir){
 let segments=[],cur=[],ambiguous=0,last=null;
 for(const f of frames){
 if(!Number.isFinite(f.t))continue;
 if(f.points.length>1){ambiguous++;if(cur.length)segments.push(cur);cur=[];last=null;continue;}
 if(!f.points.length)continue;
 const p={...f.points[0],t:f.t};
 if(last){const dt=p.t-last.t,dx=(p.x-last.x)*dir,dy=p.y-last.y;
 if(dt<=0||dt>.075||dx< -2||Math.hypot(dx,dy)>w*Math.min(.35,dt*10)||Math.max(p.d,last.d)/Math.min(p.d,last.d)>2.5){segments.push(cur);cur=[];}}
 cur.push(p);last=p;
 }
 if(cur.length)segments.push(cur);
 segments.sort((a,b)=>b.length-a.length);
 return {points:segments[0]||[],ambiguous,alternatives:segments.filter(a=>a.length>=6).length};
}
function measure(result,w,a,b,d,confirmed){
 const pts=result.points, reject=reason=>({speed:null,reason});
 if(!confirmed||!Number.isFinite(d)||d<=0)return reject('尚未確認原速、固定側拍、同一平面與實測距離');
 if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a-b)<.08)return reject('A/B 線太近或相同');
 if(result.ambiguous||result.alternatives!==1)return reject('有多重候選或不同軌跡，需調整區間與辨識條件');
 if(pts.length<6)return reject('有效追蹤點不足（至少 6 點）');
 const sign=Math.sign(b-a);
 function cross(line){for(let i=1;i<pts.length;i++){let p=pts[i-1],q=pts[i],dx=(q.x-p.x)*sign,dt=q.t-p.t;if(dx>0&&dt>0&&dt<=.05&&(line-p.x)*sign>=0&&(q.x-line)*sign>=0)return p.t+(line-p.x)/(q.x-p.x)*dt;}return null}
 const ta=cross(a*w),tb=cross(b*w);
 if(ta===null||tb===null||tb<=ta||tb-ta<.06)return reject('未可靠通過兩線，或區間太短');
 const speed=3.6*d/(tb-ta);
 if(!Number.isFinite(speed)||speed<5||speed>220)return reject('超出原型檢查範圍 5–220 km/h，請核對尺度與原速');
 return {speed,ta,tb,reason:'側拍區間均速估算；未經獨立真值驗證'};
}
g.BaseballTracker={candidates,track,measure};
})(typeof module==='object'?module.exports:window);
