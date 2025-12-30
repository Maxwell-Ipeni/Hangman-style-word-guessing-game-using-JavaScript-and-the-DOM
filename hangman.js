const words = ["HELLO WORLD", "JAVASCRIPT", "CATALOG SYSTEM", "KIAMBU COUNTY"];

const game = {
  currentWord: "",
  solutionArray: [],
  puzzleArray: [],
  totalLeft: 0,
  lives: 6 // add lives for hangman style
};

const startBtn = document.getElementById("startGame");
const puzzleArea = document.getElementById("puzzle");
const lettersArea = document.getElementById("letters");
const scoreArea = document.getElementById("score");

startBtn.addEventListener("click", startGame);

function startGame() {
  if (words.length > 0) {
    startBtn.style.display = "none";
    puzzleArea.innerHTML = "";
    lettersArea.innerHTML = "";
    scoreArea.textContent = "";
    game.totalLeft = 0;
    game.lives = 6;

    game.currentWord = words.shift();
    game.solutionArray = game.currentWord.split("");

    builder();
  } else {
    scoreArea.textContent = "No words left!";
  }
}

function createElement(type, parent, content, className) {
  let el = document.createElement(type);
  el.className = className;
  el.textContent = content;
  parent.appendChild(el);
  return el;
}

function builder() {
  puzzleArea.innerHTML = "";
  lettersArea.innerHTML = "";
  game.puzzleArray = [];

  game.solutionArray.forEach(letter => {
    let box = createElement("span", puzzleArea, "-", "puzzleBox");
    if (letter === " ") {
      box.textContent = "";
      box.style.border = "none";
    } else {
      game.totalLeft++;
    }
    game.puzzleArray.push(box);
  });

  updateScore();

  for (let i = 65; i <= 90; i++) {
    let letter = String.fromCharCode(i);
    let letterBox = createElement("span", lettersArea, letter, "letterBox");
    letterBox.addEventListener("click", function () {
      checker(letterBox, letter);
    });
  }
}

function updateScore() {
  scoreArea.textContent = `Letters left: ${game.totalLeft} | Lives: ${game.lives}`;
  if (game.totalLeft <= 0) {
    scoreArea.textContent = "🎉 You solved it!";
    startBtn.style.display = "inline-block";
  }
  if (game.lives <= 0) {
    scoreArea.textContent = "💀 Game Over!";
    startBtn.style.display = "inline-block";
  }
}

function checker(letterBox, letter) {
  letterBox.classList.remove("letterBox");
  letterBox.classList.add("usedBox");
  letterBox.removeEventListener("click", arguments.callee);

  checkLetter(letter);
}

function checkLetter(letter) {
  let found = false;
  game.solutionArray.forEach((solLetter, index) => {
    if (solLetter.toUpperCase() === letter) {
      game.puzzleArray[index].textContent = letter;
      game.totalLeft--;
      found = true;
    }
  });

  if (!found) {
    game.lives--;
  }

  updateScore();
}
