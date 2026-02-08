const API_URL = 'https://api.restful-api.dev/objects';
let roundIds = [];
let currentRound = 0;

const btnCreate = document.getElementById('btn-create');
const btnStart = document.getElementById('btn-start');
const btnReview = document.getElementById('btn-review');
const btnNext = document.getElementById('btn-next');
const loader = document.getElementById('loader');
const gameArea = document.getElementById('game-area');
const roundTitle = document.getElementById('round-title');
const roundResult = document.getElementById('round-result');

const moves = ['rock', 'paper', 'scissors'];

async function createNewGame() {
    loader.classList.remove('hidden');
    roundIds = [];
    currentRound = 0;
    
    try {
        for (let i = 0; i < 5; i++) {
            const botMove = moves[Math.floor(Math.random() * 3)];
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: `RPS-Round-${i + 1}`,
                    data: {
                        botMove: botMove,
                        playerMove: 'pending',
                        roundIndex: i
                    }
                })
            });
            const data = await response.json();
            roundIds.push(data.id);
        }
        btnStart.disabled = false;
        btnReview.disabled = false;
        alert('New game created!');
    } catch (e) { alert('Error creating game'); }
    loader.classList.add('hidden');
}

function startRound(index) {
    gameArea.classList.remove('hidden');
    roundTitle.textContent = `Round ${index + 1}/5`;
    roundResult.textContent = '';
    btnNext.classList.add('hidden');
    document.querySelectorAll('.move-btn').forEach(b => b.disabled = false);
}

async function playMove(playerMove) {
    loader.classList.remove('hidden');
    document.querySelectorAll('.move-btn').forEach(b => b.disabled = true);
    
    try {
        const id = roundIds[currentRound];
        const getRes = await fetch(`${API_URL}/${id}`);
        const roundData = await getRes.json();
        
        const botMove = roundData.data.botMove;
        
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: roundData.name,
                data: { ...roundData.data, playerMove: playerMove }
            })
        });

        const outcome = getOutcome(playerMove, botMove);
        roundResult.innerHTML = `You played ${playerMove}, Bot played ${botMove}. <br> <strong>${outcome}</strong>`;
        btnNext.classList.remove('hidden');
    } catch (e) { alert('Error updating round'); }
    loader.classList.add('hidden');
}

function getOutcome(p, b) {
    if (p === b) return "DRAW";
    if ((p === 'rock' && b === 'scissors') || (p === 'paper' && b === 'rock') || (p === 'scissors' && b === 'paper')) return "WIN";
    return "LOSS";
}

btnCreate.addEventListener('click', createNewGame);
btnStart.addEventListener('click', () => startRound(0));
btnNext.addEventListener('click', () => {
    currentRound++;
    if (currentRound < 5) startRound(currentRound);
    else {
        gameArea.classList.add('hidden');
        alert('Game Over! Check Review.');
    }
});
document.querySelectorAll('.move-btn').forEach(btn => {
    btn.addEventListener('click', () => playMove(btn.dataset.move));
});