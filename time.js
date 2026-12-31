let currentTime = document.getElementById("currentTime");
let currentDate = document.getElementById("currentDate");

function update() {
    const date = new Date();
    const hour = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
    const min = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
    const sec = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
    const day = date.getDate();
    const mon = date.getMonth() + 1;
    const year = date.getFullYear();

    currentTime.innerHTML = `${hour}:${min}:${sec}`;
    currentDate.innerHTML = `${day}-${mon}-${year}`;
}

update();
setInterval(update);