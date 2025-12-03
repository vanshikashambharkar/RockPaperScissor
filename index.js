let rockBtn = document.getElementById("rock");
let paperBtn = document.getElementById("paper");
let scissorBtn = document.getElementById("scissors");
let resetBtn = document.getElementById("resetBtn");
let msgText = document.getElementById("msg");

let computerChoice = null;

function getComputerChoice() {

    let randomNumber = parseInt(Math.random() * 3 + 1);
    
    console.log("System Number (1=rock,2=paper,3=scissors):", randomNumber);

    if (randomNumber === 1) return "rock"; 
    if (randomNumber === 2) return "paper";
    if (randomNumber === 3)return "scissors";
}

function hideButtons() {
    rockBtn.style.display = "none";
    paperBtn.style.display = "none";
    scissorBtn.style.display = "none";
    resetBtn.style.display = "inline";
}

function onRock(){

    if(computerChoice === "paper"){
        msgText.textContent = "❌ You LOSE! : Paper defuse the Rock.";
        msgText.style.color = "red";
    }
    else if(computerChoice === "scissors"){
        msgText.textContent = "🎉 You WIN! : Rock Break the Scissor.";
        msgText.style.color = "green";
    }
    else{
        msgText.textContent = "⚠️ It's a draw!!!";
        msgText.style.color = "yellow";
    }

    hideButtons();
}

function onPaper(){

    if(computerChoice === "rock"){
        msgText.textContent = "🎉 You WIN! : Paper defuse the Rock.";
        msgText.style.color = "green";
    }
    else if(computerChoice === "scissors"){
        msgText.textContent = "❌ You LOSE! : Scissor cut through Paper.";
        msgText.style.color = "red";
    }
    else{
        msgText.textContent = "⚠️ It's a draw!!!";
        msgText.style.color = "yellow";
    }
    hideButtons()
}

function onScissor(){

    if(computerChoice === "paper"){
        msgText.textContent = "🎉 You WIN! : Scissor cut through Paper.";
        msgText.style.color = "green";
    }
    else if(computerChoice === "rock"){
        msgText.textContent = "❌ You LOSE! : Rock Break the Scissor.";
        msgText.style.color = "red";
    }
    else{
        msgText.textContent = "⚠️ It's a draw!!!";
        msgText.style.color = "yellow";
    }
    hideButtons()
}

function onReset(){
    msgText.textContent = "";
    computerChoice = getComputerChoice();
    resetBtn.style.display = "none";
    rockBtn.style.display = "inline";
    paperBtn.style.display = "inline";
    scissorBtn.style.display = "inline";
}

computerChoice = getComputerChoice();