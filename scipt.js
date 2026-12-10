let index = 0;

let slides = document.querySelectorAll(".bg .slide");
let dots = document.querySelectorAll("#dots i");
let skills = document.querySelectorAll(".skill");
let prev = document.getElementById("prev");
let next = document.getElementById("next");


// shows the current background, dot and matching skill card
function showSlide() {

    slides.forEach(function(s, i) {
        s.classList.toggle("active", i === index);
    });

    dots.forEach(function(dot, i) {
        dot.classList.toggle("on", i === index);
    });

    skills.forEach(function(skill, i) {
        skill.classList.toggle("current", i === index);
    });
}


next.addEventListener("click", function() {

    index++;

    if (index >= slides.length) {
        index = 0;
    }

    showSlide();
});

prev.addEventListener("click", function() {

    index--;

    if (index < 0) {
        index = slides.length - 1;
    }

    showSlide();
});


// clicking a dot jumps to that background
dots.forEach(function(dot, i) {
    dot.style.cursor = "pointer";
    dot.addEventListener("click", function() {
        index = i;
        showSlide();
    });
});


// clicking a skill changes the background to that skill
skills.forEach(function(skill, i) {
    skill.addEventListener("click", function() {
        index = i;
        showSlide();
        document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    });
});
