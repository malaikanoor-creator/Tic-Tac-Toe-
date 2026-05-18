const cells = document.querySelectorAll('.cell');
    const overlay = document.getElementById('overlay');
    const resultTitle = document.getElementById('result-title');
    const resultSub = document.getElementById('result-sub');
    const resultEmoji = document.getElementById('result-emoji');
    const turnDot = document.getElementById('turn-dot');
    const turnText = document.getElementById('turn-text');
    const xScoreEl = document.getElementById('x-score');
    const oScoreEl = document.getElementById('o-score');
    const cardX = document.getElementById('card-x');
    const cardO = document.getElementById('card-o');

    let currentPlayer = 'X';
    let board = Array(9).fill('');
    let xScore = 0, oScore = 0;
    let gameOver = false;

    const patterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const i = parseInt(cell.dataset.index);
            if (board[i] || gameOver) return;

            makeMove(i, currentPlayer);

            if (!gameOver) {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                updateTurn();
            }
        });
    });

    function makeMove(i, player) {
        board[i] = player;
        cells[i].textContent = player;
        cells[i].classList.add(player, 'taken');

        const winner = checkWinner();
        if (winner) {
            highlightWin(winner.pattern);
            updateScore(player);
            setTimeout(() => showResult(player), 500);
            gameOver = true;
        } else if (board.every(c => c)) {
            setTimeout(() => showDraw(), 500);
            gameOver = true;
        }
    }

    function checkWinner() {
        for (let p of patterns) {
            const [a,b,c] = p;
            if (board[a] && board[a] === board[b] && board[b] === board[c]) {
                return { winner: board[a], pattern: p };
            }
        }
        return null;
    }

    function highlightWin(pattern) {
        pattern.forEach(i => cells[i].classList.add('win'));
    }

    function updateScore(player) {
        if (player === 'X') { xScore++; xScoreEl.textContent = xScore; }
        else { oScore++; oScoreEl.textContent = oScore; }
    }

    function showResult(player) {
        resultTitle.textContent = `Player ${player} Wins!`;
        resultTitle.className = `result-title ${player.toLowerCase()}`;
        resultEmoji.textContent = '🎉';
        resultSub.textContent = 'Great move! Play again?';
        overlay.classList.add('show');
    }

    function showDraw() {
        resultTitle.textContent = "It's a Draw!";
        resultTitle.className = 'result-title draw';
        resultEmoji.textContent = '🤝';
        resultSub.textContent = 'Evenly matched!';
        overlay.classList.add('show');
    }

    function updateTurn() {
        turnDot.className = `turn-dot ${currentPlayer.toLowerCase()}`;
        turnText.textContent = `Player ${currentPlayer}'s turn`;
        cardX.classList.toggle('active-x', currentPlayer === 'X');
        cardO.classList.toggle('active-o', currentPlayer === 'O');
    }

    function newGame() {
        board = Array(9).fill('');
        gameOver = false;
        currentPlayer = 'X';
        cells.forEach(c => {
            c.textContent = '';
            c.className = 'cell';
        });
        overlay.classList.remove('show');
        updateTurn();
    }

    function resetScore() {
        xScore = 0; oScore = 0;
        xScoreEl.textContent = 0;
        oScoreEl.textContent = 0;
        newGame();
    }

    document.getElementById('new-btn').addEventListener('click', newGame);
    document.getElementById('reset-btn').addEventListener('click', resetScore);
    document.getElementById('play-again-btn').addEventListener('click', newGame);