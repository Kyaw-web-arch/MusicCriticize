let darkMode = localStorage.getItem("darkMode");
const themeSwitch = document.getElementById("theme-switch");

function enableDarkmode () {
    document.body.classList.add("darkMode");
    localStorage.setItem("darkMode", "active");
};

function disableDarkmode () {
    document.body.classList.remove("darkMode");
    localStorage.setItem("darkMode", null);
};

if(darkMode === "active") enableDarkmode ()

themeSwitch.addEventListener("click", () => {
    darkMode = localStorage.getItem("darkMode");
    darkMode !== "active" ? enableDarkmode () : disableDarkmode ();
});
//This will make Dark Mode persist across pages. This goes for the other pages as well (as long as they have the same lines of code)//

const submit = document.getElementById("submit");

submit.addEventListener("click", () => {
    alert("Thank you for your time");
});