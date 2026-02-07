const choices = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

const gameState = {
    wins: 0,
    losses: 0,
    draws: 0,
    updateScore: function() {
        document.getElementById('score').textContent = `Wins: ${this.wins} | Losses: ${this.losses} | Draws: ${this.draws}`;
    }
};

Object.keys(choices).forEach(id => {
    document.getElementById(id).addEventListener('click', () => play(id));
});

function play(playerChoice) {
    const keys = Object.keys(choices);
    const computerChoice = keys[Math.floor(Math.random() * 3)];
    
    document.getElementById('player-choice').textContent = `Your choice: ${choices[playerChoice]}`;
    document.getElementById('computer-choice').textContent = `Computer choice: ${choices[computerChoice]}`;
    
    determineWinner(playerChoice, computerChoice);
    gameState.updateScore();
}

function determineWinner(p, c) {
    const outcome = document.getElementById('outcome');
    if (p === c) {
        outcome.textContent = "It's a draw! 🤝";
        gameState.draws++;
    } else if (
        (p === 'rock' && c === 'scissors') ||
        (p === 'paper' && c === 'rock') ||
        (p === 'scissors' && c === 'paper')
    ) {
        outcome.textContent = "You win! 🎉";
        gameState.wins++;
    } else {
        outcome.textContent = "You lose! 😢";
        gameState.losses++;
    }
}

document.getElementById('reset').addEventListener('click', () => {
    gameState.wins = 0;
    gameState.losses = 0;
    gameState.draws = 0;
    gameState.updateScore();
    document.getElementById('player-choice').textContent = 'Your choice: -';
    document.getElementById('computer-choice').textContent = 'Computer choice: -';
    document.getElementById('outcome').textContent = '';
});