document.addEventListener("DOMContentLoaded", function () {

    console.log("Jua Kali Connect Loaded Successfully");

    

    const buttons = document.querySelectorAll(
        ".btn-primary, .btn-outline, .btn-outline-white, .btn-light"
    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "translateY(-3px)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translateY(0)";

        });

    });

    

    const forms = document.querySelectorAll("form");

    forms.forEach(form => {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Your information has been submitted successfully!");

            form.reset();

        });

    });

    

    const searchInput = document.querySelector(".search-area input");

    if (searchInput) {

        searchInput.addEventListener("keyup", function () {

            const value = this.value.toLowerCase();

            const cards = document.querySelectorAll(".artisan-card");

            cards.forEach(card => {

                const text = card.innerText.toLowerCase();

                if (text.includes(value)) {

                    card.style.display = "block";

                }

                else {

                    card.style.display = "none";

                }

            });

        });

    }

    

    const stats = document.querySelectorAll(".stat h2");

    stats.forEach(stat => {

        const originalText = stat.innerText;

        const number = parseInt(originalText.replace(/\D/g, ""));

        if (!isNaN(number)) {

            let count = 0;

            const increment = Math.ceil(number / 100);

            const timer = setInterval(() => {

                count += increment;

                if (count >= number) {

                    stat.innerText = originalText;

                    clearInterval(timer);

                }

                else {

                    if (originalText.includes("+")) {

                        stat.innerText = count + "+";

                    }

                    else if (originalText.includes("★")) {

                        stat.innerText = count;

                    }

                    else {

                        stat.innerText = count;

                    }

                }

            }, 20);

        }

    });

    

    const revealItems = document.querySelectorAll(

        ".feature-card, .category-card, .artisan-card, .stat"

    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

            }

        });

    });

    revealItems.forEach(item => {

        item.style.opacity = "0";

        item.style.transform = "translateY(40px)";

        item.style.transition = "all .6s ease";

        observer.observe(item);

    });

    

    const currentPage = window.location.pathname.split("/").pop();

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

    

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.id = "topBtn";

    document.body.appendChild(topButton);

    Object.assign(topButton.style, {

        position: "fixed",

        bottom: "30px",

        right: "30px",

        width: "50px",

        height: "50px",

        border: "none",

        borderRadius: "50%",

        background: "#D97706",

        color: "white",

        fontSize: "22px",

        cursor: "pointer",

        display: "none",

        boxShadow: "0 5px 15px rgba(0,0,0,.25)",

        zIndex: "999"

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            topButton.style.display = "block";

        }

        else {

            topButton.style.display = "none";

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

});