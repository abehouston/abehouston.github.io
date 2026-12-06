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

let numberRow = document.querySelector(".formation");
let rowX = 0;
let rowY = 0;
let directionX = 1;
let directionY = 1;

setInterval(moveNumbers, 30);

function moveNumbers() {
//desktop
    rowLimit = 40;
    rowLimitY = 30;
    let stepX = 2;
    let stepY = 1;
//for mobile
    if(window.innerWidth < 700){
    rowLimit = 8;
    rowLimitY = 15;
    stepX = 0.6;
    stepY = 0.7;
    }

    //side to side
    rowX = rowX + (stepX * directionX);

    if (rowX > rowLimit) {
        directionX = -1;
    }

    if (rowX < -rowLimit) {
        directionX = 1;
    }

    //up and down
    rowY = rowY + (stepY * directionY);
    if(rowY > rowLimitY){
        directionY = -1;
    }

    if(rowY < -rowLimitY){
        directionY = 1;
    }

    numberRow.style.left = rowX + "px";
    numberRow.style.top = rowY + "px";
}

//Bullet Movement/Shooting Mechanism

let bullet = document.querySelector(".bullet");
let bulletX = 0;
let bulletY = 0;
let bulletShot = false;
let bulletLimit = 640;

setInterval(moveBullet, 10);

function shootBullet(){
    if(bulletShot == false){
    if(window.innerWidth < 700){
    bulletLimit = 460;
    }
    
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
    
    checkHit();
    }
} 

//Bullet Collision - Numbers Disapearing

let targets = document.querySelectorAll(".number, .backspace");

function checkHit(){
    let bulletBox = bullet.getBoundingClientRect();

    for(let target of targets){
        let targetbox = target.getBoundingClientRect();

        let touching = bulletBox.left < targetbox.right &&
                       bulletBox.right > targetbox.left &&
                       bulletBox.top < targetbox.bottom &&
                       bulletBox.bottom > targetbox.top;
    
        if(touching && bulletShot == true && target.style.visibility != "hidden"){
            target.style.visibility = "hidden";
            bulletShot = false;
            bullet.style.display = "none";
        }
    }
}

//Mobile Buttons

let gameScreen = document.querySelector(".screen");
let leftButton = document.querySelector(".left-button");
let rightButton = document.querySelector(".right-button");
let moveDirection = "none";

//left
leftButton.addEventListener("touchstart", function(event){
    event.preventDefault();
    moveDirection = "left";
});

leftButton.addEventListener("touchend", function(){
    moveDirection = "none";
});

//right
rightButton.addEventListener("touchstart", function(event){
    event.preventDefault();
    moveDirection = "right";
});

rightButton.addEventListener("touchend", function(){
    moveDirection = "none";
});

setInterval(moveShipMobile, 20);
    function moveShipMobile(){
        let limit = Math.min(window.innerWidth, 960) / 2 - 60;
        
        if(moveDirection == "left"){
            shipX =shipX - 5;
        }
        else if(moveDirection == "right"){
            shipX = shipX + 5;
        }

        if (shipX < -limit){
            shipX = -limit;
        }
        if (shipX > limit){
            shipX = limit;
        }
        
    ship.style.left = shipX +"px";
    }

    //shooting tap for mobile
    gameScreen.addEventListener("click", function(){
        if(window.innerWidth < 700){
            shootBullet();
        }
    });