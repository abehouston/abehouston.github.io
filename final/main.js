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
let numbers = document.querySelectorAll(".number, .backspace");
let rowX = 0;
let directionX = 1;

//independent number movement height and direction
let numberY=[];
let numberDirection=[];

for (let i = 0; i <numbers.length; i++){
    numberY[i] = getRandomNumber(-30, 30);
    numberDirection[i] = 1;

    if (getRandomNumber(0, 1) == 0){
        numberDirection[i] = -1;
    }
}

setInterval(moveNumbers, 30);

function moveNumbers() {
//desktop
    let rowLimit = 40;
    let rowLimitY = 30;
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

    numberRow.style.left = rowX + "px";

    //number movement on its own (up and down)
    for(let i = 0; i < numbers.length; i++){
        numberY[i] = numberY[i] + stepY * numberDirection[i];

        if(numberY[i] > rowLimitY){
            numberDirection[i] = -1;
        }
        if(numberY[i] < -rowLimitY){
            numberDirection[i] = 1;
        }

         
        if(phoneDigits.length == 10 && numbers[i] != backspaceButton){
            canHit[i] = false;
        if(flyOffset[i] > -400){
                flyOffset[i] = flyOffset[i] - 10;
            }
        }
    
        else if(flyOffset[i] < 0){
            flyOffset[i] = flyOffset[i] + 10;
        if(flyOffset[i] >= 0){
            flyOffset[i] = 0;
            canHit[i] = true;
            }
        }

        numbers[i].style.top = (numberY[i] + flyOffset[i]) + "px";

    }
}

function getRandomNumber(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

//Bullet Movement/Shooting Mechanism

let bullet = document.querySelector(".bullet");
let bulletX = 0;
let bulletY = 0;
let bulletShot = false;
let bulletLimit = 640;

setInterval(moveBullet, 10);

function shootBullet(){
    if(bulletShot == false && gameOver == false){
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
    checkBossHit();
    }
} 

//Bullet Collision - Numbers Disapearing and Inputted into Box

let backspaceButton = document.querySelector(".backspace");
let phoneNumber = document.querySelector(".phone-number");
let phoneDigits = "";

function checkHit(){
    let bulletBox = bullet.getBoundingClientRect();

    for(let i = 0; i < numbers.length; i++){
        let target = numbers[i];
        let targetbox = target.getBoundingClientRect();

        let touching = bulletBox.left < targetbox.right &&
                       bulletBox.right > targetbox.left &&
                       bulletBox.top < targetbox.bottom &&
                       bulletBox.bottom > targetbox.top;
    
        if(touching && bulletShot == true && canHit[i] == true){
            bulletShot = false;
            bullet.style.display = "none";

            if(target == backspaceButton){
                phoneDigits = phoneDigits.substring(0, phoneDigits.length - 1);
            }
            else if(phoneDigits.length < 10){
                phoneDigits = phoneDigits + target.textContent;
            }
            updatePhoneNumber();
            explodeNumber(i);
        }
    }
}

//Phone number input
function updatePhoneNumber(){
    let result = "(___) ___-____";

    for(let i = 0; i < phoneDigits.length; i++){
        result = result.replace("_", phoneDigits.charAt(i));
    }

    phoneNumber.textContent = result;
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

//animating hit sequence and respawn for numbers

let canHit = [];
let flyOffset = [];

for (let i = 0; i < numbers.length; i++){
    canHit[i] = true;
    flyOffset[i] = 0;
}

function explodeNumber(i){
    let target = numbers[i];
    canHit[i] = false;

    target.style.color = "#FF0000"; //flash red

    setTimeout(function(){
        target.style.visibility = "hidden";
        target.style.removeProperty("color");
    }, 200);

    setTimeout(function(){ //2 sec delay for respawn
        flyOffset[i] = -400;
        target.style.top = (numberY[i] + flyOffset[i]) + "px";
        target.style.visibility = "visible";
    }, 200);
} 

//Final boss
let boss = document.querySelector(".boss");
let bossParts = document.querySelectorAll(".boss div");
let popup = document.querySelector(".popup");
let bossState = "gone"; //gone, in or leaving
let bossOffset = -300;
let bossX = 0;
let bossDirection = 1;
let gameOver = false;

setInterval(moveBoss, 20);

function moveBoss(){//boss come sout after digits full
    if(phoneDigits.length == 10 && bossState != "in"){
        if(bossState == "gone"){
            bossOffset = -300;
            bossX = 0;
            boss.classList.add("show");
        }
        bossState = "in";
    }

    if(phoneDigits.length < 10 && bossState == "in"){ //boss leaves if a digit is deleted
        bossState = "leaving"
    }

    if(bossState == "in" && bossOffset < 0){//fly in
        bossOffset = bossOffset + 5;
    }

    if(bossState == "leaving"){//fly out
        bossOffset = bossOffset - 5;

        if(bossOffset <= -300){
            bossState = "gone";
            boss.classList.remove("show");
        }
    } 

    //movement
    if(bossState == "in" && bossOffset == 0 && gameOver == false){
        //desktop
        let bossLimit = 350;
        let bossStep = 3;
        //mobile
        if(window.innerWidth < 700){
            bossLimit = 120;
            bossStep = 1;
        }

        bossX = bossX + bossStep * bossDirection;

        if(bossX > bossLimit){
            bossDirection = -1;
        }

        if(bossX < -bossLimit){
            bossDirection = 1;
        }
    }

    boss.style.marginTop = bossOffset + "px";
    boss.style.left = bossX + "px";
    boss.style.right = (-bossX) + "px";

}

function checkBossHit(){//boss can be hit only after it has landed
    if(bossState == "in" && bossOffset == 0 && bulletShot == true){
        let bulletBox = bullet.getBoundingClientRect();
        let bossBox = boss.getBoundingClientRect();
        let touching = bulletBox.left < bossBox.right &&
                       bulletBox.right > bossBox.left &&
                       bulletBox.top < bossBox.bottom &&
                       bulletBox.bottom > bossBox.top;
        if (touching){
            bulletShot = false;
            bullet.style.display = "none";
            gameOver = true;

            for(let part of bossParts){
                part.style.backgroundColor = "#FF0000"
            }
            setTimeout(function(){
                boss.classList.remove("show");
                popup.classList.add("show");
            }, 200);
        }
    }
}