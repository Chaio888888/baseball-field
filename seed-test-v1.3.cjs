const assert=require('node:assert/strict'),{SeededBall:S}=require('./seed-v1.3.js');
const w=240,h=100,c={bright:165,min:3,max:20,chroma:65};
function im(xs){const a=new Uint8ClampedArray(w*h*4);for(let i=0;i<w*h;i++){a[i*4]=30;a[i*4+1]=70;a[i*4+2]=35;a[i*4+3]=255}for(let [x,y] of xs)for(let j=Math.max(0,y-5);j<Math.min(h,y+6);j++)for(let i=Math.max(0,x-5);i<Math.min(w,x+6);i++)if((i-x)**2+(j-y)**2<=16){const k=(j*w+i)*4;a[k]=a[k+1]=a[k+2]=240}return a;}
const p=S.locate(im([[25,50]]),w,h,c,25,50);assert.ok(p);assert.equal(p.x,25);
assert.equal(S.locate(im([]),w,h,c,25,50),null);
assert.equal(S.locate(im([[25,45],[25,55]]),w,h,c,25,50),null);
const tr=S.start(p,0);for(let i=1;i<=10;i++)S.next(tr,im([[25+i*12,50]]),w,h,c,i/120);
assert.equal(tr.points.length,11);assert.equal(tr.points.at(-1).x,145);
const pred=S.prediction(tr.points,w,h);assert.ok(pred.length>1&&pred[1].x>145);assert.equal(tr.points.length,11);
S.next(tr,im([[157,50],[170,60]]),w,h,c,11/120);assert.equal(tr.lost,true);assert.equal(tr.ambiguous,1);
const lost=S.start(p,0);for(let i=1;i<=3;i++)S.next(lost,im([]),w,h,c,i/120);assert.equal(lost.lost,true);
const gap=S.start(p,0);S.next(gap,im([[50,50]]),w,h,c,.2);assert.equal(gap.lost,true);
for(const z of [1,1.25,1.5,2,2.5,3,4])for(const a of [{x:0,y:0},{x:w-1,y:h-1}]){const k=S.crop(w,h,a,z);assert.ok(k.x>=0&&k.y>=0&&k.x+k.w<=w+1e-9&&k.y+k.h<=h+1e-9);}
console.log('PASS: stationary seed, empty, competing seed, continuous track, prediction isolation, multiple candidate stop, occlusion, time gap, seven crop bounds.');
