let score = 0;

function addPoint() {
    score+=5;
    document.getElementById("score").textContent = score;

    if (score === 10) {
        alert("Nice! You reached 10 points!");
    }

    if (score === 50) {
        alert("You're getting good!");
    }

    if (score === 100) {
        alert("100 POINTS! 🔥");
    }
}
