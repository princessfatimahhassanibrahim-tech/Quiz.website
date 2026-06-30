let score = 0;
let currentQuestion = 0;
const restartBtn = document.getElementById("restart-btn");
const question = document.getElementById("question");
const nextBtn = document.getElementById("next-btn");
const answerButtons = document.querySelectorAll(".answer-btn");

const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyper Transfer Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language styles web pages?",
        answers: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        correct: 1
    },
    {
        question: "Which language makes websites interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "Photoshop"
        ],
        correct: 2
    },
    {
        question: "Which tag creates the largest heading?",
        answers: [
            "<h6>",
            "<h1>",
            "<head>",
            "<p>"
        ],
        correct: 1
    },
    {
        question: "Which tag creates a paragraph?",
        answers: [
            "<img>",
            "<h1>",
            "<div>",
            "<p>"
        ],
        correct: 3
    }
];

function showQuestion() {
    const q = questions[currentQuestion];

    question.textContent =
        `Question ${currentQuestion + 1}/${questions.length}: ${q.question}`;

    answerButtons.forEach((button, index) => {
        button.textContent = q.answers[index];
        
        button.classList.remove("correct", "wrong");
        button.disabled = false;
    });
}


answerButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        const correctIndex = questions[currentQuestion].correct;

        if (index === correctIndex) {
            score++;
            button.classList.add("correct");
        } else {
    
            button.classList.add("wrong");
            
            
            answerButtons[correctIndex].classList.add("correct");
        }

        
        answerButtons.forEach(btn => {
            btn.disabled = true;
        });
    });
});

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        question.textContent =
            `Quiz Finished! Your score is ${score}/${questions.length}`;

        answerButtons.forEach(button => {
            button.style.display = "none";
        });

        nextBtn.style.display = "none";
    }
});

restartBtn.addEventListener("click", () => {
    score = 0;
    currentQuestion = 0;

    answerButtons.forEach(button => {
        button.style.display = "block";
    });

    nextBtn.style.display = "block";

    showQuestion();
});

// Start the quiz
showQuestion();