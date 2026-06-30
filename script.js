let score = 0;
let currentQuestion = 0;
const restartBtn = document.getElementById("restart-btn");
const question = document.getElementById("question");
const nextBtn = document.getElementById("next-btn");
const answerButtons = document.querySelectorAll(".answer-btn");


let userAnswers = [];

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

    
    question.innerHTML = `
        <div style="margin-bottom: 15px; font-size: 14px; color: #666; font-weight: bold;">
            Question ${currentQuestion + 1}/${questions.length}
        </div>
        <strong>${q.question}</strong>
    `;

    answerButtons.forEach((button, index) => {
        button.textContent = q.answers[index];
        button.style.display = "block"; 
        button.classList.remove("selected"); 
        button.disabled = false;
    });

    nextBtn.style.display = "none";
}


answerButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        answerButtons.forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");

       
        userAnswers[currentQuestion] = index;

        nextBtn.style.display = "block";
    });
});

nextBtn.addEventListener("click", () => {
    
    if (userAnswers[currentQuestion] === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    // Hide selection buttons
    answerButtons.forEach(button => {
        button.style.display = "none";
    });
    nextBtn.style.display = "none";

    
    let resultsHTML = `<h3>Quiz Finished! Your final score is ${score}/${questions.length}</h3><br><br>`;
    resultsHTML += `<h4>Review Your Answers:</h4><br>`;

    questions.forEach((q, qIndex) => {
        const chosenIndex = userAnswers[qIndex];
        const correctIndex = q.correct;
        
        const chosenText = q.answers[chosenIndex];
        const correctText = q.answers[correctIndex];

        resultsHTML += `
            <div style="margin-bottom: 20px; text-align: left; background: #f9f9f9; padding: 15px; border-radius: 10px; border-left: 5px solid ${chosenIndex === correctIndex ? '#4CAF50' : '#f44336'}">
                <strong>Q${qIndex + 1}: ${q.question}</strong><br>
        `;
        
        if (chosenIndex === correctIndex) {
            resultsHTML += `<span style="color: #4CAF50;">✔️ Your Answer: ${chosenText} (Correct)</span><br>`;
        } else {
            resultsHTML += `<span style="color: #f44336;">❌ Your Answer: ${chosenText}</span><br>`;
            resultsHTML += `<span style="color: #4CAF50;">💡 Correct Answer: ${correctText}</span><br>`;
        }
        resultsHTML += `</div>`;
    });

    question.innerHTML = resultsHTML;
}

restartBtn.addEventListener("click", () => {
    score = 0;
    currentQuestion = 0;
    userAnswers = [];
    showQuestion();
});

showQuestion();