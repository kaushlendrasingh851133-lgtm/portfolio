/*==================================================
AI DASHBOARD
Portfolio Intelligence Dashboard
==================================================*/

"use strict";

/*==================================================
GLOBAL VARIABLES
==================================================*/

const dashboardSkillsData = Loader.get("skills");
const dashboardProjectsData = Loader.get("projects");
const dashboardResumeData = Loader.get("resume");
const dashboardExperienceData = Loader.get("experience");
const dashboardCertificationData = Loader.get("certifications");

const dashboard = {

loaded:false,

careerScore:0,

skillScore:0,

projectScore:0,

experienceScore:0,

certificationScore:0

};

/*==================================================
LOAD JSON FILES
==================================================*/

async function loadDashboardData(){

try{

const [

resume,

skills,

projects,

experience,

certifications

]=await Promise.all([

fetch("assets/data/resume-data.json").then(r=>r.json()),

fetch("assets/data/skills.json").then(r=>r.json()),

fetch("assets/data/projects.json").then(r=>r.json()),

fetch("assets/data/experience.json").then(r=>r.json()),

fetch("assets/data/certifications.json").then(r=>r.json())

]);

resumeData=resume;

skillsData=skills;

projectsData=projects;

experienceData=experience;

certificationData=certifications;

dashboard.loaded=true;

initializeDashboard();

}

catch(error){

console.error(error);

}

}

/*==================================================
INITIALIZE
==================================================*/

function initializeDashboard(){

calculateScores();

animateCounters();

updateDashboardCards();

loadTechnologyCards();

loadProjectStatistics();

}

/*==================================================
COUNTERS
==================================================*/

function animateValue(element,target){

let start=0;

const increment=Math.ceil(target/80);

const timer=setInterval(()=>{

start+=increment;

if(start>=target){

start=target;

clearInterval(timer);

}

element.textContent=start;

},20);

}

function animateCounters(){

document.querySelectorAll("[data-counter]")

.forEach(counter=>{

const target=parseInt(counter.dataset.counter);

animateValue(counter,target);

});

}

/*==================================================
CALCULATE AI SCORE
==================================================*/

function calculateScores(){

dashboard.skillScore=Math.min(

100,

skillsData.statistics.totalSkills*3

);

dashboard.projectScore=Math.min(

100,

projectsData.statistics.totalProjects*20

);

dashboard.certificationScore=Math.min(

100,

certificationData.statistics.totalCertificates*25

);

dashboard.experienceScore=experienceData.educationTimeline.length*20;

dashboard.careerScore=Math.round(

(

dashboard.skillScore+

dashboard.projectScore+

dashboard.certificationScore+

dashboard.experienceScore

)/4

);

}

/*==================================================
UPDATE CARDS
==================================================*/

function updateDashboardCards(){

updateCard(

"careerScore",

dashboard.careerScore

);

updateCard(

"skillScore",

dashboard.skillScore

);

updateCard(

"projectScore",

dashboard.projectScore

);

updateCard(

"certificationScore",

dashboard.certificationScore

);

}

function updateCard(id,value){

const card=document.getElementById(id);

if(card){

card.textContent=value+"%";

}

}

/*==================================================
TECHNOLOGY GRID
==================================================*/

function loadTechnologyCards(){

const container=document.getElementById("technologyGrid");

if(!container) return;

const technologies=[

...skillsData.skills.programmingLanguages,

...skillsData.skills.frontend,

...skillsData.skills.backend,

...skillsData.skills.database

];

container.innerHTML="";

technologies.forEach(skill=>{

container.innerHTML+=`

<div class="tech-card">

<h3>${skill.name}</h3>

<div class="progress-bar">

<div class="progress"

style="width:${skill.level}%">

</div>

</div>

<span>${skill.level}%</span>

</div>

`;

});

}

/*==================================================
PROJECT STATS
==================================================*/

function loadProjectStatistics(){

const area=document.getElementById("projectAnalytics");

if(!area) return;

const stats=projectsData.statistics;

area.innerHTML=`

<div class="analytics-card">

<h2>${stats.totalProjects}</h2>

<p>Total Projects</p>

</div>

<div class="analytics-card">

<h2>${stats.fullStackProjects}</h2>

<p>Full Stack</p>

</div>

<div class="analytics-card">

<h2>${stats.frontendProjects}</h2>

<p>Frontend</p>

</div>

<div class="analytics-card">

<h2>${stats.backendProjects}</h2>

<p>Backend</p>

</div>

`;

}

/*==================================================
START
==================================================*/

document.addEventListener(

"DOMContentLoaded",

loadDashboardData

);
/*==================================================
PART 2
AI CIRCULAR DASHBOARD
==================================================*/

/*==================================================
SVG CIRCLE
==================================================*/

function updateCircle(id,value){

const circle=document.querySelector(`#${id} .progress-ring-circle`);

const text=document.querySelector(`#${id} .progress-value`);

if(!circle||!text) return;

const radius=circle.r.baseVal.value;

const circumference=2*Math.PI*radius;

circle.style.strokeDasharray=circumference;

const offset=circumference-(value/100)*circumference;

circle.style.strokeDashoffset=offset;

text.textContent=value+"%";

}

/*==================================================
UPDATE RINGS
==================================================*/

function updateDashboardRings(){

updateCircle(

"careerRing",

dashboard.careerScore

);

updateCircle(

"skillRing",

dashboard.skillScore

);

updateCircle(

"projectRing",

dashboard.projectScore

);

updateCircle(

"certificateRing",

dashboard.certificationScore

);

}

/*==================================================
RECRUITER SCORE
==================================================*/

function recruiterScore(){

let score=0;

score+=dashboard.skillScore*.35;

score+=dashboard.projectScore*.30;

score+=dashboard.certificationScore*.15;

score+=dashboard.experienceScore*.20;

score=Math.round(score);

const label=document.getElementById("recruiterScore");

if(label){

label.textContent=score+"%";

}

const badge=document.getElementById("recruiterBadge");

if(!badge) return;

if(score>=90){

badge.textContent="Excellent";

badge.className="excellent";

}else if(score>=75){

badge.textContent="Very Strong";

badge.className="good";

}else if(score>=60){

badge.textContent="Good";

badge.className="average";

}else{

badge.textContent="Needs Improvement";

badge.className="low";

}

}

/*==================================================
SKILL HEATMAP
==================================================*/

function generateHeatmap(){

const container=document.getElementById("skillHeatmap");

if(!container) return;

container.innerHTML="";

const categories=[

...skillsData.skills.programmingLanguages,

...skillsData.skills.frontend,

...skillsData.skills.backend,

...skillsData.skills.database,

...skillsData.skills.developerTools

];

categories.forEach(skill=>{

const item=document.createElement("div");

item.className="heat-item";

item.innerHTML=`

<div class="heat-title">

${skill.name}

</div>

<div class="heat-bar">

<div class="heat-fill"

style="width:${skill.level}%">

</div>

</div>

<span>${skill.level}%</span>

`;

container.appendChild(item);

});

}

/*==================================================
TOP SKILLS
==================================================*/

function showTopSkills(){

const list=document.getElementById("topSkills");

if(!list) return;

const skills=[

...skillsData.skills.programmingLanguages,

...skillsData.skills.frontend,

...skillsData.skills.backend,

...skillsData.skills.database

];

skills.sort((a,b)=>b.level-a.level);

list.innerHTML="";

skills.slice(0,8).forEach(skill=>{

list.innerHTML+=`

<li>

<strong>${skill.name}</strong>

<span>${skill.level}%</span>

</li>

`;

});

}

/*==================================================
AI RECOMMENDATIONS
==================================================*/

function aiRecommendations(){

const panel=document.getElementById("aiRecommendations");

if(!panel) return;

const recommendations=[];

if(dashboard.skillScore<90){

recommendations.push(

"Improve advanced backend frameworks."

);

}

if(dashboard.certificationScore<80){

recommendations.push(

"Complete AWS or Azure certification."

);

}

if(projectsData.statistics.totalProjects<8){

recommendations.push(

"Develop additional production-grade projects."

);

}

recommendations.push(

"Practice System Design regularly."

);

recommendations.push(

"Strengthen DSA for coding interviews."

);

recommendations.push(

"Contribute to Open Source."

);

panel.innerHTML="";

recommendations.forEach(item=>{

panel.innerHTML+=`

<div class="recommendation">

✔ ${item}

</div>

`;

});

}

/*==================================================
AI ANALYTICS
==================================================*/

function aiInsights(){

const area=document.getElementById("aiInsights");

if(!area) return;

area.innerHTML=`

<div class="insight">

<h3>Strongest Area</h3>

<p>Java Full Stack Development</p>

</div>

<div class="insight">

<h3>Focus Area</h3>

<p>Cloud Computing & System Design</p>

</div>

<div class="insight">

<h3>Career Path</h3>

<p>Software Engineer / Java Developer</p>

</div>

`;

}

/*==================================================
INITIALIZE PART 2
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

setTimeout(()=>{

updateDashboardRings();

recruiterScore();

generateHeatmap();

showTopSkills();

aiRecommendations();

aiInsights();

},600);

});
/*==================================================
PART 3
CHARTS & ANALYTICS
==================================================*/

/*==================================================
SKILLS BAR CHART
==================================================*/

function drawSkillChart(){

const canvas=document.getElementById("skillsChart");

if(!canvas) return;

const ctx=canvas.getContext("2d");

const skills=[

...skillsData.skills.programmingLanguages,

...skillsData.skills.frontend,

...skillsData.skills.backend

].slice(0,8);

const width=canvas.width;

const height=canvas.height;

ctx.clearRect(0,0,width,height);

const gap=20;
const barWidth=45;

skills.forEach((skill,index)=>{

const x=40+(barWidth+gap)*index;

const barHeight=(skill.level/100)*(height-80);

ctx.fillStyle="#2563EB";

ctx.fillRect(

x,

height-barHeight-30,

barWidth,

barHeight

);

ctx.fillStyle="#fff";

ctx.font="12px Arial";

ctx.textAlign="center";

ctx.fillText(

skill.name,

x+barWidth/2,

height-10

);

ctx.fillText(

skill.level+"%",

x+barWidth/2,

height-barHeight-40

);

});

}

/*==================================================
PROJECT PIE CHART
==================================================*/

function drawProjectChart(){

const canvas=document.getElementById("projectChart");

if(!canvas) return;

const ctx=canvas.getContext("2d");

const stats=projectsData.statistics;

const values=[

stats.fullStackProjects,

stats.frontendProjects,

stats.backendProjects

];

const colors=[

"#2563EB",

"#8B5CF6",

"#10B981"

];

const total=values.reduce((a,b)=>a+b,0);

let startAngle=0;

values.forEach((value,index)=>{

const angle=(value/total)*Math.PI*2;

ctx.beginPath();

ctx.moveTo(150,150);

ctx.arc(

150,

150,

120,

startAngle,

startAngle+angle

);

ctx.closePath();

ctx.fillStyle=colors[index];

ctx.fill();

startAngle+=angle;

});

}

/*==================================================
PROJECT CATEGORY TABLE
==================================================*/

function buildProjectTable(){

const table=document.getElementById("projectTable");

if(!table) return;

table.innerHTML="";

projectsData.projects.forEach(project=>{

table.innerHTML+=`

<tr>

<td>${project.title}</td>

<td>${project.category}</td>

<td>${project.technologies.length}</td>

<td>${project.features.length}</td>

</tr>

`;

});

}

/*==================================================
CAREER READINESS
==================================================*/

function careerReadiness(){

const score=Math.round(

(

dashboard.skillScore+

dashboard.projectScore+

dashboard.certificationScore+

dashboard.experienceScore

)/4

);

const label=document.getElementById("careerReadiness");

if(label){

label.textContent=score+"%";

}

const progress=document.getElementById("careerProgress");

if(progress){

progress.style.width=score+"%";

}

}

/*==================================================
ACHIEVEMENT SUMMARY
==================================================*/

function loadAchievements(){

const container=document.getElementById("achievementSummary");

if(!container) return;

container.innerHTML=`

<div class="achievement-box">

<h2>${projectsData.statistics.totalProjects}</h2>

<p>Projects</p>

</div>

<div class="achievement-box">

<h2>${skillsData.statistics.totalSkills}</h2>

<p>Skills</p>

</div>

<div class="achievement-box">

<h2>${certificationData.statistics.totalCertificates}</h2>

<p>Certificates</p>

</div>

<div class="achievement-box">

<h2>${resumeData.statistics.languages}</h2>

<p>Languages</p>

</div>

`;

}

/*==================================================
TIMELINE ANALYTICS
==================================================*/

function timelineAnalytics(){

const timeline=document.getElementById("timelineAnalytics");

if(!timeline) return;

timeline.innerHTML="";

experienceData.educationTimeline.forEach(item=>{

timeline.innerHTML+=`

<div class="timeline-card">

<h3>${item.duration}</h3>

<h4>${item.title}</h4>

<p>${item.organization}</p>

</div>

`;

});

}

/*==================================================
LIVE CLOCK
==================================================*/

function dashboardClock(){

const clock=document.getElementById("dashboardClock");

if(!clock) return;

setInterval(()=>{

const now=new Date();

clock.textContent=now.toLocaleTimeString();

},1000);

}

/*==================================================
LIVE STATUS
==================================================*/

function updateStatus(){

const status=document.getElementById("dashboardStatus");

if(!status) return;

status.innerHTML=`

<span class="online-dot"></span>

Dashboard Active

`;

}

/*==================================================
INITIALIZE PART 3
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

setTimeout(()=>{

drawSkillChart();

drawProjectChart();

buildProjectTable();

careerReadiness();

loadAchievements();

timelineAnalytics();

dashboardClock();

updateStatus();

},800);

});
/*==================================================
PART 4
GITHUB • RESUME • AI ANALYTICS
==================================================*/

/*==================================================
GITHUB STATS
==================================================*/

async function loadGitHubStats(){

const username=resumeData.social?.github?.split("/").pop();

const container=document.getElementById("githubStats");

if(!container) return;

if(!username){

container.innerHTML=`
<div class="github-card">
<h3>GitHub</h3>
<p>GitHub profile not configured.</p>
</div>
`;

return;

}

try{

const response=await fetch(`https://api.github.com/users/${username}`);

const user=await response.json();

container.innerHTML=`

<div class="github-card">

<h2>${user.public_repos}</h2>

<p>Repositories</p>

</div>

<div class="github-card">

<h2>${user.followers}</h2>

<p>Followers</p>

</div>

<div class="github-card">

<h2>${user.following}</h2>

<p>Following</p>

</div>

<div class="github-card">

<h2>${user.public_gists}</h2>

<p>Gists</p>

</div>

`;

}catch{

container.innerHTML=`

<div class="github-card">

<p>Unable to load GitHub statistics.</p>

</div>

`;

}

}

/*==================================================
RESUME ANALYSIS
==================================================*/

function analyzeResume(){

const panel=document.getElementById("resumeAnalysis");

if(!panel) return;

const analysis=[

{

title:"Programming Languages",

value:resumeData.statistics.languages

},

{

title:"Projects",

value:projectsData.statistics.totalProjects

},

{

title:"Technical Skills",

value:skillsData.statistics.totalSkills

},

{

title:"Certificates",

value:certificationData.statistics.totalCertificates

}

];

panel.innerHTML="";

analysis.forEach(item=>{

panel.innerHTML+=`

<div class="analysis-card">

<h3>${item.value}</h3>

<p>${item.title}</p>

</div>

`;

});

}

/*==================================================
PORTFOLIO SCORE
==================================================*/

function calculatePortfolioScore(){

let score=0;

score+=projectsData.statistics.totalProjects*10;

score+=skillsData.statistics.totalSkills;

score+=certificationData.statistics.totalCertificates*8;

score=Math.min(score,100);

const scoreElement=document.getElementById("portfolioScore");

if(scoreElement){

scoreElement.textContent=score+"%";

}

}

/*==================================================
TECHNOLOGY GROWTH
==================================================*/

function technologyGrowth(){

const chart=document.getElementById("growthChart");

if(!chart) return;

const technologies=[

"Java",

"Spring",

"React",

"SQL",

"Git"

];

chart.innerHTML="";

technologies.forEach((tech,index)=>{

const value=70+(index*5);

chart.innerHTML+=`

<div class="growth-row">

<span>${tech}</span>

<div class="growth-bar">

<div class="growth-fill"

style="width:${value}%">

</div>

</div>

<span>${value}%</span>

</div>

`;

});

}

/*==================================================
ACHIEVEMENT SCORE
==================================================*/

function achievementScore(){

const score=document.getElementById("achievementScore");

if(!score) return;

const value=

projectsData.statistics.totalProjects*20+

certificationData.statistics.totalCertificates*20;

score.textContent=Math.min(value,100)+"%";

}

/*==================================================
PORTFOLIO METRICS
==================================================*/

function portfolioMetrics(){

const metrics=document.getElementById("portfolioMetrics");

if(!metrics) return;

metrics.innerHTML=`

<div class="metric-card">

<h3>${skillsData.statistics.totalSkills}</h3>

<p>Total Skills</p>

</div>

<div class="metric-card">

<h3>${projectsData.statistics.totalProjects}</h3>

<p>Projects</p>

</div>

<div class="metric-card">

<h3>${resumeData.statistics.languages}</h3>

<p>Languages</p>

</div>

<div class="metric-card">

<h3>${dashboard.careerScore}%</h3>

<p>Career Score</p>

</div>

`;

}

/*==================================================
AI RECRUITER REPORT
==================================================*/

function recruiterReport(){

const report=document.getElementById("recruiterReport");

if(!report) return;

report.innerHTML=`

<ul>

<li>✔ Strong Java Fundamentals</li>

<li>✔ Full Stack Development</li>

<li>✔ REST API Experience</li>

<li>✔ Spring Boot Development</li>

<li>✔ Database Knowledge</li>

<li>✔ Software Engineering Concepts</li>

<li>✔ Responsive UI Development</li>

</ul>

`;

}

/*==================================================
DASHBOARD WIDGETS
==================================================*/

function animateWidgets(){

document.querySelectorAll(".dashboard-widget")

.forEach((widget,index)=>{

widget.style.opacity="0";

widget.style.transform="translateY(30px)";

setTimeout(()=>{

widget.style.transition="all .6s ease";

widget.style.opacity="1";

widget.style.transform="translateY(0)";

},index*120);

});

}

/*==================================================
PART 4 INIT
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

setTimeout(()=>{

loadGitHubStats();

analyzeResume();

calculatePortfolioScore();

technologyGrowth();

achievementScore();

portfolioMetrics();

recruiterReport();

animateWidgets();

},1200);

});
/*==================================================
PART 5
FINAL INITIALIZATION & OPTIMIZATION
==================================================*/

"use strict";

/*==================================================
AI CAREER RECOMMENDATIONS
==================================================*/

function generateCareerRecommendations(){

const container=document.getElementById("careerRecommendations");

if(!container) return;

const recommendations=[];

if(dashboard.skillScore<90){

recommendations.push({

icon:"💻",

title:"Improve Technical Skills",

description:"Continue mastering Spring Boot, React.js and advanced Java concepts."

});

}

if(projectsData.statistics.totalProjects<6){

recommendations.push({

icon:"🚀",

title:"Build More Projects",

description:"Create cloud-based, AI-powered and scalable enterprise applications."

});

}

if(certificationData.statistics.totalCertificates<3){

recommendations.push({

icon:"📜",

title:"Earn More Certifications",

description:"Complete AWS, Azure, Docker and Kubernetes certifications."

});

}

recommendations.push({

icon:"🌐",

title:"Open Source",

description:"Contribute to open-source projects on GitHub."

});

recommendations.push({

icon:"🧠",

title:"System Design",

description:"Practice Low-Level Design and High-Level Design regularly."

});

recommendations.push({

icon:"📈",

title:"Coding Practice",

description:"Solve DSA questions consistently on LeetCode."

});

container.innerHTML="";

recommendations.forEach(item=>{

container.innerHTML+=`

<div class="recommendation-card">

<div class="recommendation-icon">

${item.icon}

</div>

<div>

<h3>${item.title}</h3>

<p>${item.description}</p>

</div>

</div>

`;

});

}

/*==================================================
LIVE DASHBOARD UPDATE
==================================================*/

function liveDashboard(){

setInterval(()=>{

const now=new Date();

const time=document.getElementById("lastUpdated");

if(time){

time.textContent=

"Last Updated : "+

now.toLocaleTimeString();

}

},1000);

}

/*==================================================
THEME SUPPORT
==================================================*/

function syncDashboardTheme(){

const body=document.body;

const cards=document.querySelectorAll(

".dashboard-card,.analytics-card,.metric-card"

);

const applyTheme=()=>{

cards.forEach(card=>{

if(body.classList.contains("dark")){

card.classList.add("dark-card");

}else{

card.classList.remove("dark-card");

}

});

};

applyTheme();

const observer=new MutationObserver(applyTheme);

observer.observe(body,{

attributes:true,

attributeFilter:["class"]

});

}

/*==================================================
RESPONSIVE
==================================================*/

function mobileDashboard(){

if(window.innerWidth<768){

document.querySelectorAll(".chart-container")

.forEach(chart=>{

chart.style.overflowX="auto";

});

}

}

window.addEventListener(

"resize",

mobileDashboard

);

/*==================================================
PERFORMANCE
==================================================*/

function optimizeDashboard(){

let ticking=false;

window.addEventListener("scroll",()=>{

if(!ticking){

requestAnimationFrame(()=>{

document.body.classList.toggle(

"dashboard-scrolled",

window.scrollY>100

);

ticking=false;

});

ticking=true;

}

});

}

/*==================================================
LOADING ANIMATION
==================================================*/

function dashboardLoader(){

const loader=document.getElementById("dashboardLoader");

if(!loader) return;

loader.classList.add("show");

setTimeout(()=>{

loader.classList.remove("show");

},1200);

}

/*==================================================
SUMMARY
==================================================*/

function dashboardSummary(){

const summary=document.getElementById("dashboardSummary");

if(!summary) return;

summary.innerHTML=`

<div class="summary-card">

<h2>${dashboard.careerScore}%</h2>

<p>Overall Career Readiness</p>

</div>

<div class="summary-card">

<h2>${projectsData.statistics.totalProjects}</h2>

<p>Completed Projects</p>

</div>

<div class="summary-card">

<h2>${skillsData.statistics.totalSkills}</h2>

<p>Technical Skills</p>

</div>

<div class="summary-card">

<h2>${certificationData.statistics.totalCertificates}</h2>

<p>Professional Certificates</p>

</div>

`;

}

/*==================================================
EXPORT
==================================================*/

window.AIDashboard={

dashboard,

refresh:initializeDashboard,

recommendations:generateCareerRecommendations,

careerScore:()=>dashboard.careerScore

};

/*==================================================
FINAL INITIALIZATION
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

setTimeout(()=>{

dashboardLoader();

dashboardSummary();

generateCareerRecommendations();

syncDashboardTheme();

mobileDashboard();

optimizeDashboard();

liveDashboard();

console.log(

"%cAI Dashboard Loaded Successfully",

"color:#2563EB;font-size:16px;font-weight:bold"

);

},1500);

});

/*==================================================
END OF AI-DASHBOARD.JS
==================================================*/