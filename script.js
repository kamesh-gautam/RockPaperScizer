let userHeading = document.getElementById("userChoice")
let aiHeading = document.getElementById("aiChoice")
let resultHeading = document.getElementById("result")


function userClick(user){
    let ai=null;
    let num = Math.trunc(Math.random()*3)   //0,1,2

    //We will decide the choice of AI depending upon this number
    if(num==0) ai = "paper"
    else if(num==1) ai = "scissor"
    else ai= "rock"

    if(user==ai){
        userHeading.textContent = `You have chosen ${user}`
        aiHeading.textContent = `AI has chosen ${ai}`
        resultHeading.textContent = "Game Drawn"
    }

    else if((user=="rock" && ai=="scissor") || (user=="paper" && ai=="rock") || (user=="scissor" && ai=="paper")){
        userHeading.textContent = `You have chosen ${user}`
        aiHeading.textContent = `AI has chosen ${ai}`
        resultHeading.textContent = "You won"
    }

    else{
        userHeading.textContent = `You have chosen ${user}`
        aiHeading.textContent = `AI has chosen ${ai}`
        resultHeading.textContent = "AI has won"
    }
    

}