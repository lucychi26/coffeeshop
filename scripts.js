
// Select the slides container
const slides = document.querySelector(".slides");

// Select all individual slides
const slideItems = document.querySelectorAll(".slide");

// Select the Previous and Next buttons
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

// Keep track of the current slide
let currentIndex = 0;


// Function to display a slide
function showSlide() {
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}


// NEXT BUTTON
nextBtn.addEventListener("click", function() {

    currentIndex++;

    // Return to the first slide after the last slide
    if (currentIndex >= slideItems.length) {
        currentIndex = 0;
    }

    showSlide();

});


// PREVIOUS BUTTON
prevBtn.addEventListener("click", function() {

    currentIndex--;

    // Go to the last slide if we're on the first slide
    if (currentIndex < 0) {
        currentIndex = slideItems.length - 1;
    }

    showSlide();

});
