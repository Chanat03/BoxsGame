window.onload = pageLoad;

function pageLoad() {
    var startButton = document.getElementById("start");
    startButton.onclick = startGame;
}

function startGame() {
    alert("Ready");
    clearScreen(); // ล้างหน้าจอก่อนเริ่มใหม่
    addBox();
    timeStart();
}

function timeStart() {
    var TIMER_TICK = 1000; // 1 วินาที
    var timer = null;
    var min = 0.5;
    var second = min * 60;
    var x = document.getElementById('clock');


    timer = setInterval(timeCount, TIMER_TICK);

    function timeCount() {
        var allbox = document.querySelectorAll("#layer div");
        x.innerHTML = second + " s";
        second--;


        if (allbox.length == 0 && second > 0) {
            clearInterval(timer);
            x.innerHTML = "You win!";
            clearScreen();
        } else if (second <= 0 && allbox.length > 0) {
            clearInterval(timer);
            x.innerHTML = "Game over!";
            clearScreen();
        }
    }
}

function addBox() {

    var numbox = document.getElementById("numbox").value;
    var gameLayer = document.getElementById("layer");
    var colorDrop = document.getElementById("color").value;


    if (numbox == "" || isNaN(numbox)) {
        alert("Please enter a valid number of boxes!");
        return;
    }

    for (var i = 0; i < numbox; i++) {
        var tempbox = document.createElement("div");
        tempbox.className = "square";
        tempbox.id = "box" + i;
        tempbox.style.backgroundColor = colorDrop;
        tempbox.style.left = Math.random() * (500 - 50) + "px";
        tempbox.style.top = Math.random() * (500 - 50) + "px";

        // เพิ่ม element เข้า layer
        gameLayer.appendChild(tempbox);
        bindBox(tempbox);
    }
}

function bindBox(box) {
    // เมื่อกดที่กล่อง → ลบกล่องออก
    box.onclick = function() {
        box.parentNode.removeChild(box);
    }
}

function clearScreen() {
    // ลบกล่องทั้งหมดออกจาก layer
    var allbox = document.querySelectorAll("#layer div");
    for (var i = 0; i < allbox.length; i++) {
        allbox[i].parentNode.removeChild(allbox[i]);
    }
}