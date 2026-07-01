/*==================================================
PROJECT FILTER SYSTEM
Version 3.0
==================================================*/

"use strict";

/*==================================================
GLOBAL VARIABLES
==================================================*/

let allProjects = [];
let currentFilter = "All";
let currentSearch = "";

/*==================================================
DOM
==================================================*/

const projectGrid = document.getElementById("projectGrid");
const filterContainer = document.getElementById("projectFilters");
const searchInput = document.getElementById("projectSearch");
const resultCounter = document.getElementById("projectCount");

/*==================================================
LOAD PROJECTS
==================================================*/

async function loadProjects() {

    try {

        const response = await fetch("assets/data/projects.json");

        const data = await response.json();

        allProjects = data.projects || [];

        createFilterButtons(data.filters || []);

        renderProjects(allProjects);

    } catch (err) {

        console.error(err);

    }

}

/*==================================================
CREATE FILTER BUTTONS
==================================================*/

function createFilterButtons(filters) {

    if (!filterContainer) return;

    filterContainer.innerHTML = "";

    filters.forEach(filter => {

        const button = document.createElement("button");

        button.className = "filter-btn";

        if (filter === "All") {

            button.classList.add("active");

        }

        button.textContent = filter;

        button.dataset.filter = filter;

        button.onclick = () => {

            document
                .querySelectorAll(".filter-btn")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            currentFilter = filter;

            applyFilters();

        };

        filterContainer.appendChild(button);

    });

}

/*==================================================
SEARCH
==================================================*/

searchInput?.addEventListener("input", e => {

    currentSearch = e.target.value.toLowerCase();

    applyFilters();

});

/*==================================================
FILTER LOGIC
==================================================*/

function applyFilters() {

    let filtered = [...allProjects];

    /* Category */

    if (currentFilter !== "All") {

        filtered = filtered.filter(project => {

            if (
                project.category.toLowerCase() ===
                currentFilter.toLowerCase()
            ) return true;

            return project.technologies.some(tech =>
                tech.toLowerCase() === currentFilter.toLowerCase()
            );

        });

    }

    /* Search */

    if (currentSearch) {

        filtered = filtered.filter(project => {

            const text = JSON.stringify(project).toLowerCase();

            return text.includes(currentSearch);

        });

    }

    renderProjects(filtered);

}

/*==================================================
PROJECT CARD
==================================================*/

function createCard(project) {

    return `

<div class="project-card filter-item">

<div class="project-image">

<img src="${project.image}" alt="${project.title}">

</div>

<div class="project-content">

<h3>${project.title}</h3>

<p>${project.description}</p>

<div class="project-tags">

${project.technologies
.map(tag => `<span>${tag}</span>`)
.join("")}

</div>

<div class="project-buttons">

${
project.github
? `<a href="${project.github}" target="_blank" class="btn">GitHub</a>`
: ""
}

${
project.liveDemo
? `<a href="${project.liveDemo}" target="_blank" class="btn btn-primary">Live</a>`
: ""
}

</div>

</div>

</div>

`;

}

/*==================================================
RENDER
==================================================*/

function renderProjects(projects) {

    if (!projectGrid) return;

    projectGrid.style.opacity = "0";

    setTimeout(() => {

        projectGrid.innerHTML = "";

        if (projects.length === 0) {

            projectGrid.innerHTML = `

<div class="no-projects">

<h2>No Projects Found</h2>

<p>Try another filter.</p>

</div>

`;

        } else {

            projects.forEach(project => {

                projectGrid.innerHTML += createCard(project);

            });

        }

        updateCounter(projects.length);

        animateProjects();

        projectGrid.style.opacity = "1";

    }, 200);

}

/*==================================================
COUNTER
==================================================*/

function updateCounter(count) {

    if (!resultCounter) return;

    resultCounter.textContent =
        `${count} Project${count !== 1 ? "s" : ""}`;

}

/*==================================================
ANIMATION
==================================================*/

function animateProjects() {

    document
        .querySelectorAll(".project-card")
        .forEach((card, index) => {

            card.style.opacity = "0";

            card.style.transform = "translateY(40px)";

            setTimeout(() => {

                card.style.transition =
                    "all .5s ease";

                card.style.opacity = "1";

                card.style.transform =
                    "translateY(0)";

            }, index * 80);

        });

}

/*==================================================
URL HASH FILTER
==================================================*/

function applyHashFilter() {

    const hash = location.hash.replace("#", "");

    if (!hash) return;

    const button = document.querySelector(

        `[data-filter="${hash}"]`

    );

    if (button) {

        button.click();

    }

}

/*==================================================
RESET
==================================================*/

function resetFilters() {

    currentFilter = "All";

    currentSearch = "";

    if (searchInput) {

        searchInput.value = "";

    }

    document
        .querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

    const first = document.querySelector(".filter-btn");

    first?.classList.add("active");

    renderProjects(allProjects);

}

/*==================================================
PUBLIC API
==================================================*/

window.ProjectFilter = {

    reset: resetFilters,

    filter: applyFilters,

    render: renderProjects

};

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        loadProjects();

        setTimeout(

            applyHashFilter,

            300

        );

    }

);