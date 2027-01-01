let currentTime = document.getElementById("currentTime");
let currentDate = document.getElementById("currentDate");

function update() {
    const date = new Date();
    const hour = date.getHours().toString().padStart(2, "0");
    const min = date.getMinutes().toString().padStart(2, "0");
    const sec = date.getSeconds().toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");;
    const mon = (date.getMonth() + 1).toString().padStart(2, "0");;
    const year = date.getFullYear();

    currentTime.innerHTML = `${hour}:${min}:${sec}`;
    currentDate.innerHTML = `${day}-${mon}-${year}`;
}

update();
setInterval(update);