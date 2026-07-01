/*==================================================
CUSTOM CURSOR
Version 2.0
==================================================*/

"use strict";

/*==================================================
DISABLE ON MOBILE
==================================================*/

if (
    window.matchMedia("(pointer: coarse)").matches ||
    window.innerWidth < 992
) {
    document.body.classList.add("disable-custom-cursor");
} else {
    initializeCursor();
}

/*==================================================
INITIALIZE
==================================================*/

function initializeCursor() {

    const cursor = document.createElement("div");
    cursor.className = "cursor";

    const follower = document.createElement("div");
    follower.className = "cursor-follower";

    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let followerX = mouseX;
    let followerY = mouseY;

    let visible = false;

    /*========================================*/

    document.addEventListener("mousemove", e => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.transform =
            `translate(${mouseX}px, ${mouseY}px)`;

        if (!visible) {

            visible = true;

            cursor.classList.add("visible");
            follower.classList.add("visible");

        }

    });

    /*========================================*/

    function animateFollower() {

        followerX += (mouseX - followerX) * 0.18;
        followerY += (mouseY - followerY) * 0.18;

        follower.style.transform =
            `translate(${followerX}px, ${followerY}px)`;

        requestAnimationFrame(animateFollower);

    }

    animateFollower();

    /*========================================*/

    document.addEventListener("mousedown", () => {

        cursor.classList.add("click");
        follower.classList.add("click");

    });

    document.addEventListener("mouseup", () => {

        cursor.classList.remove("click");
        follower.classList.remove("click");

    });

    /*========================================*/

    const hoverElements = document.querySelectorAll(
        "a,button,.btn,.card,.project-card,.skill-card,.nav-link,input,textarea,.social-link,.timeline-item"
    );

    hoverElements.forEach(el => {

        el.addEventListener("mouseenter", () => {

            cursor.classList.add("hover");
            follower.classList.add("hover");

        });

        el.addEventListener("mouseleave", () => {

            cursor.classList.remove("hover");
            follower.classList.remove("hover");

        });

    });

    /*========================================*/

    document.addEventListener("mouseleave", () => {

        cursor.classList.remove("visible");
        follower.classList.remove("visible");

    });

    document.addEventListener("mouseenter", () => {

        cursor.classList.add("visible");
        follower.classList.add("visible");

    });

    /*========================================*/

    document.addEventListener("dragstart", () => {

        cursor.classList.add("drag");

    });

    document.addEventListener("dragend", () => {

        cursor.classList.remove("drag");

    });

    /*========================================*/

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            cursor.style.opacity = "0";
            follower.style.opacity = "0";

        } else {

            cursor.style.opacity = "1";
            follower.style.opacity = "1";

        }

    });

    /*========================================*/

    window.addEventListener("scroll", () => {

        follower.classList.add("scroll");

        clearTimeout(window.cursorScrollTimer);

        window.cursorScrollTimer = setTimeout(() => {

            follower.classList.remove("scroll");

        }, 150);

    });

}