
const optionen = document.querySelectorAll(".wahl");

function getComputerChoice() {
    const options = ["schere", "stein", "papier"];
    const computer = Math.floor(Math.random()* 3) ;
    return options[computer];
}
let humanscore = 0;
let computerscore = 0;
let rounds = 0;
const maxRounds = 5;
function playRounds (humanChoice, computerChoice){
    const result = document.getElementById("result");
    document.getElementById("computerChoice").textContent ="Der Computer hat " + computerChoice + " gewählt!";
    if(rounds >= maxRounds){
        return;
    }
    if ( humanChoice === computerChoice) {
        result.textContent = "Undentschieden!"
    }else if (
            (humanChoice === "schere" && computerChoice === "papier") ||
            (humanChoice ==="stein" && computerChoice === "schere") ||
            (humanChoice === "papier" && computerChoice === "stein")
        ) {
             humanscore++;
             result.textContent = "Du hast gewonnen! "
        }else {
            computerscore++;
             result.textContent = "Der Computer hat gewonnen!";
        }
        rounds++;
        updateScore();
        document.getElementById("rounds").textContent = rounds;
        if (rounds === maxRounds){
            if(humanscore > computerscore){
                result.textContent = "Du hast das Spiel gewonnen!"
            }
            else if(computerscore > humanscore){
                result.textContent = "Der Computer hat das Spiel gewonnen!"
            }
            else{
                result.textContent ="Unentschieden! Niemand hat gewonnen!"
            }
            optionen.forEach(button => button.disabled = true);
            setTimeout(resetGame, 3000)
        }
        document.getElementById("computerChoice").textContent= "Der Computer hat noch nichts gewählt.";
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
}
function resetGame(){
    humanscore = 0;
    computerscore = 0;
    rounds = 0;
    updateScore();
    document.getElementById("rounds").textContent = "0";
    document.getElementById("result").textContent = "Neues Spiel! Wähle deine Optionen."
    optionen.forEach(button => disabledbutton = false);
}


