//Ship movement
const ship= document.querySelector('.ship');

let shipX = 0;
const speed = 20;

document.addEventListener('keydown', function(event) {
    const screenWidth = Math.min(window.innerWidth, 960);
    const limit = screenWidth / 2 - 60; // 60 is half the width of the ship

    if (event.key === 'ArrowLeft') {
        shipX = shipX - speed;
    }

    if (event.key === 'ArrowRight') {
        shipX = shipX + speed;
    }

    if (shipX < -limit){
        shipX = -limit;
    }

    if (shipX > limit){
        shipX = limit;
    }

    ship.style.left = shipX + "px";
});

//Number Movement
let numberRow = document.querySelector(".number-row");
let rowX = 0;
let rowSpeed = 2;
let rowLimit = 150;

//for mobile
if(window.innerWidth<700){
rowLimit = 40;
}

setInterval(moveNumbers, 30);

function moveNumbers() {
    rowX = rowX + rowSpeed;

    if (rowX > rowLimit) {
        rowSpeed = -2;
    }

    if (rowX < -rowLimit) {
        rowSpeed = 2;
    }
    numberRow.style.left = rowX + "px";
}