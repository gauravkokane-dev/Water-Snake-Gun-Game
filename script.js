

function play(userChoice){
    
    let choices = ['water','snake', 'gun'];
    let randomIndex = Math.floor(Math.random()* 3);
    let computerChoice = choices[randomIndex];
     
    let result ="";
    if(userChoice === computerChoice){
        result ="Match Draw";
    }
    else  if(
        (userChoice === 'water' && computerChoice === 'gun')||
        (userChoice === 'gun' && computerChoice === 'snake')||
        (userchoice === 'snake' && computerChoice === 'water')
    ){
        result= "you win";
    }
    else {
        result = "computer wins"
    }

    document.getElementById('result').innerHTML= `
    Your Choice :${userChoice} <br>
    Computer Choice : ${computerChoice}<br>
    Result: ${result}
    `;
}