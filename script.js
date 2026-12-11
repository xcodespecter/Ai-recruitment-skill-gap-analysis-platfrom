
/* =====================================
   HIRESENSE AI - JAVASCRIPT
===================================== */

// ELEMENTS
const navItems = document.querySelectorAll(".nav-item[data-page]");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("pageTitle");

const resumeInput = document.getElementById("resumeInput");
const browseBtn = document.getElementById("browseBtn");
const uploadBox = document.getElementById("uploadBox");
const fileName = document.getElementById("fileName");
const analyzeBtn = document.getElementById("analyzeBtn");
const analysisStatus = document.getElementById("analysisStatus");

const toast = document.getElementById("toast");

let selectedResume = null;


// TOAST NOTIFICATION
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimeout);

    window.toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


// SIDEBAR NAVIGATION
function openPage(pageId) {

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    selectedPage.classList.add("active");

    // Update navigation
    navItems.forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === pageId
        );
    });

    // Update page title
    const titles = {
        dashboard: "Dashboard",
        resume: "Resume Analysis",
        jobs: "Job Recommendations",
        skills: "Skill Gap Analysis",
        reports: "Reports & Analytics",
        profile: "My Profile"
    };

    pageTitle.textContent = titles[pageId] || "Dashboard";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// NAVIGATION BUTTONS
navItems.forEach(item => {

    item.addEventListener("click", () => {
        openPage(item.dataset.page);
    });

});


// DASHBOARD NAVIGATION BUTTONS
document.querySelectorAll("[data-goto]").forEach(button => {

    button.addEventListener("click", () => {
        openPage(button.dataset.goto);
    });

});


// RESUME BROWSE BUTTON
browseBtn.addEventListener("click", () => {
    resumeInput.click();
});


// VALIDATE RESUME
function validateResume(file) {

    if (!file) return false;

    // Check PDF format
    if (!file.name.toLowerCase().endsWith(".pdf")) {

        showToast("Please upload a PDF resume.");

        return false;
    }

    // Maximum file size: 5 MB
    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {

        showToast("File size must be below 5 MB.");

        return false;
    }

    return true;
}


// SELECT RESUME
function selectResume(file) {

    if (!validateResume(file)) {
        return;
    }

    selectedResume = file;

    fileName.textContent = "Selected: " + file.name;

    analysisStatus.textContent = "";

    showToast("Resume selected successfully!");
}


// FILE INPUT
resumeInput.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (file) {
        selectResume(file);
    }

});


// DRAG AND DROP
uploadBox.addEventListener("dragover", (event) => {

    event.preventDefault();

    uploadBox.classList.add("drag-over");

});


uploadBox.addEventListener("dragleave", () => {

    uploadBox.classList.remove("drag-over");

});


uploadBox.addEventListener("drop", (event) => {

    event.preventDefault();

    uploadBox.classList.remove("drag-over");

    const file = event.dataTransfer.files[0];

    if (file) {

        selectResume(file);

        // Keep the input synchronized
        const transfer = new DataTransfer();
        transfer.items.add(file);
        resumeInput.files = transfer.files;

    }

});


// DEMO AI ANALYSIS
analyzeBtn.addEventListener("click", () => {

    if (!selectedResume) {

        showToast("Please upload your resume first.");

        return;
    }

    // Loading state
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing Resume...";

    analysisStatus.textContent =
        "Processing demo analysis. Please wait...";

    // Simulated processing only
    setTimeout(() => {

        const demoResult = {
            score: 78,
            skills: 12,
            gaps: 4
        };

        // Update dashboard statistics
        document.getElementById("statScore").textContent =
            demoResult.score + "%";

        document.getElementById("statSkills").textContent =
            demoResult.skills;

        document.getElementById("statGaps").textContent =
            demoResult.gaps.toString().padStart(2, "0");

        document.getElementById("dashboardScore").textContent =
            demoResult.score + "%";

        // Update result section
        document.getElementById("resultScore").textContent =
            demoResult.score + "%";

        document.getElementById("resultSkills").textContent =
            demoResult.skills;

        document.getElementById("resultGaps").textContent =
            demoResult.gaps.toString().padStart(2, "0");

        analysisStatus.textContent =
            "Demo analysis completed successfully!";

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Resume with AI →";

        showToast("Demo resume analysis completed!");

        // Open analysis results
        document.querySelector(".results-panel")
            .scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

    }, 1800);

});


// JOB SEARCH
const jobSearch = document.getElementById("jobSearch");

jobSearch.addEventListener("input", () => {

    const searchValue = jobSearch.value.toLowerCase();

    const jobCards = document.querySelectorAll(".searchable-job");

    jobCards.forEach(card => {

        const jobText = card.textContent.toLowerCase();

        if (jobText.includes(searchValue)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// JOB APPLICATION DEMO
document.querySelectorAll(".apply-btn").forEach(button => {

    button.addEventListener("click", () => {

        showToast(
            "Demo application! Backend integration is required."
        );

    });

});


// NOTIFICATION BUTTON
document.getElementById("notificationBtn")
    .addEventListener("click", () => {

        showToast("You are all caught up!");

    });


// LOGOUT BUTTON
document.getElementById("logoutBtn")
    .addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            showToast("Demo logout successful!");

            setTimeout(() => {
                openPage("dashboard");
            }, 1000);

        }

    });


// INITIALIZE APPLICATION
document.addEventListener("DOMContentLoaded", () => {

    openPage("dashboard");

    console.log(
        "HireSense AI frontend initialized successfully."
    );

});
