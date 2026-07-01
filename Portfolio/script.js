// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.style.background = "#0f172a";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.4)";
    } else {
        header.style.background = "#1e293b";
        header.style.boxShadow = "none";
    }
});

// Reveal sections while scrolling
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";

    observer.observe(section);
});

// Typing Effect
const text = [
    "Web Developer",
    "Frontend Developer",
    "Programmer",
    "Information Technology Student"
];

let index = 0;
let charIndex = 0;

const typingElement = document.querySelector(".content h2");

function typeText() {

    if (charIndex < text[index].length) {

        typingElement.textContent += text[index].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 100);

    } else {

        setTimeout(eraseText, 1500);

    }

}

function eraseText() {

    if (charIndex > 0) {

        typingElement.textContent = text[index].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseText, 50);

    } else {

        index++;

        if (index >= text.length) {
            index = 0;
        }

        setTimeout(typeText, 300);

    }

}

typingElement.textContent = "";

typeText();

