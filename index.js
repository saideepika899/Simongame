let btns = document.querySelectorAll('.game-button');
let gameSequence = [];
let userSequence = [];
let colors = ['orange', 'blue', 'green', 'pink'];
let level = 0;
let gameStarted = false;
let p=document.querySelector('p');
console.log("Game initialized");
document.addEventListener('keypress', function(event) {
    if (!gameStarted) {
        console.log("Game started with keypress");
        gameStarted = true;
        levelUp();
    }
});
function gameFlash(gameButton) {
  gameButton.classList.add('gameflash');
  setTimeout(function() {
    gameButton.classList.remove('gameflash');
  }, 300);
};
function userFlash(gameButton) {
  gameButton.classList.add('userflash');
  setTimeout(function() {
    gameButton.classList.remove('userflash');
  }, 300);
};
function levelUp() {
    level++;
    p.textContent = `Level ${level}`;
    //choose random game button
    let randomIndex = Math.floor(Math.random() * colors.length);
    let randomColor = colors[randomIndex];
    let gameButton = document.querySelector(`#${randomColor}`);
    console.log(`Level ${level}: ${randomColor}`);
    console.log("Button to flash:", gameButton);
    console.log("index:", randomIndex);
    //flash the button
    gameSequence.push(randomColor);
    console.log("Game sequence:", gameSequence);
    gameFlash(gameButton);
};
function checkSequence(currentIndex) {
    console.log("Checking sequence at index:", currentIndex);
    if (userSequence[currentIndex] === gameSequence[currentIndex]) {
        console.log("Correct sequence so far");
        if (userSequence.length === gameSequence.length) {
            console.log("User completed the sequence, moving to next level");
            userSequence = [];
            setTimeout(levelUp, 1000);
        }
    } else {
        console.log("Wrong sequence! Game over.");
          p.textContent = `Wrong! Game Over. You reached Level ${level}. Press any key to restart.`;
          let bdy = document.querySelector('body');
          bdy.style.backgroundColor = 'red';
          setTimeout(() => {
            bdy.style.backgroundColor = 'white';    }, 200);
        // Reset game
       // alert(`Wrong! Game Over. You reached Level ${level}. Press any key to restart.`);
        setTimeout(() => {
  resetGame();
}, 1200);
    }
}   
function btnpress() {
    let gamebtn = this;
    userFlash(gamebtn);
    let userColor = gamebtn.id;
    console.log("User pressed:", userColor);
    userSequence.push(userColor);
    checkSequence(userSequence.length - 1);
}
    for(gameButton of btns) {
        gameButton.addEventListener('click', btnpress);
    }
    function resetGame() {
        gameSequence = [];
        userSequence = [];
        level = 0;
        gameStarted = false;
       
        p.style.color = 'black';
        console.log("Game reset");
    }