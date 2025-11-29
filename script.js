// --- 1. Question Data (Using 15 questions, as requested, to fill the array) ---
const questionPool = [
    { id: 1, question: "Which HTML tag is used to define the largest heading?", options: ["<h1>", "<heading>", "<h6>", "<head>"], answer: 0, tags: ["html"] },
    { id: 2, question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: 1, tags: ["css"] },
    { id: 3, question: "Which property is used to change the background color in CSS?", options: ["color", "bgcolor", "background-color", "background"], answer: 2, tags: ["css"] },
    { id: 4, question: "Which HTML element is used for inserting a line break?", options: ["<break>", "<br>", "<lb>", "<line>"], answer: 1, tags: ["html"] },
    { id: 5, question: "In JavaScript, which keyword is used to declare a variable?", options: ["var", "let", "const", "All of the above"], answer: 3, tags: ["javascript"] },
    { id: 6, question: "Which attribute is used in HTML to provide a unique name to an element?", options: ["class", "id", "style", "name"], answer: 1, tags: ["html"] },
    { id: 7, question: "Which of the following is NOT a valid CSS unit?", options: ["px", "em", "pt", "dp"], answer: 3, tags: ["css"] },
    { id: 8, question: "What does DOM stand for?", options: ["Document Object Model", "Display Object Management", "Digital Ordinance Model", "Desktop Oriented Mode"], answer: 0, tags: ["javascript"] },
    { id: 10, question: "Which HTML attribute is used to specify inline CSS styles?", options: ["font", "style", "css", "design"], answer: 1, tags: ["html"] },
    { id: 11, question: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], answer: 2, tags: ["css"] },
    { id: 12, question: "Which JavaScript method is used to write HTML output?", options: ["document.write()", "console.log()", "window.write()", "document.output()"], answer: 0, tags: ["javascript"] },
    { id: 13, question: "Which tag is used to link an external CSS file?", options: ["<style>", "<link>", "<script>", "<css>"], answer: 1, tags: ["html"] },
    { id: 14, question: "What is the default display value of a <div> element?", options: ["inline", "block", "flex", "grid"], answer: 1, tags: ["css"] },
    { id: 15, question: "Which symbol is used for comments in JavaScript?", options: ["//", "/*", "#", ""], answer: 0, tags: ["javascript"] },
    { id: 18, question: "Which HTML tag is used to display a numbered list?", options: ["<ul>", "<ol>", "<li>", "<dl>"], answer: 1, tags: ["html"] }
];

// --- 2. Global State Variables ---
let questions = questionPool; // Use the provided 15 questions directly
let currentQuestionIndex = 0;
// Array to store user's selected option index for each question
let userAnswers = new Array(questions.length).fill(null); 

// --- 3. DOM Elements Cache ---
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsForm = document.getElementById('options-form');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const scoreSummary = document.getElementById('score-summary');
const retakeBtn = document.getElementById('retake-btn');
const tagDisplay = document.getElementById('tag-display');


// --- 4. Core Quiz Logic Functions ---

/**
 * Initializes the quiz interface.
 */
function startQuiz() {
    // Reset state variables
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null); 
    
    // Switch view
    startScreen.classList.add('d-none');
    resultScreen.classList.add('d-none');
    quizScreen.classList.remove('d-none');
    
    loadQuestion();
}

/**
 * Loads the current question and options into the UI, preserving selections.
 */
function loadQuestion() {
    if (currentQuestionIndex < 0 || currentQuestionIndex >= questions.length) return;

    const currentQ = questions[currentQuestionIndex];

    // Update Question Info
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionText.textContent = currentQ.question;
    tagDisplay.textContent = currentQ.tags.join(', ').toUpperCase();

    // Clear and Render Options
    optionsForm.innerHTML = '';
    
    currentQ.options.forEach((optionText, index) => {
        const optionId = `q${currentQuestionIndex}-opt${index}`;
        
        // 1. Create the invisible radio input
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'current-question'; // Crucial: same name for all options
        input.id = optionId;
        input.value = index; 

        // 2. Create the label which acts as the styled button
        const label = document.createElement('label');
        label.className = 'option-label';
        label.htmlFor = optionId;

        // 3. Restore previous selection visual state
        if (userAnswers[currentQuestionIndex] === index) {
            input.checked = true;
            label.classList.add('selected');
        }

        // Add the radio button and option text to the label
        label.append(input, optionText);
        optionsForm.appendChild(label);
    });
    
    // Attach single click listener to the options container (event delegation)
    optionsForm.onclick = (e) => {
        // Find the closest option-label that was clicked
        const clickedLabel = e.target.closest('.option-label');
        if (clickedLabel) {
            // Remove 'selected' from all options for the current question
            document.querySelectorAll('.option-label').forEach(lbl => lbl.classList.remove('selected'));
            // Add 'selected' to the clicked label
            clickedLabel.classList.add('selected');

            // Find the radio button inside the clicked label
            const radio = clickedLabel.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true; // Ensure the radio button state is also updated
                saveAnswer(parseInt(radio.value)); // Save the answer instantly
            }
        }
    };

    // Update Navigation Buttons
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.classList.toggle('d-none', currentQuestionIndex === questions.length - 1);
    submitBtn.classList.toggle('d-none', currentQuestionIndex !== questions.length - 1);
}

/**
 * Saves the selected answer for the current question.
 * @param {number|null} answerIndex The index of the selected answer (0, 1, 2, 3) or null.
 */
function saveAnswer(answerIndex) {
    userAnswers[currentQuestionIndex] = answerIndex;
}

/**
 * Moves to the next question.
 */
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

/**
 * Moves to the previous question.
 */
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

/**
 * Calculates and displays the final score and results summary.
 */
function submitTest() {
    let correctCount = 0;
    let attemptedCount = 0;
    
    // Calculate score
    for (let i = 0; i < questions.length; i++) {
        const userAnswer = userAnswers[i];
        const correctAnswer = questions[i].answer;

        if (userAnswer !== null) {
            attemptedCount++;
            if (userAnswer === correctAnswer) {
                correctCount++;
            }
        }
    }

    const percentage = ((correctCount / questions.length) * 100).toFixed(2);
    const wrongCount = attemptedCount - correctCount;

    // Display Result Summary
    scoreSummary.innerHTML = `
        <h4 class="text-center mb-3 text-primary">Your Performance Analysis</h4>
        <p class="text-success fw-bold">✅ Correct Answers: ${correctCount} / ${questions.length}</p>
        <p class="text-secondary">📝 Total Attempted: ${attemptedCount}</p>
        <p class="text-danger">❌ Incorrect Answers: ${wrongCount}</p>
        <hr>
        <p class="text-dark fs-4 mt-3 fw-bold">🏆 Final Score: ${percentage}%</p>
    `;

    // Switch view
    quizScreen.classList.add('d-none');
    resultScreen.classList.remove('d-none');
}


// --- 5. Event Listeners ---
startBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
submitBtn.addEventListener('click', submitTest);
retakeBtn.addEventListener('click', () => {
    // Return to the start screen to reset the quiz
    resultScreen.classList.add('d-none');
    startScreen.classList.remove('d-none');
});