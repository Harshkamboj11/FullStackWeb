const questions = [
    {
        question: "Which is the largest animal in the world",
        answers: [
                {text: "shark",correct: false},
                {text: "Blue Whale",correct: true},
                {text: "Elephant",correct: false},
                {text: "giraffe",correct: false}
        ]
    },
    {
        question: "Which is the largest desert in the world?",
        answers: [
                {text: "Kalahari",correct: false},
                {text: "Gobi",correct: false},
                {text: "Sahara",correct: false},
                {text: "Antarctica",correct: true}
        ]
    },
    {
        question: "Which is the smallest Continent in the world?",
        answers: [
                {text: "Asia",correct: false},
                {text: "Australia",correct: true},
                {text: "Arctic",correct: false},
                {text: "Africa",correct: false}
        ]
    }
];

const questionElement = document.getElementById("question")
const answerbtn = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn") 

let currentQuestionIndex = 0;
let score = 0

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1
    questionElement.innerHTML = questionNo + "." + currentQuestion.question

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.innerHTML = answer.text
        button.classList.add("btn")
        answerbtn.appendChild(button)

        if (answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
    });
}

function resetState(){
    nextButton.style.display = "none"
    while(answerbtn.firstChild){
        answerbtn.removeChild(answerbtn.firstChild)
    }
}

function selectAnswer(e){
    const selectedBtn = e.target
    const isCorrect = selectedBtn.dataset.correct === "true"
    if(isCorrect){
        selectedBtn.classList.add("correct")
    }
    else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerbtn.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        button.disabled = true
    })
    nextButton.style.display = "flex"
}

startQuiz()