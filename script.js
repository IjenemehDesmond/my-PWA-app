let questions = [];
let currentIndex = 0;

async function loadFlags() {
  const res = await fetch('flags.json');
  questions = await res.json();
  showQuestion();
}

function showQuestion() {
  const flag = document.getElementById("flag-img");
  const choices = document.getElementById("choices");
  const result = document.getElementById("result");

  result.textContent = "";
  choices.innerHTML = "";

  const current = questions[currentIndex];
  flag.src = current.flag;

  current.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => checkAnswer(choice);
    choices.appendChild(btn);
  });
}

function checkAnswer(choice) {
  const result = document.getElementById("result");
  const correct = questions[currentIndex].answer;

  if (choice === correct) {
    result.textContent = "✅ Correct!";
    result.style.color = "green";
  } else {
    result.textContent = `❌ Wrong! Correct: ${correct}`;
    result.style.color = "red";
  }
}

document.getElementById("next-btn").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    document.querySelector('.container').innerHTML = "<h2>🎉 You completed the quiz!</h2>";
  }
});

loadFlags();