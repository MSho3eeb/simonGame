let buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let colorAudios = ["./sounds/red.mp3", "./sounds/blue.mp3", "./sounds/green.mp3", "./sounds/yellow.mp3", "./sounds/wrong.mp3"];
let level = -1;
let gameOver = false;
let gameStarted = false;

function nextSequence(){
    let randomNumber = Math.floor(Math.random() * 4);
    randomChosenColor = buttonColors[randomNumber];

    // let randomButton = document.getElementById(randomChosenColor);
    animatePress(randomChosenColor);

    playSound(randomChosenColor);

    gamePattern.push(randomChosenColor);

    level++;
    let levelTag = document.querySelector("h1")
    levelTag.textContent = "Level " + level;
}

function checkAnswer(){
    let userLast = userClickedPattern[userClickedPattern.length - 1];
    let seqLast = gamePattern[userClickedPattern.length - 1];
    if(userLast === seqLast){
        if(userClickedPattern.length === gamePattern.length){
            setTimeout(nextSequence, 1000);
            userClickedPattern = [];
        }
    }
    else{
        console.log("w");
        level = -1;
        document.querySelector("body").classList.add('game-over');
        setTimeout(()=>{document.querySelector("body").classList.remove('game-over');}, 200);
        let levelTag = document.querySelector("h1")
        levelTag.textContent = "Game Over, Press Any Key to Restart";
        playSound("wrong");
        gameOver = true;
        gameStarted = false;
        
    }
}

function playSound(key){
    let audio = {};
    switch(key){
        case "red":
            audio = new Audio(colorAudios[0]);
            audio.play();
            break;
        case "blue":
            audio = new Audio(colorAudios[1]);
            audio.play();
            break;
        case "green":
            audio = new Audio(colorAudios[2]);
            audio.play();
            break;
        case "yellow":
            audio = new Audio(colorAudios[3]);
            audio.play();
            break;
        case "wrong":
            audio = new Audio(colorAudios[4]);
            audio.play();
            break;
    }
}

function animatePress(currentColour){
    let pressedButton = document.getElementById(currentColour);
    pressedButton.classList.add("pressed");
    setTimeout(() => {pressedButton.classList.remove("pressed");}, 50);
}

let buttons = document.querySelectorAll('[type = "button"]')

for(let i = 0; i < buttons.length; i++){
    buttons[i].addEventListener("click", (e)=>{
        userChosenColor = e.target.getAttribute("id");
        if(gameOver === true){
            userChosenColor = "wrong";
            playSound(userChosenColor);
        }else{
            playSound(userChosenColor);
            userClickedPattern.push(userChosenColor);
            animatePress(userChosenColor);
            checkAnswer();
        }
    })
}

document.addEventListener("keydown", function event (){
    
    gameOver = false;
    
    if(gameStarted === false){
        nextSequence();
        gameStarted = true;
    }
});

document.addEventListener("click", function event (){
    
    gameOver = false;
    
    if(gameStarted === false){
        nextSequence();
        gameStarted = true;
    }
});