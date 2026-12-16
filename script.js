
function searchJobs() {
    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let jobs = document.querySelectorAll(".job-card");
    let found = 0;

    jobs.forEach(function(job) {
        let text = job.innerText.toLowerCase();

        if (text.includes(input)) {
            job.style.display = "block";
            found++;
        } else {
            job.style.display = "none";
        }
    });

    if (found === 0) {
        alert("No jobs found!");
    }
}

function applyJob(jobName) {
    let studentName = prompt("Enter your name:");

    if (studentName && studentName.trim() !== "") {
        alert(
            "Thank you " + studentName +
            "! Your application for " +
            jobName + " has been submitted."
        );
    } else {
        alert("Please enter your name.");
    }
}
