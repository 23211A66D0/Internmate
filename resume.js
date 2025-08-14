const form = document.getElementById("resumeForm");
const output = document.getElementById("resumeOutput");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("yourName").value;
  const skills = document.getElementById("yourSkills").value.split(",");
  const projects = document.getElementById("yourProjects").value.split(",");
  const theme = document.getElementById("theme").value;

  output.className = `resume ${theme}`;
  output.innerHTML = `
    <h2>${name}</h2>
    <h3>Skills</h3>
    <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
    <h3>Projects</h3>
    <ul>${projects.map(project => `<li>${project.trim()}</li>`).join("")}</ul>
  `;
});

function downloadPDF() {
  const element = document.getElementById("resumeOutput");
  html2pdf().from(element).save("My_Resume.pdf");
}
