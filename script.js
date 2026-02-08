const API_URL = 'https://api.restful-api.dev/objects';
let roundIds = [];
let currentRound = 0;

const btnCreate = document.getElementById('btn-create');
const btnStart = document.getElementById('btn-start');
const btnReview = document.getElementById('btn-review');
const btnNext = document.getElementById('btn-next');
const btnCloseReview = document.getElementById('btn-close-review');
const loader = document.getElementById('loader');
const gameArea = document.getElementById('game-area');
const reviewArea = document.getElementById('review-area');
const roundTitle = document.getElementById('round-title');
const roundResult = document.getElementById('round-result');
const reviewContent = document.getElementById('review-content');

console.log('RPS Game Script Initializing...');

const moves = ['rock', 'paper', 'scissors'];

async function createNewGame() {
    console.log('Creating new game...');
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
                    data: { botMove, playerMove: 'pending', roundIndex: i }
                })
            });
            const data = await response.json();
            roundIds.push(data.id);
        }
        localStorage.setItem('rps_last_game', JSON.stringify(roundIds));
        btnStart.disabled = false;
        btnReview.disabled = false;
        alert('New game created!');
        console.log('Game rounds initialized:', roundIds);
    } catch (e) {
        console.error('Failed to create game rounds', e);
        alert('Error creating game');
    }
    loader.classList.add('hidden');
}

function startRound(index) {
    console.log(`Starting round ${index + 1}`);
    gameArea.classList.remove('hidden');
    reviewArea.classList.add('hidden');
    roundTitle.textContent = `Round ${index + 1}/5`;
    roundResult.textContent = '';
    btnNext.classList.add('hidden');
    document.querySelectorAll('.move-btn').forEach(b => b.disabled = false);
}

async function playMove(playerMove) {
    console.log(`Player moved: ${playerMove}`);
    loader.classList.remove('hidden');
    document.querySelectorAll('.move-btn').forEach(b => b.disabled = true);
    
    try {
        const id = roundIds[currentRound];
        const getRes = await fetch(`${API_URL}/${id}`);
        const roundData = await getRes.json();
        
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: roundData.name,
                data: { ...roundData.data, playerMove }
            })
        });

        const outcome = getOutcome(playerMove, roundData.data.botMove);
        roundResult.innerHTML = `You: ${playerMove}, Bot: ${roundData.data.botMove}. <br> <strong class="${outcome}">${outcome}</strong>`;
        btnNext.classList.remove('hidden');
        console.log(`Round ${currentRound + 1} finished. Result: ${outcome}`);
    } catch (e) {
        console.error('Failed to play move', e);
        alert('Error updating round');
    }
    loader.classList.add('hidden');
}

function getOutcome(p, b) {
    if (p === 'pending') return "N/A";
    if (p === b) return "DRAW";
    if ((p === 'rock' && b === 'scissors') || (p === 'paper' && b === 'rock') || (p === 'scissors' && b === 'paper')) return "WIN";
    return "LOSS";
}

async function reviewGame() {
    if (roundIds.length === 0) return;
    console.log('Fetching game review...');
    loader.classList.remove('hidden');
    gameArea.classList.add('hidden');
    reviewArea.classList.remove('hidden');
    reviewContent.innerHTML = '';

    try {
        const query = roundIds.map(id => `id=${id}`).join('&');
        const response = await fetch(`${API_URL}?${query}`);
        const rounds = await response.json();
        
        let wins = 0;
        rounds.forEach((r, i) => {
            const p = r.data.playerMove;
            const b = r.data.botMove;
            const res = getOutcome(p, b);
            if (res === "WIN") wins++;
            
            const div = document.createElement('div');
            div.className = 'review-item';
            div.innerHTML = `Round ${i+1}: ${p} vs ${b} -> <span class="${res}">${res}</span>`;
            reviewContent.appendChild(div);
        });
        
        const score = document.createElement('h3');
        score.textContent = `Total wins: ${wins}/5`;
        reviewContent.appendChild(score);
        console.log(`Review complete. Total wins: ${wins}`);
    } catch (e) {
        console.error('Failed to fetch review', e);
        alert('Error fetching review');
    }
    loader.classList.add('hidden');
}

function init() {
    try {
        const saved = localStorage.getItem('rps_last_game');
        if (saved) {
            roundIds = JSON.parse(saved);
            btnStart.disabled = false;
            btnReview.disabled = false;
            console.log('Restored previous game session:', roundIds);
        }
    } catch (e) {
        console.error('Error loading from localStorage', e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    init();
    
    btnCreate.addEventListener('click', createNewGame);
    btnStart.addEventListener('click', () => startRound(0));
    btnNext.addEventListener('click', () => {
        currentRound++;
        if (currentRound < 5) startRound(currentRound);
        else {
            gameArea.classList.add('hidden');
            reviewGame();
        }
    });
    btnReview.addEventListener('click', reviewGame);
    btnCloseReview.addEventListener('click', () => reviewArea.classList.add('hidden'));

    document.querySelectorAll('.move-btn').forEach(btn => {
        btn.addEventListener('click', () => playMove(btn.dataset.move));
    });
});