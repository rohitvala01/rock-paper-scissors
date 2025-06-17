let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");


const userscorePara = document.querySelector("#user-score");
const compscorePara = document.querySelector("#comp-score");

const  gencompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randidx  = Math.floor(Math.random() * 3);
    return options[randidx];
};

const drawgame = () => {
    msg.innerText = " game Was Draw. Play Again.. ";
        msg.style.backgroundColor = "black";
};


const showwinner = (userwin, userchoice, compchoice) => {
    if(userwin){
        userscore++;
        userscorePara.innerText = userscore;
        msg.innerText = ` You win. ${userchoice} Beats ${compchoice} `;
        msg.style.backgroundColor = "green";

    }else{
        compscore++;

        compscorePara.innerText = compscore;
        msg.innerText = ` You Lost. ${compchoice} Beats Your ${userchoice} `;
         msg.style.backgroundColor  = "red";
    }
};



const playgame = (userchoice) => {
    //genrate computer choioce
    const compchoice = gencompchoice();

    if ( userchoice === compchoice){
        drawgame ();

    } else {
        let userwin = true;
        if ( userchoice === "rock")
        {
            userwin = compchoice === "paper" ? false : true;

        } else if (userchoice === "paper"){
            userwin = compchoice === "scissors" ? false : true ;

        } else {
            userwin = compchoice === "rock" ? false : true;

        }
        showwinner(userwin , userchoice, compchoice);

    }
};



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);

    });
});