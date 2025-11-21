const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const playerTurnEl = document.getElementById('playerTurn');
const restartBtn = document.getElementById('restartBtn');
const xWinsEl = document.getElementById('xWins');
const oWinsEl = document.getElementById('oWins');
const drawsEl = document.getElementById('draws');

let board = Array(9).fill(null);
let turn = 'X';
let running = true;

let scores = {x:0, o:0, draws:0};

function drawBoard(){
    boardEl.innerHTML = '';
    board.forEach((cell, i) => {
        const btn = document.createElement('button');
        btn.className = 'cell';
        btn.setAttribute('data-index', i);
        btn.addEventListener('click', () => handleMove(i));
        boardEl.appendChild(btn);
    });
}

function handleMove(index){
    if(!running || board[index]) return;
    board[index] = turn;
    const cell = boardEl.querySelector(`[data-index="${index}"]`);
    cell.classList.add(turn.toLowerCase());
    const mark = document.createElement('span');
    mark.textContent = turn;
    mark.className = 'mark-anim';
    cell.appendChild(mark);

    const winInfo = checkWin();
    if(winInfo){
        running = false;
        highlightWin(winInfo);
        statusEl.textContent = winInfo.winner === 'Draw' ? 'Draw!' : `${winInfo.winner} wins!`;
        if(winInfo.winner === 'X') scores.x++;
        else if(winInfo.winner === 'O') scores.o++;
        else scores.draws++;
        renderScores();
        return;
    }

    turn = turn === 'X' ? 'O' : 'X';
    playerTurnEl.textContent = turn;
}

function checkWin(){
    const lines = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for(const line of lines){
        const [a,b,c] = line;
        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            return {winner: board[a], line};
        }
    }
    if(board.every(Boolean)) return {winner:'Draw'};
    return null;
}

function highlightWin(winInfo){
    if(winInfo.winner === 'Draw'){
        boardEl.querySelectorAll('.cell').forEach(c=> c.classList.add('win'));
        setTimeout(()=> boardEl.querySelectorAll('.cell').forEach(c=> c.classList.remove('win')),1200);
        return;
    }
    winInfo.line.forEach(i => {
        const el = boardEl.querySelector(`[data-index="${i}"]`);
        if(el) el.classList.add('win');
    });
}

function resetBoard(){
    board = Array(9).fill(null);
    running = true;
    turn = 'X';
    playerTurnEl.textContent = turn;
    statusEl.textContent = 'Current: ';
    drawBoard();
}

function renderScores(){
    xWinsEl.textContent = scores.x;
    oWinsEl.textContent = scores.o;
    drawsEl.textContent = scores.draws;
}

restartBtn.addEventListener('click', () => resetBoard());

drawBoard();
renderScores();