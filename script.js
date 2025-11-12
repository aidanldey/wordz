// Word list of valid 5-letter words
const WORD_LIST = [
    'ABOUT', 'ABOVE', 'ABUSE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADULT', 'AFTER', 'AGAIN',
    'AGENT', 'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT', 'ALIGN', 'ALIKE', 'ALIVE', 'ALLOW',
    'ALONE', 'ALONG', 'ALTER', 'ANGEL', 'ANGER', 'ANGLE', 'ANGRY', 'APART', 'APPLE', 'APPLY',
    'ARENA', 'ARGUE', 'ARISE', 'ARRAY', 'ASIDE', 'ASSET', 'AUDIO', 'AVOID', 'AWARD', 'AWARE',
    'BADLY', 'BAKER', 'BASES', 'BASIC', 'BASIS', 'BEACH', 'BEGAN', 'BEGIN', 'BEING', 'BELOW',
    'BENCH', 'BILLY', 'BIRTH', 'BLACK', 'BLAME', 'BLIND', 'BLOCK', 'BLOOD', 'BOARD', 'BOOST',
    'BOOTH', 'BOUND', 'BRAIN', 'BRAND', 'BREAD', 'BREAK', 'BREED', 'BRIEF', 'BRING', 'BROAD',
    'BROKE', 'BROWN', 'BUILD', 'BUILT', 'BUYER', 'CABLE', 'CALIF', 'CARRY', 'CATCH', 'CAUSE',
    'CHAIN', 'CHAIR', 'CHART', 'CHASE', 'CHEAP', 'CHECK', 'CHEST', 'CHIEF', 'CHILD', 'CHINA',
    'CHOSE', 'CIVIL', 'CLAIM', 'CLASS', 'CLEAN', 'CLEAR', 'CLICK', 'CLOCK', 'CLOSE', 'COACH',
    'COAST', 'COULD', 'COUNT', 'COURT', 'COVER', 'CRAFT', 'CRASH', 'CRAZY', 'CREAM', 'CRIME',
    'CROSS', 'CROWD', 'CROWN', 'CRUDE', 'CYCLE', 'DAILY', 'DANCE', 'DATED', 'DEALT', 'DEATH',
    'DEBUT', 'DELAY', 'DEPTH', 'DOING', 'DOUBT', 'DOZEN', 'DRAFT', 'DRAMA', 'DRANK', 'DRAWN',
    'DREAM', 'DRESS', 'DRILL', 'DRINK', 'DRIVE', 'DROVE', 'DYING', 'EAGER', 'EARLY', 'EARTH',
    'EIGHT', 'ELITE', 'EMPTY', 'ENEMY', 'ENJOY', 'ENTER', 'ENTRY', 'EQUAL', 'ERROR', 'EVENT',
    'EVERY', 'EXACT', 'EXIST', 'EXTRA', 'FAITH', 'FALSE', 'FAULT', 'FIBER', 'FIELD', 'FIFTH',
    'FIFTY', 'FIGHT', 'FINAL', 'FIRST', 'FIXED', 'FLASH', 'FLEET', 'FLOOR', 'FLUID', 'FOCUS',
    'FORCE', 'FORTH', 'FORTY', 'FORUM', 'FOUND', 'FRAME', 'FRANK', 'FRAUD', 'FRESH', 'FRONT',
    'FRUIT', 'FULLY', 'FUNNY', 'GIANT', 'GIVEN', 'GLASS', 'GLOBE', 'GOING', 'GRACE', 'GRADE',
    'GRAND', 'GRANT', 'GRASS', 'GREAT', 'GREEN', 'GROSS', 'GROUP', 'GROWN', 'GUARD', 'GUESS',
    'GUEST', 'GUIDE', 'HAPPY', 'HARRY', 'HEART', 'HEAVY', 'HENCE', 'HENRY', 'HORSE', 'HOTEL',
    'HOUSE', 'HUMAN', 'IDEAL', 'IMAGE', 'INDEX', 'INNER', 'INPUT', 'ISSUE', 'JAPAN', 'JIMMY',
    'JOINT', 'JONES', 'JUDGE', 'KNOWN', 'LABEL', 'LARGE', 'LASER', 'LATER', 'LAUGH', 'LAYER',
    'LEARN', 'LEASE', 'LEAST', 'LEAVE', 'LEGAL', 'LEMON', 'LEVEL', 'LEWIS', 'LIGHT', 'LIMIT',
    'LINKS', 'LIVES', 'LOCAL', 'LOGIC', 'LOOSE', 'LOWER', 'LUCKY', 'LUNCH', 'LYING', 'MAGIC',
    'MAJOR', 'MAKER', 'MARCH', 'MARIA', 'MATCH', 'MAYBE', 'MAYOR', 'MEANT', 'MEDIA', 'METAL',
    'MIGHT', 'MINOR', 'MINUS', 'MIXED', 'MODEL', 'MONEY', 'MONTH', 'MORAL', 'MOTOR', 'MOUNT',
    'MOUSE', 'MOUTH', 'MOVE', 'MOVIE', 'MUSIC', 'NEEDS', 'NEVER', 'NEWLY', 'NIGHT', 'NOISE',
    'NORTH', 'NOTED', 'NOVEL', 'NURSE', 'OCCUR', 'OCEAN', 'OFFER', 'OFTEN', 'ORDER', 'OTHER',
    'OUGHT', 'PAINT', 'PANEL', 'PAPER', 'PARTY', 'PEACE', 'PETER', 'PHASE', 'PHONE', 'PHOTO',
    'PIECE', 'PILOT', 'PITCH', 'PLACE', 'PLAIN', 'PLANE', 'PLANT', 'PLATE', 'POINT', 'POUND',
    'POWER', 'PRESS', 'PRICE', 'PRIDE', 'PRIME', 'PRINT', 'PRIOR', 'PRIZE', 'PROOF', 'PROUD',
    'PROVE', 'QUEEN', 'QUICK', 'QUIET', 'QUITE', 'RADIO', 'RAISE', 'RANGE', 'RAPID', 'RATIO',
    'REACH', 'READY', 'REFER', 'RIGHT', 'RIVAL', 'RIVER', 'ROBIN', 'ROCKY', 'ROGER', 'ROMAN',
    'ROUGH', 'ROUND', 'ROUTE', 'ROYAL', 'RURAL', 'SCALE', 'SCENE', 'SCOPE', 'SCORE', 'SENSE',
    'SERVE', 'SEVEN', 'SHALL', 'SHAPE', 'SHARE', 'SHARP', 'SHEET', 'SHELF', 'SHELL', 'SHIFT',
    'SHINE', 'SHIRT', 'SHOCK', 'SHOOT', 'SHORT', 'SHOWN', 'SIGHT', 'SINCE', 'SIXTH', 'SIXTY',
    'SIZED', 'SKILL', 'SLEEP', 'SLIDE', 'SMALL', 'SMART', 'SMILE', 'SMITH', 'SMOKE', 'SOLID',
    'SOLVE', 'SORRY', 'SOUND', 'SOUTH', 'SPACE', 'SPARE', 'SPEAK', 'SPEED', 'SPEND', 'SPENT',
    'SPLIT', 'SPOKE', 'SPORT', 'STAFF', 'STAGE', 'STAKE', 'STAND', 'START', 'STATE', 'STEAM',
    'STEEL', 'STICK', 'STILL', 'STOCK', 'STONE', 'STOOD', 'STORE', 'STORM', 'STORY', 'STRIP',
    'STUCK', 'STUDY', 'STUFF', 'STYLE', 'SUGAR', 'SUITE', 'SUPER', 'SWEET', 'TABLE', 'TAKEN',
    'TASTE', 'TAXES', 'TEACH', 'TERRY', 'TEXAS', 'THANK', 'THEFT', 'THEIR', 'THEME', 'THERE',
    'THESE', 'THICK', 'THING', 'THINK', 'THIRD', 'THOSE', 'THREE', 'THREW', 'THROW', 'TIGHT',
    'TIMES', 'TITLE', 'TODAY', 'TOPIC', 'TOTAL', 'TOUCH', 'TOUGH', 'TOWER', 'TRACK', 'TRADE',
    'TRAIN', 'TREAT', 'TREND', 'TRIAL', 'TRIED', 'TRIES', 'TRUCK', 'TRULY', 'TRUST', 'TRUTH',
    'TWICE', 'UNDER', 'UNDUE', 'UNION', 'UNITY', 'UNTIL', 'UPPER', 'UPSET', 'URBAN', 'USAGE',
    'USUAL', 'VALID', 'VALUE', 'VIDEO', 'VIRUS', 'VISIT', 'VITAL', 'VOCAL', 'VOICE', 'WASTE',
    'WATCH', 'WATER', 'WHEEL', 'WHERE', 'WHICH', 'WHILE', 'WHITE', 'WHOLE', 'WHOSE', 'WOMAN',
    'WOMEN', 'WORLD', 'WORRY', 'WORSE', 'WORST', 'WORTH', 'WOULD', 'WOUND', 'WRITE', 'WRONG',
    'WROTE', 'YIELD', 'YOUNG', 'YOUTH'
];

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

// Initialize game
function initGame() {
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

    if (!WORD_LIST.includes(guess)) {
        showMessage('Not a valid word!', 'error');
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

// Start the game
initGame();
