let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let userGuess = document.getElementById("guessInput").value;
    let message = document.getElementById("message");
    let attemptsText = document.getElementById("attempts");

    attempts++;

    if (userGuess > randomNumber) {
        message.innerHTML = "Lower number please!";
    }
    else if (userGuess < randomNumber) {
        message.innerHTML = "Higher number please!";
    }
    else {
        message.innerHTML = "🎉 Congrats! You guessed it!";
        attemptsText.innerHTML = "Total Attempts: " + attempts;
    }
}
