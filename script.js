const questions = {
  history: [
    {
      question: "Who built the Red Fort in Delhi?",
      options: ["Shah Jahan", "Akbar", "Aurangzeb", "Bahadur Shah II"],
      answer: "Shah Jahan"
    },
    {
      question: "Who was the first President of India?",
      options: ["Jawaharlal Nehru", "Rajendra Prasad", "Gandhi", "Sardar Patel"],
      answer: "Rajendra Prasad"
    },
    {
      question: "When did India get independence?",
      options: ["1942", "1945", "1947", "1950"],
      answer: "1947"
    },
    {
      question: "Which emperor built the Taj Mahal?",
      options: ["Babur", "Shah Jahan", "Akbar", "Humayun"],
      answer: "Shah Jahan"
    },
    {
      question: "Who was known as the Iron Man of India?",
      options: ["Sardar Patel", "Gandhi", "Tilak", "Bose"],
      answer: "Sardar Patel"
    }
  ],
  gk: [
    { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
    { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
    { question: "Who wrote the national anthem?", options: ["Gandhi", "Tagore", "Tilak", "Bose"], answer: "Tagore" },
    { question: "Which is the longest river?", options: ["Nile", "Amazon", "Ganga", "Yangtze"], answer: "Nile" },
    { question: "National animal of India?", options: ["Lion", "Tiger", "Elephant", "Leopard"], answer: "Tiger" }
  ],
  science: [
    { question: "H2O is the chemical formula of?", options: ["Hydrogen", "Oxygen", "Water", "Salt"], answer: "Water" },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Venus", "Mars", "Jupiter"], answer: "Mars" },
    { question: "Which gas do plants use?", options: ["O2", "CO2", "N2", "H2"], answer: "CO2" },
    { question: "Sun is a?", options: ["Planet", "Star", "Asteroid", "Satellite"], answer: "Star" },
    { question: "Boiling point of water?", options: ["90°C", "100°C", "120°C", "80°C"], answer: "100°C" }
  ],
  math: [
    { question: "What is 5 + 3?", options: ["6", "8", "9", "7"], answer: "8" },
    { question: "What is 12 / 4?", options: ["2", "3", "4", "6"], answer: "3" },
    { question: "What is the square root of 16?", options: ["2", "3", "4", "5"], answer: "4" },
    { question: "What is 10 x 2?", options: ["10", "15", "20", "25"], answer: "20" },
    { question: "What is 100 - 45?", options: ["55", "65", "75", "85"], answer: "55" }
  ],
  geography: [
    { question: "Capital of India?", options: ["Mumbai", "Chennai", "Delhi", "Kolkata"], answer: "Delhi" },
    { question: "Which state has Jaipur?", options: ["MP", "UP", "Rajasthan", "Bihar"], answer: "Rajasthan" },
    { question: "Longest river in India?", options: ["Yamuna", "Ganga", "Godavari", "Krishna"], answer: "Ganga" },
    { question: "Which state is known for tea?", options: ["Bihar", "Assam", "Kerala", "Punjab"], answer: "Assam" },
    { question: "Which desert is in India?", options: ["Gobi", "Kalahari", "Sahara", "Thar"], answer: "Thar" }
  ]
};

let currentCategory = '';
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function startQuiz(category) {
  currentCategory = category;
  currentQuestionIndex = 0;
  score = 0;

  document.querySelector('.card-container').classList.add('hidden');
  document.getElementById('quiz-section').classList.remove('hidden');

  showQuestion();
}

function showQuestion() {
  const q = questions[currentCategory][currentQuestionIndex];
  document.getElementById('question').textContent = q.question;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';

  answered = false;

  q.options.forEach(option => {
    const btn = document.createElement('div');
    btn.classList.add('option');
    btn.textContent = option;
    btn.onclick = () => selectAnswer(option, q.answer, btn);
    optionsContainer.appendChild(btn);
  });

  document.getElementById('feedback').textContent = '';

  const nextBtn = document.getElementById('next-btn');
  if (currentQuestionIndex === questions[currentCategory].length - 1) {
    nextBtn.textContent = "Submit";
  } else {
    nextBtn.textContent = "Next";
  }
}

function selectAnswer(selected, correct, btn) {
  if (answered) return;
  answered = true;

  const options = document.querySelectorAll('.option');
  options.forEach(option => {
    option.style.pointerEvents = "none";
    if (option.textContent === correct) {
      option.classList.add("correct");
    } else if (option.textContent === selected) {
      option.classList.add("wrong");
    }
  });

  if (selected === correct) {
    score++;
  }

  const feedback = document.getElementById('feedback');
  feedback.textContent = selected === correct ? "Correct!" : `Wrong Answer! "${selected}"`;
  feedback.style.color = selected === correct ? "green" : "red";
}

function nextQuestion() {
  if (!answered) return;

  if (currentQuestionIndex < questions[currentCategory].length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showScore();
  }
}

function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
}

function showScore() {
  const quizSection = document.getElementById('quiz-section');
  quizSection.innerHTML = `
      <h2>Your Score: ${score} / ${questions[currentCategory].length}</h2>
      <button id="go-home-btn" onclick="goHome()">Go to Home</button>

  `;
}

function goHome() {
  document.getElementById('quiz-section').classList.add('hidden');
  document.querySelector('.card-container').classList.remove('hidden');
}
