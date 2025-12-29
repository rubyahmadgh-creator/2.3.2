const words = [
    { text: "غـز.......ل", answer: "ا" },
    { text: "مَــرمـَ.........", answer: "ى" },
    { text: "قِطَ.....ر", answer: "ا" },
    { text: "حَلْوَ..........", answer: "ى" }
];

let currentIndex = 0;

const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const finalScreen = document.getElementById("finalScreen");
const wordBox = document.getElementById("wordBox");
const choices = document.querySelectorAll(".choice");
const fareedVideo = document.getElementById("fareedVideo");
const introSound = document.getElementById("introSound");
const clapSound = document.getElementById("clapSound");

startBtn.onclick = () => {
    startScreen.classList.remove("active");
    gameScreen.classList.add("active");
    playFareed();
    loadWord();
};

function playFareed() {
    fareedVideo.play();
    introSound.play();
    introSound.onended = () => fareedVideo.pause();
}

function loadWord() {
    wordBox.innerText = words[currentIndex].text;
}

choices.forEach(btn => {
    btn.onclick = () => checkAnswer(btn.dataset.letter, btn);
});

function checkAnswer(letter, button) {
    if (letter === words[currentIndex].answer) {
        button.classList.add("correct");
        setTimeout(() => {
            button.classList.remove("correct");
            currentIndex++;
            if (currentIndex < words.length) {
                loadWord();
            } else {
                finishGame();
            }
        }, 800);
    } else {
        button.classList.add("wrong");
        setTimeout(() => button.classList.remove("wrong"), 500);
    }
}

function finishGame() {
    gameScreen.classList.remove("active");
    finalScreen.classList.add("active");
    clapSound.play();
    createStars();
}

function createStars() {
    for (let i = 0; i < 20; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.innerText = "⭐";
        star.style.left = Math.random() * 100 + "%";
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 2000);
    }
}
