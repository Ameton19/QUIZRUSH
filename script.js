// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const timerElement = document.getElementById("timer");

// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of Nigeria?",
    answers: [
      { text: "Lagos", correct: false },
      { text: "Port Harcourt", correct: false },
      { text: "Abuja", correct: true },
      { text: "Akwa Ibom", correct: false },
    ],
  },
  {
    question: "Who is the richest man in Africa?",
    answers: [
      { text: "Femi Otedola", correct: false },
      { text: "Aliko Dangote", correct: true },
      { text: "Johann Rupert", correct: false },
      { text: "Adedeji Adeleke", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Who is the King of Afrobeat?",
    answers: [
      { text: "Burna Boy", correct: false },
      { text: "Wizkid Ayo", correct: false },
      { text: "Davido", correct: true },
      { text: "Don Jazzy", correct: false },
    ],
  },
  {
    question: "What is the official currency of Ghana?",
    answers: [
      { text: "Rupees", correct: false },
      { text: "Naira", correct: false },
      { text: "Cedis", correct: true },
      { text: "Dollar", correct: false },
    ],
  },
  {
    question: "Who is the current Secretary-General of the United Nations?",
    answers: [
      { text: "Ban Ki-moon", correct: false },
      { text: "António Guterres", correct: true },
      { text: "Kofi Annan", correct: false },
      { text: "Boutros Boutros-Ghali", correct: false },
    ],
  },
  {
    question: "Which Nigerian artist won a Grammy Award in 2021?",
    answers: [
      { text: "Burna Boy", correct: true },
      { text: "Wizkid", correct: false },
      { text: "Davido", correct: false },
      { text: "Olamide", correct: false },
    ],
  },
  {
    question: "Which country won the FIFA World Cup in 2022?",
    answers: [
      { text: "France", correct: false },
      { text: "Argentina", correct: true },
      { text: "Brazil", correct: false },
      { text: "Germany", correct: false },
    ],
  },
  {
    question: "Who is the current President of Nigeria?",
    answers: [
      { text: "Goodluck Jonathan", correct: false },
      { text: "Muhammadu Buhari", correct: false },
      { text: "Bola Ahmed Tinubu", correct: true },
      { text: "Atiku Abubakar", correct: false },
    ],
  },
  {
    question: "Who played the character of Black Panther?",
    answers: [
      { text: "Michael B. Jordan", correct: false },
      { text: "Chadwick Boseman", correct: true },
      { text: "Idris Elba", correct: false },
      { text: "John Boyega", correct: false },
    ],
  },
  {
    question: "Which football club has won the most UEFA Champions League titles?",
    answers: [
      { text: "Barcelona", correct: false },
      { text: "AC Milan", correct: false },
      { text: "Real Madrid", correct: true },
      { text: "Liverpool", correct: false },
    ],
  },
  {
    question: "Who is the first woman to become Vice President of the United States?",
    answers: [
      { text: "Hillary Clinton", correct: false },
      { text: "Kamala Harris", correct: true },
      { text: "Michelle Obama", correct: false },
      { text: "Nancy Pelosi", correct: false },
    ],
  },
  {
    question: "Which Nigerian state is known as the 'Centre of Excellence'?",
    answers: [
      { text: "Kano", correct: false },
      { text: "Lagos", correct: true },
      { text: "Abuja", correct: false },
      { text: "Kaduna", correct: false },
    ],
  },
  {
    question: "Who is known as the 'Queen of Pop'?",
    answers: [
      { text: "Madonna", correct: true },
      { text: "Beyoncé", correct: false },
      { text: "Adele", correct: false },
      { text: "Rihanna", correct: false },
    ],
  },
  {
    question: "Who won the 2023 Ballon d'Or?",
    answers: [
      { text: "Kylian Mbappé", correct: false },
      { text: "Erling Haaland", correct: false },
      { text: "Lionel Messi", correct: true },
      { text: "Cristiano Ronaldo", correct: false },
    ],
  },
  {
    question: "In which year did Nigeria gain independence?",
    answers: [
      { text: "1963", correct: false },
      { text: "1960", correct: true },
      { text: "1957", correct: false },
      { text: "1970", correct: false },
    ],
  },
  {
    question: "Which artist is known for the hit song 'Essence'?",
    answers: [
      { text: "Tems", correct: true },
      { text: "Ayra Starr", correct: false },
      { text: "Tiwa Savage", correct: false },
      { text: "Simi", correct: false },
    ],
  },
  {
    question: "Who was the first black President of South Africa?",
    answers: [
      { text: "Nelson Mandela", correct: true },
      { text: "Cyril Ramaphosa", correct: false },
      { text: "Thabo Mbeki", correct: false },
      { text: "Jacob Zuma", correct: false },
    ],
  },
  {
    question: "Which club does Erling Haaland play for?",
    answers: [
      { text: "Manchester City", correct: true },
      { text: "Liverpool", correct: false },
      { text: "Real Madrid", correct: false },
      { text: "PSG", correct: false },
    ],
  },
  {
    question: "Who directed the movie 'Titanic'?",
    answers: [
      { text: "Steven Spielberg", correct: false },
      { text: "James Cameron", correct: true },
      { text: "Christopher Nolan", correct: false },
      { text: "Martin Scorsese", correct: false },
    ],
  },
  {
    question: "What is the capital of Kenya?",
    answers: [
      { text: "Nairobi", correct: true },
      { text: "Mombasa", correct: false },
      { text: "Kisumu", correct: false },
      { text: "Dodoma", correct: false },
    ],
  },
  {
    question: "Who is the coach of the Nigerian Super Eagles (as of 2025)?",
    answers: [
      { text: "Jose Peseiro", correct: true },
      { text: "Stephen Keshi", correct: false },
      { text: "Sunday Oliseh", correct: false },
      { text: "Austin Eguavoen", correct: false },
    ],
  },
  {
    question: "Which Nigerian actress starred in 'The Wedding Party'?",
    answers: [
      { text: "Genevieve Nnaji", correct: false },
      { text: "Adesua Etomi", correct: true },
      { text: "Ini Edo", correct: false },
      { text: "Omotola Jalade", correct: false },
    ],
  },
  {
    question: "Which country hosted the 2018 FIFA World Cup?",
    answers: [
      { text: "Brazil", correct: false },
      { text: "Russia", correct: true },
      { text: "Qatar", correct: false },
      { text: "Germany", correct: false },
    ],
  },
  {
    question: "Who is the founder of Facebook?",
    answers: [
      { text: "Bill Gates", correct: false },
      { text: "Elon Musk", correct: false },
      { text: "Mark Zuckerberg", correct: true },
      { text: "Larry Page", correct: false },
    ],
  },
  {
    question: "Which Nigerian political party is represented by a broom symbol?",
    answers: [
      { text: "PDP", correct: false },
      { text: "APC", correct: true },
      { text: "LP", correct: false },
      { text: "NNPP", correct: false },
    ],
  },
  {
    question: "Which musician is known as 'Starboy'?",
    answers: [
      { text: "Wizkid", correct: true },
      { text: "Davido", correct: false },
      { text: "Burna Boy", correct: false },
      { text: "Rema", correct: false },
    ],
  },
  {
    question: "Who was the first female Prime Minister of the United Kingdom?",
    answers: [
      { text: "Margaret Thatcher", correct: true },
      { text: "Theresa May", correct: false },
      { text: "Angela Merkel", correct: false },
      { text: "Liz Truss", correct: false },
    ],
  },
  {
    question: "Which club does Cristiano Ronaldo currently play for (2025)?",
    answers: [
      { text: "Al Nassr", correct: true },
      { text: "Manchester United", correct: false },
      { text: "Juventus", correct: false },
      { text: "Sporting CP", correct: false },
    ],
  },
  {
    question: "Which Nollywood movie became Netflix’s first Nigerian Original?",
    answers: [
      { text: "King of Boys", correct: false },
      { text: "Lionheart", correct: true },
      { text: "Blood Sisters", correct: false },
      { text: "Aníkúlápó", correct: false },
    ],
  },
  {
    question: "Who was Nigeria’s first President?",
    answers: [
      { text: "Nnamdi Azikiwe", correct: true },
      { text: "Obafemi Awolowo", correct: false },
      { text: "Tafawa Balewa", correct: false },
      { text: "Olusegun Obasanjo", correct: false },
    ],
  },
  {
    question: "Which player has scored the most goals in World Cup history?",
    answers: [
      { text: "Lionel Messi", correct: false },
      { text: "Miroslav Klose", correct: true },
      { text: "Pele", correct: false },
      { text: "Ronaldo Nazário", correct: false },
    ],
  },
  {
    question: "Who is the CEO of Tesla?",
    answers: [
      { text: "Jeff Bezos", correct: false },
      { text: "Elon Musk", correct: true },
      { text: "Tim Cook", correct: false },
      { text: "Sundar Pichai", correct: false },
    ],
  },
  {
    question: "What year did Barack Obama become President of the United States?",
    answers: [
      { text: "2008", correct: true },
      { text: "2012", correct: false },
      { text: "2004", correct: false },
      { text: "2016", correct: false },
    ],
  },
  {
    question: "Which country is known as the Giant of Africa?",
    answers: [
      { text: "Ghana", correct: false },
      { text: "Nigeria", correct: true },
      { text: "South Africa", correct: false },
      { text: "Egypt", correct: false },
    ],
  },
  {
    question: "Who sang the song 'Calm Down'?",
    answers: [
      { text: "Rema", correct: true },
      { text: "Fireboy DML", correct: false },
      { text: "Omah Lay", correct: false },
      { text: "Joeboy", correct: false },
    ],
  },
  {
    question: "Which country hosted the 2010 FIFA World Cup?",
    answers: [
      { text: "Nigeria", correct: false },
      { text: "South Africa", correct: true },
      { text: "Brazil", correct: false },
      { text: "Germany", correct: false },
    ],
  },
  {
    question: "Who won Big Brother Naija Season 7?",
    answers: [
      { text: "Whitemoney", correct: false },
      { text: "Phyna", correct: true },
      { text: "Laycon", correct: false },
      { text: "Mercy Eke", correct: false },
    ],
  },
  {
    question: "What is the name of Nigeria’s national football team?",
    answers: [
      { text: "The Super Eagles", correct: true },
      { text: "The Green Giants", correct: false },
      { text: "The Flying Eagles", correct: false },
      { text: "The Super Falcons", correct: false },
    ],
  },
  {
    question: "Which Nigerian artist is nicknamed 'African Giant'?",
    answers: [
      { text: "Burna Boy", correct: true },
      { text: "Wizkid", correct: false },
      { text: "Davido", correct: false },
      { text: "Ruger", correct: false },
    ],
  },
  {
    question: "Who is the current President of the United States?",
    answers: [
      { text: "Donald Trump", correct: false },
      { text: "Joe Biden", correct: true },
      { text: "Barack Obama", correct: false },
      { text: "George Bush", correct: false },
    ],
  },
  {
    question: "Which country has won the most AFCON titles?",
    answers: [
      { text: "Nigeria", correct: false },
      { text: "Egypt", correct: true },
      { text: "Cameroon", correct: false },
      { text: "Ghana", correct: false },
    ],
  },
  {
    question: "Who played the role of Iron Man in the Marvel movies?",
    answers: [
      { text: "Chris Evans", correct: false },
      { text: "Robert Downey Jr.", correct: true },
      { text: "Tom Holland", correct: false },
      { text: "Mark Ruffalo", correct: false },
    ],
  },
  {
    question: "Which city hosted the 2024 Olympics?",
    answers: [
      { text: "Tokyo", correct: false },
      { text: "Paris", correct: true },
      { text: "Los Angeles", correct: false },
      { text: "London", correct: false },
    ],
  },
  {
    question: "Who was Nigeria’s military head of state before democracy returned in 1999?",
    answers: [
      { text: "Abdulsalami Abubakar", correct: true },
      { text: "Sani Abacha", correct: false },
      { text: "Ibrahim Babangida", correct: false },
      { text: "Olusegun Obasanjo", correct: false },
    ],
  },
  {
    question: "Which artist released the album 'Made in Lagos'?",
    answers: [
      { text: "Wizkid", correct: true },
      { text: "Davido", correct: false },
      { text: "Burna Boy", correct: false },
      { text: "Runtown", correct: false },
    ],
  },
  {
    question: "Who is the captain of the Nigerian Super Falcons?",
    answers: [
      { text: "Asisat Oshoala", correct: true },
      { text: "Desire Oparanozie", correct: false },
      { text: "Onome Ebi", correct: false },
      { text: "Ngozi Okobi", correct: false },
    ],
  },
  {
    question: "Which European club is nicknamed 'The Red Devils'?",
    answers: [
      { text: "Arsenal", correct: false },
      { text: "Manchester United", correct: true },
      { text: "Liverpool", correct: false },
      { text: "Chelsea", correct: false },
    ],
  },
  {
    question: "Which African leader was overthrown in 2023 Niger coup?",
    answers: [
      { text: "Mohamed Bazoum", correct: true },
      { text: "Paul Biya", correct: false },
      { text: "Macky Sall", correct: false },
      { text: "Alassane Ouattara", correct: false },
    ],
  },
  {
    question: "Who is known as the 'Queen of Afrobeats'?",
    answers: [
      { text: "Tiwa Savage", correct: true },
      { text: "Tems", correct: false },
      { text: "Ayra Starr", correct: false },
      { text: "Yemi Alade", correct: false },
    ],
  },
];


// QUIZ STATE VARS 
let currentQuestionIndex = 0;
let score = 0
let answerDisabled = false

let timeLeft = 20 * 60; // 20 minutes in seconds
let timerInterval;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length

// event listeners

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)


function startQuiz(){
 // Reset VARS
 currentQuestionIndex = 0;
 score = 0;
 scoreSpan.textContent = 0

// 🔀 Shuffle the questions
  shuffleArray(quizQuestions);


 startScreen.classList.remove("active");
 quizScreen.classList.add("active");

 timeLeft = 20 * 60; // reset timer
  startTimer(); // 🔥 start timer

 showQuestion()
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]; // swap elements
  }
  return array;
}

function showQuestion() {
  // reset state
  answerDisabled = false

  const currentQuestion = quizQuestions[currentQuestionIndex];

  shuffleArray(currentQuestion.answers);
  
  currentQuestionSpan.textContent = currentQuestionIndex + 1

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%"

  questionText.textContent = currentQuestion.question

  answersContainer.innerHTML ="";

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is a dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if(answerDisabled) return;

  answerDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // todo: explain this in a sec
  Array.from(answersContainer.children).forEach(button => {
    if (button.dataset.correct ==="true"){
      button.classList.add("correct");
    } else if(button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if(isCorrect) {
    score++;
    scoreSpan.textContent = score
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if(currentQuestionIndex < quizQuestions.length) {
      showQuestion()
    } else {
      showResults()
    }
  },1000)
}

function showResults() {
  clearInterval(timerInterval); // ⛔ stop timer
  quizScreen.classList.remove("active")
  resultScreen.classList.add("active")

  finalScoreSpan.textContent = score;

  const percentage = (score/quizQuestions.length) * 100

  if(percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";

  } else if (percentage >=80) {
    resultMessage.textContent = "Great Job! You know your stuff!";
  } else if (percentage >=60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >=40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  }
  else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  clearInterval(timerInterval); // stop previous timer
  resultScreen.classList.remove("active");

  startQuiz();
}

function startTimer() {
  clearInterval(timerInterval); // clear any previous timer

  timerInterval = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    // format 00:00
    timerElement.textContent = `Time Left: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showResults(); // ⏰ automatically show results when time runs out
    }

    timeLeft--;
  }, 1000);
}
