document.addEventListener("DOMContentLoaded", function () {

    const pages = document.querySelectorAll(".page");
    const navLinks = document.querySelectorAll(".nav-link");


    function showPage() {

        const requested = window.location.hash.slice(1);

        const pageExists = Array.from(pages).some(
            page => page.id === requested
        );

        const current = pageExists ? requested : "home";

        pages.forEach(function (page) {
            page.hidden = page.id !== current;
        });

        navLinks.forEach(function (link) {

            const active =
                link.getAttribute("href") === "#" + current;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }

        });

        window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", showPage);

    showPage();

    function setupToggle(button, showText, hideText) {

        const targetId = button.getAttribute("aria-controls");
        const target = document.getElementById(targetId);

        if (!target) return;

        button.addEventListener("click", function () {

            target.hidden = !target.hidden;

            const isOpen = !target.hidden;

            button.textContent = isOpen ? hideText : showText;

            button.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });
    }

    
    const hobbyButton = document.getElementById("hobbyButton");

    if (hobbyButton) {
        setupToggle(
            hobbyButton,
            "Show Hobbies",
            "Hide Hobbies"
        );
    }

    
    const contactButton =
        document.getElementById("contactButton");

    if (contactButton) {
        setupToggle(
            contactButton,
            "Show Contact Details",
            "Hide Contact Details"
        );
    }

    
    const detailButtons =
        document.querySelectorAll(".detail-button");

    detailButtons.forEach(function (button) {

        setupToggle(
            button,
            "View Details",
            "Hide Details"
        );

    });

});