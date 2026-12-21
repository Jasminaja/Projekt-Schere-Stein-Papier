
const optionen = document.querySelectorAll(".wahl");

function getComputerChoice() {
    const options = ["schere", "stein", "papier"];
    const computer = Math.floor(Math.random()* 3) ;
    return options[computer];
}


let humanscore = 0;
let computerscore = 0;
let rounds = 0;
function playRounds (humanChoice, computerChoice){
    const result = document.getElementById("result");
    if ( humanChoice === computerChoice) {
        result.textContent = "Undentschieden!"
    }else if (
            (humanChoice === "schere" && computerChoice === "papier") ||
            (humanChoice ==="stein" && computerChoice === "schere") ||
            (humanChoice === "papier" && computerChoice === "stein")
        ) {
             humanscore++;
             result.textContent = "Du hast gewonnen!"
        }else {
            computerscore++;
             result.textContent = "Der Computer hat gewonnen!";
        }
        rounds++;
        updateScore();
}

optionen.forEach((button) => {
    button.addEventListener("click", () => {
        let humanSelection = button.textContent.toLocaleLowerCase().trim();
        const computerSelection = getComputerChoice();
        playRounds(humanSelection, computerSelection);
    });
});


function updateScore(){
    document.getElementById("humanscore").textContent = String(humanscore);
    document.getElementById("computerscore").textContent = String(computerscore);
}ö