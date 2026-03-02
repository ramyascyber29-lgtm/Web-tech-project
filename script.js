// ===== CONTACT FORM VALIDATION =====

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {

            const name = form.elements["name"].value.trim();
            const email = form.elements["email"].value.trim();
            const message = form.elements["message"].value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields!");
                event.preventDefault();
                return;
            }

            alert("Thank you for contacting us, " + name + "!");
        });
    }

});
