
// CyberSafe Ghana
// Author: Hubert Abedi Amoah

// Get the current year and display it in the footer.
function showCurrentYear() {
    const yearElements = document.querySelectorAll("#current-year");
    const currentYear = new Date().getFullYear();

    yearElements.forEach(function (element) {
        element.textContent = currentYear;
    });
}

// Questions and answers for the home page quiz.
const quizAnswers = [
    {
        answer: "correct",
        message: "Correct! It is safer to ignore suspicious links and verify the message first."
    },
    {
        answer: "wrong",
        message: "Not quite. You should never rush to open suspicious links."
    }
];

// Set up the quiz.
function setupQuiz() {
    const quizButtons = document.querySelectorAll(".quiz-option");
    const result = document.querySelector("#quiz-result");

    if (quizButtons.length === 0 || result === null) {
        return;
    }

    quizButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedAnswer = button.dataset.answer;

            const answerResult = quizAnswers.find(function (item) {
                return item.answer === selectedAnswer;
            });

            if (answerResult) {
                result.textContent = answerResult.message;
            }
        });
    });
}

// List of security tasks for the checklist.
const securityTasks = [
    {
        id: "password",
        title: "Use strong passwords"
    },
    {
        id: "two-factor",
        title: "Use two-factor authentication"
    },
    {
        id: "updates",
        title: "Update your devices"
    },
    {
        id: "links",
        title: "Check links before opening them"
    },
    {
        id: "privacy",
        title: "Keep your PIN and passwords private"
    },
    {
        id: "backup",
        title: "Back up important files"
    }
];

// Save the checklist to local storage.
function saveChecklist() {
    const checkedItems = [];

    const checkboxes = document.querySelectorAll(
        "#security-checklist input[type='checkbox']"
    );

    checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            checkedItems.push(checkbox.value);
        }
    });

    localStorage.setItem("cyberSafeChecklist", JSON.stringify(checkedItems));
}

// Load saved checklist information.
function loadChecklist() {
    const savedItems = JSON.parse(
        localStorage.getItem("cyberSafeChecklist")
    ) || [];

    const checkboxes = document.querySelectorAll(
        "#security-checklist input[type='checkbox']"
    );

    checkboxes.forEach(function (checkbox) {
        checkbox.checked = savedItems.includes(checkbox.value);
    });

    updateChecklistProgress();
}

// Display the checklist progress.
function updateChecklistProgress() {
    const progress = document.querySelector("#checklist-progress");
    const checkboxes = document.querySelectorAll(
        "#security-checklist input[type='checkbox']"
    );

    if (progress === null) {
        return;
    }

    const completedTasks = Array.from(checkboxes).filter(function (checkbox) {
        return checkbox.checked;
    });

    progress.textContent =
        `You have completed ${completedTasks.length} out of ${securityTasks.length} steps.`;
}

// Set up the checklist.
function setupChecklist() {
    const checklist = document.querySelector("#security-checklist");
    const resetButton = document.querySelector("#reset-checklist");

    if (checklist === null) {
        return;
    }

    loadChecklist();

    checklist.addEventListener("change", function () {
        saveChecklist();
        updateChecklistProgress();
    });

    if (resetButton !== null) {
        resetButton.addEventListener("click", function () {
            const checkboxes = checklist.querySelectorAll(
                "input[type='checkbox']"
            );

            checkboxes.forEach(function (checkbox) {
                checkbox.checked = false;
            });

            saveChecklist();
            updateChecklistProgress();
        });
    }
}

// Set the maximum date on the incident date field.
function setIncidentDateLimit() {
    const dateInput = document.querySelector("#incident-date");

    if (dateInput !== null) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        dateInput.max = `${year}-${month}-${day}`;
    }
}

// Handle the sample incident form.
function setupIncidentForm() {
    const form = document.querySelector("#incident-form");
    const message = document.querySelector("#form-message");

    if (form === null || message === null) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const incidentType = document.querySelector("#incident-type").value;
        const incidentDate = document.querySelector("#incident-date").value;
        const incidentChannel = document.querySelector("#incident-channel").value;
        const incidentDescription = document.querySelector("#incident-description").value.trim();

        if (
            incidentType === "" ||
            incidentDate === "" ||
            incidentChannel === "" ||
            incidentDescription === ""
        ) {
            message.textContent = "Please complete all the fields.";
            return;
        }

        const selectedDate = new Date(`${incidentDate}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate > today) {
            message.textContent = "Please enter a date that is not in the future.";
            return;
        }

        if (incidentDescription.length < 10) {
            message.textContent = "Please provide a little more detail about the incident.";
            return;
        }

        // Create an object containing the sample report information.
        const incident = {
            type: incidentType,
            date: incidentDate,
            channel: incidentChannel,
            description: incidentDescription
        };

        // Create a simple sample reference number.
        const referenceNumber = `CSG-${Date.now().toString().slice(-6)}`;

        message.textContent =
            `Sample report ${referenceNumber} created. ` +
            `Incident: ${incident.type}. ` +
            `Date: ${incident.date}. ` +
            `Platform: ${incident.channel}. ` +
            "This is a demonstration only. Your report has not been sent to an authority.";

        form.reset();
        setIncidentDateLimit();
    });
}

// Start the website features.
function initializeWebsite() {
    showCurrentYear();
    setupQuiz();
    setupChecklist();
    setupIncidentForm();
    setIncidentDateLimit();
}

// Run the functions after the page has loaded.
document.addEventListener("DOMContentLoaded", initializeWebsite);
