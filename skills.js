const skillForm = document.getElementById("skillForm");
const skillList = document.getElementById("skillList");

let skills = JSON.parse(localStorage.getItem("skills")) || [];

skillForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("skillName").value;
  const level = document.getElementById("skillLevel").value;

  skills.push({ name, level: parseInt(level) });
  localStorage.setItem("skills", JSON.stringify(skills));
  renderSkills();
  skillForm.reset();
});

function renderSkills() {
  skillList.innerHTML = "";
  skills.forEach((skill, index) => {
    const container = document.createElement("div");
    container.className = "feature-box skill-card"; // 💖 hover + layout

    container.innerHTML = `
      <h3>${skill.name}</h3>
      <div class="progress-wrap">
        <progress value="${skill.level}" max="100"></progress>
        <span>${skill.level}%</span>
      </div>
    `;

    skillList.appendChild(container);
  });
}

renderSkills();

