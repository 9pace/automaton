type State = 1 | 0;
type Board = State[][];
const BOARD_SIZE = 32;

let board = initBoard(BOARD_SIZE);

const canvasId = "app";
const app = document.getElementById(canvasId) as HTMLCanvasElement;
if (app === null) {
  throw new Error(`Could not find element with id '${canvasId}'`);
}

const sliderId = "slider"
const slider = document.getElementById(sliderId) as HTMLInputElement;
if (slider === null) {
  throw new Error(`Could not find element with id '${sliderId}'`);
}

app.width = 800;
app.height = 800;
const ctx = app.getContext("2d");
if (ctx === null) {
  throw new Error("Could not get 2d rendering context");
}

// Fill canvas
ctx.fillStyle = "#000000";
ctx.fillRect(0, 0, app.width, app.height);
const CELL_SIZE = app.width / BOARD_SIZE;
renderBoard(ctx, board);

// Handle click
app.addEventListener("click", (e) => {
    const row = Math.floor(e.offsetX/CELL_SIZE);
    const col = Math.floor(e.offsetY/CELL_SIZE);
    
    if (board[row]){
        board[row][col] = 1;
    }
    renderBoard(ctx, board);
});


// Handle Dragging
let isDrawing = false;
app.addEventListener("mousedown", (e) => {
    isDrawing = true;
});

app.addEventListener("mouseup", (e) => {
    isDrawing = false;
});

app.addEventListener("mousemove", (e) => {
    if (!isDrawing) {
        return;
    }
    
    const row = Math.floor(e.offsetX/CELL_SIZE);
    const col = Math.floor(e.offsetY/CELL_SIZE);
    if (board[row]){
        board[row][col] = 1;
    }
    renderBoard(ctx, board);
});

slider.addEventListener("change", (e) => {
    sliderIntervalUpdater(ctx);
})

let intervalId = setInterval(() => {
    board = nextBoard(board);
    renderBoard(ctx,board);
}, 100);

function sliderIntervalUpdater(ctx: CanvasRenderingContext2D) {
    if (!intervalId) {
        return
    }
    clearInterval(intervalId);
    let sliderVal = Number(slider.value);
    intervalId = setInterval(() => {
        board = nextBoard(board);
        renderBoard(ctx, board);
    }, sliderVal);
}

function nextBoard(board:Board): Board{
    let nextBoard = board.map(row => [...row]);

    for (let i = 0; i < board.length; ++i) {
        for (let j = 0; j < board.length; j++){
            let neighborStateFrequencies = stateFrequencies(i, j, board);
            let numAlive = neighborStateFrequencies[1] ?? 0;
            let row = nextBoard[i];
            if (!row) continue;

            if (numAlive < 2){
                row[j] = 0;
            } else if (numAlive > 3){
                row[j] = 0;
            } else if (numAlive === 3){
                row[j] = 1;
            }
        }
    }
    return nextBoard;
}

function stateFrequencies(x: number, y: number, board: Board): Array<number> {
    let frequencies = [0, 0];
    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++){
            let row = board[x+i];
            if (!row) continue;
            let cellState = row[y+j];
            if (cellState === undefined) continue;


            if (i != 0 || j != 0) {
                frequencies[cellState] = (frequencies[cellState] ?? 0) + 1;
            }
        }
    }
    return frequencies;
}


function renderBoard(ctx: CanvasRenderingContext2D, board: Board) {
    for (let i = 0; i < board.length; ++i){
        let row = board[i];
        if (!row) continue;
        
        for (let j = 0; j < row.length; ++j){
            if (row[j] == 1){
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(i*CELL_SIZE, j*CELL_SIZE, CELL_SIZE, CELL_SIZE);
            } else {
                ctx.fillStyle = "#000000";
                ctx.fillRect(i*CELL_SIZE, j*CELL_SIZE, CELL_SIZE, CELL_SIZE);
            }
        }
    }
}

function initBoard(size: number): Board {
    let board: Board = [];

    for (let i = 0; i < size; ++i) {
     board.push(new Array(size).fill(0));
    }
    return board;
}