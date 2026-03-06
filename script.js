// Navbar shadow on scroll

window.addEventListener("scroll", function(){

let nav = document.querySelector("nav");

if(window.scrollY > 50){
nav.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.5)";
}else{
nav.style.boxShadow = "none";
}

});



// Simple reveal animation

const elements = document.querySelectorAll(".card, .project, .skill, .cert, .edu");

window.addEventListener("scroll", () => {

elements.forEach(el => {

const position = el.getBoundingClientRect().top;
const screen = window.innerHeight;

if(position < screen - 100){

el.style.opacity = "1";
el.style.transform = "translateY(0)";

}

});

});



// Initial state

elements.forEach(el => {
el.style.opacity = "0";
el.style.transform = "translateY(40px)";
el.style.transition = "0.6s";
});