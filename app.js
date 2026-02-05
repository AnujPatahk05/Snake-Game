//Game Constants & Variables:
let inputDir = {x:0, y:0};
const board = document.querySelector("#board");
const showScore = document.querySelector("#score");
const highScoreBox = document.querySelector("#highScore");
const foodSound = new Audio("../Sounds/clickSound3.mp3");
const shiftSound = new Audio("../Sounds/clickSound6.mp3");
const backgroundMusic = new Audio("../Sounds/backgroundMusic4.mp3");
const gameOverMusic = new Audio("../Sounds/gameOver.mp3");
let lastPaintTime = 0;
let speed = 6;
let snakeArr = [
    {x:5,y:15},
];
let food = {x:15,y:15};
let score = 0;
backgroundMusic.loop = true;
backgroundMusic.volume = 0.6;

//Game functions:

function main(ctime) {
    window.requestAnimationFrame(main);
    if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
        return;
    }
    lastPaintTime = ctime;
    gameEngine();
}

function isCollide(snake){
    for(let i = 1;i < snakeArr.length;i++){
        if(snake[0].x === snake[i].x && snake[0].y === snake[i].y){
            return true;
        }
    }
    if(snake[0].x >= 22 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <=0 ){
        return true;
    }
}

function gameEngine(){
    showScore.innerText = score;

    // Part 1:Updating snake array and food:     
    if(isCollide(snakeArr)){
        backgroundMusic.pause();
        gameOverMusic.play();

        setTimeout(() => {
            alert(`GameOver,Score:${score}\nPress any key to play again`);
            score = 0;
        },100);

        inputDir = {x:0, y:0};
        snakeArr = [{x:15,y:15}];
        food = {x:12,y:12};
        
    }
    //if you have eaten the food,update the score and regenerate the food
    if(snakeArr[0].x === food.x && snakeArr[0].y === food.y){
        foodSound.play();
        score++;
        if(score > highScoreValue){
            highScoreValue = score;
            localStorage.setItem("highScore",JSON.parse(highScoreValue));
            highScoreBox.innerText = highScoreValue;
        }
        snakeArr.unshift({x:snakeArr[0].x+inputDir.x,y:snakeArr[0].y+inputDir.y});
        let a = 2;
        let b = 16;
        food = {x:Math.round(a + (b-a)*Math.random()),y:Math.round(a + (b-a)*Math.random())};
    }
    //Moving the snake
    for(let i = snakeArr.length - 2;i >= 0;i--){
        snakeArr[i+1] = {...snakeArr[i]}; 
    }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;


    //Part 2:Display the snake and food:
    //Display the snake
    board.innerHTML = "";
    snakeArr.forEach((e,idx) =>{
        let snakeElement = document.createElement("div");
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        if(idx === 0){
            snakeElement.classList.add("head");
        }else{
            snakeElement.classList.add("snake");
        }
        board.appendChild(snakeElement);
    });
    //Display the food
    let foodElement = document.createElement("div");
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add("food");
    board.appendChild(foodElement);
}



//Main Logic:(main logic of game)
let highScore = localStorage.getItem("highScore");
if(highScore === null){
    highScoreValue = 0;
    localStorage.setItem("highScore",JSON.stringify(highScoreValue));
}else{
    highScoreValue = JSON.parse(highScore);
    highScoreBox.innerText = highScoreValue;
}


window.requestAnimationFrame(main);

window.addEventListener("keydown",e =>{
    backgroundMusic.play();
    shiftSound.play();
    // inputDir = {x:0,y:0};//Start the game

    switch(e.key){
        case "ArrowUp":
            inputDir.x = 0;
            inputDir.y = -1;
            break;

        case "ArrowDown":
            inputDir.x = 0;
            inputDir.y = 1;
            break;

        case "ArrowLeft":
            inputDir.x = -1;
            inputDir.y = 0;
            break;

        case "ArrowRight":
            inputDir.x = 1;
            inputDir.y = 0;
            break;
    }
});