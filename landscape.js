// Original pen-and-wash landscape. All dimensions are in a fixed 820 × 520 print area.
function paintLandscape(night) {
  const sheet = document.getElementById('printscape');
  const c = sheet.getContext('2d', { willReadFrequently:true });
  const scale = sheet.width / 820;
  c.setTransform(scale,0,0,scale,0,0);
  let seed = 780;
  const rand = () => (seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296;
  const one = (a,b) => a + (b-a)*rand();
  const paper = night ? '#1b201f' : '#f5f0e6';
  const ink = night ? '#080f0f' : '#192529';
  const print = night ? '#b6c2bf' : '#253539';
  const sun = night ? '#d56548' : '#c84b31';
  const wash = (alpha) => night ? `rgba(187,200,194,${alpha})` : `rgba(36,53,56,${alpha})`;
  function path(pts, color, width = 0) {
    c.beginPath();
    for(let i=0;i<pts.length;i+=2) c.lineTo(pts[i],pts[i+1]);
    if(width) { c.lineWidth = width; c.strokeStyle=color; c.stroke(); }
    else { c.fillStyle=color; c.fill(); }
  }
  function blob(x,y,w,h,cl,angle=0) {
    c.beginPath(); c.ellipse(x,y,w,h,angle,0,Math.PI*2); c.fillStyle=cl; c.fill();
  }
  function fade(y,y2,...colors) {
    const g=c.createLinearGradient(0,y,0,y2);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
    return g;
  }
  function rough(a,b,n,amp,decay=.56) {
    if(n===0) return [a];
    const mid=(a+b)/2 + one(-amp,amp);
    return rough(a,mid,n-1,amp*decay,decay).concat(rough(mid,b,n-1,amp*decay,decay));
  }
  function ridge(points) {
    const h=[];
    for(let i=2;i<points.length;i+=2) {
      const w=points[i]-points[i-2], segment=rough(points[i-1],points[i+1],8,Math.sqrt(w)*1.65,.59);
      for(let j=0;j<w;j++) h.push(segment[Math.floor(256*j/w)]);
    }
    return h;
  }
  function stroke(x,y,w,h,color) {
    path([x-w/2,y, x-w/8,y-h/2, x+w/2,y+one(-1,.4), x+w*.1,y+h/3],color);
  }
  function mountain(points,depth,base,forest=false) {
    const h=ridge(points);
    const high=Math.min(...h);
    const pts=h.flatMap((v,i)=>[i,v]);
    path([0,base,...pts,820,base],paper);
    path([0,base,...pts,820,base],fade(high,base,wash(depth),wash(depth*.81),wash(depth*.27),wash(0)));
    c.save();
    c.clip();
    // Dry brush strokes and ink bleeding down the folds of the ridge.
    for(let x=0;x<h.length;x+=1) {
      const d=(h[Math.max(0,x-12)]-h[Math.min(h.length-1,x+12)])*.02;
      const v=h[x], k=one(0,1), a=Math.sin(x/17)+Math.sin(x/6)*.3+d;
      const len=(base-v)*one(.2,.94);
      path([x,v-2,x+a*6,v+len*.3,x+len*a*.43,v+len,x+one(1,12),v+len*.18],k>.52?wash(k*depth*.14):paper+'14');
    }
    c.restore();
    if(forest) for(let i=0;i<3000;i++) {
      const x=Math.floor(one(0,818)), v=h[x]+one(-1,8);
      const size=one(.8,7);
      path([x-1,v,x,v-size,x+1.4,v+2],wash(depth*one(.1,.72)));
    }
  }
  c.fillStyle=paper; c.fillRect(0,0,820,520);
  // A faint sheet of squared manuscript paper at the edge of the sky.
  for(let x=40;x<820;x+=36) path([x,0,x,400],wash(.057),.65);
  for(let y=12;y<390;y+=36) path([0,y,820,y],wash(.057),.65);
  const sx=455, sy=185, r=116;
  blob(sx,sy,r,r,fade(sy-r,sy+r,sun,night?'#bd5438':'#d75938',night?'#a0432e':'#dd7852'));
  c.save(); c.clip();
  for(let i=0;i<1250;i++) stroke(one(330,580),one(70,310),one(3,110),one(.1,1.2),rand()>.45?'#ffe2ad0b':'#751d110c');
  c.restore();
  for(const [x,y,w] of [[330,157,134],[305,174,90],[568,137,128],[514,210,166],[475,223,89],[361,249,260]]) {
    for(let i=0;i<40;i++) stroke(x+one(-w/5,w/5),y+one(-6,3)*rand(),w*one(.1,1.4),one(.3,2.5),paper+'38');
  }
  mountain([0,352,93,289,156,303,268,227,309,247,350,239,423,281,501,241,547,254,751,144,820,157],.205,346);
  mountain([0,329,132,300,196,268,252,252,314,289,375,314,458,281,520,263,585,266,670,225,820,170],.34,371);
  mountain([0,357,123,310,184,291,222,303,289,278,340,298,421,340,494,331,605,278,653,287,714,250,820,220],.47,370,true);
  mountain([0,361,97,336,209,328,250,343,321,327,395,354,490,343,555,312,590,306,683,273,760,279,820,242],.64,390,true);
  // Thin streaks of mist suspended just above the water.
  for(let i=0;i<250;i++) stroke(one(100,820),one(330,372),one(14,207),one(.25,1.7),paper+'7b');
  c.fillStyle=fade(370,520,paper,wash(.05),paper); c.fillRect(0,370,820,150);
  for(let i=0;i<1270;i++) {
    const x=one(0,820), y=370+rand()**1.5*160, w=one(1,106);
    stroke(x,y,w,one(.2,1.8),wash(one(.015,.25)));
  }
  for(let i=0;i<250;i++) stroke(sx+one(-64,64)*rand(),one(373,520),one(1,55),one(.3,2.2),sun+'35');
  // Curved tile roofs with upturned corners, exposed rafters and a walkway.
  function roof(x,y,w,h,col,hi) {
    const a=[];
    for(let i=-50;i<=50;i++) {
      const t=i/50, u=Math.abs(t);
      const dy=h*(1-(1-u)**2.4-.24*u**7);
      a.push(x+t*w,y+dy);
      if(i%3===0) path([x+t*w,y+dy,x+t*w*.98,y+dy+4],col,1);
    }
    path([...a, x+w*.55,y+h+5, x-w*.55,y+h+5],col);
    path(a,hi,.75);
    path([x-w,y+h*.76,x-w+2,y+h*.56,x-w+4,y+h*.8,x+w-4,y+h*.8,x+w-2,y+h*.56,x+w,y+h*.76,x+w*.6,y+h,x,y+1,x-w*.6,y+h],col);
    for(let j=-12;j<=12;j++) {
      const u=Math.abs(j/12);
      path([x+j*w/21,y+h*.71*u,x+j*w/13,y+h*(.98-.18*u**6)],hi,.32);
    }
    path([x-w*.6,y+h+1,x,y+h+2,x+w*.6,y+h+1],hi,.6);
  }
  function pagoda(x,y,s) {
    c.save(); c.translate(x,y); c.scale(s,s);
    const col=ink, hi=night?'#cf997a':'#e7d8b9';
    path([-44,0,-38,-14,38,-14,44,0],col);
    for(let i=0;i<5;i++) {
      const v=-43-i*30, w=61-i*4, t=w*.49, h=i===4?24:17;
      c.fillStyle=col; c.fillRect(-t,v+4,2*t,31);
      for(let j=-4;j<=4;j++) {
        const xx=j*t/5;
        c.fillStyle=one(0,1)<.28 && night?'#ffd78f':hi;
        c.fillRect(xx,v+h+6,one(.6,2.7),7);
        path([xx,v+h+7,xx*1.38,v+h+1],col,2.2);
      }
      for(let j=-8;j<=8;j++) path([j*t/6,v+h+11,j*t/6,v+h+16],col,1.1);
      for(let a of [11,14]) path([-t*1.43,v+h+a,t*1.43,v+h+a],col,1.5);
      roof(0,v,w,h,col,hi);
    }
    path([0,-224,-2,-163,2,-163],col);
    for(let i=0;i<9;i++) blob(0,-201+i*3.4,3+i*.45,1.15,col);
    blob(0,-207,2.1,3.7,col); blob(0,-168,4,6,col);
    path([-9,-161,-6,-166,6,-166,9,-161],col);
    c.restore();
  }
  // Pines are built from a jointed trunk and fans of fine needles.
  function pine(x,y,s,col) {
    const bend=one(-.24,.24);
    const trunk=t=>x+bend*s*t+Math.sin(9*t)*s*.026;
    for(let j=0;j<9;j++) path([trunk(j/9),y-s*j/9,trunk((j+1)/9),y-s*(j+1)/9],col,s*(.044-j*.0043));
    for(let j=0;j<13;j++) {
      const t=.22+j*.063, dir=j%2===0?1:-1;
      const u=trunk(t), v=y-t*s, x1=u+dir*s*one(.16,.4)*(1.22-t), y1=v-one(.03,.18)*s;
      path([u,v,u+(x1-u)*.6,v-s*.025,x1,y1],col,s*.017*(1.12-t));
      const radius=s*one(.08,.2)*(1.42-t);
      for(let k=0;k<39;k++) {
        const off=one(-1,1), yy=y1+(off*off*.33-one(.05,.4))*radius;
        blob(x1+off*radius,yy,radius*one(.07,.37),radius*one(.06,.18),col,one(-.45,.45));
      }
    }
  }
  function thicket(x0,x1,y0,y1,size,col,count) {
    for(let i=0;i<count;i++) {
      const u=rand(), x=x0+u*(x1-x0), y=y0+u*(y1-y0), s=size*one(.1,1.05);
      for(let j=0;j<17;j++) {
        const off=one(-1,1);
        blob(x+s*off*.45,y+s*(off*off*.36-one(.06,.78)),s*one(.08,.26),s*one(.06,.25),col);
      }
    }
  }
  const bank=night?'#273332':'#526061';
  thicket(508,836,370,302,34,bank,130);
  path([493,374,573,352,722,304,820,285,820,382],bank);
  for(let i=0;i<7;i++) pine(one(677,820),328,one(50,131),bank);
  pagoda(658,353,1.09);
  roof(557,323,45,14,ink,paper);
  path([531,335,583,335,583,360,531,360],ink);
  for(let i=0;i<9;i++) path([536+i*5,345,536+i*5,354],paper,1);
  for(const [x,y,s] of [[606,368,90],[699,351,95],[750,333,138],[796,323,169],[497,381,45],[561,382,32]]) pine(x,y,s,ink);
  thicket(468,823,383,347,39,ink,190);
  path([446,384,499,375,681,349,820,339,820,394],ink);
  for(let i=0;i<290;i++) stroke(one(435,856),one(382,400),one(1,81),one(.5,3.2),rand()>.5?ink:paper+'7a');
  for(let i=0;i<480;i++) {
    const x=one(475,820), h=100-(Math.abs(650-x)/2);
    stroke(x,396+one(0,h)*rand(),one(2,45),one(.4,3.4),wash(one(.05,.33)));
  }
  // Small skiff with a standing boatman.
  function boat(x,y,s) {
    c.save(); c.translate(x,y); c.scale(s,s);
    path([-42,-5,-31,-2,24,-2,39,-6,30,0,-30,1],ink);
    path([-13,-3,-9,-9,9,-8,15,-2],ink);
    path([-25,-2,-23,-14,-19,-15,-17,-2],ink);
    blob(-21,-16,1.9,2.4,ink); path([-26,-17,-21,-20,-16,-17],ink);
    path([-20,-12,-14,-8,-12,-9],ink,1.6); path([-9,-17,-26,7],ink,.87);
    for(let i=0;i<31;i++) stroke(one(-44,44),one(1,10),one(1,44),one(.4,1.6),wash(.52));
    c.restore();
  }
  boat(354,418,.9);
  boat(209,389,.47);
  // Near shore, cut into the lower right corner.
  path([492,520,641,482,720,453,820,413,820,520],ink);
  thicket(520,820,534,433,37,ink,145);
  pine(762,497,94,ink); pine(811,466,106,ink);
  for(const [x,y,w,a] of [[204,157,16,-.16],[242,133,24,.23],[258,166,12,.13],[307,128,13,-.28],[312,96,23,-.18],[357,105,9,.16],[181,181,11,.04]]) {
    c.save(); c.translate(x,y); c.rotate(a); c.scale(w,w);
    c.fillStyle=print; c.fill(new Path2D('M-.65 -.2 Q-.26 -.21 0 .04 Q.26 -.33 .65 -.27 Q.23 -.21 .04 .17 L-.05 .13 Q-.2 -.06 -.65 -.2Z'));
    c.restore();
  }
  // Slight ink granulation, broken edges and a soft, unprinted left margin.
  const {width:w,height:h}=sheet, pixels=c.getImageData(0,0,w,h), bytes=pixels.data;
  const copy=new Uint8ClampedArray(bytes);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const i=(x+y*w)*4, amp=rand(), p=Math.max(0,Math.min(copy.length-4,i+4*(Math.round(one(-2,2)*amp)+w*Math.round(one(-2,2)*amp))));
    const tint=(rand()+rand()-1)*(night?18:25);
    for(let k=0;k<3;k++) bytes[i+k]=copy[i+k]*.6+copy[p+k]*.4+tint;
    const u=Math.min(1,x/(scale*255));
    bytes[i+3]=255*u*u*(3-2*u);
  }
  c.putImageData(pixels,0,0);
}
