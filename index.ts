const BOARD_SIZE = 32;

const canvasId = "app";
const app = document.getElementById(canvasId) as HTMLCanvasElement;
if (app === null) {
  throw new Error(`Could not find element with id '${canvasId}'`);
}

app.width = 400;
app.height = 400;
const ctx = app.getContext("2d");
if (ctx === null) {
  throw new Error("Could not get 2d rendering context");
}

// Handle click
app.addEventListener("click", (e) => {
    console.log(e)}
);

ctx.fillStyle = "#000000";
ctx.fillRect(0, 0, app.width, app.height);

const CELL_SIZE = app.width / BOARD_SIZE;

ctx.fillStyle = "#ffffff";
for (let i = 0; i < BOARD_SIZE; ++i){
    const x = i * CELL_SIZE;
    ctx.fillRect(x, x, CELL_SIZE, CELL_SIZE)
}