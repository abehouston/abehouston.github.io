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

    if (event.key === ' ') {
        event.preventDefault(); //no scroll
        shootBullet();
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

//Bullet Movement/Shooting Mechanism

let bullet = document.querySelector(".bullet");
let bulletX = 0;
let bulletY = 0;
let bulletShot = false;
let bulletLimit = 640;

//mobile
if(window.innerWidth < 700){
    bulletLimit = 480;
}

setInterval(moveBullet, 20);

function shootBullet(){
    if(bulletShot == false){
        bulletShot = true;
        bulletX = shipX;
        bulletY = 160;
        bullet.style.marginLeft = (bulletX - 2) + "px"; //shifts bullet away from center
        bullet.style.bottom = bulletY + "px";
        bullet.style.display = "block";
    }
}

function moveBullet(){
    if(bulletShot == true){
        bulletY = bulletY + 10;

        if(bulletY > bulletLimit){
            bulletShot = false;
            bullet.style.display = "none";
    }
    bullet.style.bottom = bulletY +"px";
    }
}