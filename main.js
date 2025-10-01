// Array of question objects
const questions = [
  {
    question: "1: What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris"
  },
  {
    question: "2: Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    question: "3: Who wrote 'Romeo and Juliet'?",
    options: ["Shakespeare", "Tolstoy", " Hemingway", " Chinua Achebe"],
    answer: "Shakespeare"
  },
  {
    question: "4: Who is the father of Isaac ?",
    options: ["Jesus", "Abraham", "God", "Holy spirit"],
    answer: "Abraham"
  },
    {
    question: "5: How many disciples does Jesus christ have?",
    options: ["6", "4", "12", "16"],
    answer: "12",
  },  {
    question: "6: What is the slogan of Enugu state?",
    options: ["Food basket of the natiom", "God's own state", "The big heart", "Coal city state"],
    answer: "Coal city state"
  },  {
    question: "7: What is the product of 6 and 5 ?",
    options: ["30", "1", "11", "1.1"],
    answer: "30"
  },  {
    question: "8: What is  the capital of Sokoto ?",
    options: ["Umuahia", "Lokoja", "Sokoto", "Enugu"],
    answer: "Sokoto"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");
const totalBtn = document.getElementById("totalBtn");
const totalCount = document.getElementById("totalCount");

// Display the current question
function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  resultEl.textContent = "";

  // Use loop to create buttons for each option
  for (let i = 0; i < q.options.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.options[i];
    button.onclick = () => checkAnswer(q.options[i]);
    optionsEl.appendChild(button);
  }
}

// Check if selected answer is correct
function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;

  if (selected === correct) {
    score++;
    resultEl.textContent = "✅ Correct!";
  } else {
    resultEl.textContent = `❌ Wrong! Correct answer: ${correct}`;
  }

  currentQuestion++;

  // Move to next question after delay
  setTimeout(() => {
    resultEl.textContent = "";
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showFinalScore();
    }
  }, 2000);
}

// Show final score and display restart button
function showFinalScore() {
  questionEl.textContent = `🎉 Quiz Completed!`;
  optionsEl.innerHTML = `Your score is ${score} out of ${questions.length}.`;
  restartBtn.style.display = "inline-block";
}

// Restart the quiz
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  restartBtn.style.display = "none";
  totalCount.textContent = "";
  showQuestion();
}

// Show total number of questions
function showTotalQuestions() {
  totalCount.textContent = `This quiz has ${questions.length} questions.`;
}

// Event listeners
restartBtn.addEventListener("click", restartQuiz);
totalBtn.addEventListener("click", showTotalQuestions);

// Start quiz
showQuestion();
