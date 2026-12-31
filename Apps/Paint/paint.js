const board = document.getElementById("board");
const context = board.getContext("2d");
let isDrawing = false;

board.addEventListener("mousedown", () => {isDrawing = true});
board.addEventListener("mouseup", () => {
    isDrawing = false;
    context.beginPath();
});
board.addEventListener("mousemove", draw);

function draw(event) {
    if (!isDrawing) return;
    context.lineWidth = 5;
    context.lineCap = "round";
    context.strokeStyle = "#000000";

    context.lineTo(event.offsetX, event.offsetY);
    context.stroke();
    context.beginPath();
    context.moveTo(event.offsetX, event.offsetY);
}