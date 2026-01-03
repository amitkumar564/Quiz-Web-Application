const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: 3
    },
    {
        question: "Inside which HTML element do we put JavaScript?",
        options: ["<js>", "<script>", "<javascript>", "<scripting>"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "**"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");
const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

startBtn.onclick = () => {
    startScreen.classList.add("hide");
    quizScreen.classList.remove("hide");
    loadQuestion();
};

function loadQuestion() {
    selectedOption = null;
    questionEl.textContent = questions[currentQuestion].question;

    optionsEl.forEach((option, index) => {
        option.textContent = questions[currentQuestion].options[index];
        option.classList.remove("selected");

        option.onclick = () => {
            optionsEl.forEach(opt => opt.classList.remove("selected"));
            option.classList.add("selected");
            selectedOption = index;
        };
    });
}

nextBtn.onclick = () => {
    if (selectedOption === null) {
        alert("Please select an option");
        return;
    }

    if (selectedOption === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        quizScreen.classList.add("hide");
        resultScreen.classList.remove("hide");
        scoreEl.textContent = `${score} / ${questions.length}`;
    }
};
