(() => {
    const words = [
        "camera",
        "documentary",
        "filmmaking",
        "storytelling",
        "cinematography",
        "advertising",
        "whitewater",
        "mountain",
        "screenplay",
        "roommate",
        "portfolio",
        "frankfurt"
    ];
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const maxWrongGuesses = 6;
    const keyboard = document.querySelector("#keyboard");
    const wordDisplay = document.querySelector("#word-display");
    const status = document.querySelector("#game-status");
    const wrongCount = document.querySelector("#wrong-count");
    const wrongLettersDisplay = document.querySelector("#wrong-letters");
    const newGameButton = document.querySelector("#new-game");
    const figureParts = document.querySelectorAll(".figure-part");

    let word = "";
    let guessedLetters = new Set();
    let missedLetters = [];
    let gameOver = false;

    function startGame() {
        const previousWord = word;
        const availableWords = words.filter((candidate) => candidate !== previousWord);
        word = availableWords[Math.floor(Math.random() * availableWords.length)].toUpperCase();
        guessedLetters = new Set();
        missedLetters = [];
        gameOver = false;
        wrongCount.textContent = "0";
        wrongLettersDisplay.textContent = "None";
        status.textContent = "Choose a letter to begin.";
        figureParts.forEach((part) => part.classList.remove("visible"));
        renderWord();
        renderKeyboard();
    }

    function renderWord(reveal = false) {
        wordDisplay.replaceChildren();
        [...word].forEach((letter) => {
            const slot = document.createElement("span");
            slot.className = "word-slot";
            slot.setAttribute("aria-hidden", "true");
            slot.textContent = reveal || guessedLetters.has(letter) ? letter : "";
            wordDisplay.append(slot);
        });
    }

    function renderKeyboard() {
        keyboard.replaceChildren();
        [...alphabet].forEach((letter) => {
            const button = document.createElement("button");
            button.className = "letter-key";
            button.type = "button";
            button.textContent = letter;
            button.setAttribute("aria-label", `Guess ${letter}`);
            button.addEventListener("click", () => guessLetter(letter, button));
            keyboard.append(button);
        });
    }

    function guessLetter(letter, button) {
        if (gameOver || guessedLetters.has(letter)) return;

        guessedLetters.add(letter);
        button.disabled = true;

        if (word.includes(letter)) {
            button.classList.add("correct");
            renderWord();

            if ([...word].every((character) => guessedLetters.has(character))) {
                gameOver = true;
                status.textContent = `You got it! The word was ${word}.`;
                disableKeyboard();
            } else {
                status.textContent = `Good guess! ${letter} is in the word.`;
            }
            return;
        }

        button.classList.add("incorrect");
        missedLetters.push(letter);
        wrongCount.textContent = String(missedLetters.length);
        wrongLettersDisplay.textContent = missedLetters.join(", ");
        figureParts.forEach((part) => {
            if (Number(part.dataset.miss) === missedLetters.length) {
                part.classList.add("visible");
            }
        });

        if (missedLetters.length === maxWrongGuesses) {
            gameOver = true;
            renderWord(true);
            status.textContent = `Game over. The word was ${word}.`;
            disableKeyboard();
        } else {
            status.textContent = `No ${letter}. Try another letter.`;
        }
    }

    function disableKeyboard() {
        keyboard.querySelectorAll("button").forEach((button) => {
            button.disabled = true;
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || !/^[a-z]$/i.test(event.key)) return;
        const letter = event.key.toUpperCase();
        const button = [...keyboard.querySelectorAll("button")].find((key) => key.textContent === letter);
        if (button && !button.disabled) button.click();
    });

    newGameButton.addEventListener("click", startGame);
    startGame();
})();
