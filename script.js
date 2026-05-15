
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

let w,h;
function resize(){
  w = canvas.width = window.innerWidth * devicePixelRatio;
  h = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
}
window.addEventListener('resize',resize);
resize();

const snowflakes = [];
const smoke = [];
const stars = [];

for(let i=0;i<250;i++){
  snowflakes.push({
    x:Math.random()*window.innerWidth,
    y:Math.random()*window.innerHeight,
    r:Math.random()*3+1,
    speed:Math.random()*1.5+0.3,
    drift:(Math.random()-0.5)*1.2
  });
}

for(let i=0;i<120;i++){
  stars.push({
    x:Math.random()*window.innerWidth,
    y:Math.random()*window.innerHeight*0.6,
    r:Math.random()*2,
    a:Math.random()
  });
}

let trainX = 0;
let wheelRotation = 0;

function createSmoke(){
  smoke.push({
    x:trainX + 210,
    y:window.innerHeight*0.58 - 90,
    vx:-Math.random()*1.5 - 0.5,
    vy:-Math.random()*0.7 - 0.2,
    r:Math.random()*18 + 18,
    a:1
  });
}

setInterval(createSmoke,180);

function drawSky(){
  const g = ctx.createLinearGradient(0,0,0,window.innerHeight);
  g.addColorStop(0,'#07111f');
  g.addColorStop(0.5,'#10243f');
  g.addColorStop(1,'#1a2b3c');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,window.innerWidth,window.innerHeight);

  stars.forEach(s=>{
    ctx.globalAlpha = s.a;
    ctx.fillStyle='white';
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function drawMountains(){
  function mountain(baseY,color,peaks,offset,snow){
    ctx.beginPath();
    ctx.moveTo(0,baseY);

    for(let i=0;i<=peaks;i++){
      const x = i*(window.innerWidth/peaks);
      const y = baseY - Math.sin(i*0.8 + offset)*140 - Math.random()*120;
      ctx.lineTo(x,y);
    }

    ctx.lineTo(window.innerWidth,window.innerHeight);
    ctx.lineTo(0,window.innerHeight);
    ctx.closePath();

    ctx.fillStyle=color;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0,baseY);

    for(let i=0;i<=peaks;i++){
      const x = i*(window.innerWidth/peaks);
      const y = baseY - Math.sin(i*0.8 + offset)*140 - Math.random()*120;
      ctx.lineTo(x,y);
      ctx.lineTo(x+25,y+snow);
    }

    ctx.strokeStyle='rgba(255,255,255,0.6)';
    ctx.lineWidth=6;
    ctx.stroke();
  }

  mountain(window.innerHeight*0.55,'#1f3347',7,0.5,22);
  mountain(window.innerHeight*0.65,'#294158',6,1.5,18);
}

function drawFog(){
  for(let i=0;i<5;i++){
    const y = window.innerHeight*0.5 + i*60;
    const fog = ctx.createLinearGradient(0,y,0,y+120);
    fog.addColorStop(0,'rgba(255,255,255,0)');
    fog.addColorStop(0.5,'rgba(255,255,255,0.06)');
    fog.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=fog;
    ctx.fillRect(0,y,window.innerWidth,120);
  }
}

function drawGround(){
  const g = ctx.createLinearGradient(0,window.innerHeight*0.75,0,window.innerHeight);
  g.addColorStop(0,'#dfe7ef');
  g.addColorStop(1,'#9aa8b8');

  ctx.fillStyle=g;
  ctx.fillRect(0,window.innerHeight*0.74,window.innerWidth,window.innerHeight);

  ctx.fillStyle='#4f5963';

  for(let i=-100;i<window.innerWidth+100;i+=60){
    ctx.fillRect(i,window.innerHeight*0.83,36,8);
  }

  ctx.strokeStyle='#272d33';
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

function drawSmoke(){
  smoke.forEach((s,index)=>{
    s.x += s.vx;
    s.y += s.vy;
    s.a -= 0.006;

    ctx.globalAlpha=s.a;
    ctx.fillStyle='rgba(220,220,220,0.6)';
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();

    if(s.a<=0){
      smoke.splice(index,1);
    }
  });
  ctx.globalAlpha=1;
}

function drawTrain(){
  const baseY = window.innerHeight*0.7;

  ctx.save();

  const centerX = window.innerWidth/2;
  trainX += 1.2;

  if(trainX > window.innerWidth + 300){
    trainX = -500;
  }

  const offset = centerX - trainX - 150;
  ctx.translate(offset,0);

  ctx.fillStyle='#1b1f24';
  ctx.fillRect(trainX,baseY-70,260,70);

  ctx.fillStyle='#343d46';
  ctx.fillRect(trainX+30,baseY-120,140,60);

  ctx.fillStyle='#0d1117';
  ctx.fillRect(trainX+170,baseY-90,60,20);

  ctx.fillStyle='#2f3a44';
  ctx.fillRect(trainX+190,baseY-150,22,70);

  ctx.fillStyle='#9ecfff';
  ctx.fillRect(trainX+45,baseY-105,28,22);
  ctx.fillRect(trainX+82,baseY-105,28,22);
  ctx.fillRect(trainX+119,baseY-105,28,22);

  ctx.fillStyle='#ffc857';
  ctx.beginPath();
  ctx.arc(trainX+260,baseY-45,12,0,Math.PI*2);
  ctx.fill();

  wheelRotation += 0.1;

  function wheel(x,y){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(wheelRotation);

    ctx.fillStyle='#0f1418';
    ctx.beginPath();
    ctx.arc(0,0,26,0,Math.PI*2);
    ctx.fill();

    ctx.strokeStyle='#9ea8b2';
    ctx.lineWidth=3;

    for(let i=0;i<6;i++){
      ctx.rotate(Math.PI/3);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(0,22);
      ctx.stroke();
    }

    ctx.restore();
  }

  wheel(trainX+45,baseY+5);
  wheel(trainX+120,baseY+5);
  wheel(trainX+200,baseY+5);

  ctx.restore();
}

function drawSnow(){
  snowflakes.forEach(s=>{
    s.y += s.speed;
    s.x += s.drift;

    if(s.y > window.innerHeight){
      s.y = -10;
      s.x = Math.random()*window.innerWidth;
    }

    if(s.x > window.innerWidth) s.x = 0;
    if(s.x < 0) s.x = window.innerWidth;

    ctx.fillStyle='rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  });
}

function animate(){
  ctx.clearRect(0,0,window.innerWidth,window.innerHeight);

  drawSky();
  drawMountains();
  drawFog();
  drawGround();
  drawSmoke();
  drawTrain();
  drawSnow();

  requestAnimationFrame(animate);
}

animate();
