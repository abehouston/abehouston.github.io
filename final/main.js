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