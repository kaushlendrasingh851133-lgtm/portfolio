/*==================================================
TYPING.JS
Premium Typewriter Effect
==================================================*/

"use strict";

/*==================================================
CONFIGURATION
==================================================*/

const typingConfig={

typingSpeed:80,

deletingSpeed:40,

pauseTime:1800,

loop:true

};

/*==================================================
TEXTS
==================================================*/

const typingTexts=[

"AI / ML Engineer",

"Data Scientist",

"Software Engineer",

"Full Stack Developer",

"Java Developer",

"Frontend Developer",

"Problem Solver",

"Open Source Contributor",

"Tech Enthusiast"

];

/*==================================================
ELEMENT
==================================================*/

const typingElement=document.getElementById("typing-text");

if(typingElement){

typingElement.innerHTML='<span class="typing-content"></span><span class="typing-cursor"></span>';

}

const content=document.querySelector(".typing-content");

/*==================================================
VARIABLES
==================================================*/

let textIndex=0;

let charIndex=0;

let deleting=false;

/*==================================================
TYPE FUNCTION
==================================================*/

function typeWriter(){

if(!content) return;

const current=typingTexts[textIndex];

if(!deleting){

content.textContent=current.substring(0,charIndex+1);

charIndex++;

if(charIndex===current.length){

deleting=true;

setTimeout(

typeWriter,

typingConfig.pauseTime

);

return;

}

setTimeout(

typeWriter,

typingConfig.typingSpeed

);

}else{

content.textContent=current.substring(0,charIndex-1);

charIndex--;

if(charIndex===0){

deleting=false;

textIndex++;

if(textIndex>=typingTexts.length){

if(typingConfig.loop){

textIndex=0;

}else{

return;

}

}

}

setTimeout(

typeWriter,

typingConfig.deletingSpeed

);

}

}

/*==================================================
START
==================================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

if(content){

typeWriter();

}

}
);
/*==================================================
HUMAN-LIKE TYPING
==================================================*/

function randomSpeed(min,max){

return Math.floor(Math.random()*(max-min+1))+min;

}

function getTypingSpeed(){

return window.innerWidth<768

? randomSpeed(55,75)

: randomSpeed(70,110);

}

function getDeletingSpeed(){

return window.innerWidth<768

? randomSpeed(25,40)

: randomSpeed(30,60);

}

/*==================================================
SMART TYPEWRITER
==================================================*/

function smartTypeWriter(){

if(!content) return;

const current=typingTexts[textIndex];

if(!deleting){

content.textContent=current.substring(0,charIndex+1);

charIndex++;

if(charIndex===current.length){

deleting=true;

setTimeout(

smartTypeWriter,

typingConfig.pauseTime

);

return;

}

setTimeout(

smartTypeWriter,

getTypingSpeed()

);

}else{

content.textContent=current.substring(0,charIndex-1);

charIndex--;

if(charIndex===0){

deleting=false;

textIndex=(textIndex+1)%typingTexts.length;

}

setTimeout(

smartTypeWriter,

getDeletingSpeed()

);

}

}

/*==================================================
PAGE VISIBILITY
==================================================*/

let typingPaused=false;

document.addEventListener(

"visibilitychange",

()=>{

typingPaused=document.hidden;

if(!typingPaused){

smartTypeWriter();

}

}

);

/*==================================================
CURSOR BLINK CONTROL
==================================================*/

function cursorAnimation(){

const cursor=document.querySelector(".typing-cursor");

if(!cursor) return;

setInterval(()=>{

cursor.classList.toggle("active");

},500);

}

/*==================================================
UPDATE TEXTS DYNAMICALLY
==================================================*/

function updateTypingTexts(list){

if(

Array.isArray(list) &&

list.length>0

){

typingTexts.length=0;

typingTexts.push(...list);

textIndex=0;

charIndex=0;

deleting=false;

}

}

/*==================================================
REDUCE MOTION SUPPORT
==================================================*/

const prefersReducedMotion=

window.matchMedia(

"(prefers-reduced-motion: reduce)"

);

if(prefersReducedMotion.matches){

typingConfig.typingSpeed=30;

typingConfig.deletingSpeed=20;

typingConfig.pauseTime=1000;

}

/*==================================================
MOBILE OPTIMIZATION
==================================================*/

if(window.innerWidth<768){

typingConfig.typingSpeed=60;

typingConfig.deletingSpeed=35;

typingConfig.pauseTime=1400;

}

/*==================================================
API
==================================================*/

window.TypingEffect={

start:smartTypeWriter,

update:updateTypingTexts,

config:typingConfig

};

/*==================================================
START SMART EFFECT
==================================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

if(content){

content.textContent="";

smartTypeWriter();

cursorAnimation();

}

});

/*==================================================
END OF TYPING.JS
==================================================*/