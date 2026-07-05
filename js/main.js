/*==========================================================
 AKTSMART TECHNOLOGIES
 MAIN.JS V2.0
 PART 1
==========================================================*/

"use strict";

/*==========================================================
 DOM READY
==========================================================*/

document.addEventListener("DOMContentLoaded", function () {

    navbarScroll();

    smoothScroll();

    backToTop();

    activeNavigation();

    revealAnimation();

});


/*==========================================================
 STICKY NAVBAR
==========================================================*/

function navbarScroll() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    window.addEventListener("scroll", function () {

        if (window.scrollY > 80) {

            navbar.style.background = "#08111f";

            navbar.style.padding = "12px 0";

            navbar.style.boxShadow = "0 12px 30px rgba(0,0,0,.25)";

        }

        else {

            navbar.style.background = "#111827";

            navbar.style.padding = "18px 0";

            navbar.style.boxShadow = "none";

        }

    });

}


/*==========================================================
 SMOOTH SCROLL
==========================================================*/

function smoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                window.scrollTo({

                    top: target.offsetTop - 80,

                    behavior: "smooth"

                });

            }

        });

    });

}


/*==========================================================
 ACTIVE MENU
==========================================================*/

function activeNavigation() {

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".navbar .nav-link");

    window.addEventListener("scroll", function () {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

}


/*==========================================================
 BACK TO TOP
==========================================================*/

function backToTop() {

    const button = document.querySelector(".back-to-top");

    if (!button) return;

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            button.classList.add("show");

        }

        else {

            button.classList.remove("show");

        }

    });

    button.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/*==========================================================
 SCROLL REVEAL
==========================================================*/

function revealAnimation() {

    const elements = document.querySelectorAll(".fade-up");

    if (elements.length === 0) return;

    function reveal() {

        elements.forEach(el => {

            const top = el.getBoundingClientRect().top;

            const visible = window.innerHeight - 100;

            if (top < visible) {

                el.classList.add("show");

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);

}


/*==========================================================
 HERO BUTTON EFFECT
==========================================================*/

document.querySelectorAll(".hero-buttons .btn").forEach(button => {

    button.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-5px)";

    });

    button.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0px)";

    });

});


/*==========================================================
 SIMPLE PARALLAX
==========================================================*/

const hero = document.querySelector(".hero");

if (hero) {

    window.addEventListener("scroll", function () {

        let y = window.pageYOffset;

        hero.style.backgroundPosition = "center " + (y * 0.30) + "px";

    });

}


/*==========================================================
 CONSOLE MESSAGE
==========================================================*/

console.log("%cAKTSmart Technologies",
"color:#38a8ff;font-size:22px;font-weight:bold;");

console.log("%cEngineering Smart Experiences",
"color:#999;font-size:14px;");
/*==========================================================
 AKTSMART TECHNOLOGIES
 MAIN.JS V2.0
 PART 2
==========================================================*/


/*==========================================================
 PRELOADER
==========================================================*/

window.addEventListener("load", function () {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    loader.style.opacity = "0";

    setTimeout(function () {

        loader.style.display = "none";

    }, 500);

});


/*==========================================================
 ANIMATED COUNTERS
==========================================================*/

const counterElements = document.querySelectorAll(".stat-box h2");

function runCounters() {

    counterElements.forEach(counter => {

        if (counter.dataset.done) return;

        let text = counter.innerText;

        let target = parseInt(text.replace(/\D/g, ""));

        if (isNaN(target)) return;

        counter.dataset.done = "true";

        let count = 0;

        const speed = target / 120;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.floor(count) + "+";

                requestAnimationFrame(update);

            }

            else {

                counter.innerText = target + "+";

            }

        };

        update();

    });

}

window.addEventListener("scroll", function () {

    const stats = document.querySelector(".stats-section");

    if (!stats) return;

    const top = stats.getBoundingClientRect().top;

    if (top < window.innerHeight - 120) {

        runCounters();

    }

});


/*==========================================================
 PROJECT CARD ANIMATION
==========================================================*/

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-12px)";

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0px)";

    });

});


/*==========================================================
 SOLUTION CARD TILT
==========================================================*/

const cards = document.querySelectorAll(".solution-card");

cards.forEach(card => {

    card.addEventListener("mousemove", function (e) {

        const rect = this.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 8;

        const rotateX = (0.5 - y / rect.height) * 8;

        this.style.transform =
            `perspective(800px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform = "";

    });

});


/*==========================================================
 BRAND LOGO ANIMATION
==========================================================*/

const logos = document.querySelectorAll(".brand-logo");

logos.forEach(function (logo) {

    logo.addEventListener("mouseenter", function () {

        this.style.filter = "grayscale(0%)";

        this.style.opacity = "1";

        this.style.transform = "scale(1.12)";

    });

    logo.addEventListener("mouseleave", function () {

        this.style.filter = "";

        this.style.opacity = "";

        this.style.transform = "";

    });

});


/*==========================================================
 PROCESS BOX ANIMATION
==========================================================*/

const processBoxes = document.querySelectorAll(".process-box");

processBoxes.forEach(box => {

    box.classList.add("fade-up");

});


/*==========================================================
 TESTIMONIAL AUTO HIGHLIGHT
==========================================================*/

const testimonials = document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

if (testimonials.length > 0) {

    setInterval(function () {

        testimonials.forEach(card => {

            card.classList.remove("shadow-blue");

        });

        testimonials[testimonialIndex].classList.add("shadow-blue");

        testimonialIndex++;

        if (testimonialIndex >= testimonials.length) {

            testimonialIndex = 0;

        }

    }, 2500);

}


/*==========================================================
 HERO TEXT FADE
==========================================================*/

const heroContent = document.querySelector(".hero-content");

if (heroContent) {

    heroContent.style.opacity = "0";

    heroContent.style.transform = "translateY(40px)";

    setTimeout(function () {

        heroContent.style.transition = "1s";

        heroContent.style.opacity = "1";

        heroContent.style.transform = "translateY(0px)";

    }, 300);

}


/*==========================================================
 SIMPLE RIPPLE BUTTON EFFECT
==========================================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.position = "absolute";

        ripple.style.width = "12px";

        ripple.style.height = "12px";

        ripple.style.borderRadius = "50%";

        ripple.style.background = "rgba(255,255,255,.5)";

        ripple.style.left = (e.clientX - rect.left) + "px";

        ripple.style.top = (e.clientY - rect.top) + "px";

        ripple.style.transform = "translate(-50%,-50%)";

        ripple.style.animation = "ripple .7s linear";

        ripple.style.pointerEvents = "none";

        this.style.position = "relative";

        this.style.overflow = "hidden";

        this.appendChild(ripple);

        setTimeout(function () {

            ripple.remove();

        }, 700);

    });

});


/*==========================================================
 RIPPLE KEYFRAME
==========================================================*/

const rippleStyle = document.createElement("style");

rippleStyle.innerHTML = `

@keyframes ripple{

0%{

transform:translate(-50%,-50%) scale(1);

opacity:.6;

}

100%{

transform:translate(-50%,-50%) scale(20);

opacity:0;

}

}

`;

document.head.appendChild(rippleStyle);


/*==========================================================
 PERFORMANCE
==========================================================*/

let ticking = false;

window.addEventListener("scroll", function () {

    if (!ticking) {

        window.requestAnimationFrame(function () {

            ticking = false;

        });

        ticking = true;

    }

});


/*==========================================================
 WEBSITE READY
==========================================================*/

console.log("%cWebsite Loaded Successfully",
"color:#00c853;font-size:18px;font-weight:bold;");