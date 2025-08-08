
alert("Welcome to the Secret Number Game!");

var secretNumber = 7;

function checkGuess() {
    var guess = document.getElementById("userGuess").value;
    var result = document.getElementById("resultMessage");

    if (guess === "") {
        result.textContent = "Please enter a number!";
        result.style.color = "#0da3a3";
    } else if (isNaN(guess)) {
        result.textContent = "Invalid input. Enter a valid number!";
        result.style.color = "red";
    } else if (Number(guess) === secretNumber) {
        result.textContent = "🎉 Correct! You win.";
        result.style.color = "#3bfc00";
    } else {
        result.textContent = "❌ Wrong guess! Try again.";
        result.style.color = " rgba(231, 35, 35, 1)";
    }
}

const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️ Light Mode";
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
    }
});
