const board = document.getElementById("board");

const pieces = {
    rook: "♜",
    knight: "♞",
    bishop: "♝",
    queen: "♛",
    king: "♚",
    pawn: "♟"
};

let selected = null;

function createBoard() {
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement("div");
            square.classList.add("square");
            square.dataset.row = row;
            square.dataset.col = col;

            if ((row + col) % 2 === 0) {
                square.classList.add("white");
            } else {
                square.classList.add("black");
            }

            square.addEventListener("click", () => selectSquare(square));
            board.appendChild(square);
        }
    }
}

function selectSquare(square) {
    clearHighlights();

    if (square.textContent !== "") {
        selected = square;
        showMoves(square);
    }
}

function showMoves(square) {
    const row = parseInt(square.dataset.row);
    const col = parseInt(square.dataset.col);

    // Exemplo: movimentação simples do Rei
    const moves = [
        [row+1, col], [row-1, col],
        [row, col+1], [row, col-1],
        [row+1, col+1], [row-1, col-1],
        [row+1, col-1], [row-1, col+1]
    ];

    moves.forEach(move => {
        if (move[0] >= 0 && move[0] < 8 && move[1] >= 0 && move[1] < 8) {
            const target = document.querySelector(
                `[data-row='${move[0]}'][data-col='${move[1]}']`
            );
            target.classList.add("highlight");
        }
    });
}

function clearHighlights() {
    document.querySelectorAll(".square").forEach(sq => {
        sq.classList.remove("highlight");
    });
}

createBoard();

// Coloca um rei no centro
document.querySelector("[data-row='4'][data-col='4']").textContent = pieces.king;