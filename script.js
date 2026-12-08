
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

// Show a larger preview and description for each project
const projectDialog = document.getElementById("project-dialog");
const dialogImage = document.getElementById("dialog-image");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");

document.querySelectorAll(".project-link").forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".project-card");
        const image = card.querySelector(".project-image img");

        dialogImage.src = image.src;
        dialogImage.alt = image.alt;
        dialogTitle.textContent = card.querySelector("h3").textContent;
        dialogDescription.textContent = card.querySelector(".project-content > p").textContent.trim();
        projectDialog.showModal();

    });
});

document.getElementById("dialog-close").addEventListener("click", function() {
    projectDialog.close();
});

projectDialog.addEventListener("click", function(event) {
    if (event.target === projectDialog) {
        projectDialog.close();
    }
});

document.getElementById("dialog-contact").addEventListener("click", function() {
    projectDialog.close();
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

    // Open a prefilled email when every field is valid
    if (formIsValid) {

        const subject = encodeURIComponent("Portfolio message from " + name);
        const body = encodeURIComponent(
            "Name: " + name + "\nEmail: " + email + "\n\n" + message
        );

        successMessage.textContent = "Opening your email app with your message.";
        window.location.href =
            "mailto:bobbie.sarfo.kojo@gmail.com?subject=" + subject + "&body=" + body;

    }

});


// Automatically show the current year in the footer
document.getElementById("year").textContent =
    new Date().getFullYear();
