var numSelected = null;
var errors = 0;
var filled = 0;
var solved = false;

var board = [
    "--74916-5",
    "2---6-3-9",
    "-----7-1-",
    "-586----4",
    "--3----9-",
    "--62--187",
    "9-4-7---2",
    "67-83----",
    "81--45---"
]

var solution = [
    "387491625",
    "241568379",
    "569327418",
    "758619234",
    "123784596",
    "496253187",
    "934176852",
    "675832941",
    "812945763"
]

var emptyTiles = board.join("").split("").filter((ch) => ch === "-").length;

window.addEventListener("DOMContentLoaded", function() {
    setGame();
    document.getElementById("restart").addEventListener("click", resetGame);
    document.addEventListener("keydown", onKey);
});

function setGame() {
    const digits = document.getElementById("digits");
    const boardEl = document.getElementById("board");

    // Digits 1-9
    for (let i = 1; i <= 9; i++) {
        //<div id="1" class="number">1</div>
        let number = document.createElement("div");
        number.id = i
        number.innerText = i;
        number.addEventListener("click", selectNumber);
        number.classList.add("number");
        digits.appendChild(number);
    }

    // Board 9x9
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            if (board[r][c] != "-") {
                tile.innerText = board[r][c];
                tile.classList.add("tile-start");
            }
            if (r == 2 || r == 5) {
                tile.classList.add("horizontal-line");
            }
            if (c == 2 || c == 5) {
                tile.classList.add("vertical-line");
            }
            tile.addEventListener("click", selectTile);
            tile.classList.add("tile");
            boardEl.append(tile);
        }
    }
}

function selectNumber(){
    if (numSelected != null) {
        numSelected.classList.remove("number-selected");
    }
    numSelected = this;
    numSelected.classList.add("number-selected");
}

function onKey(e) {
    if (e.key >= "1" && e.key <= "9") {
        selectNumber.call(document.getElementById(e.key));
    }
}

function selectTile() {
    if (!numSelected || solved) {
        return;
    }
    if (this.innerText != "") {
        return;
    }

    // "0-0" "0-1" .. "3-1"
    let coords = this.id.split("-"); //["0", "0"]
    let r = parseInt(coords[0]);
    let c = parseInt(coords[1]);

    if (solution[r][c] == numSelected.id) {
        this.innerText = numSelected.id;
        this.classList.add("tile-filled");
        filled += 1;
        if (filled === emptyTiles) {
            solved = true;
            setStatus(`Solved! You finished with ${errors} mistake${errors === 1 ? "" : "s"}.`, "win");
        }
    }
    else {
        errors += 1;
        document.getElementById("errors").innerText = errors;
        this.classList.add("tile-wrong");
        setTimeout(() => this.classList.remove("tile-wrong"), 400);
    }
}

function setStatus(text, cls) {
    const status = document.getElementById("status");
    status.textContent = text;
    status.className = "status" + (cls ? " " + cls : "");
}

function resetGame() {
    errors = 0;
    filled = 0;
    solved = false;
    document.getElementById("errors").innerText = 0;
    document.querySelectorAll(".tile:not(.tile-start)").forEach((tile) => {
        tile.innerText = "";
        tile.classList.remove("tile-filled");
    });
    setStatus("Pick a number, then tap an empty tile.");
}
