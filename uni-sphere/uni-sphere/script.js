// Select an activity in the form when a student clicks a button.
function chooseActivity(activityName) {
    document.getElementById("activity").value = activityName;
    document.getElementById("register").scrollIntoView();
}

// Get the registration form.
var form = document.getElementById("joinForm");

// Run this code when the student submits the form.
form.addEventListener("submit", function(event) {
    // Stop the page from refreshing.
    event.preventDefault();

    // Get the values entered by the student.
    var name = document.getElementById("studentName").value;
    var email = document.getElementById("studentEmail").value;
    var studentId = document.getElementById("studentId").value;
    var activity = document.getElementById("activity").value;
    var confirmed = document.getElementById("confirmDetails").checked;

    // Check that the student has selected the confirmation box.
    if (confirmed === false) {
        document.getElementById("formMessage").innerText = "Please confirm your details.";
        return;
    }

    // Create a new registration item.
    var newItem = document.createElement("div");
    newItem.className = "registration-item";
    newItem.innerHTML = "<b>" + name + "</b> registered for <b>" + activity + "</b><br>" +
                        "Student ID: " + studentId + " | Email: " + email;

    // Add the registration to the My Registrations section.
    var list = document.getElementById("registrationList");
    var emptyMessage = list.getElementsByClassName("empty-message");

    if (emptyMessage.length > 0) {
        list.removeChild(emptyMessage[0]);
    }

    list.appendChild(newItem);

    // Show a success message and clear the form.
    document.getElementById("formMessage").innerText = "Registration submitted successfully!";
    form.reset();
});
