const button = document.getElementById("toggle-btn");
const paragraph = document.getElementById("useless-paragraph");

button.addEventListener("click", function () {
    if (paragraph.style.display === "none") {
        paragraph.style.display = "block";
    } else {
        paragraph.style.display = "none";
    }
});