// Sample Service Data

const services = [

    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },

    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },

    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }

];


// Get HTML Elements

const serviceList = document.getElementById("service-list");

const statusFilter = document.getElementById("status-filter");

const emptyMessage = document.getElementById("empty-message");


// Display Services

function displayServices(filter = "All") {

    serviceList.innerHTML = "";

    const filteredServices = services.filter(service => {

        return filter === "All" || service.status === filter;

    });

    // Show message if no services match

    emptyMessage.hidden = filteredServices.length !== 0;

    // Create service rows

    filteredServices.forEach(service => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = service.name;

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");

        badge.className = "badge badge-" + service.status;

        badge.textContent = service.status;

        statusCell.appendChild(badge);

        const updateCell = document.createElement("td");
        updateCell.textContent = service.update;

        row.appendChild(nameCell);
        row.appendChild(statusCell);
        row.appendChild(updateCell);

        serviceList.appendChild(row);

    });

}


// Status Filter

statusFilter.addEventListener("change", function() {

    displayServices(statusFilter.value);

});


// Calculate Overall Status Counts

function updateStatusCounts() {

    const operational = services.filter(
        service => service.status === "Operational"
    ).length;

    const degraded = services.filter(
        service => service.status === "Degraded"
    ).length;

    const outage = services.filter(
        service => service.status === "Outage"
    ).length;

    document.getElementById("operational-count").textContent =
        operational;

    document.getElementById("degraded-count").textContent =
        degraded;

    document.getElementById("outage-count").textContent =
        outage;

}


// Incident Form Validation

const incidentForm = document.getElementById("incident-form");

const serviceSelect = document.getElementById("service-select");

const incidentSummary = document.getElementById("incident-summary");

const serviceError = document.getElementById("service-error");

const summaryError = document.getElementById("summary-error");

const formMessage = document.getElementById("form-message");


// Submit Form

incidentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Clear previous errors

    serviceError.textContent = "";
    summaryError.textContent = "";
    formMessage.textContent = "";

    const selectedService = serviceSelect.value;

    const summary = incidentSummary.value.trim();

    let isValid = true;


    // Validate Service Selection

    const validService = services.some(
        service => service.name === selectedService
    );

    if (!validService) {

        serviceError.textContent =
            "Please select a service.";

        isValid = false;

    }


    // Validate Incident Summary

    if (summary.length < 10 || summary.length > 120) {

        summaryError.textContent =
            "Incident summary must contain 10 to 120 characters.";

        isValid = false;

    }


    // Accessibility Validation

    serviceSelect.setAttribute(
        "aria-invalid",
        String(!validService)
    );

    incidentSummary.setAttribute(
        "aria-invalid",
        String(summary.length < 10 || summary.length > 120)
    );


    // Successful Submission

    if (isValid) {

        formMessage.textContent =
            "Demo report accepted for " + selectedService;

    }

});


// Load Dashboard

displayServices();

updateStatusCounts();