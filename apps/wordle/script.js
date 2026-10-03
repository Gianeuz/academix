let words = [
  "Zebra",
  "Sling",
  "Crate",
  "Brick",
  "press",
  "truth",
  "sweet",
  "salty",
  "alert",
  "check",
  "roast",
  "toast",
  "shred",
  "cheek",
  "shock",
  "woman",
  "wreck",
  "court",
  "coast",
  "flake",
  "think",
  "smoke",
  "slant",
  "ultra",
  "vague",
  "pouch",
  "radix",
  "yeast",
  "zoned",
  "cause",
  "quick",
  "bloat",
  "level",
  "civil",
  "civic",
  "madam",
  "house",
  "delay",
];
const WORD_SET = new Set(words.map((w) => w.toUpperCase()));

let container = document.querySelector(".container");
let winScreen = document.querySelector(".win-screen");
let submitButton = document.querySelector(".submit");
let inputCount, tryCount, inputRow;
let randomWord, finalWord;
let busy = false;

//Detect touch device (coarse pointer = finger)
const isTouchDevice = () => window.matchMedia("(pointer: coarse)").matches;

//Initial Setup
const startGame = () => {
  winScreen.classList.add("hide");
  submitButton.classList.add("hide");
  container.innerHTML = "";
  inputCount = 0;
  tryCount = 0;
  finalWord = "";
  busy = false;

  //Creating the grid
  for (let i = 0; i < 6; i++) {
    let inputGroup = document.createElement("div");
    inputGroup.classList.add("input-group");
    for (let j = 0; j < 5; j++) {
      //Disabled by default. We will enable one by one
      const input = document.createElement("input");
      input.type = "text";
      input.className = "input-box";
      input.maxLength = 1;
      input.disabled = true;
      input.autocomplete = "off";
      input.addEventListener("keyup", checker);
      inputGroup.appendChild(input);
    }
    container.appendChild(inputGroup);
  }
  inputRow = document.querySelectorAll(".input-group");
  updateDivConfig(inputRow[tryCount].firstChild, false);
  randomWord = getRandom();
};

//Get random word
const getRandom = () => words[Math.floor(Math.random() * words.length)].toUpperCase();

//Update input to disabled status and set focus
const updateDivConfig = (element, disabledStatus) => {
  element.disabled = disabledStatus;
  if (!disabledStatus) {
    element.focus();
  }
};

//Logic for writing in the inputs
const checker = (e) => {
  let value = e.target.value.toUpperCase();
  if (value && !/^[A-Z]$/.test(value)) {
    // ignore non-letters
    e.target.value = "";
    return;
  }
  //disable current input box
  updateDivConfig(e.target, true);
  if (value.length == 1) {
    //if the word is less than 5 length and the button isn't backspace
    if (inputCount <= 4 && e.key != "Backspace") {
      //Attach the letter to the final word
      finalWord += value;
      if (inputCount < 4) {
        //enable next
        updateDivConfig(e.target.nextSibling, false);
      }
    }
    inputCount += 1;
    if (inputCount > 4 && isTouchDevice()) {
      submitButton.classList.remove("hide");
    }
  } else if (value.length == 0 && e.key == "Backspace") {
    //Empty input box and user pressed Backspace
    if (inputCount == 0) {
      //For first inputbox
      updateDivConfig(e.target, false);
      return false;
    }
    finalWord = finalWord.substring(0, finalWord.length - 1);
    e.target.previousSibling.value = "";
    //enable previous and decrement count
    updateDivConfig(e.target.previousSibling, false);
    inputCount -= 1;
  } else {
    // any other key on an empty box: keep it editable
    updateDivConfig(e.target, false);
  }
};

//When user presses enter/backspace and all the inputs are filled
window.addEventListener("keyup", (e) => {
  if (inputCount > 4) {
    if (e.key == "Enter") {
      validateWord();
    } else if (e.key == "Backspace") {
      inputRow[tryCount].lastChild.value = "";
      finalWord = finalWord.substring(0, finalWord.length - 1);
      updateDivConfig(inputRow[tryCount].lastChild, false);
      inputCount -= 1;
      submitButton.classList.add("hide");
    }
  }
});

submitButton.addEventListener("click", () => validateWord());

const isValidWord = async (word) => {
  if (WORD_SET.has(word)) return true;
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    return response.status !== 404;
  } catch {
    // Dictionary API unreachable: don't block the player.
    return true;
  }
};

//Comparison Logic
const validateWord = async () => {
  if (busy || inputCount <= 4 || finalWord.length !== 5) return;
  busy = true;
  submitButton.classList.add("hide");

  //Get all input boxes of current row
  let currentInputs = inputRow[tryCount].querySelectorAll(".input-box");

  //Check if it is a valid english word
  if (!(await isValidWord(finalWord))) {
    busy = false;
    alert("Please Enter Valid Word");
    if (isTouchDevice()) submitButton.classList.remove("hide");
    return false;
  }

  // Two-pass scoring so repeated letters are coloured correctly.
  let successCount = 0;
  const remaining = {};
  for (let i = 0; i < 5; i++) {
    if (finalWord[i] === randomWord[i]) {
      currentInputs[i].classList.add("correct");
      successCount += 1;
    } else {
      remaining[randomWord[i]] = (remaining[randomWord[i]] || 0) + 1;
    }
  }
  for (let i = 0; i < 5; i++) {
    if (finalWord[i] === randomWord[i]) continue;
    if (remaining[finalWord[i]] > 0) {
      currentInputs[i].classList.add("exists");
      remaining[finalWord[i]] -= 1;
    } else {
      currentInputs[i].classList.add("incorrect");
    }
  }

  //Increment try count
  tryCount += 1;
  inputCount = 0;
  finalWord = "";

  //If all letters are correct
  if (successCount == 5) {
    //Display the win banner after 1 second
    setTimeout(() => {
      winScreen.classList.remove("hide");
      winScreen.innerHTML = `
        <span>Total guesses: ${tryCount}</span>
        <button onclick="startGame()">New Game</button>
        `;
    }, 1000);
    return;
  }

  if (tryCount == 6) {
    //all attempts wrong
    winScreen.classList.remove("hide");
    winScreen.innerHTML = ` <span>You lose! The word was <b>${randomWord}</b></span>
        <button onclick="startGame()">New Game</button>`;
    return false;
  }
  //for next attempt move to first child of next row
  busy = false;
  updateDivConfig(inputRow[tryCount].firstChild, false);
};

startGame();
