type State = 1 | 0;
type Board = State[][];
declare const BOARD_SIZE = 32;
declare let board: Board;
declare const canvasId = "app";
declare const app: HTMLCanvasElement;
declare const sliderId = "slider";
declare const slider: HTMLInputElement;
declare const ctx: CanvasRenderingContext2D | null;
declare const CELL_SIZE: number;
declare let isDrawing: boolean;
declare let intervalId: number;
declare function sliderIntervalUpdater(ctx: CanvasRenderingContext2D): void;
declare function nextBoard(board: Board): Board;
declare function stateFrequencies(x: number, y: number, board: Board): Array<number>;
declare function renderBoard(ctx: CanvasRenderingContext2D, board: Board): void;
declare function initBoard(size: number): Board;
//# sourceMappingURL=index.d.ts.map