const board = document.getElementById("board");
const context = board.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");

let isDrawing = false;

board.addEventListener("pointerdown", () => {isDrawing = true});
board.addEventListener("pointerup", () => {
    isDrawing = false;
    context.beginPath();
});
board.addEventListener("pointerout", () => {isDrawing = false});
board.addEventListener("pointermove", draw);
board.style.touchAction = "none";

function draw(event) {
    if (!isDrawing) return;

    context.lineWidth = brushSize.value;
    context.lineCap = "round";
    context.strokeStyle = colorPicker.value;

    context.lineTo(event.offsetX, event.offsetY);
    context.stroke();
    context.beginPath();
    context.moveTo(event.offsetX, event.offsetY);
}