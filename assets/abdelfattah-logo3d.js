(function(){

const box=document.getElementById('logo3d-stage');
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(40,1,.1,100);cam.position.set(0,1,13);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));
box.appendChild(ren.domElement);
const ctl=new THREE.OrbitControls(cam,ren.domElement);ctl.enableDamping=true;ctl.enablePan=false;ctl.target.set(0,.6,0);
scene.add(new THREE.HemisphereLight(0xffffff,0x888890,.9));
const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(4,6,8);scene.add(dl);

const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.35,metalness:.05});
const BLK=0x141414,WHT=0xfafafa;
function rr(w,h,r,d,c){const s=new THREE.Shape(),x=-w/2,y=-h/2;
s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
return new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:8}),M(c));}
function put(m,x,y,z,p){m.position.set(x,y,z);(p||root).add(m);return m}
function outline(m,k){const o=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:BLK,side:THREE.BackSide}));o.scale.setScalar(k||1.07);m.add(o)}

const root=new THREE.Group();scene.add(root);

/* Monitor */
const mon=new THREE.Group();root.add(mon);
put(rr(4.8,3.6,.3,.4,BLK),0,0,0,mon);
put(rr(4.55,3.35,.25,.1,WHT),0,0,.42,mon);
put(rr(4.0,2.8,.2,.08,BLK),0,.05,.5,mon);
put(rr(3.85,2.65,.18,.06,WHT),0,.05,.57,mon);
const neck=put(new THREE.Mesh(new THREE.BoxGeometry(.7,.8,.3),M(WHT)),0,-2.1,.1,mon);outline(neck,1.12);
const base=put(new THREE.Mesh(new THREE.CylinderGeometry(1,1.1,.18,40),M(WHT)),0,-2.55,.1,mon);base.scale.z=.45;outline(base,1.08);
put(new THREE.Mesh(new THREE.SphereGeometry(.07,16,16),M(BLK)),0,-1.58,.45,mon);
/* Bars */
[.55,.95,1.4,1.95].forEach((h,i)=>{const b=put(new THREE.Mesh(new THREE.BoxGeometry(.55,h,.35),M(BLK)),-1.35+i*.9,-1.2+h/2,.8,mon)});
/* Arrow */
const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.5,-.7,1.1),new THREE.Vector3(-.2,-.35,1.1),new THREE.Vector3(1.0,.35,1.1),new THREE.Vector3(1.6,.95,1.1)]);
put(new THREE.Mesh(new THREE.TubeGeometry(curve,40,.07,10),M(BLK)),0,0,0,mon);
const tip=put(new THREE.Mesh(new THREE.ConeGeometry(.2,.5,20),M(BLK)),1.6,.95,1.1,mon);
tip.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),curve.getTangent(1));

/* Globe */
const globe=new THREE.Group();globe.position.set(.2,2.7,-.9);root.add(globe);
const R=1.35;
globe.add(new THREE.Mesh(new THREE.SphereGeometry(R*.985,40,40),M(WHT)));
const rim=new THREE.Mesh(new THREE.TorusGeometry(R,.07,12,64),M(BLK));globe.add(rim);
for(let i=0;i<4;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(R,.04,10,64),M(BLK));t.rotation.y=i*Math.PI/4;globe.add(t)}
[-.8,-.4,0,.4,.8].forEach(y=>{const r=Math.sqrt(R*R-y*y*R*R*0+ (y*R)*(y*R)*0)*0+Math.sqrt(R*R-(y*R)*(y*R));
const t=new THREE.Mesh(new THREE.TorusGeometry(r,.04,10,64),M(BLK));t.rotation.x=Math.PI/2;t.position.y=y*R;globe.add(t)});

/* Megaphone */
const mg=new THREE.Group();mg.position.set(-2.6,-.3,1.5);mg.rotation.z=.55;mg.rotation.y=-.25;root.add(mg);
const body=new THREE.Mesh(new THREE.CylinderGeometry(.95,.32,1.9,40),M(WHT));body.rotation.z=-Math.PI/2;mg.add(body);outline(body,1.07);
const lip=new THREE.Mesh(new THREE.TorusGeometry(.95,.1,14,48),M(BLK));lip.rotation.y=Math.PI/2;lip.position.x=.95;mg.add(lip);
const inner=new THREE.Mesh(new THREE.CircleGeometry(.9,40),M(BLK));inner.rotation.y=Math.PI/2;inner.position.x=.93;mg.add(inner);
const cone2=new THREE.Mesh(new THREE.CircleGeometry(.5,32),M(WHT));cone2.rotation.y=Math.PI/2;cone2.position.x=.95;cone2.scale.set(1,1,1);mg.add(cone2);
const cap=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.55,32),M(WHT));cap.rotation.z=-Math.PI/2;cap.position.x=-1.15;mg.add(cap);outline(cap,1.1);
const hnd=put(new THREE.Mesh(new THREE.BoxGeometry(.45,.9,.4),M(WHT)),-.5,-.75,0,mg);hnd.rotation.z=.25;outline(hnd,1.12);
[[-.1,1.45,.7],[.25,1.8,.4],[-.35,1.15,1.0]].forEach((a,i)=>{const s=put(new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.12),M(BLK)),-2.9+i*.1,.9+i*.4-.4,2.1,root);s.rotation.z=[.5,.9,.1][i]*(i?1:1)});

/* App icons */
function tex(type){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.strokeStyle='#fff';
if(type=='f'){x.lineWidth=36;x.lineJoin='round';x.beginPath();x.moveTo(140,228);x.lineTo(140,104);x.quadraticCurveTo(140,58,186,58);x.lineTo(206,58);x.moveTo(96,126);x.lineTo(194,126);x.stroke()}
if(type=='play'){x.beginPath();x.roundRect(22,66,212,124,38);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(106,94);x.lineTo(106,162);x.lineTo(166,128);x.closePath();x.fill();x.globalCompositeOperation='source-over'}
if(type=='store'){x.beginPath();x.moveTo(56,44);x.lineTo(56,212);x.lineTo(210,128);x.closePath();x.fill();x.globalCompositeOperation='destination-out';x.lineWidth=9;x.beginPath();x.moveTo(56,44);x.lineTo(142,128);x.lineTo(56,212);x.moveTo(142,128);x.lineTo(210,128);x.stroke();x.globalCompositeOperation='source-over'}
if(type=='tiktok'){x.lineWidth=30;x.lineCap='round';x.beginPath();x.moveTo(146,48);x.lineTo(146,170);x.moveTo(146,48);x.quadraticCurveTo(150,96,204,100);x.stroke();x.beginPath();x.arc(108,176,40,0,7);x.lineWidth=28;x.stroke()}
return new THREE.CanvasTexture(c)}
const icons=[];
[['f',-3.3,2.0,.8,.35],['play',-1.1,3.3,.2,-.25],['store',3.3,2.6,.2,-.3],['tiktok',3.9,.8,.8,-.3]].forEach(a=>{
const g=new THREE.Group();g.position.set(a[1],a[2],a[3]);g.rotation.z=a[4];root.add(g);
const b=rr(1.2,1.2,.3,.3,BLK);b.position.z=-.15;g.add(b);
const p=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex(a[0]),transparent:true}));p.position.z=.24;g.add(p);
g.userData.y=a[2];icons.push(g)});

function size(){const w=box.clientWidth,h=box.clientHeight;ren.setSize(w,h);cam.aspect=w/h;cam.position.z=w/h<.9?19:13;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const clock=new THREE.Clock();
(function loop(){const t=clock.getElapsedTime();
root.rotation.y=Math.sin(t*.5)*.3;
icons.forEach((g,i)=>g.position.y=g.userData.y+Math.sin(t*1.5+i*1.7)*.12);
globe.rotation.y=t*.4;
ctl.update();ren.render(scene,cam);requestAnimationFrame(loop)})();

})();
