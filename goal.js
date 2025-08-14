const goalForm = document.getElementById("goalForm");
const goalInput = document.getElementById("goalInput");
const goalList = document.getElementById("goalList");
const progressBar = document.getElementById("progressBar");

let goals = JSON.parse(localStorage.getItem("goals")) || [];

goalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = goalInput.value.trim();
  if (!text) return;

  goals.push({ text, done: false });
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
  goalForm.reset();
});

function renderGoals() {
  goalList.innerHTML = "";
  goals.forEach((goal, index) => {
    const li = document.createElement("li");
    li.className = "goal-item" + (goal.done ? " done" : "");
    li.innerHTML = `
      ${goal.text}
      <input type="checkbox" ${goal.done ? "checked" : ""} data-index="${index}">
    `;
    goalList.appendChild(li);
  });

  // Update progress bar
  const completed = goals.filter(g => g.done).length;
  const total = goals.length;
  progressBar.value = total ? (completed / total) * 100 : 0;
}

goalList.addEventListener("change", (e) => {
  const index = e.target.dataset.index;
  goals[index].done = e.target.checked;
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
});

renderGoals();

