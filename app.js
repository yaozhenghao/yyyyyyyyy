const TILE_TYPES = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
const TILE_ICONS = {
  red: '🎯',
  blue: '💎',
  green: '🍀',
  yellow: '⭐',
  purple: '🔮',
  orange: '🍊'
};
const TILE_COLORS = {
  red: '#FF6B6B',
  blue: '#4ECDC4',
  green: '#95E1D3',
  yellow: '#FFE66D',
  purple: '#DDA0DD',
  orange: '#FFA07A'
};
const BOARD_SIZE = 8;
const ANIMATION_DELAY = 300;
const TOTAL_LEVELS = 20;
const AUDIO_ENABLED = true;

let audioContext = null;

function initAudio() {
  if (!audioContext && AUDIO_ENABLED) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playSound(frequency, duration, type = 'sine', volume = 0.1) {
  if (!AUDIO_ENABLED) return;
  
  initAudio();
  if (!audioContext) return;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

function playSelectSound() {
  playSound(800, 0.1, 'sine', 0.15);
}

function playSwapSound() {
  playSound(523.25, 0.1, 'sine', 0.1);
  setTimeout(() => playSound(659.25, 0.1, 'sine', 0.1), 50);
}

function playMatchSound(count) {
  const frequencies = [523.25, 659.25, 783.99, 1046.50];
  const duration = 0.15;
  
  frequencies.slice(0, Math.min(count, frequencies.length)).forEach((freq, i) => {
    setTimeout(() => playSound(freq, duration, 'sine', 0.12), i * 50);
  });
  
  if (count >= 9) {
    playUltraMegaComboSound();
  } else if (count >= 8) {
    playMegaComboSound();
  } else if (count >= 7) {
    playUltraComboSound();
  } else if (count >= 6) {
    playSuperComboSound();
  } else if (count >= 5) {
    playSpecialComboSound();
  }
}

function playSpecialComboSound() {
  playSound(880, 0.15, 'square', 0.1);
  setTimeout(() => playSound(1108.73, 0.15, 'square', 0.1), 100);
  setTimeout(() => playSound(1318.51, 0.2, 'square', 0.12), 200);
}

function playSuperComboSound() {
  playSound(880, 0.12, 'square', 0.12);
  setTimeout(() => playSound(1108.73, 0.12, 'square', 0.12), 80);
  setTimeout(() => playSound(1318.51, 0.15, 'square', 0.14), 160);
  setTimeout(() => playSound(1567.98, 0.18, 'sine', 0.12), 240);
  setTimeout(() => playSound(1760, 0.25, 'sine', 0.15), 350);
}

function playUltraComboSound() {
  playSound(660, 0.15, 'sawtooth', 0.1);
  setTimeout(() => playSound(880, 0.15, 'sawtooth', 0.1), 100);
  setTimeout(() => playSound(1108.73, 0.15, 'sawtooth', 0.12), 200);
  setTimeout(() => playSound(1318.51, 0.2, 'sine', 0.12), 300);
  setTimeout(() => playSound(1567.98, 0.25, 'sine', 0.14), 400);
  setTimeout(() => playSound(1760, 0.3, 'sine', 0.16), 550);
}

function playMegaComboSound() {
  playSound(523.25, 0.15, 'sawtooth', 0.12);
  setTimeout(() => playSound(659.25, 0.15, 'sawtooth', 0.12), 100);
  setTimeout(() => playSound(880, 0.18, 'sawtooth', 0.14), 200);
  setTimeout(() => playSound(1108.73, 0.2, 'square', 0.14), 320);
  setTimeout(() => playSound(1318.51, 0.25, 'square', 0.15), 450);
  setTimeout(() => playSound(1760, 0.35, 'sine', 0.18), 600);
}

function playUltraMegaComboSound() {
  playSound(440, 0.15, 'sawtooth', 0.15);
  setTimeout(() => playSound(523.25, 0.15, 'sawtooth', 0.15), 100);
  setTimeout(() => playSound(659.25, 0.18, 'sawtooth', 0.15), 200);
  setTimeout(() => playSound(880, 0.2, 'square', 0.16), 320);
  setTimeout(() => playSound(1108.73, 0.25, 'square', 0.17), 450);
  setTimeout(() => playSound(1318.51, 0.3, 'sine', 0.18), 600);
  setTimeout(() => playSound(1760, 0.4, 'sine', 0.2), 800);
}

function triggerSpecialEffect(count) {
  if (count >= 9) {
    triggerUltraMegaEffect();
  } else if (count >= 8) {
    triggerMegaComboEffect();
  } else if (count >= 7) {
    triggerUltraComboEffect();
  } else if (count >= 6) {
    triggerSuperComboEffect();
  } else if (count >= 5) {
    triggerSpecialComboEffect();
  }
}

function triggerSpecialComboEffect() {
  const board = document.getElementById('board');
  board.classList.add('shake');
  showComboText('连消！', 'special');
  setTimeout(() => board.classList.remove('shake'), 500);
}

function triggerSuperComboEffect() {
  const board = document.getElementById('board');
  board.classList.add('super-shake');
  showComboText('太棒了！', 'super');
  setTimeout(() => board.classList.remove('super-shake'), 600);
}

function triggerUltraComboEffect() {
  const board = document.getElementById('board');
  board.classList.add('ultra-effect');
  showComboText('超强连消！', 'ultra');
  setTimeout(() => board.classList.remove('ultra-effect'), 700);
}

function triggerMegaComboEffect() {
  const board = document.getElementById('board');
  board.classList.add('mega-effect');
  showComboText('超级连消！', 'mega');
  setTimeout(() => board.classList.remove('mega-effect'), 800);
}

function triggerUltraMegaEffect() {
  const board = document.getElementById('board');
  board.classList.add('ultra-mega-effect');
  showComboText('终极连消！', 'ultra-mega');
  setTimeout(() => board.classList.remove('ultra-mega-effect'), 1000);
}

function showComboText(text, type = 'special') {
  const existing = document.querySelector('.combo-text');
  if (existing) existing.remove();
  
  const board = document.getElementById('board');
  const comboText = document.createElement('div');
  comboText.className = `combo-text combo-${type}`;
  comboText.textContent = text;
  board.appendChild(comboText);
  
  setTimeout(() => {
    if (comboText.parentNode) {
      comboText.remove();
    }
  }, 1200);
}

function playLevelCompleteSound() {
  const notes = [523.25, 659.25, 783.99, 1046.50, 1299.99];
  notes.forEach((freq, i) => {
    setTimeout(() => playSound(freq, 0.2, 'sine', 0.15), i * 150);
  });
}

function playGameOverSound() {
  playSound(329.63, 0.3, 'triangle', 0.15);
  setTimeout(() => playSound(293.66, 0.3, 'triangle', 0.15), 200);
  setTimeout(() => playSound(261.63, 0.4, 'triangle', 0.15), 400);
}

function playClickSound() {
  playSound(1200, 0.05, 'sine', 0.08);
}

const LEVEL_CONFIGS = [];
for (let i = 1; i <= TOTAL_LEVELS; i++) {
  const baseMoves = 42;
  const movesReduction = Math.floor((i - 1) * 0.8);
  const minMoves = 22;
  
  const baseScore = 500;
  const scoreIncrease = (i - 1) * 180;
  
  const baseTime = 120;
  const timeReduction = Math.floor((i - 1) * 2.5);
  const minTime = 65;
  
  LEVEL_CONFIGS.push({
    level: i,
    maxMoves: Math.max(minMoves, baseMoves - movesReduction),
    targetScore: baseScore + scoreIncrease,
    tileTypes: Math.min(4 + Math.floor(i / 4), 6),
    timeLimit: Math.max(minTime, baseTime - timeReduction),
    name: `第 ${i} 关`
  });
}

let board = [];
let score = 0;
let moves = 0;
let currentLevel = 1;
let gameMode = 'story';
let selectedTile = null;
let isAnimating = false;
let gameOver = false;
let levelComplete = false;
let endlessHighScore = 0;
let endlessMaxLevel = 0;
let timeLeft = 0;
let timerInterval = null;
let isPaused = false;

function getEndlessConfig(level) {
  const baseMoves = 30;
  const movesReduction = Math.floor((level - 1) * 1.2);
  const minMoves = 12;
  
  const baseScore = 600;
  const scoreIncrease = (level - 1) * 350;
  
  return {
    level: level,
    maxMoves: Math.max(minMoves, baseMoves - movesReduction),
    targetScore: baseScore + scoreIncrease,
    tileTypes: Math.min(4 + Math.floor(level / 3), 6),
    name: `第 ${level} 关`
  };
}

function getCurrentConfig() {
  if (gameMode === 'endless') {
    return getEndlessConfig(currentLevel);
  }
  return LEVEL_CONFIGS[currentLevel - 1];
}

function generateTileId() {
  return 'tile-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function getRandomTileType() {
  const config = getCurrentConfig();
  const types = TILE_TYPES.slice(0, config.tileTypes);
  return types[Math.floor(Math.random() * types.length)];
}

function createTile(row, col) {
  return {
    id: generateTileId(),
    type: getRandomTileType(),
    row: row,
    col: col,
    isMatched: false,
    isNew: false,
    isFalling: false
  };
}

function hasInitialMatch(board, row, col, type) {
  if (col >= 2) {
    if (board[row][col - 1] && board[row][col - 1].type === type &&
        board[row][col - 2] && board[row][col - 2].type === type) {
      return true;
    }
  }
  if (row >= 2) {
    if (board[row - 1] && board[row - 1][col] && board[row - 1][col].type === type &&
        board[row - 2] && board[row - 2][col] && board[row - 2][col].type === type) {
      return true;
    }
  }
  return false;
}

function createBoard() {
  const newBoard = [];
  for (let row = 0; row < BOARD_SIZE; row++) {
    newBoard[row] = [];
    for (let col = 0; col < BOARD_SIZE; col++) {
      let tile = createTile(row, col);
      while (hasInitialMatch(newBoard, row, col, tile.type)) {
        tile = createTile(row, col);
      }
      newBoard[row][col] = tile;
    }
  }
  return newBoard;
}

function isAdjacent(pos1, pos2) {
  const rowDiff = Math.abs(pos1.row - pos2.row);
  const colDiff = Math.abs(pos1.col - pos2.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

function swapTiles(board, pos1, pos2) {
  const newBoard = board.map(row => row.map(tile => ({ ...tile })));
  const temp = newBoard[pos1.row][pos1.col];
  newBoard[pos1.row][pos1.col] = newBoard[pos2.row][pos2.col];
  newBoard[pos2.row][pos2.col] = temp;
  
  newBoard[pos1.row][pos1.col].row = pos1.row;
  newBoard[pos1.row][pos1.col].col = pos1.col;
  newBoard[pos2.row][pos2.col].row = pos2.row;
  newBoard[pos2.row][pos2.col].col = pos2.col;
  
  return newBoard;
}

function findMatches(board) {
  const matches = [];
  
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE - 2; col++) {
      const type = board[row][col].type;
      if (board[row][col + 1].type === type && board[row][col + 2].type === type) {
        matches.push({ row, col }, { row, col: col + 1 }, { row, col: col + 2 });
        let k = col + 3;
        while (k < BOARD_SIZE && board[row][k].type === type) {
          matches.push({ row, col: k });
          k++;
        }
      }
    }
  }
  
  for (let col = 0; col < BOARD_SIZE; col++) {
    for (let row = 0; row < BOARD_SIZE - 2; row++) {
      const type = board[row][col].type;
      if (board[row + 1][col].type === type && board[row + 2][col].type === type) {
        matches.push({ row, col }, { row: row + 1, col }, { row: row + 2, col });
        let k = row + 3;
        while (k < BOARD_SIZE && board[k][col].type === type) {
          matches.push({ row: k, col });
          k++;
        }
      }
    }
  }
  
  const uniqueMatches = matches.filter((match, index, self) =>
    index === self.findIndex(m => m.row === match.row && m.col === match.col)
  );
  
  return uniqueMatches;
}

function removeMatches(board, matches) {
  const newBoard = board.map(row => row.map(tile => ({ ...tile })));
  matches.forEach(({ row, col }) => {
    newBoard[row][col].isMatched = true;
  });
  return newBoard;
}

function applyGravity(board) {
  const newBoard = board.map(row => row.map(tile => ({ ...tile })));
  
  for (let col = 0; col < BOARD_SIZE; col++) {
    let emptyRow = BOARD_SIZE - 1;
    
    for (let row = BOARD_SIZE - 1; row >= 0; row--) {
      if (!newBoard[row][col].isMatched) {
        if (row !== emptyRow) {
          newBoard[emptyRow][col] = {
            ...newBoard[row][col],
            row: emptyRow,
            isFalling: true
          };
          newBoard[row][col] = { ...createTile(row, col), isMatched: true };
        }
        emptyRow--;
      }
    }
    
    for (let row = emptyRow; row >= 0; row--) {
      newBoard[row][col] = { ...createTile(row, col), isNew: true, isFalling: true };
    }
  }
  
  return newBoard;
}

function clearAnimationFlags(board) {
  return board.map(row => row.map(tile => ({
    ...tile,
    isNew: false,
    isFalling: false,
    isMatched: false
  })));
}

function calculateScore(matchCount) {
  const baseScore = 10;
  const multiplier = matchCount - 2;
  return baseScore * matchCount * (1 + multiplier * 0.5);
}

function hasValidMoves(board) {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (col < BOARD_SIZE - 1) {
        const swapped = swapTiles(board, { row, col }, { row, col: col + 1 });
        if (findMatches(swapped).length > 0) return true;
      }
      if (row < BOARD_SIZE - 1) {
        const swapped = swapTiles(board, { row, col }, { row: row + 1, col });
        if (findMatches(swapped).length > 0) return true;
      }
    }
  }
  return false;
}

function renderBoard() {
  const boardElement = document.getElementById('board');
  boardElement.innerHTML = '';
  
  board.forEach((row, rowIndex) => {
    row.forEach((tile, colIndex) => {
      const tileElement = document.createElement('div');
      tileElement.className = 'tile';
      if (selectedTile && selectedTile.row === rowIndex && selectedTile.col === colIndex) {
        tileElement.classList.add('selected');
      }
      if (tile.isMatched) {
        tileElement.classList.add('matched');
      }
      if (tile.isNew || tile.isFalling) {
        tileElement.classList.add('falling');
      }
      
      tileElement.style.backgroundColor = TILE_COLORS[tile.type];
      tileElement.textContent = TILE_ICONS[tile.type];
      tileElement.onclick = () => handleTileClick(rowIndex, colIndex);
      
      boardElement.appendChild(tileElement);
    });
  });
}

function updateUI() {
  const config = getCurrentConfig();
  document.querySelector('.score').textContent = Math.floor(score);
  const movesElement = document.querySelector('.moves');
  
  if (gameMode === 'endless') {
    movesElement.textContent = '∞';
    movesElement.classList.remove('low');
  } else {
    movesElement.textContent = config.maxMoves - moves;
    if (config.maxMoves - moves <= 5) {
      movesElement.classList.add('low');
    } else {
      movesElement.classList.remove('low');
    }
  }
  
  document.querySelector('.level').textContent = config.name;
  document.querySelector('.target-score').textContent = config.targetScore;
  document.getElementById('gameModeBadge').textContent = gameMode === 'endless' ? '无限模式' : '关卡模式';
  
  const timerStat = document.querySelector('.timer-stat');
  if (gameMode === 'endless') {
    timerStat.style.display = 'none';
  } else {
    timerStat.style.display = 'block';
    updateTimerDisplay();
  }
}

function createParticles(containerId, count = 20) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  
  const colors = ['#fbbf24', '#f87171', '#34d399', '#60a5fa', '#f472b6', '#ffffff'];
  const shapes = ['star', 'sparkle', 'confetti-piece'];
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    particle.className = shape;
    
    if (shape === 'confetti-piece') {
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.transform = `rotate(${Math.random() * 360}deg)`;
    }
    
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 2}s`;
    particle.style.animationDuration = `${2 + Math.random() * 2}s`;
    
    container.appendChild(particle);
  }
}

function showGameOver() {
  stopTimer();
  document.getElementById('finalScore').textContent = Math.floor(score);
  document.getElementById('levelScore').textContent = Math.floor(score);
  document.getElementById('endlessScore').textContent = Math.floor(score);
  document.getElementById('totalScore').textContent = Math.floor(score);
  
  document.getElementById('gameOver').style.display = 'none';
  document.getElementById('levelComplete').style.display = 'none';
  document.getElementById('gameComplete').style.display = 'none';
  document.getElementById('endlessOver').style.display = 'none';
  
  if (gameMode === 'endless') {
    if (levelComplete) {
      playLevelCompleteSound();
      endlessHighScore = Math.max(endlessHighScore, score);
      endlessMaxLevel = Math.max(endlessMaxLevel, currentLevel);
      createParticles('levelParticles', 20);
      document.getElementById('levelComplete').style.display = 'flex';
    } else {
      saveEndlessScore();
      playGameOverSound();
      document.getElementById('endlessLevel').textContent = `第 ${currentLevel} 关`;
      document.getElementById('endlessOver').style.display = 'flex';
    }
  } else if (levelComplete) {
    playLevelCompleteSound();
    if (currentLevel >= TOTAL_LEVELS) {
      createParticles('gameParticles', 30);
      document.getElementById('gameComplete').style.display = 'flex';
    } else {
      createParticles('levelParticles', 20);
      document.getElementById('levelComplete').style.display = 'flex';
    }
  } else {
    playGameOverSound();
    document.getElementById('gameOver').style.display = 'flex';
  }
}

function hideGameOver() {
  document.getElementById('gameOver').style.display = 'none';
  document.getElementById('levelComplete').style.display = 'none';
  document.getElementById('gameComplete').style.display = 'none';
  document.getElementById('endlessOver').style.display = 'none';
}

function startStoryMode() {
  gameMode = 'story';
  currentLevel = 1;
  document.getElementById('mainMenu').style.display = 'none';
  document.getElementById('gameContainer').style.display = 'flex';
  initGame();
}

function startEndlessMode() {
  gameMode = 'endless';
  currentLevel = 1;
  document.getElementById('mainMenu').style.display = 'none';
  document.getElementById('gameContainer').style.display = 'flex';
  initGame();
}

function goToMenu() {
  document.getElementById('gameContainer').style.display = 'none';
  document.getElementById('mainMenu').style.display = 'flex';
  hideGameOver();
}

function nextLevel() {
  if (gameMode === 'endless') {
    currentLevel++;
    initGame();
  } else if (currentLevel < TOTAL_LEVELS) {
    currentLevel++;
    initGame();
  } else {
    createParticles('gameParticles', 30);
    document.getElementById('gameComplete').style.display = 'flex';
  }
}

function initGame() {
  board = createBoard();
  score = 0;
  moves = 0;
  selectedTile = null;
  isAnimating = false;
  gameOver = false;
  levelComplete = false;
  isPaused = false;
  
  const pauseOverlay = document.getElementById('pauseOverlay');
  const pauseBtn = document.getElementById('pauseBtn');
  const boardElement = document.getElementById('board');
  if (pauseOverlay) pauseOverlay.style.display = 'none';
  if (pauseBtn) pauseBtn.textContent = '⏸️ 暂停';
  if (boardElement) boardElement.classList.remove('paused');
  
  stopTimer();
  
  if (gameMode === 'story') {
    const config = getCurrentConfig();
    timeLeft = config.timeLimit;
    startTimer();
  }
  
  hideGameOver();
  renderBoard();
  updateUI();
}

function togglePause() {
  isPaused = !isPaused;
  
  const pauseOverlay = document.getElementById('pauseOverlay');
  const pauseBtn = document.getElementById('pauseBtn');
  const board = document.getElementById('board');
  
  if (isPaused) {
    pauseOverlay.style.display = 'flex';
    pauseBtn.textContent = '▶️ 继续';
    board.classList.add('paused');
    stopTimer();
  } else {
    pauseOverlay.style.display = 'none';
    pauseBtn.textContent = '⏸️ 暂停';
    board.classList.remove('paused');
    if (gameMode === 'story' && !gameOver) {
      startTimer();
    }
  }
}

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    if (timeLeft > 0 && !gameOver && !isAnimating) {
      timeLeft--;
      updateTimerDisplay();
      
      if (timeLeft <= 10) {
        document.querySelector('.time').classList.add('low');
      }
      
      if (timeLeft === 0) {
        gameOver = true;
        showGameOver();
      }
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimerDisplay() {
  const timeElement = document.querySelector('.time');
  if (timeElement) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timeElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

function resetGame() {
  currentLevel = 1;
  initGame();
}

async function processMatches(currentBoard, currentScore) {
  let boardState = currentBoard;
  let totalScore = currentScore;
  let matches = findMatches(boardState);
  
  while (matches.length > 0) {
    board = removeMatches(boardState, matches);
    isAnimating = true;
    renderBoard();
    
    playMatchSound(matches.length);
    triggerSpecialEffect(matches.length);
    
    await new Promise(resolve => setTimeout(resolve, ANIMATION_DELAY));
    
    totalScore += calculateScore(matches.length);
    score = totalScore;
    boardState = applyGravity(board);
    board = boardState;
    
    renderBoard();
    updateUI();
    
    await new Promise(resolve => setTimeout(resolve, ANIMATION_DELAY));
    
    boardState = clearAnimationFlags(boardState);
    board = boardState;
    matches = findMatches(boardState);
  }
  
  isAnimating = false;
  
  const config = getCurrentConfig();
  
  if (score >= config.targetScore) {
    levelComplete = true;
    gameOver = true;
    showGameOver();
  } else if (!hasValidMoves(boardState) || moves >= config.maxMoves) {
    gameOver = true;
    showGameOver();
  }
  
  renderBoard();
}

function handleTileClick(row, col) {
  if (isAnimating || gameOver) return;
  
  const clickedPosition = { row, col };
  
  if (!selectedTile) {
    selectedTile = clickedPosition;
    playSelectSound();
    renderBoard();
    return;
  }
  
  if (selectedTile.row === row && selectedTile.col === col) {
    selectedTile = null;
    renderBoard();
    return;
  }
  
  if (!isAdjacent(selectedTile, clickedPosition)) {
    selectedTile = clickedPosition;
    playSelectSound();
    renderBoard();
    return;
  }
  
  const tempSelectedTile = selectedTile;
  isAnimating = true;
  selectedTile = null;
  
  const newBoard = swapTiles(board, tempSelectedTile, clickedPosition);
  const matches = findMatches(newBoard);
  
  if (matches.length === 0) {
    setTimeout(() => {
      isAnimating = false;
      renderBoard();
    }, ANIMATION_DELAY);
    return;
  }
  
  playSwapSound();
  moves++;
  board = newBoard;
  updateUI();
  
  if (gameMode !== 'endless') {
    const config = getCurrentConfig();
    if (moves >= config.maxMoves) {
      setTimeout(() => {
        processMatches(board, score);
      }, ANIMATION_DELAY);
      return;
    }
  }
  
  processMatches(board, score);
}

const LEADERBOARD_KEY = 'match3_leaderboard';
const MAX_LEADERBOARD_ENTRIES = 10;

function getLeaderboard() {
  const data = localStorage.getItem(LEADERBOARD_KEY);
  if (!data) return [];
  return JSON.parse(data);
}

function saveScoreToLeaderboard(score) {
  const leaderboard = getLeaderboard();
  const entry = {
    score: Math.floor(score),
    date: new Date().toISOString()
  };
  
  leaderboard.push(entry);
  leaderboard.sort((a, b) => b.score - a.score);
  
  const topScores = leaderboard.slice(0, MAX_LEADERBOARD_ENTRIES);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(topScores));
  
  return topScores.findIndex(e => e.score === entry.score && e.date === entry.date) + 1;
}

function showLeaderboard() {
  document.getElementById('mainMenu').style.display = 'none';
  document.getElementById('gameContainer').style.display = 'none';
  document.getElementById('leaderboardContainer').style.display = 'flex';
  renderLeaderboard();
}

function hideLeaderboard() {
  document.getElementById('leaderboardContainer').style.display = 'none';
  document.getElementById('mainMenu').style.display = 'flex';
}

function renderLeaderboard() {
  const leaderboard = getLeaderboard();
  const listElement = document.getElementById('leaderboardList');
  
  if (leaderboard.length === 0) {
    listElement.innerHTML = `
      <div class="empty-leaderboard">
        <div class="empty-emoji">📭</div>
        <p>暂无记录</p>
        <p class="empty-desc">快去无限模式挑战高分吧！</p>
      </div>
    `;
    return;
  }
  
  listElement.innerHTML = leaderboard.map((entry, index) => {
    const rank = index + 1;
    const rankClass = `rank-${rank}`;
    const badgeClass = rank === 1 ? 'gold' : rank === 2 ? 'silver' : rank === 3 ? 'bronze' : 'other';
    const badgeEmoji = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
    
    const date = new Date(entry.date);
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
    
    return `
      <div class="leaderboard-item ${rankClass}">
        <div class="rank-badge ${badgeClass}">${badgeEmoji}</div>
        <div class="leaderboard-score">
          <div class="leaderboard-score-value">${entry.score.toLocaleString()}</div>
          <div class="leaderboard-date">${dateStr}</div>
        </div>
      </div>
    `;
  }).join('');
}

function clearLeaderboard() {
  if (confirm('确定要清空所有记录吗？')) {
    localStorage.removeItem(LEADERBOARD_KEY);
    renderLeaderboard();
  }
}

function saveEndlessScore() {
  saveScoreToLeaderboard(score);
}
