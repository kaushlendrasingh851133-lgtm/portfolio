/*==================================================
MAIN.JS
Portfolio Main Controller
==================================================*/

"use strict";

/*==================================================
DOM READY
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

initializePortfolio();

});

/*==================================================
GLOBAL SELECTORS
==================================================*/

const navbar=document.querySelector("header");

const hamburger=document.querySelector(".hamburger");

const navLinks=document.querySelector(".nav-links");

const navItems=document.querySelectorAll(".nav-links a");

const scrollBar=document.querySelector(".scroll-progress");

/*==================================================
INITIALIZE
==================================================*/

function initializePortfolio(){

stickyNavbar();

mobileMenu();

activeNavigation();

scrollProgress();

smoothScrolling();

}

/*==================================================
STICKY NAVBAR
==================================================*/

function stickyNavbar(){

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.classList.add("sticky");

}else{

navbar.classList.remove("sticky");

}

});

}

/*==================================================
MOBILE MENU
==================================================*/

function mobileMenu(){

if(!hamburger) return;

hamburger.addEventListener("click",()=>{

hamburger.classList.toggle("active");

navLinks.classList.toggle("active");

});

navItems.forEach(link=>{

link.addEventListener("click",()=>{

hamburger.classList.remove("active");

navLinks.classList.remove("active");

});

});

}

/*==================================================
ACTIVE NAVIGATION
==================================================*/

function activeNavigation(){

const sections=document.querySelectorAll("section[id]");

window.addEventListener("scroll",()=>{

let scrollY=window.pageYOffset;

sections.forEach(section=>{

const sectionHeight=section.offsetHeight;

const sectionTop=section.offsetTop-120;

const id=section.getAttribute("id");

const current=document.querySelector('.nav-links a[href*='+id+']');

if(scrollY>sectionTop && scrollY<=sectionTop+sectionHeight){

current?.classList.add("active");

}else{

current?.classList.remove("active");

}

});

});

}

/*==================================================
SCROLL PROGRESS
==================================================*/

function scrollProgress(){

window.addEventListener("scroll",()=>{

const total=

document.documentElement.scrollHeight-

window.innerHeight;

const progress=

(window.pageYOffset/total)*100;

if(scrollBar){

scrollBar.style.width=progress+"%";

}

});

}

/*==================================================
SMOOTH SCROLL
==================================================*/

function smoothScrolling(){

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(

this.getAttribute("href")

);

if(target){

window.scrollTo({

top:target.offsetTop-80,

behavior:"smooth"

});

}

});

});

}
/*==================================================
SCROLL REVEAL
==================================================*/

function revealSections(){

const reveals=document.querySelectorAll(

".reveal,.section,.project-card,.skill-card,.dashboard-card,.timeline-item,.certificate-card,.achievement-card"

);

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active","show");

observer.unobserve(entry.target);

}

});

},{

threshold:.15

});

reveals.forEach(item=>observer.observe(item));

}

/*==================================================
COUNTER ANIMATION
==================================================*/

function animateCounters(){

const counters=document.querySelectorAll(".counter");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(!entry.isIntersecting) return;

const counter=entry.target;

const target=parseInt(counter.dataset.target)||0;

let current=0;

const increment=Math.max(1,Math.ceil(target/80));

const timer=setInterval(()=>{

current+=increment;

if(current>=target){

current=target;

clearInterval(timer);

}

counter.textContent=current;

},20);

observer.unobserve(counter);

});

},{

threshold:.5

});

counters.forEach(counter=>observer.observe(counter));

}

/*==================================================
PROGRESS BAR ANIMATION
==================================================*/

function animateProgressBars(){

const bars=document.querySelectorAll(".progress");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const bar=entry.target;

const width=bar.style.width;

bar.style.width="0";

setTimeout(()=>{

bar.style.width=width;

},200);

observer.unobserve(bar);

}

});

},{

threshold:.35

});

bars.forEach(bar=>observer.observe(bar));

}

/*==================================================
CIRCLE PROGRESS
==================================================*/

function animateCircles(){

const circles=document.querySelectorAll(".circle-progress");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("animate");

observer.unobserve(entry.target);

}

});

});

circles.forEach(circle=>observer.observe(circle));

}

/*==================================================
HERO ENTRANCE
==================================================*/

function heroAnimation(){

const hero=document.querySelector(".hero");

if(!hero) return;

const elements=hero.querySelectorAll(

"h1,h2,h3,p,.btn,.social-icons,.profile-card"

);

elements.forEach((el,index)=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

setTimeout(()=>{

el.style.transition="all .8s ease";

el.style.opacity="1";

el.style.transform="translateY(0)";

},200+(index*120));

});

}

/*==================================================
SECTION TITLE ANIMATION
==================================================*/

function animateTitles(){

const titles=document.querySelectorAll(".section-title");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fadeUp");

observer.unobserve(entry.target);

}

});

},{

threshold:.4

});

titles.forEach(title=>observer.observe(title));

}

/*==================================================
STAGGER CARD ANIMATION
==================================================*/

function staggerCards(){

const groups=[

".projects-grid .project-card",

".skills-grid .skill-card",

".dashboard-grid .dashboard-card",

".achievement-grid .achievement-card",

".certification-grid .certificate-card"

];

groups.forEach(selector=>{

const cards=document.querySelectorAll(selector);

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

cards.forEach((card,index)=>{

setTimeout(()=>{

card.classList.add("fadeUp","show");

},index*120);

});

observer.disconnect();

}

});

},{

threshold:.2

});

if(cards.length){

observer.observe(cards[0]);

}

});

}

/*==================================================
CALL ANIMATION MODULES
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

revealSections();

animateCounters();

animateProgressBars();

animateCircles();

heroAnimation();

animateTitles();

staggerCards();

});
/*==================================================
BACK TO TOP BUTTON
==================================================*/

const backToTop=document.getElementById("backToTop");

function initializeBackToTop(){

if(!backToTop) return;

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

backToTop.classList.add("show");

}else{

backToTop.classList.remove("show");

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/*==================================================
HERO PARALLAX
==================================================*/

function heroParallax(){

const hero=document.querySelector(".hero");

if(!hero) return;

window.addEventListener("scroll",()=>{

const offset=window.pageYOffset;

hero.style.backgroundPositionY=offset*0.4+"px";

});

}

/*==================================================
FLOATING SHAPES PARALLAX
==================================================*/

function floatingShapes(){

const shapes=document.querySelectorAll(

".shape,.blob,.gradient-orb"

);

window.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth;

const y=e.clientY/window.innerHeight;

shapes.forEach((shape,index)=>{

const speed=(index+1)*8;

shape.style.transform=

`translate(${x*speed}px,${y*speed}px)`;

});

});

}

/*==================================================
BUTTON RIPPLE EFFECT
==================================================*/

function rippleButtons(){

const buttons=document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const diameter=Math.max(

this.clientWidth,

this.clientHeight

);

const radius=diameter/2;

ripple.style.width=

ripple.style.height=

diameter+"px";

ripple.style.left=

e.clientX-

this.getBoundingClientRect().left-

radius+"px";

ripple.style.top=

e.clientY-

this.getBoundingClientRect().top-

radius+"px";

ripple.classList.add("ripple");

const old=this.querySelector(".ripple");

if(old){

old.remove();

}

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

}

/*==================================================
CARD TILT EFFECT
==================================================*/

function tiltCards(){

const cards=document.querySelectorAll(

".project-card,.skill-card,.dashboard-card,.certificate-card"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((y/rect.height)-0.5)*10;

const rotateY=((x/rect.width)-0.5)*-10;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});

}

/*==================================================
NAVBAR HIDE / SHOW
==================================================*/

let lastScroll=0;

function smartNavbar(){

window.addEventListener("scroll",()=>{

const current=window.pageYOffset;

if(current>lastScroll && current>150){

navbar.style.transform="translateY(-120%)";

}else{

navbar.style.transform="translateY(0)";

}

lastScroll=current;

});

}

/*==================================================
SECTION PARALLAX
==================================================*/

function sectionParallax(){

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

const scroll=window.pageYOffset;

sections.forEach(section=>{

const speed=section.dataset.speed||0.05;

section.style.backgroundPositionY=

scroll*speed+"px";

});

});

}

/*==================================================
CALL FUNCTIONS
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

initializeBackToTop();

heroParallax();

floatingShapes();

rippleButtons();

tiltCards();

smartNavbar();

sectionParallax();

});
/*==================================================
CONTACT FORM
==================================================*/

function initializeContactForm(){

const form=document.querySelector("#contactForm");

if(!form) return;

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=form.querySelector("[name='name']");

const email=form.querySelector("[name='email']");

const subject=form.querySelector("[name='subject']");

const message=form.querySelector("[name='message']");

if(

!name.value.trim() ||

!email.value.trim() ||

!subject.value.trim() ||

!message.value.trim()

){

showToast("Please fill all required fields.","error");

return;

}

if(!validateEmail(email.value)){

showToast("Please enter a valid email.","warning");

email.focus();

return;

}

showToast("Message sent successfully!","success");

form.reset();

});

}

/*==================================================
EMAIL VALIDATION
==================================================*/

function validateEmail(email){

const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

return pattern.test(email);

}

/*==================================================
TOAST NOTIFICATION
==================================================*/

function showToast(message,type="success"){

const toast=document.createElement("div");

toast.className=`toast ${type}`;

toast.innerHTML=`

<div class="toast-content">

<strong>${message}</strong>

</div>

`;

document.body.appendChild(toast);

requestAnimationFrame(()=>{

toast.classList.add("show");

});

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},3000);

}

/*==================================================
LOCAL STORAGE
==================================================*/

function savePreference(key,value){

localStorage.setItem(key,JSON.stringify(value));

}

function getPreference(key){

const item=localStorage.getItem(key);

return item?JSON.parse(item):null;

}

/*==================================================
VISIT COUNTER
==================================================*/

function updateVisitCounter(){

let visits=getPreference("portfolio_visits")||0;

visits++;

savePreference("portfolio_visits",visits);

const counter=document.querySelector("#visitCounter");

if(counter){

counter.textContent=visits;

}

}

/*==================================================
COPY TO CLIPBOARD
==================================================*/

function copyText(text){

navigator.clipboard.writeText(text)

.then(()=>{

showToast("Copied to clipboard.","success");

})

.catch(()=>{

showToast("Copy failed.","error");

});

}

/*==================================================
CONTACT SHORTCUTS
==================================================*/

function initializeCopyButtons(){

document.querySelectorAll("[data-copy]").forEach(button=>{

button.addEventListener("click",()=>{

copyText(button.dataset.copy);

});

});

}

/*==================================================
PRELOADER COMPLETE
==================================================*/

function hideLoader(){

const loader=document.querySelector("#loader");

if(!loader) return;

window.addEventListener("load",()=>{

loader.classList.add("hide");

setTimeout(()=>{

loader.remove();

},700);

});

}

/*==================================================
ONLINE STATUS
==================================================*/

function monitorConnection(){

window.addEventListener("offline",()=>{

showToast("You are offline.","warning");

});

window.addEventListener("online",()=>{

showToast("Back online.","success");

});

}

/*==================================================
KEYBOARD SHORTCUTS
==================================================*/

function initializeShortcuts(){

document.addEventListener("keydown",(e)=>{

if(e.ctrlKey && e.key==="k"){

e.preventDefault();

const input=document.querySelector("#userInput");

input?.focus();

}

if(e.key==="Escape"){

document.getElementById("chatbot")?.classList.remove("active");

}

});

}

/*==================================================
INITIALIZE MODULE
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

initializeContactForm();

updateVisitCounter();

initializeCopyButtons();

hideLoader();

monitorConnection();

initializeShortcuts();

});
/*==================================================
PERFORMANCE UTILITIES
==================================================*/

/*==============================
DEBOUNCE
==============================*/

function debounce(func, wait = 200){

let timeout;

return function(...args){

clearTimeout(timeout);

timeout = setTimeout(() => {

func.apply(this,args);

},wait);

};

}

/*==============================
THROTTLE
==============================*/

function throttle(func, limit = 100){

let waiting = false;

return function(...args){

if(waiting) return;

func.apply(this,args);

waiting = true;

setTimeout(()=>{

waiting = false;

},limit);

};

}

/*==================================================
LAZY IMAGE LOADING
==================================================*/

function lazyLoadImages(){

const images=document.querySelectorAll("img[data-src]");

if(!images.length) return;

const observer=new IntersectionObserver((entries,obs)=>{

entries.forEach(entry=>{

if(!entry.isIntersecting) return;

const img=entry.target;

img.src=img.dataset.src;

img.removeAttribute("data-src");

img.onload=()=>img.classList.add("loaded");

obs.unobserve(img);

});

},{

rootMargin:"100px"

});

images.forEach(img=>observer.observe(img));

}

/*==================================================
AUTO YEAR
==================================================*/

function updateYear(){

const year=document.getElementById("currentYear");

if(year){

year.textContent=new Date().getFullYear();

}

}

/*==================================================
WINDOW RESIZE
==================================================*/

function handleResize(){

window.addEventListener("resize",

debounce(()=>{

document.documentElement.style.setProperty(

"--vh",

`${window.innerHeight*0.01}px`

);

},150)

);

}

/*==================================================
FPS FRIENDLY SCROLL
==================================================*/

function optimizedScroll(){

let ticking=false;

window.addEventListener("scroll",()=>{

if(!ticking){

window.requestAnimationFrame(()=>{

document.body.classList.toggle(

"scrolled",

window.scrollY>40

);

ticking=false;

});

ticking=true;

}

});

}

/*==================================================
IMAGE HOVER EFFECT
==================================================*/

function imageHover(){

document.querySelectorAll(".project-image img,.about-image img")

.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="";

});

});

}

/*==================================================
RANDOM HERO QUOTES
==================================================*/

function heroQuotes(){

const quote=document.getElementById("heroQuote");

if(!quote) return;

const quotes=[

"Building scalable software solutions.",

"Transforming ideas into reality.",

"AI • Data Science • Full Stack Development.",

"Creating meaningful digital experiences.",

"Always learning. Always building."

];

let index=0;

setInterval(()=>{

quote.style.opacity="0";

setTimeout(()=>{

index=(index+1)%quotes.length;

quote.textContent=quotes[index];

quote.style.opacity="1";

},300);

},4000);

}

/*==================================================
PAGE VISIBILITY
==================================================*/

function pageVisibility(){

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

console.log("Portfolio hidden");

}else{

console.log("Portfolio active");

}

});

}

/*==================================================
NETWORK INFORMATION
==================================================*/

function networkInfo(){

if(!("connection" in navigator)) return;

const connection=navigator.connection;

console.log(

`Network: ${connection.effectiveType}`

);

}

/*==================================================
SMOOTH IMAGE FADE
==================================================*/

function imageFade(){

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("load",()=>{

img.classList.add("loaded");

});

});

}

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

lazyLoadImages();

updateYear();

handleResize();

optimizedScroll();

imageHover();

heroQuotes();

pageVisibility();

networkInfo();

imageFade();

});
/*==================================================
MAIN.JS
FINAL INITIALIZATION
==================================================*/

/*==================================================
GLOBAL APP
==================================================*/

const PortfolioApp={

version:"1.0.0",

author:"Piyush Pandey",

initialized:false

};

/*==================================================
ERROR HANDLER
==================================================*/

window.addEventListener("error",(event)=>{

console.error(

"[Portfolio Error]",

event.message

);

});

/*==================================================
UNHANDLED PROMISES
==================================================*/

window.addEventListener(

"unhandledrejection",

(event)=>{

console.error(

"[Promise Error]",

event.reason

);

}

);

/*==================================================
DEBUG MODE
==================================================*/

const DEBUG=false;

function debug(...args){

if(DEBUG){

console.log("[DEBUG]",...args);

}

}

/*==================================================
FPS MONITOR
==================================================*/

function fpsMonitor(){

if(!DEBUG) return;

let last=performance.now();

let frames=0;

function loop(now){

frames++;

if(now-last>=1000){

console.log("FPS:",frames);

frames=0;

last=now;

}

requestAnimationFrame(loop);

}

requestAnimationFrame(loop);

}

/*==================================================
KEYBOARD NAVIGATION
==================================================*/

function keyboardNavigation(){

document.addEventListener("keydown",(e)=>{

if(e.key==="Home"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

if(e.key==="End"){

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

}

});

}

/*==================================================
EXTERNAL LINKS
==================================================*/

function externalLinks(){

document.querySelectorAll("a").forEach(link=>{

if(

link.hostname &&

link.hostname!==window.location.hostname

){

link.target="_blank";

link.rel="noopener noreferrer";

}

});

}

/*==================================================
BUTTON LOADING STATE
==================================================*/

function loadingButtons(){

document.querySelectorAll(".btn-loading")

.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.classList.add("loading");

setTimeout(()=>{

btn.classList.remove("loading");

},1500);

});

});

}

/*==================================================
PAGE LOADED
==================================================*/

function pageLoaded(){

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

showToast(

"Portfolio Loaded Successfully",

"success"

);

});

}

/*==================================================
INITIALIZE EVERYTHING
==================================================*/

function startPortfolio(){

if(PortfolioApp.initialized) return;

PortfolioApp.initialized=true;

debug("Portfolio Initializing...");

/* Core */

stickyNavbar();

mobileMenu();

activeNavigation();

scrollProgress();

smoothScrolling();

/* Animations */

revealSections();

animateCounters();

animateProgressBars();

animateCircles();

heroAnimation();

animateTitles();

staggerCards();

/* UI */

initializeBackToTop();

heroParallax();

floatingShapes();

rippleButtons();

tiltCards();

smartNavbar();

sectionParallax();

/* Forms */

initializeContactForm();

initializeCopyButtons();

/* Utilities */

lazyLoadImages();

updateVisitCounter();

updateYear();

handleResize();

optimizedScroll();

imageHover();

heroQuotes();

pageVisibility();

networkInfo();

imageFade();

hideLoader();

monitorConnection();

initializeShortcuts();

/* Extras */

keyboardNavigation();

externalLinks();

loadingButtons();

pageLoaded();

fpsMonitor();

debug("Portfolio Ready");

}

/*==================================================
BOOTSTRAP
==================================================*/

document.addEventListener(

"DOMContentLoaded",

startPortfolio

);

/*==================================================
WINDOW RESIZE
==================================================*/

window.addEventListener(

"resize",

debounce(()=>{

debug("Window resized");

},300)

);

/*==================================================
WINDOW SCROLL
==================================================*/

window.addEventListener(

"scroll",

throttle(()=>{

debug("Scroll Event");

},200)

);

/*==================================================
EXPORT
==================================================*/

window.PortfolioApp=PortfolioApp;

/*==================================================
END OF MAIN.JS
==================================================*/