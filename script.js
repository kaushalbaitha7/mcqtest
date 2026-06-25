//========================================
// UHV MCQ TEST
// script.js
// PART 1
//========================================

let questions = [];
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// Screens
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const reviewScreen = document.getElementById("reviewScreen");

// Quiz
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const currentQuestionNumber = document.getElementById("currentQuestion");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const liveScore = document.getElementById("liveScore");

// Buttons
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");

// Result
const correctAnswers = document.getElementById("correctAnswers");
const wrongAnswers = document.getElementById("wrongAnswers");
const percentage = document.getElementById("percentage");
const status = document.getElementById("status");
const resultTotal = document.getElementById("resultTotal");

// Review
const reviewContainer = document.getElementById("reviewContainer");
const restartBtn = document.getElementById("restartBtn");
const reviewBtn = document.getElementById("reviewBtn");
const backResultBtn = document.getElementById("backResultBtn");

// Load JSON

fetch("questions.json")
.then(res=>res.json())
.then(data=>{

questions=data;

questionCount.innerText=questions.length;

document.getElementById("totalQuestions").innerText=questions.length;

resultTotal.innerText=questions.length;

})
.catch(()=>{

alert("Unable to load questions.json");

});

// Start Test

startBtn.onclick=function(){

startScreen.classList.add("hidden");

quizScreen.classList.remove("hidden");

loadQuestion();

};

// Load Question

function loadQuestion(){

let q=questions[currentQuestion];

currentQuestionNumber.innerText=currentQuestion+1;

questionText.innerText=q.question;

optionsContainer.innerHTML="";

q.options.forEach((option,index)=>{

let div=document.createElement("div");

div.className="option";

div.innerHTML=option;

if(userAnswers[currentQuestion]==index){

div.classList.add("selected");

}

div.onclick=function(){

selectOption(index);

};

optionsContainer.appendChild(div);

});

updateProgress();

checkButtons();

calculateScore();

}

function selectOption(index){

    userAnswers[currentQuestion]=index;

    let options=document.querySelectorAll(".option");

    options.forEach(op=>{

        op.classList.remove("selected");

    });

    options[index].classList.add("selected");

    updateProgress();

checkButtons();

calculateScore();

saveProgress();

}

// Calculate Score

function calculateScore(){

score=0;

for(let i=0;i<questions.length;i++){

if(userAnswers[i]==questions[i].answer){

score++;

}

}

liveScore.innerText=score;

}

// Progress

function updateProgress(){

let percent=((currentQuestion+1)/questions.length)*100;

progressBar.style.width=percent+"%";

}

//========================================
// PART 2
// Navigation & Button Controls
//========================================

// Previous Button

prevBtn.onclick = function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

};


// Next Button

nextBtn.onclick = function () {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    }

};


// Keyboard Support

document.addEventListener("keydown", function (e) {

    if (quizScreen.classList.contains("hidden")) return;

    if (e.key === "ArrowRight") {

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            loadQuestion();

        }

    }

    if (e.key === "ArrowLeft") {

        if (currentQuestion > 0) {

            currentQuestion--;

            loadQuestion();

        }

    }

});


// Check Navigation Buttons

function checkButtons() {

    // Previous Button

    if (currentQuestion === 0) {

        prevBtn.style.display = "none";

    } else {

        prevBtn.style.display = "inline-block";

    }

    // Last Question

    if (currentQuestion === questions.length - 1) {

        nextBtn.style.display = "none";

        submitBtn.style.display = "inline-block";

    } else {

        nextBtn.style.display = "inline-block";

        submitBtn.style.display = "none";

    }

}


// Jump to Question

function goToQuestion(index) {

    if (index >= 0 && index < questions.length) {

        currentQuestion = index;

        loadQuestion();

    }

}


// Save Progress

function saveProgress() {

    localStorage.setItem("uhv_answers", JSON.stringify(userAnswers));

    localStorage.setItem("uhv_current", currentQuestion);

}


// Load Saved Progress

function loadProgress() {

    let savedAnswers = localStorage.getItem("uhv_answers");

    let savedQuestion = localStorage.getItem("uhv_current");

    if (savedAnswers) {

        userAnswers = JSON.parse(savedAnswers);

    }

    if (savedQuestion) {

        currentQuestion = parseInt(savedQuestion);

    }

}





// Reset Local Storage

function clearProgress() {

    localStorage.removeItem("uhv_answers");

    localStorage.removeItem("uhv_current");

}

//========================================
// PART 3
// Submit, Result, Review & Restart
//========================================

// Submit Test

submitBtn.onclick = function () {

    calculateScore();

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    let wrong = questions.length - score;

    let percent = ((score / questions.length) * 100).toFixed(2);

    correctAnswers.innerText = score;

    wrongAnswers.innerText = wrong;

    percentage.innerText = percent + "%";

    if (percent >= 40) {

        status.innerText = "PASS 🎉";

        status.style.color = "lightgreen";

    } else {

        status.innerText = "FAIL ❌";

        status.style.color = "#ff5252";

    }

};


// Review Mistakes

reviewBtn.onclick = function () {

    resultScreen.classList.add("hidden");

    reviewScreen.classList.remove("hidden");

    reviewContainer.innerHTML = "";

    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i] != questions[i].answer) {

            let card = document.createElement("div");

            card.className = "reviewCard";

            card.innerHTML = `

            <h3>Question ${i + 1}</h3>

            <p><b>${questions[i].question}</b></p>

            <p class="wrongAnswer">

            Your Answer :

            ${userAnswers[i] == null

                ? "Not Answered"

                : questions[i].options[userAnswers[i]]}

            </p>

            <p class="correctAnswer">

            Correct Answer :

            ${questions[i].options[questions[i].answer]}

            </p>

            `;

            reviewContainer.appendChild(card);

        }

    }

    if (reviewContainer.innerHTML == "") {

        reviewContainer.innerHTML =

        "<h2 style='text-align:center;color:lightgreen;'>🎉 Excellent! No Wrong Answers.</h2>";

    }

};


// Back to Result

backResultBtn.onclick = function () {

    reviewScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

};


// Restart Test

restartBtn.onclick = function () {

    currentQuestion = 0;

    score = 0;

    userAnswers = [];

    clearProgress();

    resultScreen.classList.add("hidden");

    reviewScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    loadQuestion();

};


// Restore Saved Progress

window.onload = function () {

    loadProgress();

};


// Save Progress

function saveProgress() {

    localStorage.setItem(

        "uhv_answers",

        JSON.stringify(userAnswers)

    );

    localStorage.setItem(

        "uhv_current",

        currentQuestion

    );

}


// Save whenever answer changes

document.addEventListener("click", function () {

    saveProgress();

});