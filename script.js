const quizData = [
    {
        question: "Which of the following is a markup language?",
        a: "HTML",
        b: "CSS",
        c: "JAVASCRIPT",
        d: "PHP",
        correct: "a",
    },
    {
        question: "Which language is used for styling web pages?",
        a: "HTML",
        b: "CSS",
        c: "Python",
        d: "Java",
        correct: "b",
    },
    {
        question: "Which language is used for web development as backend?",
        a: "PHP",
        b: "CSS",
        c: "HTML",
        d: "SQL",
        correct: "a",
    },
    {
        question: "Which of the following is used to make web pages interactive?",
        a: "HTML",
        b: "CSS",
        c: "JavaScript",
        d: "SQL",
        correct: "c",
    },
    {
        question: "Which of the following is a database language?",
        a: "HTML",
        b: "CSS",
        c: "SQL",
        d: "JavaScript",
        correct: "c",
    },
];
let index = 0;
let total = quizData.length
let right = 0, wrong = 0;
let ques = document.querySelector("#ques");
let optionInputs = document.querySelectorAll(".inputs");
function loadQuestion() {
    reset()
    if(total===index){
        return endQuiz();
    }
    let data = quizData[index];
    console.log(data);
    ques.textContent = `${index + 1}) ${data.question}`;
    optionInputs[0].nextElementSibling.textContent = data.a;
    optionInputs[1].nextElementSibling.textContent = data.b;
    optionInputs[2].nextElementSibling.textContent = data.c;
    optionInputs[3].nextElementSibling.textContent = data.d;

}
// let submitQuiz;
function submitQuiz() {
    let data = quizData[index];
    let ans = getAnswer();
    if (ans === data.correct) {
        right++;
    }
    else {
        wrong++;
    }
    index++
    loadQuestion()
    return;
}
function getAnswer() {
    let answer;
    optionInputs.forEach((input) => {
        if (input.checked) {
            answer = input.value;
        }
    })
    return answer;
}

function reset(){
    optionInputs.forEach((input) => {
        if (input.checked) {
            input.checked = false;
        }
    })
}

function endQuiz(){
    document.querySelector(".quiz-container").innerHTML = `<h2>Your exam is finished</h2>
    <h3>${right} out of ${total}</h3>
    `
}

loadQuestion();