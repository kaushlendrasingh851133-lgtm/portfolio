/*==================================================
DARKMODE.JS
Premium Theme Controller
==================================================*/

"use strict";

/*==================================================
SELECTORS
==================================================*/

const themeToggle=document.getElementById("themeToggle");

const body=document.body;

/*==================================================
THEME CONSTANTS
==================================================*/

const THEME_KEY="portfolio-theme";

const THEMES={

LIGHT:"light",

DARK:"dark",

AUTO:"auto"

};

/*==================================================
SAVE THEME
==================================================*/

function saveTheme(theme){

localStorage.setItem(

THEME_KEY,

theme

);

}

/*==================================================
LOAD THEME
==================================================*/

function loadTheme(){

return(

localStorage.getItem(THEME_KEY)

||

THEMES.AUTO

);

}

/*==================================================
SYSTEM THEME
==================================================*/

function systemTheme(){

return window.matchMedia(

"(prefers-color-scheme: dark)"

).matches

?

THEMES.DARK

:

THEMES.LIGHT;

}

/*==================================================
REMOVE THEMES
==================================================*/

function clearThemes(){

body.classList.remove(

"light",

"dark",

"auto-theme"

);

}

/*==================================================
APPLY THEME
==================================================*/

function applyTheme(theme){

clearThemes();

switch(theme){

case THEMES.DARK:

body.classList.add("dark");

updateIcon(true);

break;

case THEMES.LIGHT:

body.classList.add("light");

updateIcon(false);

break;

case THEMES.AUTO:

default:

body.classList.add("auto-theme");

const auto=systemTheme();

body.classList.add(auto);

updateIcon(auto==="dark");

break;

}

saveTheme(theme);

}

/*==================================================
ICON
==================================================*/

function updateIcon(isDark){

if(!themeToggle) return;

themeToggle.innerHTML=isDark

?

'<i class="fas fa-sun"></i>'

:

'<i class="fas fa-moon"></i>';

themeToggle.classList.add("theme-switch");

setTimeout(()=>{

themeToggle.classList.remove(

"theme-switch"

);

},400);

}

/*==================================================
TOGGLE
==================================================*/

function toggleTheme(){

const current=

body.classList.contains("dark")

?

THEMES.DARK

:

THEMES.LIGHT;

applyTheme(

current===THEMES.DARK

?

THEMES.LIGHT

:

THEMES.DARK

);

}

/*==================================================
INITIALIZE
==================================================*/

function initializeTheme(){

const saved=loadTheme();

applyTheme(saved);

}

/*==================================================
EVENTS
==================================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

initializeTheme();

if(themeToggle){

themeToggle.addEventListener(

"click",

toggleTheme

);

}

});
/*==================================================
SYSTEM THEME CHANGE
==================================================*/

const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function handleSystemTheme(e){

const saved = loadTheme();

if(saved !== THEMES.AUTO) return;

clearThemes();

body.classList.add("auto-theme");

if(e.matches){

body.classList.add("dark");

updateIcon(true);

}else{

body.classList.add("light");

updateIcon(false);

}

}

if(mediaQuery.addEventListener){

mediaQuery.addEventListener("change", handleSystemTheme);

}else{

mediaQuery.addListener(handleSystemTheme);

}

/*==================================================
ACCENT COLORS
==================================================*/

const ACCENT_KEY = "portfolio-accent";

const accentThemes = {

blue:"theme-blue",

purple:"theme-purple",

green:"theme-green",

orange:"theme-orange",

red:"theme-red",

cyan:"theme-cyan"

};

function clearAccentThemes(){

Object.values(accentThemes).forEach(theme=>{

body.classList.remove(theme);

});

}

function applyAccent(color){

clearAccentThemes();

if(accentThemes[color]){

body.classList.add(accentThemes[color]);

localStorage.setItem(ACCENT_KEY,color);

}

}

function loadAccent(){

return localStorage.getItem(ACCENT_KEY)||"blue";

}

function initializeAccent(){

applyAccent(loadAccent());

}

/*==================================================
ACCENT BUTTONS
==================================================*/

document.querySelectorAll("[data-theme-color]")

.forEach(button=>{

button.addEventListener("click",()=>{

applyAccent(

button.dataset.themeColor

);

});

});

/*==================================================
SMOOTH TRANSITION
==================================================*/

function smoothThemeTransition(){

body.classList.add("theme-switch");

setTimeout(()=>{

body.classList.remove("theme-switch");

},400);

}

const originalApplyTheme = applyTheme;

applyTheme = function(theme){

smoothThemeTransition();

originalApplyTheme(theme);

};

/*==================================================
THEME API
==================================================*/

window.ThemeManager={

setTheme:applyTheme,

toggle:toggleTheme,

setAccent:applyAccent,

getTheme:loadTheme,

getAccent:loadAccent,

availableThemes:Object.keys(accentThemes)

};

/*==================================================
INITIALIZE EVERYTHING
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

initializeAccent();

});

/*==================================================
END OF DARKMODE.JS
==================================================*/