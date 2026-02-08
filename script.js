const API_URL = 'https://api.restful-api.dev/objects';
let roundIds = [];

const btnCreate = document.getElementById('btn-create');
const btnStart = document.getElementById('btn-start');
const btnReview = document.getElementById('btn-review');
const loader = document.getElementById('loader');

const moves = ['rock', 'paper', 'scissors'];

async function createNewGame() {
    loader.classList.remove('hidden');
    roundIds = [];
    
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
        alert('New game created! 5 rounds ready.');
    } catch (error) {
        console.error(error);
        alert('Failed to create game.');
    } finally {
        loader.classList.add('hidden');
    }
}

btnCreate.addEventListener('click', createNewGame);