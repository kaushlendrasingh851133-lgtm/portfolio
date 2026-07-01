/*==================================================
PORTFOLIO DATA LOADER
Version 4.0
==================================================*/

"use strict";

/*==================================================
CONFIGURATION
==================================================*/

const Loader = {

    cache: new Map(),

    loading: new Map(),

    files: {

        resume: "assets/data/resume-data.json",

        projects: "assets/data/projects.json",

        skills: "assets/data/skills.json",

        experience: "assets/data/experience.json",

        certifications: "assets/data/certifications.json",

        training: "assets/data/chatbot-training.json",

        intents: "assets/data/intents.json"

    }

};

/*==================================================
FETCH JSON
==================================================*/

Loader.load = async function(name){

    if(this.cache.has(name)){

        return this.cache.get(name);

    }

    if(this.loading.has(name)){

        return this.loading.get(name);

    }

    const file=this.files[name];

    if(!file){

        throw new Error(`Unknown dataset: ${name}`);

    }

    const promise=fetch(file)

        .then(response=>{

            if(!response.ok){

                throw new Error(

                    `${file} (${response.status})`

                );

            }

            return response.json();

        })

        .then(data=>{

            this.cache.set(name,data);

            this.loading.delete(name);

            return data;

        })

        .catch(error=>{

            this.loading.delete(name);

            throw error;

        });

    this.loading.set(name,promise);

    return promise;

};

/*==================================================
LOAD ALL
==================================================*/

Loader.loadAll = async function(){

    const [

        resume,

        projects,

        skills,

        experience,

        certifications,

        training,

        intents

    ]=await Promise.all([

        this.load("resume"),

        this.load("projects"),

        this.load("skills"),

        this.load("experience"),

        this.load("certifications"),

        this.load("training"),

        this.load("intents")

    ]);

    return{

        resume,

        projects,

        skills,

        experience,

        certifications,

        training,

        intents

    };

};

/*==================================================
GET FROM CACHE
==================================================*/

Loader.get=function(name){

    return this.cache.get(name);

};

/*==================================================
HAS CACHE
==================================================*/

Loader.has=function(name){

    return this.cache.has(name);

};

/*==================================================
CLEAR CACHE
==================================================*/

Loader.clear=function(){

    this.cache.clear();

    this.loading.clear();

};

/*==================================================
RELOAD
==================================================*/

Loader.reload=async function(name){

    this.cache.delete(name);

    return this.load(name);

};

/*==================================================
PRELOAD
==================================================*/

Loader.preload=async function(){

    try{

        await this.loadAll();

        console.log(

            "%cPortfolio Data Loaded",

            "color:#00C853;font-weight:bold"

        );

    }

    catch(error){

        console.error(

            "Loader Error:",

            error

        );

    }

};

/*==================================================
EVENT SYSTEM
==================================================*/

Loader.events={};

Loader.on=function(event,callback){

    if(!this.events[event]){

        this.events[event]=[];

    }

    this.events[event].push(callback);

};

Loader.emit=function(event,data){

    if(!this.events[event]) return;

    this.events[event].forEach(callback=>{

        callback(data);

    });

};

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener(

    "DOMContentLoaded",

    async()=>{

        await Loader.preload();

        Loader.emit("ready",Loader);

    }

);

/*==================================================
GLOBAL
==================================================*/

window.Loader=Loader;