document.getElementById('appForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const app = {
    company: document.getElementById('company').value,
    role: document.getElementById('role').value,
    stipend: document.getElementById('stipend').value,
    deadline: document.getElementById('deadline').value,
    status: document.getElementById('status').value,
    hr: document.getElementById('hr').value,
    linkedin: document.getElementById('linkedin').value
  };

  saveApplication(app);
  this.reset(); // clear form
});

function saveApplication(app) {
  let apps = JSON.parse(localStorage.getItem('applications')) || [];
  apps.push(app);
  localStorage.setItem('applications', JSON.stringify(apps));
  renderApplications();
}

function renderApplications() {
  const appList = document.getElementById('appList');
  appList.innerHTML = '';

  const apps = JSON.parse(localStorage.getItem('applications')) || [];

  apps.forEach(app => {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.innerHTML = `
      <h3>${app.company} - ${app.role}</h3>
      <p><strong>Stipend:</strong> ${app.stipend || 'N/A'}</p>
      <p><strong>Deadline:</strong> ${app.deadline}</p>
      <p><strong>Status:</strong> ${app.status}</p>
      <p><strong>HR:</strong> ${app.hr}</p>
      <p><a href="${app.linkedin}" target="_blank">LinkedIn</a></p>
    `;
    appList.appendChild(card);
  });
}

// Load on page
renderApplications();
