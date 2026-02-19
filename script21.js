const searchBtn = document.getElementById("searchBtn");
const jobResults = document.getElementById("jobResults");

const jobs = [
  { title: "Frontend Developer", company: "TechNova", location: "New York", type: "Full Time" },
  { title: "Backend Developer", company: "CodeLabs", location: "San Francisco", type: "Remote" },
  { title: "UI/UX Designer", company: "DesignPro", location: "London", type: "Contract" },
  { title: "Data Analyst", company: "Insight Corp", location: "Berlin", type: "Full Time" },
  { title: "Software Engineer", company: "InnovateX", location: "Toronto", type: "Remote" },
  { title: "DevOps Engineer", company: "CloudNet", location: "Sydney", type: "Full Time" }
];

// Display Jobs
function displayJobs(filteredJobs) {
  jobResults.innerHTML = "";

  if (filteredJobs.length === 0) {
    jobResults.innerHTML = "<p>No jobs found.</p>";
    return;
  }

  filteredJobs.forEach(job => {
    const card = document.createElement("div");
    card.classList.add("job-card");

    card.innerHTML = `
      <h3>${job.title}</h3>
      <p class="company">${job.company}</p>
      <p class="location">${job.location}</p>
      <span class="type">${job.type}</span>
    `;

    jobResults.appendChild(card);
  });
}

// Search functionality
searchBtn.addEventListener("click", () => {
  const keyword = document.getElementById("keyword").value.toLowerCase();
  const location = document.getElementById("location").value.toLowerCase();

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(keyword) &&
    job.location.toLowerCase().includes(location)
  );

  displayJobs(filtered);
});

// Load all jobs initially
displayJobs(jobs);
