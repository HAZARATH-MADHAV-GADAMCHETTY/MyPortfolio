/*==========================================
        MOBILE NAVIGATION
==========================================*/

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});

/*==========================================
      CLOSE MENU AFTER CLICKING LINK
==========================================*/

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

/*==========================================
        STICKY NAVBAR
==========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*==========================================
        ACTIVE NAVIGATION LINK
==========================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

}); 
/*==========================================
        SMOOTH SCROLLING
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*==========================================
        TYPING EFFECT
==========================================*/

const typingElement = document.getElementById("typing-text");

const words = [

    "Full Stack Developer",

    "Java Developer",

    "React Developer",

    "MERN Stack Developer"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!isDeleting){

        typingElement.textContent = currentWord.substring(0, charIndex + 1);

        charIndex++;

        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }else{

        typingElement.textContent = currentWord.substring(0, charIndex - 1);

        charIndex--;

        if(charIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 70 : 120);

}

typeEffect();


/*==========================================
        SCROLL TO TOP BUTTON
==========================================*/

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollBtn.style.display = "block";

    }else{

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*==========================================
        SCROLL REVEAL
==========================================*/

const revealElements = document.querySelectorAll(

".about, #skills, #education, #experience, #projects, #certificates, #contact"

);

function reveal(){

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < trigger){

            section.classList.add("show-section");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();   
/*==========================================
        PROJECT CARD HOVER EFFECT
==========================================*/

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});


/*==========================================
        CERTIFICATE LIGHTBOX
==========================================*/

const certificateImages = document.querySelectorAll(".certificate-grid img");

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.innerHTML = `
    <span id="close-lightbox">&times;</span>
    <img id="lightbox-img" src="" alt="Certificate">
`;

document.body.appendChild(lightbox);

const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.getElementById("close-lightbox");

certificateImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = image.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});


/*==========================================
        ESC KEY CLOSE LIGHTBOX
==========================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        lightbox.style.display="none";

    }

});


/*==========================================
        CONTACT FORM VALIDATION
==========================================*/

const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim()===""){

            valid = false;

            input.style.borderColor = "red";

        }else{

            input.style.borderColor = "#2563eb";

        }

    });

    if(valid){

        alert("Thank you! Your message has been submitted.");

        form.reset();

    }else{

        alert("Please fill in all fields.");

    }

});


/*==========================================
        CURRENT YEAR IN FOOTER
==========================================*/

const footerYear = document.getElementById("year");

if(footerYear){

    footerYear.textContent = new Date().getFullYear();

}


/*==========================================
        PREVENT IMAGE DRAGGING
==========================================*/

document.querySelectorAll("img").forEach(img=>{

    img.draggable = false;

});


/*==========================================
        PAGE LOADED
==========================================*/

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});w