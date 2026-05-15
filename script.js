
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

let W,H;

function resize(){
  W = canvas.width = window.innerWidth * devicePixelRatio;
  H = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
}
window.addEventListener('resize',resize);
resize();

const snow = [];
const smoke = [];
const stars = [];
const fogParticles = [];

for(let i=0;i<400;i++){
  snow.push({
    x:Math.random()*window.innerWidth,
    y:Math.random()*window.innerHeight,
    r:Math.random()*2.5+0.5,
    vx:(Math.random()-0.5)*0.3,
    vy:Math.random()*1.4+0.4
  });
}

for(let i=0;i<200;i++){
  stars.push({
    x:Math.random()*window.innerWidth,
    y:Math.random()*window.innerHeight*0.6,
    r:Math.random()*2,
    a:Math.random()
  });
}

for(let i=0;i<30;i++){
  fogParticles.push({
    x:Math.random()*window.innerWidth,
    y:window.innerHeight*0.4 + Math.random()*250,
    r:Math.random()*200 + 120,
    vx:Math.random()*0.3+0.1
  });
}

let trainX = 0;
let wheelRot = 0;
let time = 0;

function createSmoke(){
  smoke.push({
    x:trainX + 230,
    y:window.innerHeight*0.67 - 120,
    vx:-Math.random()*1.5 - 0.4,
    vy:-Math.random()*0.6 - 0.2,
    r:Math.random()*40 + 25,
    a:0.7
  });
}

setInterval(createSmoke,120);

function cameraShake(){
  return {
    x:(Math.random()-0.5)*1.5,
    y:(Math.random()-0.5)*1.5
  };
}

function sky(){
  const g = ctx.createLinearGradient(0,0,0,window.innerHeight);
  g.addColorStop(0,'#020611');
  g.addColorStop(0.45,'#0a1d36');
  g.addColorStop(1,'#1d2f45');

  ctx.fillStyle=g;
  ctx.fillRect(0,0,window.innerWidth,window.innerHeight);

  stars.forEach(s=>{
    ctx.globalAlpha=s.a;
    ctx.fillStyle='white';
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  });

  ctx.globalAlpha=1;
}

function aurora(){
  for(let i=0;i<4;i++){
    const x = Math.sin(time*0.0002 + i)*250;

    const grad = ctx.createLinearGradient(
      window.innerWidth*0.3+x,
      0,
      window.innerWidth*0.6+x,
      window.innerHeight*0.5
    );

    grad.addColorStop(0,'rgba(0,255,180,0)');
    grad.addColorStop(0.5,'rgba(80,255,220,0.08)');
    grad.addColorStop(1,'rgba(130,100,255,0)');

    ctx.fillStyle=grad;

    ctx.beginPath();
    ctx.moveTo(window.innerWidth*0.2+x,0);
    ctx.bezierCurveTo(
      window.innerWidth*0.3+x,
      120,
      window.innerWidth*0.55+x,
      260,
      window.innerWidth*0.6+x,
      0
    );
    ctx.fill();
  }
}

function mountains(){

  function layer(base,color,amp,offset){
    ctx.beginPath();
    ctx.moveTo(0,base);

    for(let x=0;x<=window.innerWidth;x+=120){
      const y = base
        - Math.sin(x*0.003 + offset)*amp
        - Math.cos(x*0.002 + offset)*amp*0.7;

      ctx.lineTo(x,y);
    }

    ctx.lineTo(window.innerWidth,window.innerHeight);
    ctx.lineTo(0,window.innerHeight);
    ctx.closePath();

    ctx.fillStyle=color;
    ctx.fill();

    ctx.strokeStyle='rgba(255,255,255,0.2)';
    ctx.lineWidth=5;
    ctx.stroke();
  }

  layer(window.innerHeight*0.45,'#1b3147',160,0.5);
  layer(window.innerHeight*0.58,'#274158',130,1.5);
  layer(window.innerHeight*0.68,'#35526d',90,2.5);
}

function fog(){

  fogParticles.forEach(f=>{
    f.x += f.vx;

    if(f.x - f.r > window.innerWidth){
      f.x = -f.r;
    }

    const grad = ctx.createRadialGradient(
      f.x,
      f.y,
      0,
      f.x,
      f.y,
      f.r
    );

    grad.addColorStop(0,'rgba(255,255,255,0.08)');
    grad.addColorStop(1,'rgba(255,255,255,0)');

    ctx.fillStyle=grad;

    ctx.beginPath();
    ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fill();
  });
}

function ground(){

  const g = ctx.createLinearGradient(
    0,
    window.innerHeight*0.75,
    0,
    window.innerHeight
  );

  g.addColorStop(0,'#dfe8f2');
  g.addColorStop(1,'#8c98a7');

  ctx.fillStyle=g;
  ctx.fillRect(
    0,
    window.innerHeight*0.74,
    window.innerWidth,
    window.innerHeight
  );

  for(let x=-100;x<window.innerWidth+100;x+=50){
    ctx.fillStyle='#555';
    ctx.fillRect(x,window.innerHeight*0.83,30,8);
  }

  ctx.strokeStyle='#262a2e';
  ctx.lineWidth=5;

  ctx.beginPath();
  ctx.moveTo(0,window.innerHeight*0.82);
  ctx.lineTo(window.innerWidth,window.innerHeight*0.82);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0,window.innerHeight*0.86);
  ctx.lineTo(window.innerWidth,window.innerHeight*0.86);
  ctx.stroke();
}

function train(){

  const center = window.innerWidth/2;

  trainX += 1.3;

  if(trainX > window.innerWidth + 400){
    trainX = -700;
  }

  const cam = center - trainX - 180;

  ctx.save();

  const shake = cameraShake();
  ctx.translate(cam + shake.x,shake.y);

  const baseY = window.innerHeight*0.72;

  ctx.fillStyle='#14181d';
  ctx.fillRect(trainX,baseY-70,300,70);

  ctx.fillStyle='#28303a';
  ctx.fillRect(trainX+30,baseY-130,170,70);

  ctx.fillStyle='#1c2228';
  ctx.fillRect(trainX+205,baseY-100,70,30);

  ctx.fillStyle='#2e3945';
  ctx.fillRect(trainX+220,baseY-170,26,90);

  ctx.fillStyle='#9bd6ff';

  for(let i=0;i<4;i++){
    ctx.fillRect(trainX+45+i*36,baseY-112,25,24);
  }

  const headlightX = trainX+300;
  const headlightY = baseY-42;

  const beam = ctx.createLinearGradient(
    headlightX,
    headlightY,
    headlightX+320,
    headlightY
  );

  beam.addColorStop(0,'rgba(255,240,180,0.9)');
  beam.addColorStop(1,'rgba(255,240,180,0)');

  ctx.fillStyle=beam;

  ctx.beginPath();
  ctx.moveTo(headlightX,headlightY-25);
  ctx.lineTo(headlightX+320,headlightY-80);
  ctx.lineTo(headlightX+320,headlightY+80);
  ctx.lineTo(headlightX,headlightY+25);
  ctx.closePath();
  ctx.fill();

  const radial = ctx.createRadialGradient(
    headlightX,
    headlightY,
    0,
    headlightX,
    headlightY,
    35
  );

  radial.addColorStop(0,'rgba(255,240,180,1)');
  radial.addColorStop(1,'rgba(255,240,180,0)');

  ctx.fillStyle=radial;
  ctx.beginPath();
  ctx.arc(headlightX,headlightY,35,0,Math.PI*2);
  ctx.fill();

  ctx.fillStyle='#ffd25f';
  ctx.beginPath();
  ctx.arc(headlightX,headlightY,12,0,Math.PI*2);
  ctx.fill();

  wheelRot += 0.12;

  function wheel(x,y){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(wheelRot);

    ctx.fillStyle='#101417';
    ctx.beginPath();
    ctx.arc(0,0,28,0,Math.PI*2);
    ctx.fill();

    ctx.strokeStyle='#b8c0ca';
    ctx.lineWidth=3;

    for(let i=0;i<6;i++){
      ctx.rotate(Math.PI/3);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(0,24);
      ctx.stroke();
    }

    ctx.restore();
  }

  wheel(trainX+55,baseY+5);
  wheel(trainX+140,baseY+5);
  wheel(trainX+235,baseY+5);

  ctx.restore();
}

function drawSmoke(){

  smoke.forEach((s,index)=>{

    s.x += s.vx;
    s.y += s.vy;
    s.a -= 0.003;

    const grad = ctx.createRadialGradient(
      s.x,
      s.y,
      0,
      s.x,
      s.y,
      s.r
    );

    grad.addColorStop(0,'rgba(255,255,255,' + s.a + ')');
    grad.addColorStop(0.5,'rgba(220,220,220,' + (s.a*0.5) + ')');
    grad.addColorStop(1,'rgba(180,180,180,0)');

    ctx.fillStyle=grad;

    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();

    if(s.a <= 0){
      smoke.splice(index,1);
    }
  });
}

function snowfall(){

  snow.forEach(s=>{

    s.x += s.vx;
    s.y += s.vy;

    if(s.y > window.innerHeight){
      s.y = -10;
      s.x = Math.random()*window.innerWidth;
    }

    if(s.x > window.innerWidth){
      s.x = 0;
    }

    const glow = ctx.createRadialGradient(
      s.x,
      s.y,
      0,
      s.x,
      s.y,
      s.r*4
    );

    glow.addColorStop(0,'rgba(255,255,255,0.9)');
    glow.addColorStop(1,'rgba(255,255,255,0)');

    ctx.fillStyle=glow;

    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r*4,0,Math.PI*2);
    ctx.fill();

    ctx.fillStyle='white';

    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  });
}

function vignette(){

  const g = ctx.createRadialGradient(
    window.innerWidth/2,
    window.innerHeight/2,
    window.innerHeight*0.2,
    window.innerWidth/2,
    window.innerHeight/2,
    window.innerHeight*0.9
  );

  g.addColorStop(0,'rgba(0,0,0,0)');
  g.addColorStop(1,'rgba(0,0,0,0.45)');

  ctx.fillStyle=g;
  ctx.fillRect(0,0,window.innerWidth,window.innerHeight);
}

function animate(t){

  time = t;

  ctx.clearRect(0,0,window.innerWidth,window.innerHeight);

  sky();
  aurora();
  mountains();
  fog();
  ground();
  drawSmoke();
  train();
  snowfall();
  vignette();

  requestAnimationFrame(animate);
}

animate(0);
