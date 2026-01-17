document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill out all fields before submitting.");
        return;
    }

    alert("Thank you! Your message has been successfully sent.");

    // ✅ RESET THE FORM AFTER SUBMIT
    this.reset();
});