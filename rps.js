function displayStartMsg() {
    alert("Welcome to rock paper scissors!\n I hope you know the rules of the game but if not: pick a choice rock paper or scissors \nso will your opponent then rock beats scissors paper beats rock and scissors beat paper. \n good luck!")
    
}

function getPlayerChoice() {
    let promptString = "Enter your choice (rock,paper or scissors)";
    //loop to ensure valid input
    while (true) {
        //gets user input
        let playerChoice = prompt(promptString)
        //Compairing uppercase values to remove the effect of capitalization
        if (playerChoice.toUpperCase() === "ROCK" || playerChoice.toUpperCase() === "PAPER" || playerChoice.toUpperCase() === "SCISSORS") {
            //program works in uppercase
            return playerChoice.toUpperCase();
        }
        //else if not returned / not valid 
        promptString = "Invalid input try again.";
    }
}

function getRobotChoice() {
    //program works in uppercase
    const OPTIONS = ["ROCK", "PAPER", "SCISSORS"];
    //returns a random value from OPTIONS by generating a random index between 0 and 2 integer 
    return OPTIONS[Math.floor((Math.random() * 3))];
}
function compareChoices(playerChoice, robotChoice) {
    if (playerChoice === robotChoice) {
        return "DRAW";
    }
    else if((playerChoice === "ROCK" && robotChoice === "SCISSORS") 
        || (playerChoice === "SCISSORS" && robotChoice === "PAPER")
        || (playerChoice === "PAPER" && robotChoice === "ROCK")) {
            return "PLAYER WIN"
    }
    else if((robotChoice === "ROCK" && playerChoice === "SCISSORS") 
        || (robotChoice === "SCISSORS" && playerChoice === "PAPER")
        || (robotChoice === "PAPER" && playerChoice === "ROCK")) {
            return "ROBOT WIN"
    }
    else {
        alert("Error in compairing choices");
    }
}

function playRound() {
    let playerChoice = getPlayerChoice();
    let robotChoice = getRobotChoice();
    //displays to user 
    alert(`Player chose: ${playerChoice}, Robot chose: ${robotChoice}`);
    //compares choices
    let gameResult = compareChoices(playerChoice, robotChoice);
    //handles a draw (recursive function)
    if (gameResult === "DRAW") {
        alert("Draw! Rematch.");
        return playRound();
    }
    else {
        return compareChoices(playerChoice, robotChoice);
    }
}

function checkIfGameEnd(playerScore, robotScore, roundNum) {
    const NUMBER_OF_ROUNDS = 5;
    let diff = playerScore - robotScore;
    //Checks if the difference is greater than the number of rounds left
    if (Math.abs(diff) > (NUMBER_OF_ROUNDS - roundNum)) {
        //checks if robot score is greater than player (robot win)
        if (diff < 0) {
            alert("Robot won the game");
        }
        else {
            alert("Player won the game");
        }
        alert(`Player score: ${playerScore}, Robot score: ${robotScore}`);
        return true;
    }
    return false;

}

function main () {
    //sets game variables
    let ended = false;
    let roundNum = 1;
    let playerScore = 0;
    let robotScore = 0;
    displayStartMsg();
    while (!ended) {
        // Displays the round info
        alert(`Round ${roundNum} Player score: ${playerScore}, Robot score: ${robotScore}`);
        let gameResult = playRound();
        //sets outcome of game 
        if(gameResult === "PLAYER WIN") {
            playerScore++;
            alert("Player Won!")
        }
        else if (gameResult === "ROBOT WIN") {
            robotScore++;
            alert("Robot Won!")
        }
        else {
            alert("Error determining  winner")
        }
        ended = checkIfGameEnd(playerScore, robotScore, roundNum);
        roundNum++;
    }

}
main();