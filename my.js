let userScore = 0;
let ComScore = 0;

const result = document.querySelectorAll('.choice')
const msg = document.querySelector('#no')
const userScorepara = document.querySelector('.UserNum')
const comScorepara = document.querySelector('.comNum')

const genComChoice = () => {
    const option = ["rock" , "paper" , "scissors"]
    const randIdx = Math.floor(Math.random() * 3);
    return option[randIdx]
}
const drawGame = () =>{
    console.log("game was draw");
    msg.innerHTML = "Game was Draw Try agian!"
    msg.style.backgroundColor = "black"
}
const showWinner = (userwin , choiceId , compChoice) => {
    if(userwin){
        userScore++;
        userScorepara.innerHTML = userScore;
        msg.innerHTML = `You win Your ${choiceId} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        ComScore++;
        comScorepara.innerHTML = ComScore;
        msg.innerHTML = `You Lose! ${compChoice} beats Your ${choiceId}`
        msg.style.backgroundColor = "red"
    }
};

const playGame = (choiceId) => {
    console.log("user choice = " ,choiceId);
    const compChoice = genComChoice();
    console.log("comp choice = " , compChoice);
    if(choiceId === compChoice){
        drawGame()
    }else{
        let userwin = true;
        if(choiceId === 'rock'){
            userwin = compChoice === 'paper' ? false : true;
        }else if(choiceId === 'paper'){
            userwin = compChoice === 'scissors' ? false : true;
        }else{
            userwin = compChoice === ' rock' ? false : true;
        }
        showWinner(userwin , choiceId , compChoice);
        }
};

result.forEach((choice)=>{  
    choice.addEventListener("click" ,() =>{
        const choiceId = choice.getAttribute("id")
        playGame(choiceId)
        
    });
}); 
