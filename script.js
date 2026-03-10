const questions = [
    { question: "What does HTML stand for?", options: ["Hypertext Markup Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language", "Hyper Markup Language"], answer: "Hypertext Markup Language" },
    { question: "Choose the correct HTML element for the largest heading:", options: ["<heading>", "<h6>", "<h1>", "<head>"], answer: "<h1>" },
    { question: "What is the correct HTML element for inserting a line break?", options: ["<lb>", "<br>", "<break>", "<newline>"], answer: "<br>" },
    { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
    { question: "Where in an HTML document is the correct place to refer to an external style sheet?", options: ["In the <body> section", "In the <head> section", "At the end of the document", "Before the <html> tag"], answer: "In the <head> section" },
    { question: "Which HTML tag is used to define an internal style sheet?", options: ["<style>", "<script>", "<css>", "<link>"], answer: "<style>" },
    { question: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "bg-color"], answer: "background-color" },
    { question: "Inside which HTML element do we put the JavaScript?", options: ["<javascript>", "<scripting>", "<js>", "<script>"], answer: "<script>" },
    { question: "What is the correct syntax for referring to an external script called 'xxx.js'?", options: ["<script name='xxx.js'>", "<script href='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"], answer: "<script src='xxx.js'>" },
    { question: "How do you write 'Hello World' in an alert box?", options: ["msgBox('Hello World');", "alert('Hello World');", "msg('Hello World');", "alertBox('Hello World');"], answer: "alert('Hello World');" },
    { question: "How do you create a function in JavaScript?", options: ["function = myFunction()", "function myFunction()", "function:myFunction()", "create myFunction()"], answer: "function myFunction()" },
    { question: "How do you call a function named 'myFunction'?", options: ["call function myFunction()", "call myFunction()", "myFunction()", "execute myFunction()"], answer: "myFunction()" },
    { question: "How to write an IF statement in JavaScript?", options: ["if i = 5", "if i == 5 then", "if (i == 5)", "if i = 5 then"], answer: "if (i == 5)" },
    { question: "How does a FOR loop start?", options: ["for (i = 0; i <= 5)", "for (i <= 5; i++)", "for i = 1 to 5", "for (i = 0; i <= 5; i++)"], answer: "for (i = 0; i <= 5; i++)" },
    { question: "Which built-in method adds one or more elements to the end of an array?", options: ["last()", "put()", "push()", "pop()"], answer: "push()" },
    { question: "Which method is used to remove the last element from an array?", options: ["pop()", "shift()", "remove()", "delete()"], answer: "pop()" },
    { question: "What is the correct way to write a JavaScript array?", options: ["var colors = (1:'red', 2:'green')", "var colors = ['red', 'green']", "var colors = 'red', 'green'", "var colors = 1 = ('red'), 2 = ('green')"], answer: "var colors = ['red', 'green']" },
    { question: "Which event occurs when the user clicks on an HTML element?", options: ["onchange", "onclick", "onmouseclick", "onmouseover"], answer: "onclick" },
    { question: "How do you declare a JavaScript variable?", options: ["variable carName;", "var carName;", "v carName;", "string carName;"], answer: "var carName;" },
    { question: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], answer: "=" },
    { question: "What will `typeof []` return in JavaScript?", options: ["array", "null", "object", "undefined"], answer: "object" },
    { question: "Which is not considered a valid JavaScript data type?", options: ["Undefined", "Boolean", "Float", "Number"], answer: "Float" },
    { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "Data Oriented Model"], answer: "Document Object Model" },
    { question: "Which keyword is used to declare a constant in JavaScript?", options: ["const", "let", "var", "constant"], answer: "const" },
    { question: "How can you add a comment in JavaScript?", options: ["<!-- This is a comment -->", "// This is a comment", "/* This is a comment", "' This is a comment"], answer: "// This is a comment" },
    { question: "Which built-in method converts a string to a number in JavaScript?", options: ["toNumber()", "parseInt()", "parseNumber()", "convert()"], answer: "parseInt()" },
    { question: "What does SQL stand for?", options: ["Structured Question Language", "Strong Question Language", "Structured Query Language", "Structured Quiz Language"], answer: "Structured Query Language" },
    { question: "Which symbol is used for strict equality in JavaScript?", options: ["=", "==", "===", "!=="], answer: "===" },
    { question: "What is the purpose of CSS Flexbox?", options: ["To add background styling", "To handle 3D animations", "To create flexible layouts", "To execute scripts"], answer: "To create flexible layouts" },
    { question: "Which attribute is used to provide an alternative text for an image?", options: ["alt", "title", "src", "href"], answer: "alt" }
];

// Variables
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;
const TIME_LIMIT = 10;
const QUESTIONS_PER_QUIZ = 5;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionNum = document.getElementById('current-question-num');
const timerContainer = document.getElementById('timer-container');
const timeLeftDisplay = document.getElementById('time-left');
const progressBar = document.getElementById('progress-bar');

const finalScoreDisplay = document.getElementById('final-score');
const correctAnswersDisplay = document.getElementById('correct-answers');
const incorrectAnswersDisplay = document.getElementById('incorrect-answers');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);

// Functions
function shuffleArray(array) {
    const newArray = [...array];
    // Fisher-Yates shuffle
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function startQuiz() {
    // Reset state
    currentQuestionIndex = 0;
    score = 0;
    
    // Select random questions
    const shuffled = shuffleArray(questions);
    currentQuestions = shuffled.slice(0, QUESTIONS_PER_QUIZ);
    
    // UI Transitions
    startScreen.classList.remove('active');
    startScreen.classList.add('hide');
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hide');
    
    quizScreen.classList.remove('hide');
    // Force reflow for animation
    void quizScreen.offsetWidth;
    quizScreen.classList.add('active');
    
    loadQuestion();
}

function loadQuestion() {
    // Reset timer
    clearInterval(timer);
    timeLeft = TIME_LIMIT;
    updateTimerDisplay();
    startTimer();
    
    // Update progress bar
    const progress = (currentQuestionIndex / QUESTIONS_PER_QUIZ) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Setup question text
    const currentQuestion = currentQuestions[currentQuestionIndex];
    currentQuestionNum.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuestion.question;
    
    // Setup options
    optionsContainer.innerHTML = '';
    
    // Shuffle options for the current question
    const shuffledOptions = shuffleArray(currentQuestion.options);
    
    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.addEventListener('click', () => handleOptionClick(button, option, currentQuestion.answer));
        optionsContainer.appendChild(button);
    });
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeOut();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timeLeftDisplay.textContent = timeLeft;
    
    // Add pulsing red effect when time is running low
    if (timeLeft <= 3) {
        timerContainer.classList.add('danger');
    } else {
        timerContainer.classList.remove('danger');
    }
}

function handleOptionClick(selectedButton, selectedAnswer, correctAnswer) {
    clearInterval(timer); // Stop timer immediately
    
    // Disable all options
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.disabled = true);
    
    // Check answer correctness
    if (selectedAnswer === correctAnswer) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('incorrect');
        // Highlight the correct option as well
        allOptions.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }
    
    // Move to next question after small delay so user can see result
    setTimeout(nextQuestion, 1500);
}

function handleTimeOut() {
    // Disable all options
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.disabled = true);
    
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    // Reveal correct option since time ran out
    allOptions.forEach(btn => {
        if (btn.textContent === currentQuestion.answer) {
            btn.classList.add('correct');
        }
    });
    
    // Move to next question after small delay
    setTimeout(nextQuestion, 1500);
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < QUESTIONS_PER_QUIZ) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    // Switch screens
    quizScreen.classList.remove('active');
    quizScreen.classList.add('hide');
    
    resultScreen.classList.remove('hide');
    void resultScreen.offsetWidth;
    resultScreen.classList.add('active');
    
    // Update score data
    finalScoreDisplay.textContent = score;
    correctAnswersDisplay.textContent = score;
    incorrectAnswersDisplay.textContent = QUESTIONS_PER_QUIZ - score;
}
