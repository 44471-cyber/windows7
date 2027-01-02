let info = document.querySelector(".computer-info");
let count = 0;

function clickIcon() {
    count++;
    info.style.display = count % 2 === 0 ? "none" : "flex";
}