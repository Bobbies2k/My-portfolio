
// Get all project filter buttons and project cards
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

// Filter projects when a button is clicked
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from every filter button
        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        // Make the clicked button active
        button.classList.add("active");

        const selectedFilter = button.getAttribute("data-filter");

        // Show all projects or selected projects
        projectCards.forEach(function(card) {

            const projectCategory = card.getAttribute("data-category");

            if (selectedFilter === "all" ||
                selectedFilter === projectCategory) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }
        });
    });
});


// Highlight the navigation link for the section on screen
const pageSections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            navigationLinks.forEach(function(link) {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }

            });
        }

    });

}, {
    threshold: 0.35
});

// Watch each section
pageSections.forEach(function(section) {
    sectionObserver.observe(section);
});


// Contact form validation
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    // Stop the form from refreshing the page
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const successMessage = document.getElementById("success-message");

    // Clear old error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let formIsValid = true;

    // Check the name
    if (name === "") {

        nameError.textContent = "Please enter your name.";
        formIsValid = false;

    }

    // Check the email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Please enter your email.";
        formIsValid = false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";
        formIsValid = false;

    }

    // Check the message
    if (message === "") {

        messageError.textContent = "Please enter a message.";
        formIsValid = false;

    }

    // Show success only if every field is valid
    if (formIsValid) {

        successMessage.textContent =
            "Your form has been checked successfully!";

        contactForm.reset();

    }

});


// Automatically show the current year in the footer
document.getElementById("year").textContent =
    new Date().getFullYear();
