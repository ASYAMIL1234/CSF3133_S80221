/* ===== Slideshow: shows one slide every 3 seconds ===== */
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");   // Fix: "slide"
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";                    // hide all slides
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }      // loop back to first
    slides[slideIndex - 1].style.display = "block";          // Fix: index starts at 0
    setTimeout(showSlides, 3000);                            // Fix: pass function, don't call it
}
showSlides();

/* ===== Progress bar: Join adds 10%, Reset sets back to 0 ===== */
let progress = 0;
const joinBtn = document.getElementById("join");              // Fix: lowercase id
const resetBtn = document.getElementById("reset");

// Update the bar, percentage text and full message
function updateProgress() {
    document.getElementById("bar").style.width = progress + "%";   // Fix: add unit
    document.getElementById("percent").textContent = progress + "%";

    if (progress >= 100) {
        document.getElementById("message").textContent = "Registration full!";
        joinBtn.disabled = true;                              // stop more joins
    } else {
        document.getElementById("message").textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {                                     // Fix: < instead of <=
        progress += 10;
        updateProgress();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ===== FAQ: each question opens and closes independently ===== */
const buttons = document.querySelectorAll(".collapsible");    // Fix: class selector

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;                // the answer right after the button
        if (panel.style.display === "block") {                // Fix: === compares
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});