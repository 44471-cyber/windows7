let topBar = document.getElementById("topBar");
let isMinimized = false;

function minimizeApp(name, type) {
    let currentApp;
    
    if (type === "id")
        currentApp = document.querySelector("#" + name);
    else if (type === "class")
        currentApp = document.querySelector("." + name);

    if (!currentApp) return;

    currentApp.style.display = "none";
    topBar.style.display = "none";

    isMinimized = true;
}

function clickApp(name, type) {
    let current = document.querySelector((type === "id" ? "#" : ".") + name);
    
    if (!isMinimized)
        minimizeApp(name, type);
    else {
        current.style.display = "flex";
        topBar.style.display = "flex";
        isMinimized = false;
    }
}