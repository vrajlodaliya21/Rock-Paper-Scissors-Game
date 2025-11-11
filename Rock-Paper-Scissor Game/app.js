
let userscore = 0;
let compscore =0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const computercorepara = document.querySelector("#computer-score");

const genCompChoice = () => {
    let option = [ "rock" ,"paper", "scissors" ];
    let idx = Math.floor(Math.random()*3);
    return option[idx];
}

const drawGame =() =>{
    
    msg.innerText = "Game Was Draw, Play Again !";
    msg.style.backgroundColor = "#081b31";
}
const showWinner = (userWin, userchoice, compChoice) =>{
    if(userWin){
        userscore++;
        userscorepara.innerText=userscore;
        
        msg.innerText = `You win ! your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compscore++;
        computercorepara.innerText=compscore;
        
        msg.innerText = `You lost. ${compChoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userchoice) =>{
    console.log("user choice =",userchoice);
    const compChoice = genCompChoice();
    console.log("Computer choice =",compChoice);

    if(userchoice === compChoice)
    {
        drawGame();
    }else{
        let userWin = true;
        if(userchoice === "rock")
        {
            userWin = compChoice==="paper" ? false : true ;
        }else if(userchoice === "paper"){
            userWin = compChoice === "scissors" ? false : true; 
        }else{
            userWin = compChoice === "rock" ? false : true;
        } 
        showWinner(userWin, userchoice, compChoice);
    }
}

choices.forEach((choice)=> {
    console.log(choice);
    choice.addEventListener("click" ,() => {
        const userchoice = choice.getAttribute("Id");
        
        playGame(userchoice);
    })
});