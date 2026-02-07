const choices = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

class Game {
    constructor() {
        this.wins = 0;
        this.losses = 0;
        this.draws = 0;
        this.isProcessing = false;
    }

    play(playerChoice) {
        if (this.isProcessing) return;
        this.isProcessing = true;

        const keys = Object.keys(choices);
        const computerChoice = keys[Math.floor(Math.random() * 3)];
        
        this.updateUI(playerChoice, computerChoice);
        this.determineWinner(playerChoice, computerChoice);

        setTimeout(() => {
            this.isProcessing = false;
        }, 500);
    }

    updateUI(p, c) {
        document.getElementById('player-choice').textContent = `Your choice: ${choices[p]}`;
        document.getElementById('computer-choice').textContent = `Computer choice: ${choices[c]}`;
    }

    determineWinner(p, c) {
        const outcome = document.getElementById('outcome');
        if (p === c) {
            outcome.textContent = "It's a draw! 🤝";
            this.draws++;
        } else if (
            (p === 'rock' && c === 'scissors') ||
            (p === 'paper' && c === 'rock') ||
            (p === 'scissors' && c === 'paper')
        ) {
            outcome.textContent = "You win! 🎉";
            this.wins++;
        } else {
            outcome.textContent = "You lose! 😢";
            this.losses++;
        }
        this.refreshScore();
    }

    refreshScore() {
        document.getElementById('score').textContent = `Wins: ${this.wins} | Losses: ${this.losses} | Draws: ${this.draws}`;
    }

    reset() {
        this.wins = 0;
        this.losses = 0;
        this.draws = 0;
        this.refreshScore();
        document.getElementById('player-choice').textContent = 'Your choice: -';
        document.getElementById('computer-choice').textContent = 'Computer choice: -';
        document.getElementById('outcome').textContent = '';
    }
}

const rpsGame = new Game();

Object.keys(choices).forEach(id => {
    document.getElementById(id).addEventListener('click', () => rpsGame.play(id));
});

document.getElementById('reset').addEventListener('click', () => rpsGame.reset());