const assert=require('node:assert/strict'), {BaseballTracker:T}=require('./tracker-v1.2.js');
const w=200,h=90,c={bright:165,diff:35,min:3,max:20,chroma:65};
function image(xs){const a=new Uint8ClampedArray(w*h*4);for(let i=0;i<w*h;i++){a[i*4]=30;a[i*4+1]=70;a[i*4+2]=35;a[i*4+3]=255}for(const x of xs)for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((i-x)**2+(j-45)**2<=16){const k=(j*w+i)*4;a[k]=a[k+1]=a[k+2]=240}return a;}
function run(xs){let prev=image([]);return xs.map((x,i)=>{let im=image(x);let points=T.candidates(im,prev,w,h,c);prev=im;return {t:i/120,points}});}
const frames=run(Array.from({length:19},(_,i)=>[10+i*10]));
const result=T.track(frames,w,1), m=T.measure(result,w,.25,.75,3,true);
assert.equal(result.points.length,19);assert.ok(Math.abs(m.speed-129.6)<1e-6); 
assert.equal(T.measure(result,w,.25,.75,3,false).speed,null);
assert.equal(T.measure(result,w,.75,.25,3,true).speed,null);
const staticTrack=T.track(run(Array.from({length:19},()=>[60])),w,1);assert.equal(T.measure(staticTrack,w,.25,.75,3,true).speed,null);
const multi=T.track(run(Array.from({length:15},(_,i)=>[10+i*8,60+i*8])),w,1);assert.equal(T.measure(multi,w,.25,.75,3,true).speed,null);
const gap=T.track(frames.map((f,i)=>i>8?{...f,t:f.t+.2}:f),w,1);assert.equal(T.measure(gap,w,.25,.75,3,true).speed,null);
console.log('PASS: synthetic moving ball 129.6 km/h; uncalibrated, reversed lines, static, multiple candidates, time gap rejected (6 assertions groups).');
