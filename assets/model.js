/* Interactive, schematic anatomical meshes. Canvas projection, depth ordering and Lambert lighting. */
const modelDescriptions={
lung:['肺 · Lung','ปอดและทางเดินหายใจ'],
heart:['心 · Heart','หัวใจและหลอดเลือด'],
brain:['脑 · Brain','สมองและก้านสมอง'],
stomach:['胃 · Stomach','กระเพาะและลำไส้ส่วนต้น'],
liver:['肝 · Liver','ตับและถุงน้ำดี'],
kidney:['肾 · Kidney','ไตและหลอดเลือด'],
fluid:['气血津液 · Circulation','ภาพแนวคิดการไหลเวียน'],
limb:['经络 · Joint','ข้อเข่าและเนื้อเยื่อรอบข้อ']
};
const vadd=(a,b)=>a.map((x,i)=>x+b[i]),vsub=(a,b)=>a.map((x,i)=>x-b[i]),vmul=(a,n)=>a.map(x=>x*n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>vmul(a,1/(Math.hypot(...a)||1));
function meshBuilder(kind){
let faces=[];
function tri(a,b,c,col){const n=unit(cross(vsub(b,a),vsub(c,a)));faces.push({p:[a,b,c],n,col})}
function surface(center,shape,color,rotate=0,n=19,m=30){let p=[];for(let i=0;i<=n;i++){let row=[];for(let j=0;j<=m;j++){const t=Math.PI*i/n,phi=2*Math.PI*j/m;let v=shape(t,phi),x=v[0]*Math.cos(rotate)-v[1]*Math.sin(rotate),y=v[0]*Math.sin(rotate)+v[1]*Math.cos(rotate);row.push([center[0]+x,center[1]+y,center[2]+v[2]])}p.push(row)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){tri(p[i][j],p[i+1][j],p[i+1][j+1],color);tri(p[i][j],p[i+1][j+1],p[i][j+1],color)}}
function ball(c,r,col,rot=0,n=15,m=24){surface(c,(t,p)=>[r[0]*Math.sin(t)*Math.cos(p),r[1]*Math.cos(t),r[2]*Math.sin(t)*Math.sin(p)],col,rot,n,m)}
function tube(points,radius,color,segments=13){const rings=[];for(let i=0;i<points.length;i++){const p=points[i],t=unit(vsub(points[Math.min(i+1,points.length-1)],points[Math.max(i-1,0)])),u=unit(cross(t,Math.abs(t[2])>.8?[1,0,0]:[0,0,1])),v=unit(cross(t,u)),r=Array.isArray(radius)?radius[i]:radius;let ring=[];for(let j=0;j<segments;j++){const a=2*Math.PI*j/segments;ring.push(vadd(p,vadd(vmul(u,r*Math.cos(a)),vmul(v,r*Math.sin(a)))))}rings.push(ring)}for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){let k=(j+1)%segments;tri(rings[i][j],rings[i+1][j],rings[i+1][k],color);tri(rings[i][j],rings[i+1][k],rings[i][k],color)}for(const i of [0,rings.length-1])for(let j=0;j<segments;j++)tri(points[i],rings[i][j],rings[i][(j+1)%segments],color)}
const red=[192,69,73],pink=[215,118,118],darkred=[143,48,62],artery=[218,91,78],vein=[82,137,182],cream=[219,191,151];
if(kind==='heart'){
surface([-.12,-.18,0],(t,p)=>{let s=Math.sin(t),y=1.12*Math.cos(t),w=.62*s*(.84+.26*Math.cos(t));return [w*Math.cos(p)+.28*(1-Math.cos(t))*.46,y,.52*s*Math.sin(p)]},red,-.22,28,36);
ball([-.42,.45,.12],[.47,.54,.46],pink,.22);ball([.41,.48,-.02],[.42,.54,.38],darkred,-.15);
tube([[-.1,.56,-.06],[-.11,.9,-.05],[.02,1.21,-.03],[.31,1.34,-.04],[.54,1.2,-.05],[.55,.91,-.08]],[.21,.23,.23,.22,.20,.17],artery);
tube([[-.5,.53,-.13],[-.62,.84,-.15],[-.68,1.2,-.13]],.18,vein);
tube([[.30,.48,.16],[.54,.76,.27],[.88,.78,.28],[1.02,.68,.27]],.17,[120,147,183]);
tube([[-.02,.55,.41],[.10,.3,.53],[.17,.04,.53],[.26,-.3,.43],[.35,-.65,.29]],[.047,.038,.031,.025,.013],artery,9);
tube([[.11,.33,.53],[-.13,.15,.56],[-.39,-.22,.43]],[.036,.024,.013],[236,147,114],8);
tube([[.11,.17,.52],[.45,.07,.38],[.57,-.28,.24]],[.026,.015,.009],artery,8);
}
if(kind==='lung'){
for(const k of [-1,1]){surface([k*.59,-.05,0],(t,p)=>{let s=Math.sin(t);return [.55*s*Math.cos(p)*(1-.18*Math.cos(t)),1.08*Math.cos(t),.49*s*Math.sin(p)]},[200,120,125],k*.12,21,32);
tube([[0,1.38,0],[0,.8,0],[k*.27,.49,.06],[k*.58,.33,.1]],[.11,.12,.09,.07],cream);
for(const j of [-1,1])tube([[k*.58,.33,.1],[k*.68,.10+j*.17,.31],[k*.93,-.18+j*.2,.21]],[.065,.04,.02],[167,91,98]);
for(let j=0;j<3;j++)tube([[k*.24,-.08-j*.22,.35],[k*.56,-.15-j*.23,.45],[k*.93,-.10-j*.23,.24]],.009,[166,83,96],6)}
tube([[0,1.6,0],[0,1.3,0],[0,1.0,0],[0,.73,0]],.12,cream);for(let j=0;j<7;j++)ball([0,1.5-j*.10,.015],[.134,.024,.134],[230,208,179],0,7,14);
}
if(kind==='brain'){
for(const k of [-1,1]){ball([k*.39,.22,0],[.59,.83,.58],[172,130,159],k*.1,22,34);for(let i=0;i<9;i++){let ang=i*2.4,x=k*(.51+.11*Math.sin(ang)),y=.2+.61*Math.cos(ang),z=.38*Math.sin(ang);ball([x,y,z],[.32,.24,.28],[190+i%3*6,146+i%3*5,171+i%3*5],ang*.4,9,15)}
for(let i=0;i<8;i++){let y=-.38+i*.15, z=.51*Math.sqrt(Math.max(.12,1-(y-.2)**2/.78));tube([[k*.18,y,z*.9],[k*.36,y+.07,z],[k*.56,y-.03,z*.9],[k*.7,y+.08,z*.68]],[.018,.017,.016,.01],[139,90,125],8)}}
ball([0,-.62,-.33],[.52,.35,.35],[155,105,146],0,14,23);tube([[0,-.52,-.16],[0,-.84,-.15],[.02,-1.15,-.04]],.15,[191,145,170]);}
if(kind==='stomach'){
surface([.12,.0,0],(t,p)=>[.68*Math.sin(t)*Math.cos(p)*(1+.18*Math.cos(t)),.79*Math.cos(t),.47*Math.sin(t)*Math.sin(p)],[216,148,118],-.58,23,32);
tube([[-.4,1.36,-.1],[-.41,.98,-.08],[-.31,.72,.02],[-.19,.62,.02]],.15,[212,137,106]);
tube([[.61,-.56,0],[.75,-.63,.02],[.94,-.53,.04],[1,-.25,.06],[.85,-.16,.1],[.72,-.25,.11]],[.13,.16,.17,.17,.17,.15],[210,161,115]);
for(let i=0;i<4;i++){const y=.48-i*.22;tube([[-.35,y,.24],[-.05,y-.03,.42],[.26,y-.10,.41],[.52,y-.25,.22]],.025,[195,114,95],8)}}
if(kind==='liver'){
surface([-.28,.19,0],(t,p)=>[.92*Math.sin(t)*Math.cos(p),.62*Math.cos(t),.57*Math.sin(t)*Math.sin(p)],[137,69,60],-.18,24,35);
surface([.49,.13,-.03],(t,p)=>[.57*Math.sin(t)*Math.cos(p),.39*Math.cos(t),.46*Math.sin(t)*Math.sin(p)],[160,76,64],.2,20,30);
ball([-.05,-.48,.23],[.17,.39,.18],[106,142,77],.18);
tube([[0,-.11,.16],[-.04,-.43,.25],[.18,-.64,.24],[.39,-.69,.19]],.07,[124,156,86]);tube([[.26,-.45,-.26],[.33,-.7,-.21],[.33,-1.04,-.13]],.15,vein);tube([[.27,-.25,.23],[.45,-.45,.19],[.45,-.83,.12]],.11,artery);
}
if(kind==='kidney'){
for(const s of [-1,1]){surface([s*.62,.1,0],(t,p)=>{let sn=Math.sin(t);return [s*(.43*sn*Math.cos(p)-.12*sn*Math.pow(Math.max(0,-Math.cos(p)),2)),.72*Math.cos(t),.34*sn*Math.sin(p)]},[171,75,74],s*.14,23,29);
ball([s*.43,.08,.15],[.12,.34,.2],[145,61,65],s*.25);
tube([[s*.43,.12,.12],[s*.25,.07,.17],[s*.05,.12,.13]],.07,artery);
tube([[s*.43,-.04,.09],[s*.21,-.12,.13],[s*.03,-.12,.1]],.08,vein);
tube([[s*.44,-.14,.13],[s*.37,-.42,.13],[s*.36,-.74,.12],[s*.25,-1.04,.12]],.047,[223,190,128]);ball([s*.63,.85,-.01],[.31,.13,.22],[201,152,70],s*.1)}
tube([[-.08,1.04,-.1],[-.08,-1.03,-.1]],.10,artery);tube([[.10,1.04,-.17],[.10,-1.03,-.17]],.095,vein);
}
if(kind==='fluid'){
tube([[-.7,1.15,0],[-.55,.6,.03],[-.54,.1,.02],[-.75,-.5,.03],[-.8,-1.05,0]],.18,artery);tube([[.68,1.15,-.04],[.54,.6,0],[.55,.1,0],[.7,-.5,.03],[.8,-1.05,0]],.17,vein);
for(let i=0;i<5;i++){let y=.85-i*.4;tube([[-.57,y,0],[-.29,y+.06,.08],[.04,y-.05,.14],[.3,y+.03,.11],[.57,y,.01]],.045,[175,104,132],10);ball([-.13,y-.02,.3],[.14,.10,.055],[222,91,82],i*.5,10,14);ball([.20,y+.12,.24],[.10,.13,.07],[132,163,195],0,9,14)}
}
if(kind==='limb'){
tube([[0,1.37,-.04],[-.09,.98,-.04],[-.06,.55,-.04],[-.05,.31,-.04]],[.21,.24,.24,.32],[225,211,180],23);
ball([-.22,.23,0],[.30,.25,.39],cream,0,15,23);ball([.22,.23,0],[.30,.25,.39],cream,0,15,23);
ball([-.20,-.01,.03],[.31,.09,.39],[140,190,185],0,12,24);ball([.20,-.01,.03],[.31,.09,.39],[140,190,185],0,12,24);
ball([0,-.18,0],[.49,.15,.40],cream,0,14,24);tube([[0,-.22,0],[0,-.5,0],[.07,-1.35,0]],[.30,.23,.19],[224,208,180],25);
ball([0,.14,.39],[.29,.34,.13],[205,187,157],0,17,24);tube([[.38,-.19,-.05],[.47,-.52,-.11],[.43,-1.24,-.13]],[.11,.105,.09],[217,204,180],15);
tube([[-.39,.49,.18],[-.45,.14,.23],[-.40,-.21,.14],[-.31,-.52,.17]],.08,[175,103,98]);tube([[.39,.52,.16],[.46,.17,.21],[.41,-.20,.14],[.33,-.53,.18]],.08,[175,103,98]);
}
return faces;
}
let activeModel=null;
function initModel(canvas,kind){
if(activeModel)activeModel.cleanup();if(!canvas)return;
const ctx=canvas.getContext('2d'), faces=meshBuilder(kind);let rx=-.12,ry=-.45,zoom=1,drag=false,lastX=0,lastY=0,raf=0,w=0,h=0,disposed=false;
function resize(){const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;const d=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw()}
function rotate(p){let x=p[0]*Math.cos(ry)+p[2]*Math.sin(ry),z=-p[0]*Math.sin(ry)+p[2]*Math.cos(ry),y=p[1]*Math.cos(rx)-z*Math.sin(rx);z=p[1]*Math.sin(rx)+z*Math.cos(rx);return[x,y,z]}
function draw(){if(!w||!h||disposed)return;ctx.clearRect(0,0,w,h);const sc=Math.min(w*.30,h*.255)*zoom;let cx=w*.51,cy=h*.49;ctx.save();ctx.translate(cx,cy+h*.34);ctx.scale(1,.22);const grad=ctx.createRadialGradient(0,0,5,0,0,sc*1.12);grad.addColorStop(0,'#081f2877');grad.addColorStop(1,'#081f2800');ctx.fillStyle=grad;ctx.beginPath();ctx.arc(0,0,sc*1.12,0,Math.PI*2);ctx.fill();ctx.restore();
ctx.strokeStyle='rgba(219,243,225,.10)';ctx.lineWidth=1;for(let j=1;j<=3;j++){ctx.beginPath();ctx.ellipse(cx,cy,sc*(1.17+j*.12),sc*(.98+j*.09),-.18,0,Math.PI*2);ctx.stroke()}
const list=faces.map(f=>{const p=f.p.map(rotate),n=rotate(f.n),z=(p[0][2]+p[1][2]+p[2][2])/3;return{p,n,z,col:f.col}}).sort((a,b)=>a.z-b.z);let light=unit([-.6,.8,1.25]);
for(const f of list){const p=f.p.map(p=>{let z=4.8/(4.8-p[2]);return[cx+p[0]*sc*z,cy-p[1]*sc*z]});let bright=.66+.43*Math.abs(dot(f.n,light))+.18*Math.max(0,f.n[2]);let col=f.col.map((c,i)=>Math.round(Math.min(255,c*bright+(i===2?7:3))));ctx.beginPath();ctx.moveTo(...p[0]);ctx.lineTo(...p[1]);ctx.lineTo(...p[2]);ctx.closePath();ctx.fillStyle='rgb('+col.join(',')+')';ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.6;ctx.fill();ctx.stroke()}
}
function request(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})}
canvas.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-lastX)*.012;rx=Math.max(-1.5,Math.min(1.5,rx+(e.clientY-lastY)*.009));lastX=e.clientX;lastY=e.clientY;request()});
canvas.addEventListener('pointerup',()=>{drag=false});canvas.addEventListener('pointercancel',()=>{drag=false});canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.72,Math.min(1.55,zoom-e.deltaY*.0012));request()},{passive:false});
canvas.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){e.preventDefault();ry+=(e.key==='ArrowRight'? .18:e.key==='ArrowLeft'?-.18:0);rx+=(e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0);request()}});
let ro=new ResizeObserver(resize);ro.observe(canvas);resize();
activeModel={reset(){rx=-.12;ry=-.45;zoom=1;request()},cleanup(){disposed=true;ro.disconnect();if(raf)cancelAnimationFrame(raf)}};return activeModel;
}
