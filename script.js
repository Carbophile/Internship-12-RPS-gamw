const choices = ['rock', 'paper', 'scissors'];

document.getElementById('rock').addEventListener('click', () => play('rock'));
document.getElementById('paper').addEventListener('click', () => play('paper'));
document.getElementById('scissors').addEventListener('click', () => play('scissors'));

function play(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    document.getElementById('player-choice').textContent = `Your choice: ${playerChoice}`;
    document.getElementById('computer-choice').textContent = `Computer choice: ${computerChoice}`;
    
    determineWinner(playerChoice, computerChoice);
}

function determineWinner(p, c) {
    const outcome = document.getElementById('outcome');
    if (p === c) {
        outcome.textContent = "It's a draw!";
    } else if (
        (p === 'rock' && c === 'scissors') ||
        (p === 'paper' && c === 'rock') ||
        (p === 'scissors' && c === 'paper')
    ) {
        outcome.textContent = "You win!";
    } else {
        outcome.textContent = "You lose!";
    }
}