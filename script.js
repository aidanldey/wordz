// Word list loaded from external file
let WORD_LIST = [];

// Load words from external file
async function loadWords() {
    try {
        const response = await fetch('words.txt');
        const text = await response.text();
        WORD_LIST = text.trim().split('\n').map(word => word.trim().toUpperCase()).filter(word => word.length === 5);
        console.log(`Loaded ${WORD_LIST.length} words from words.txt`);
    } catch (error) {
        console.error('Error loading words:', error);
        showMessage('Error loading word list!', 'error');
    }
}

// Game state
let targetWord = '';
let currentGuess = '';
let guesses = [];
let currentRow = 0;
let gameOver = false;
const MAX_GUESSES = 8;

// DOM elements
const gameBoard = document.getElementById('game-board');
const guessInput = document.getElementById('guess-input');
const submitBtn = document.getElementById('submit-btn');
const newGameBtn = document.getElementById('new-game-btn');
const messageEl = document.getElementById('message');
const remainingEl = document.getElementById('remaining');
const keys = document.querySelectorAll('.key');

// Create game board UI
function createGameBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < MAX_GUESSES; i++) {
        const row = document.createElement('div');
        row.className = 'guess-row';
        for (let j = 0; j < 5; j++) {
            const box = document.createElement('div');
            box.className = 'letter-box';
            row.appendChild(box);
        }
        gameBoard.appendChild(row);
    }
}

// Initialize game
function initGame() {
    if (WORD_LIST.length === 0) {
        showMessage('Loading words...', 'error');
        return;
    }

    targetWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    currentGuess = '';
    guesses = [];
    currentRow = 0;
    gameOver = false;
    messageEl.textContent = '';
    messageEl.className = 'message';
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    remainingEl.textContent = MAX_GUESSES;

    // Reset keyboard colors
    keys.forEach(key => {
        key.classList.remove('correct', 'present', 'absent');
    });

    // Create game board
    createGameBoard();

    guessInput.focus();
    console.log('Target word:', targetWord); // For testing - remove in production
}

// Handle guess submission
function submitGuess() {
    const guess = guessInput.value.trim().toUpperCase();

    // Validation
    if (guess.length !== 5) {
        showMessage('Word must be 5 letters!', 'error');
        return;
    }

    if (guesses.includes(guess)) {
        showMessage('You already guessed that word!', 'error');
        return;
    }

    if (gameOver) {
        return;
    }

    // Add guess to list
    guesses.push(guess);

    // Update board
    updateBoard(guess, currentRow);

    // Update keyboard
    updateKeyboard(guess);

    // Check win/lose
    if (guess === targetWord) {
        gameOver = true;
        showMessage('Congratulations! You won!', 'win');
        guessInput.disabled = true;
        submitBtn.disabled = true;
    } else if (currentRow >= MAX_GUESSES - 1) {
        gameOver = true;
        showMessage(`Game Over! The word was ${targetWord}`, 'lose');
        guessInput.disabled = true;
        submitBtn.disabled = true;
    }

    currentRow++;
    remainingEl.textContent = MAX_GUESSES - currentRow;
    guessInput.value = '';
    guessInput.focus();
}

// Update board with guess
function updateBoard(guess, row) {
    const rowElement = gameBoard.children[row];
    const boxes = rowElement.querySelectorAll('.letter-box');

    // Count letter frequency in target word
    const targetLetters = {};
    for (let letter of targetWord) {
        targetLetters[letter] = (targetLetters[letter] || 0) + 1;
    }

    // First pass: mark correct positions
    const result = Array(5).fill('absent');
    for (let i = 0; i < 5; i++) {
        if (guess[i] === targetWord[i]) {
            result[i] = 'correct';
            targetLetters[guess[i]]--;
        }
    }

    // Second pass: mark present letters
    for (let i = 0; i < 5; i++) {
        if (result[i] === 'absent' && targetLetters[guess[i]] > 0) {
            result[i] = 'present';
            targetLetters[guess[i]]--;
        }
    }

    // Apply results to boxes with animation delay
    boxes.forEach((box, i) => {
        setTimeout(() => {
            box.textContent = guess[i];
            box.classList.add('filled');
            setTimeout(() => {
                box.classList.add(result[i]);
            }, 100);
        }, i * 100);
    });
}

// Update keyboard colors
function updateKeyboard(guess) {
    const targetLetters = {};
    for (let letter of targetWord) {
        targetLetters[letter] = (targetLetters[letter] || 0) + 1;
    }

    // Determine status for each letter
    const letterStatus = {};

    // First pass: correct positions
    for (let i = 0; i < 5; i++) {
        if (guess[i] === targetWord[i]) {
            letterStatus[guess[i]] = 'correct';
            targetLetters[guess[i]]--;
        }
    }

    // Second pass: present letters
    for (let i = 0; i < 5; i++) {
        if (!letterStatus[guess[i]]) {
            if (targetLetters[guess[i]] > 0) {
                letterStatus[guess[i]] = 'present';
                targetLetters[guess[i]]--;
            } else {
                letterStatus[guess[i]] = 'absent';
            }
        }
    }

    // Update key colors (don't downgrade from correct to present/absent)
    keys.forEach(key => {
        const letter = key.getAttribute('data-key');
        if (letterStatus[letter]) {
            if (key.classList.contains('correct')) {
                // Keep correct
            } else if (letterStatus[letter] === 'correct') {
                key.classList.remove('present', 'absent');
                key.classList.add('correct');
            } else if (letterStatus[letter] === 'present' && !key.classList.contains('correct')) {
                key.classList.remove('absent');
                key.classList.add('present');
            } else if (letterStatus[letter] === 'absent' && !key.classList.contains('correct') && !key.classList.contains('present')) {
                key.classList.add('absent');
            }
        }
    });
}

// Show message
function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;

    if (type === 'error') {
        setTimeout(() => {
            messageEl.textContent = '';
            messageEl.className = 'message';
        }, 2000);
    }
}

// Event listeners
submitBtn.addEventListener('click', submitGuess);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        submitGuess();
    }
});

guessInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
});

newGameBtn.addEventListener('click', initGame);

// On-screen keyboard
keys.forEach(key => {
    key.addEventListener('click', () => {
        if (gameOver) return;

        const letter = key.getAttribute('data-key');

        if (letter === 'BACKSPACE') {
            guessInput.value = guessInput.value.slice(0, -1);
        } else if (guessInput.value.length < 5) {
            guessInput.value += letter;
        }

        guessInput.focus();
    });
});

// Physical keyboard support for on-screen keyboard
document.addEventListener('keydown', (e) => {
    if (gameOver) return;

    const key = e.key.toUpperCase();

    if (key === 'BACKSPACE') {
        // Already handled by input
    } else if (key === 'ENTER') {
        // Already handled by keypress
    } else if (key.length === 1 && key.match(/[A-Z]/)) {
        // Letters are handled by input
    }
});

// Create the board immediately so it's always visible
createGameBoard();

// Load words and start the game
loadWords().then(() => {
    if (WORD_LIST.length > 0) {
        initGame();
    } else {
        showMessage('Failed to load word list. Please refresh.', 'error');
    }
}).catch((error) => {
    console.error('Error initializing game:', error);
    showMessage('Failed to load word list. Please refresh.', 'error');
});
