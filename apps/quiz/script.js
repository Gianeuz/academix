const progressBar = document.querySelector(".progress-bar"),
  progressText = document.querySelector(".progress-text");

const startBtn = document.querySelector(".start"),
  numQuestions = document.querySelector("#num-questions"),
  category = document.querySelector("#category"),
  difficulty = document.querySelector("#difficulty"),
  timePerQuestion = document.querySelector("#time"),
  quiz = document.querySelector(".quiz"),
  startScreen = document.querySelector(".start-screen"),
  errorMsg = document.querySelector("#quiz-error"),
  submitBtn = document.querySelector(".submit"),
  nextBtn = document.querySelector(".next"),
  endScreen = document.querySelector(".end-screen"),
  finalScore = document.querySelector(".final-score"),
  totalScore = document.querySelector(".total-score"),
  restartBtn = document.querySelector(".restart");

let questions = [],
  time = 30,
  score = 0,
  currentQuestion,
  timer,
  loadingInterval;

// Open Trivia DB returns HTML-encoded strings (e.g. &quot; &#039;). Decode them once
// so answers can be compared as plain text and rendered safely with textContent.
const decodeHtml = (html) => {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

const progress = (value) => {
  const percentage = (value / time) * 100;
  progressBar.style.width = `${percentage}%`;
  progressText.textContent = `${value}`;
};

const API_ERRORS = {
  1: "Not enough questions for that category/difficulty. Try fewer questions or a different category.",
  2: "Invalid quiz settings. Please try again.",
  5: "Too many requests. Please wait a few seconds and try again.",
};

const startQuiz = () => {
  const num = numQuestions.value,
    cat = category.value,
    diff = difficulty.value;
  errorMsg.classList.add("hide");
  startBtn.disabled = true;
  loadingAnimation();
  const url = `https://opentdb.com/api.php?amount=${num}&category=${cat}&difficulty=${diff}&type=multiple`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      if (data.response_code !== 0 || !data.results.length) {
        throw new Error(API_ERRORS[data.response_code] || "Could not load questions.");
      }
      questions = data.results.map((q) => ({
        question: decodeHtml(q.question),
        correct_answer: decodeHtml(q.correct_answer),
        incorrect_answers: q.incorrect_answers.map(decodeHtml),
      }));
      setTimeout(() => {
        stopLoading();
        startScreen.classList.add("hide");
        quiz.classList.remove("hide");
        currentQuestion = 1;
        showQuestion(questions[0]);
      }, 1000);
    })
    .catch((err) => {
      stopLoading();
      errorMsg.textContent =
        err instanceof TypeError ? "Network error. Check your connection and try again." : err.message;
      errorMsg.classList.remove("hide");
    });
};

startBtn.addEventListener("click", startQuiz);

const showQuestion = (question) => {
  const questionText = document.querySelector(".question"),
    answersWrapper = document.querySelector(".answer-wrapper"),
    questionNumber = document.querySelector(".number");

  questionText.textContent = question.question;

  const answers = [...question.incorrect_answers, question.correct_answer];
  // Fisher–Yates shuffle (sort with random comparator is biased)
  for (let i = answers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [answers[i], answers[j]] = [answers[j], answers[i]];
  }

  answersWrapper.innerHTML = "";
  answers.forEach((answer) => {
    const div = document.createElement("div");
    div.className = "answer";
    div.innerHTML = `<span class="text"></span>
      <span class="checkbox"><i class="fas fa-check"></i></span>`;
    div.querySelector(".text").textContent = answer;
    answersWrapper.appendChild(div);
  });

  questionNumber.innerHTML = ` Question <span class="current">${currentQuestion}</span>
            <span class="total">/${questions.length}</span>`;

  const answersDiv = document.querySelectorAll(".answer");
  answersDiv.forEach((answer) => {
    answer.addEventListener("click", () => {
      if (!answer.classList.contains("checked")) {
        answersDiv.forEach((a) => a.classList.remove("selected"));
        answer.classList.add("selected");
        submitBtn.disabled = false;
      }
    });
  });

  submitBtn.disabled = true;
  time = Number(timePerQuestion.value);
  startTimer(time);
};

const startTimer = (seconds) => {
  clearInterval(timer);
  progress(seconds);
  timer = setInterval(() => {
    seconds--;
    if (seconds === 3) {
      playAudio("countdown.mp3");
    }
    if (seconds >= 0) {
      progress(seconds);
    } else {
      checkAnswer();
    }
  }, 1000);
};

const loadingAnimation = () => {
  startBtn.textContent = "Loading";
  loadingInterval = setInterval(() => {
    startBtn.textContent = startBtn.textContent.length >= 10 ? "Loading" : startBtn.textContent + ".";
  }, 500);
};

const stopLoading = () => {
  clearInterval(loadingInterval);
  startBtn.textContent = "Start Quiz";
  startBtn.disabled = false;
};

submitBtn.addEventListener("click", () => checkAnswer());

nextBtn.addEventListener("click", () => {
  nextQuestion();
  submitBtn.style.display = "block";
  nextBtn.style.display = "none";
});

const highlightCorrect = () => {
  const correct = questions[currentQuestion - 1].correct_answer;
  document.querySelectorAll(".answer").forEach((answer) => {
    if (answer.querySelector(".text").textContent === correct) {
      answer.classList.add("correct");
    }
  });
};

const checkAnswer = () => {
  clearInterval(timer);
  const selectedAnswer = document.querySelector(".answer.selected");
  if (selectedAnswer) {
    const answer = selectedAnswer.querySelector(".text").textContent;
    if (answer === questions[currentQuestion - 1].correct_answer) {
      score++;
      selectedAnswer.classList.add("correct");
    } else {
      selectedAnswer.classList.add("wrong");
      highlightCorrect();
    }
  } else {
    highlightCorrect();
  }
  document.querySelectorAll(".answer").forEach((answer) => answer.classList.add("checked"));

  submitBtn.style.display = "none";
  nextBtn.style.display = "block";
};

const nextQuestion = () => {
  if (currentQuestion < questions.length) {
    currentQuestion++;
    showQuestion(questions[currentQuestion - 1]);
  } else {
    showScore();
  }
};

const showScore = () => {
  endScreen.classList.remove("hide");
  quiz.classList.add("hide");
  finalScore.textContent = score;
  totalScore.textContent = `/ ${questions.length}`;
};

restartBtn.addEventListener("click", () => {
  window.location.reload();
});

const playAudio = (src) => {
  const audio = new Audio(src);
  audio.play().catch(() => {
    /* autoplay may be blocked; ignore */
  });
};
