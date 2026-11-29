const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        if (themeLabel) {
            themeLabel.textContent = isLight ? "Dark" : "Light";
        }

        if (themeIcon) {
            themeIcon.classList.toggle("fa-moon", isLight);
            themeIcon.classList.toggle("fa-sun", !isLight);
        }
    });
}