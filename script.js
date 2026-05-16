// Database dictionary of words and corresponding hints
const wordsList = [
    { word: "python", hint: "A popular programming language named after a snake" },
    { word: "canvas", hint: "An HTML element used to draw graphics on screen" },
    { word: "github", hint: "An online platform for hosting code repositories" },
    { word: "javascript", hint: "The programming language that runs web logic" },
    { word: "matrix", hint: "A rectangular grid arrangement of numbers or items" },
    { word: "computer", hint: "An electronic machine that processes code data" },
    { word: "window", hint: "The square rectangular frame viewport area of a browser" }
];

let correctWord = "";

// Launch a random puzzle right away
initGame();

function initGame() {
    // Pick a random object entry out of our dictionary array
    let randomObj = wordsList[Math.floor(Math.random() * wordsList.length)];
    correctWord = randomObj.word;

    // Convert string word characters into individual array segments
    let wordArray = correctWord.split("");
    
    // Scramble the array positioning sequence using a sorting formula
    for (let i = wordArray.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        // Swap values
        let temp = wordArray[i];
        wordArray[i] = wordArray[j];
        wordArray[j] = temp;
    }

    // Force re-scramble if it accidentally sorts into the correct spelling layout
    if (wordArray.join("") === correctWord) {
        return initGame();
    }

    // Render text contents inside elements
    document.getElementById("scrambled-word").innerText = wordArray.join(" ").toUpperCase();
    document.getElementById("hint-text").innerText = randomObj.hint;
    
    // Clear message and input box fields for the next round
    const msg = document.getElementById("msg-display");
    msg.innerText = "Try to guess the word!";
    msg.className = "";
    document.getElementById("user-guess").value = "";
}

function checkWord() {
    let userGuess = document.getElementById("user-guess").value.toLowerCase().trim();
    const msg = document.getElementById("msg-display");

    if (!userGuess) {
        msg.innerText = "⚠️ Please enter a word guess first!";
        msg.className = "incorrect";
        return;
    }

    // Evaluate input text match parameters
    if (userGuess === correctWord) {
        msg.innerText = `🎉 Correct! The word was indeed: ${correctWord.toUpperCase()}`;
        msg.className = "correct";
    } else {
        msg.innerText = `❌ Incorrect! ${userGuess.toUpperCase()} is not right. Try again!`;
        msg.className = "incorrect";
    }
}
