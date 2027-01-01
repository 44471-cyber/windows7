let topBar = document.getElementById("topBar");
let activeApp = document.getElementById("currentApp");
let isMinimized = false;

function minimizeApp(name, type) {
    let currentApp;
    
    if (type === "id")
        currentApp = document.querySelector("#" + name);
    else if (type === "class")
        currentApp = document.querySelector("." + name);

    if (!currentApp) return;

    currentApp.style.display = "none";
    activeApp.style.border = "none";
    activeApp.style.borderRadius = "0";
    activeApp.style.background = "none";
    topBar.style.display = "none";

    isMinimized = true;
}

function clickApp(name, type) {
    let current = document.querySelector((type === "id" ? "#" : ".") + name);
    
    if (!isMinimized)
        minimizeApp(name, type);
    else {
        current.style.display = "flex";
        activeApp.style.border = "1px solid rgb(55, 55, 55)";
        activeApp.style.borderRadius = "3px";
        activeApp.style.background = "linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.1))";
        topBar.style.display = "flex";
        isMinimized = false;
    }
}