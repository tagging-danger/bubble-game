let timer = 60;
let score = 0;
var randomNum = 0;

makeBubbles = function () {
    let clutter = "";

    for (let i = 1; i <= 336; i++) {
        let randomNum = Math.floor(Math.random() * 10);
        clutter += `<div class="bubble">${randomNum}</div>`; 
    }
    document.querySelector("#pbtm").innerHTML = clutter;
}

function runtimer() {
    var timerint = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelectorAll(".box")[1].textContent = timer;
        } else {
            clearInterval(timerint);
            alert("Time's up!");
            document.querySelector("#pbtm").innerHTML="Game Over";
        }
    }, 1000);
}

function getNewHit(){
    randomNum = Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent =randomNum;
}

function increaseScore(){
    score += 10;
    document.querySelector("#scoreval").textContent=score;
}

document.querySelector("#pbtm").addEventListener("click", function (details){
    // alert("evnt lstnr listning");
    var clickedNuM = Number(details.target.textContent);
    if(clickedNuM === randomNum){
        increaseScore();
        makeBubbles();
        getNewHit();
    }
})

makeBubbles();
runtimer();
getNewHit();