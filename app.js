// ===== SELECT ELEMENTS =====
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgame = document.querySelector("#new-game");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

// ===== GAME STATE =====
let turnO = true; // true => Player O, false => Player X

// ===== WINNING PATTERNS =====
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// ===== SOUND EFFECTS =====
const clickSound = new Audio("music/button click.mp3");  // play on every move
const winSound = new Audio("music/winner.mp3");      // play when someone wins
const drawSound = new Audio("music/draw.mp3");    // play on draw

// ===== RESET GAME =====
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
    msg.innerText = "";
    // Remove winning highlights
    boxes.forEach(box => box.classList.remove("win"));
};

// ===== HANDLE PLAYER MOVE =====
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "#b0413e";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#191913";
            turnO = true;
        }

        clickSound.play();
        box.disabled = true;

        checkWinner();
    });
});

// ===== DISABLE ALL BOXES =====
const disabledBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// ===== ENABLE ALL BOXES =====
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// ===== SHOW WINNER =====
const showWinner = (winner) => {
    msg.innerText = `Congratulations 🎉 Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    winSound.play();
    disabledBoxes();
};

// ===== CHECK DRAW =====
const checkDraw = () => {
    return Array.from(boxes).every((box) => box.innerText !== "");
};

// ===== HIGHLIGHT WINNING BOXES =====
const highlightWinningBoxes = (pattern) => {
    pattern.forEach((index) => {
        boxes[index].classList.add("win");
    });
};

// ===== CHECK WINNER =====
const checkWinner = () => {
    let winnerFound = false;

    for (let pattern of winPatterns) {
        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;

        if (position1 !== "" && position2 !== "" && position3 !== "") {
            if (position1 === position2 && position2 === position3) {
                highlightWinningBoxes(pattern);
                setTimeout(() => {
                    showWinner(position1);
                }, 300); // small delay for smooth animation
                winnerFound = true;
                break;
            }
        }
    }

    // Draw condition
    if (!winnerFound && checkDraw()) {
        msg.innerText = "It's a Draw! 🤝";
        msgcontainer.classList.remove("hide");
        drawSound.play();
        disabledBoxes();
    }
};

// ===== EVENT LISTENERS =====
newgame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);