
let form = document.getElementById("jobform");
let jobList = document.getElementById("joblist");
let filterStatus = document.getElementById("filterStatus");
let darkModeBtn = document.getElementById("darkModeBtn");

let editIndex = null;

//PAGE LOAD
window.addEventListener("load", function () {
  showJobs();

  // DARK MODE LOAD
  let theme = localStorage.getItem("theme");

  if (theme === "dark") {
    document.body.classList.add("dark");
  }
});

//ADD JOB
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let company = document.getElementById("company").value;
  let position = document.getElementById("position").value;
  let date = document.getElementById("date").value;
  let status = document.getElementById("status").value;

  let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  let job = {
    company,
    position,
    date,
    status,
  };

  // EDIT MODE
  if (editIndex !== null) {
    jobs[editIndex] = job;
    editIndex = null;
  } else {
    jobs.push(job);
  }

  localStorage.setItem("jobs", JSON.stringify(jobs));

  form.reset();

  showJobs();
});

// SHOW JOBS
function showJobs() {
  let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  let filterValue = filterStatus.value;

  jobList.innerHTML = "";

  let filteredJobs = jobs.filter(function (job) {
    return filterValue === "all" || job.status === filterValue;
  });

  filteredJobs.forEach(function (job, index) {
    let jobCard = document.createElement("div");

    jobCard.classList.add("job-card");

    jobCard.innerHTML = `
      <div class="job-info">
        <p><strong>${job.company}</strong> - ${job.position}</p>
        <p>${job.date}</p>
        <span class="status ${job.status}">${job.status}</span>
      </div>

      <div class="actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // DELETE
    jobCard
      .querySelector(".delete-btn")
      .addEventListener("click", function () {
        let allJobs = JSON.parse(localStorage.getItem("jobs")) || [];

        allJobs.splice(index, 1);

        localStorage.setItem("jobs", JSON.stringify(allJobs));

        showJobs();
      });

    // EDIT
    jobCard
      .querySelector(".edit-btn")
      .addEventListener("click", function () {
        document.getElementById("company").value = job.company;
        document.getElementById("position").value = job.position;
        document.getElementById("date").value = job.date;
        document.getElementById("status").value = job.status;

        editIndex = index;
      });

    jobList.appendChild(jobCard);
  });
}

// FILTER
filterStatus.addEventListener("change", showJobs);

// DARK MODE
darkModeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

