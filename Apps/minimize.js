let topBar = document.getElementById("topBar");
let minimizeCount = 0;

function minimizeApp(name, type) {
    let currentApp;
    
    if (type === "id")
        currentApp = document.getElementById(name);
    else if (type === "class")
        currentApp = document.querySelector("." + name);

    currentApp.style.display = "none";
    topBar.style.display = "none";
}

function clickApp() {
    minimizeCount++;
    topBar.style.display = minimizeCount % 2 === 0 ? "none" : "flex";
}