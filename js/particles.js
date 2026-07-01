/*==================================================
PARTICLES.JS
Premium Interactive Particle Engine
==================================================*/

"use strict";

/*==================================================
CANVAS
==================================================*/

const particleCanvas=document.createElement("canvas");

particleCanvas.id="particleCanvas";

document.body.prepend(particleCanvas);

const ctx=particleCanvas.getContext("2d");

/*==================================================
CONFIG
==================================================*/

const particleConfig={

count:120,

size:3,

speed:0.6,

lineDistance:130,

mouseRadius:180,

color:"#3B82F6",

lineColor:"rgba(59,130,246,.18)"

};

/*==================================================
CANVAS SIZE
==================================================*/

function resizeCanvas(){

particleCanvas.width=window.innerWidth;

particleCanvas.height=window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

/*==================================================
MOUSE
==================================================*/

const mouse={

x:null,

y:null,

radius:particleConfig.mouseRadius

};

window.addEventListener("mousemove",(e)=>{

mouse.x=e.clientX;

mouse.y=e.clientY;

});

window.addEventListener("mouseout",()=>{

mouse.x=null;

mouse.y=null;

});

/*==================================================
PARTICLE CLASS
==================================================*/

class Particle{

constructor(){

this.reset();

this.x=Math.random()*particleCanvas.width;

this.y=Math.random()*particleCanvas.height;

}

reset(){

this.size=Math.random()*particleConfig.size+1;

this.speedX=(Math.random()-.5)*particleConfig.speed;

this.speedY=(Math.random()-.5)*particleConfig.speed;

}

draw(){

ctx.beginPath();

ctx.arc(

this.x,

this.y,

this.size,

0,

Math.PI*2

);

ctx.fillStyle=particleConfig.color;

ctx.fill();

}

update(){

this.x+=this.speedX;

this.y+=this.speedY;

/* Bounce */

if(

this.x<0 ||

this.x>particleCanvas.width

){

this.speedX*=-1;

}

if(

this.y<0 ||

this.y>particleCanvas.height

){

this.speedY*=-1;

}

/* Mouse Repulsion */

if(mouse.x!==null){

const dx=this.x-mouse.x;

const dy=this.y-mouse.y;

const dist=Math.sqrt(dx*dx+dy*dy);

if(dist<mouse.radius){

const angle=Math.atan2(dy,dx);

const force=(mouse.radius-dist)/mouse.radius;

this.x+=Math.cos(angle)*force*6;

this.y+=Math.sin(angle)*force*6;

}

}

this.draw();

}

}

/*==================================================
PARTICLE ARRAY
==================================================*/

const particles=[];

function createParticles(){

particles.length=0;

for(let i=0;i<particleConfig.count;i++){

particles.push(new Particle());

}

}

createParticles();
/*==================================================
PARTICLE CONNECTIONS
==================================================*/

function connectParticles(){

for(let a=0;a<particles.length;a++){

for(let b=a+1;b<particles.length;b++){

const dx=particles[a].x-particles[b].x;

const dy=particles[a].y-particles[b].y;

const distance=Math.sqrt(dx*dx+dy*dy);

if(distance<particleConfig.lineDistance){

ctx.beginPath();

ctx.strokeStyle=`rgba(59,130,246,${
1-distance/particleConfig.lineDistance
})`;

ctx.lineWidth=.8;

ctx.moveTo(

particles[a].x,

particles[a].y

);

ctx.lineTo(

particles[b].x,

particles[b].y

);

ctx.stroke();

}

}

}

}

/*==================================================
PARTICLE GLOW
==================================================*/

function drawGlow(){

particles.forEach(p=>{

const gradient=ctx.createRadialGradient(

p.x,

p.y,

0,

p.x,

p.y,

20

);

gradient.addColorStop(0,"rgba(59,130,246,.30)");

gradient.addColorStop(1,"transparent");

ctx.beginPath();

ctx.fillStyle=gradient;

ctx.arc(

p.x,

p.y,

20,

0,

Math.PI*2

);

ctx.fill();

});

}

/*==================================================
MOUSE CONNECTIONS
==================================================*/

function connectMouse(){

if(mouse.x===null) return;

particles.forEach(p=>{

const dx=p.x-mouse.x;

const dy=p.y-mouse.y;

const dist=Math.sqrt(dx*dx+dy*dy);

if(dist<particleConfig.mouseRadius){

ctx.beginPath();

ctx.strokeStyle=`rgba(147,51,234,${
1-dist/particleConfig.mouseRadius
})`;

ctx.lineWidth=1;

ctx.moveTo(

mouse.x,

mouse.y

);

ctx.lineTo(

p.x,

p.y

);

ctx.stroke();

}

});

}

/*==================================================
THEME COLORS
==================================================*/

function updateThemeParticles(){

const dark=document.body.classList.contains("dark");

particleConfig.color=dark

? "#60A5FA"

: "#2563EB";

particleConfig.lineColor=dark

? "rgba(96,165,250,.18)"

: "rgba(37,99,235,.18)";

}

const themeObserver=new MutationObserver(

updateThemeParticles

);

themeObserver.observe(

document.body,

{

attributes:true,

attributeFilter:["class"]

}

);

updateThemeParticles();

/*==================================================
MOBILE OPTIMIZATION
==================================================*/

function optimizeParticles(){

if(window.innerWidth<768){

particleConfig.count=60;

particleConfig.lineDistance=90;

}else{

particleConfig.count=120;

particleConfig.lineDistance=130;

}

createParticles();

}

window.addEventListener(

"resize",

optimizeParticles

);

optimizeParticles();

/*==================================================
ANIMATION LOOP
==================================================*/

function animateParticles(){

ctx.clearRect(

0,

0,

particleCanvas.width,

particleCanvas.height

);

drawGlow();

particles.forEach(p=>{

p.update();

});

connectParticles();

connectMouse();

requestAnimationFrame(

animateParticles

);

}

animateParticles();

/*==================================================
CANVAS STYLE
==================================================*/

Object.assign(

particleCanvas.style,

{

position:"fixed",

left:"0",

top:"0",

width:"100%",

height:"100%",

pointerEvents:"none",

zIndex:"-1"

}

);

/*==================================================
PAGE VISIBILITY
==================================================*/

document.addEventListener(

"visibilitychange",

()=>{

if(document.hidden){

ctx.clearRect(

0,

0,

particleCanvas.width,

particleCanvas.height

);

}else{

animateParticles();

}

}

);

/*==================================================
END OF PARTICLES.JS
==================================================*/