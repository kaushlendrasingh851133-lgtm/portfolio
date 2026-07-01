/*==================================================
SCROLL ENGINE
Version 4.0
Premium Portfolio
==================================================*/

"use strict";

/*==================================================
CONFIG
==================================================*/

const Scroll = {

    sections: [],

    navLinks: [],

    observer: null,

    progressBar: null,

    backToTop: null

};

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", initializeScroll);

function initializeScroll(){

    Scroll.sections=[

        ...document.querySelectorAll("section[id]")

    ];

    Scroll.navLinks=[

        ...document.querySelectorAll(".nav-link")

    ];

    Scroll.progressBar=

        document.getElementById("scrollProgress");

    Scroll.backToTop=

        document.getElementById("backToTop");

    smoothAnchors();

    initializeObserver();

    initializeScrollSpy();

    initializeProgressBar();

    initializeBackToTop();

    revealOnScroll();

    parallaxEffect();

}

/*==================================================
SMOOTH ANCHORS
==================================================*/

function smoothAnchors(){

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",e=>{

const target=document.querySelector(

link.getAttribute("href")

);

if(!target) return;

e.preventDefault();

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

});

});

}

/*==================================================
SCROLL SPY
==================================================*/

function initializeScrollSpy(){

window.addEventListener(

"scroll",

updateActiveLink

);

updateActiveLink();

}

function updateActiveLink(){

let current="";

Scroll.sections.forEach(section=>{

const top=

section.offsetTop-120;

if(window.scrollY>=top){

current=section.id;

}

});

Scroll.navLinks.forEach(link=>{

link.classList.remove("active");

if(

link.getAttribute("href")==="#"+current

){

link.classList.add("active");

}

});

}

/*==================================================
INTERSECTION OBSERVER
==================================================*/

function initializeObserver(){

const options={

threshold:.15

};

Scroll.observer=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(

"in-view"

);

}

});

},

options

);

document.querySelectorAll(

".fade-up,.fade-left,.fade-right,.zoom-in"

)

.forEach(el=>{

Scroll.observer.observe(el);

});

}

/*==================================================
PROGRESS BAR
==================================================*/

function initializeProgressBar(){

window.addEventListener(

"scroll",

()=>{

if(!Scroll.progressBar) return;

const total=

document.documentElement.scrollHeight-

window.innerHeight;

const percent=

(window.scrollY/total)*100;

Scroll.progressBar.style.width=

percent+"%";

}

);

}

/*==================================================
BACK TO TOP
==================================================*/

function initializeBackToTop(){

if(!Scroll.backToTop) return;

window.addEventListener(

"scroll",

()=>{

if(window.scrollY>600){

Scroll.backToTop.classList.add(

"show"

);

}else{

Scroll.backToTop.classList.remove(

"show"

);

}

}

);

Scroll.backToTop.addEventListener(

"click",

()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

);

}

/*==================================================
REVEAL ANIMATION
==================================================*/

function revealOnScroll(){

const elements=[

...document.querySelectorAll(

".reveal"

)

];

const reveal=()=>{

const trigger=

window.innerHeight*0.9;

elements.forEach(el=>{

const top=

el.getBoundingClientRect().top;

if(top<trigger){

el.classList.add("active");

}

});

};

window.addEventListener(

"scroll",

reveal

);

reveal();

}

/*==================================================
PARALLAX
==================================================*/

function parallaxEffect(){

const layers=

document.querySelectorAll(

"[data-parallax]"

);

window.addEventListener(

"scroll",

()=>{

const scroll=

window.scrollY;

layers.forEach(layer=>{

const speed=

Number(

layer.dataset.parallax

)||0.3;

layer.style.transform=

`translateY(${scroll*speed}px)`;

});

}

);

}

/*==================================================
SCROLL TO SECTION
==================================================*/

function scrollToSection(id){

const section=

document.getElementById(id);

if(!section) return;

section.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

/*==================================================
SCROLL POSITION
==================================================*/

function currentSection(){

let section="";

Scroll.sections.forEach(sec=>{

if(

window.scrollY>=

sec.offsetTop-100

){

section=sec.id;

}

});

return section;

}

/*==================================================
SAVE POSITION
==================================================*/

window.addEventListener(

"beforeunload",

()=>{

sessionStorage.setItem(

"scrollPosition",

window.scrollY

);

}

);

/*==================================================
RESTORE POSITION
==================================================*/

window.addEventListener(

"load",

()=>{

const pos=

sessionStorage.getItem(

"scrollPosition"

);

if(pos){

window.scrollTo({

top:Number(pos)

});

}

});

/*==================================================
PUBLIC API
==================================================*/

window.ScrollEngine={

scrollTo:scrollToSection,

section:currentSection

};