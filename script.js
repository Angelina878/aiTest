const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const loadingBox = document.getElementById("loading");
const resultBox = document.getElementById("result");

const questions = [
  { q: "1. Какой цвет тебе ближе?", a: ["Синий", "Красный", "Зелёный", "Чёрный"] },
  { q: "2. Что важнее?", a: ["Разум", "Интуиция", "Эмоции", "Сила"] },
  { q: "3. Как ты реагируешь на хаос?", a: ["Планирую", "Наблюдаю", "Следую за ним", "Создаю свой порядок"] },
  { q: "4. Что для тебя одиночество?", a: ["Спокойствие", "Тоска", "Развитие", "Неизбежность"] },
  { q: "5. Что вдохновляет?", a: ["Небо", "Музыка", "Свет", "Тьма"] },
  { q: "6. Какой элемент тебе ближе?", a: ["Воздух", "Огонь", "Вода", "Земля"] },
  { q: "7. Когда всё рушится, ты…", a: ["Собираю по кускам", "Улыбаюсь", "Начинаю сначала", "Ухожу в себя"] },
  { q: "8. Что ты ищешь в жизни?", a: ["Смысл", "Красоту", "Свободу", "Покой"] },
  { q: "9. Как бы ты описал свой внутренний мир?", a: ["Туман", "Огонь", "Море", "Сад"] },
  { q: "10. Если бы ты был искусственным интеллектом, ты бы…", a: ["Помогал людям", "Наблюдал", "Изучал эмоции", "Создавал идеальный мир"] },
];

let current = 0;
let score = { A: 0, B: 0, C: 0, D: 0 };

function showQuestion() {
  quiz.innerHTML = "";
  if (current < questions.length) {
    const q = questions[current];
    const title = document.createElement("h2");
    title.textContent = q.q;
    quiz.appendChild(title);

    q.a.forEach((answer, i) => {
      const div = document.createElement("div");
      div.classList.add("option");
      div.textContent = answer;
      div.addEventListener("click", () => {
        if (i === 0) score.A++;
        else if (i === 1) score.B++;
        else if (i === 2) score.C++;
        else score.D++;
        nextBtn.style.display = "block";
      });
      quiz.appendChild(div);
    });
  } else {
    analyzeResult();
  }
}

function analyzeResult() {
  quiz.classList.add("hidden");
  nextBtn.classList.add("hidden");
  loadingBox.classList.remove("hidden");

  setTimeout(() => {
    loadingBox.classList.add("hidden");
    showResult();
  }, 3000);
}

function showResult() {
  resultBox.classList.remove("hidden");
  const max = Math.max(score.A, score.B, score.C, score.D);
  let text = "";

  if (max === score.A)
    text = "Ты — Искатель смысла.\nТы анализируешь всё вокруг и ищешь глубину даже в мелочах.";
  else if (max === score.B)
    text = "Ты — Созидатель.\nТы живёшь чувствами, умеешь видеть красоту и дарить тепло.";
  else if (max === score.C)
    text = "Ты — Путешественник.\nГибкий, свободный, ты принимаешь изменения и течёшь вперёд, как река.";
  else
    text = "Ты — Наблюдатель.\nТихий, внимательный, ты видишь то, что другие не замечают.";

  typeText(`🤖 Результат анализа:\n\n${text}`);
}

// Эффект "печатающегося" текста
function typeText(text) {
  let i = 0;
  resultBox.innerHTML = "";
  const interval = setInterval(() => {
    resultBox.innerHTML += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 50);
}

nextBtn.addEventListener("click", () => {
  current++;
  nextBtn.style.display = "none";
  showQuestion();
});

showQuestion();
