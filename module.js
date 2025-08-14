const journalForm = document.getElementById("journalForm");
const journalEntries = document.getElementById("journalEntries");

let entries = JSON.parse(localStorage.getItem("interviews")) || [];

// Show all previous entries on page load
renderEntries();

journalForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const entry = {
    company: document.getElementById("company").value,
    rounds: document.getElementById("rounds").value,
    questions: document.getElementById("questions").value,
    feeling: document.getElementById("feeling").value,
    lessons: document.getElementById("lessons").value,
  };

  entries.push(entry);
  localStorage.setItem("interviews", JSON.stringify(entries));
  renderEntries(); // show it immediately
  journalForm.reset();
});

function renderEntries() {
  journalEntries.innerHTML = "";

  if (entries.length === 0) {
    journalEntries.innerHTML = "<p>No interview entries yet.</p>";
    return;
  }

  entries.forEach((entry) => {
    const card = document.createElement("div");
    card.classList.add("journal-card");
    card.innerHTML = `
      <h3>🔥 ${entry.company}</h3>
      <p><strong>Rounds:</strong> ${entry.rounds}</p>
      <p><strong>Questions:</strong> ${entry.questions}</p>
      <p><strong>Feeling:</strong> ${entry.feeling}</p>
      <p><strong>Lessons:</strong> ${entry.lessons}</p>
    `;
    journalEntries.appendChild(card);
  });
}
