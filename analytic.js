// 1. Application Tracker Pie Chart
const appData = JSON.parse(localStorage.getItem("applications")) || [];

const statusCounts = {
  Wishlist: 0,
  Applied: 0,
  Interviewing: 0,
  Selected: 0,
  Rejected: 0
};

appData.forEach(app => {
  if (statusCounts[app.status] !== undefined) {
    statusCounts[app.status]++;
  }
});

new Chart(document.getElementById("statusChart"), {
  type: "pie",
  data: {
    labels: Object.keys(statusCounts),
    datasets: [{
      data: Object.values(statusCounts),
      backgroundColor: ["#ffcd56", "#4bc0c0", "#36a2eb", "#81c784", "#e57373"]
    }]
  }
});

// 2. Monthly Applications Bar Chart (Fake Demo)
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const monthlyApps = [1, 3, 2, 5, 4, 1, 6, 3]; // You can make this dynamic too

new Chart(document.getElementById("monthlyChart"), {
  type: "bar",
  data: {
    labels: months,
    datasets: [{
      label: "Applications",
      data: monthlyApps,
      backgroundColor: "#7e57c2"
    }]
  }
});

// 3. Skills vs Confidence Radar Chart
const skills = JSON.parse(localStorage.getItem("skills")) || [];

new Chart(document.getElementById("skillChart"), {
  type: "radar",
  data: {
    labels: skills.map(s => s.name),
    datasets: [{
      label: "Confidence Level",
      data: skills.map(s => s.level),
      backgroundColor: "rgba(126, 87, 194, 0.2)",
      borderColor: "#7e57c2",
      pointBackgroundColor: "#7e57c2"
    }]
  },
  options: {
    scale: {
      ticks: { beginAtZero: true, max: 100 }
    }
  }
});
