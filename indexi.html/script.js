// Simple alert when page loads
window.onload = function() {
    alert("Welcome to Kelvin's Portfolio!");
}

// Button click alert
function sendMessage() {
    alert("Thank you for your message! I will get back to you.");
}
function validateForm() {
    // Get form values
    const name = document.querySelector("input[type='text']").value.trim();
    const email = document.querySelector("input[type='email']").value.trim();
    const message = document.querySelector("textarea").value.trim();

    // Check if any field is empty
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields before sending your message.");
        return;
    }

    // Optional: Basic email format check
    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    // If all good
    alert(`Thank you, ${name}! I will get back to you soon.`);
    
    // Clear the form (optional)
    document.querySelector("input[type='text']").value = "";
    document.querySelector("input[type='email']").value = "";
    document.querySelector("textarea").value = "";
}
