
console.log("Welcome to SKINORA Aesthetics");


// Appointment Day and Time
let day = document.getElementById("day");
let time = document.getElementById("time");

day.addEventListener("change", function() {

    time.innerHTML = '<option value="">Select Appointment Time</option>';

    let timings = [];

    if (day.value === "Monday" || day.value === "Wednesday") {
        timings = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"];
    }

    else if (day.value === "Friday") {
        timings = ["2:00 PM", "3:00 PM", "4:00 PM"];
    }

    timings.forEach(function(t) {
        let option = document.createElement("option");
        option.text = t;
        option.value = t;
        time.add(option);
    });

});

// Appointment Form
document.getElementById("appointmentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    let name = this.querySelector('input[type="text"]').value;
    let email = this.querySelector('input[type="email"]').value;
    let phone = this.querySelector('input[type="tel"]').value;
    let treatment = document.getElementById("treatment").value;
    let day = document.getElementById("day").value;
    let time = document.getElementById("time").value;

    // Display appointment details
    document.getElementById("summaryName").textContent = name;
    document.getElementById("summaryEmail").textContent = email;
    document.getElementById("summaryPhone").textContent = phone;
    document.getElementById("summaryTreatment").textContent = treatment;
    document.getElementById("summaryDay").textContent = day;
    document.getElementById("summaryTime").textContent = time;

    // Hide form and show summary
    this.style.display = "none";

    document.getElementById("appointmentSummary").style.display = "block";

});

// Feedback Form
document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for your feedback!");

    this.reset();

});