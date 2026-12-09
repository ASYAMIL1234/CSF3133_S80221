/* ===== 5. Progress bar: +25% for each filled field ===== */
const fields = document.querySelectorAll("#joinForm input, #joinForm select");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// Count filled fields and update the bar, percentage and message
function updateProgress() {
    let filled = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {   // trim() so spaces only don't count
            filled++;
        }
    });

    const percent = filled * 25;            // 4 fields x 25% = 100%
    bar.style.width = percent + "%";
    percentText.textContent = percent + "%";

    if (percent === 100) {
        message.textContent = "Ready to submit!";
    } else {
        message.textContent = "";
    }
}

// Recheck whenever a field changes: "input" for typing, "change" for the select
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

/* ===== Form submit: show a thank-you message instead of reloading ===== */
document.getElementById("joinForm").addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading
    message.textContent = "Thank you for joining KampusFit!";
    this.reset();             // clear the form
    bar.style.width = "0%";
    percentText.textContent = "0%";
});