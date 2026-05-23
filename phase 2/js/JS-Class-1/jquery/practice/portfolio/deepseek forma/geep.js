// Simple JavaScript for portfolio

// Smooth scrolling for navigation links
document.querySelectorAll("a.nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 70,
      behavior: "smooth",
    });
  });
});

// Contact form handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form values
  const name = this.querySelector('input[type="text"]').value;
  const email = this.querySelector('input[type="email"]').value;
  const message = this.querySelector("textarea").value;

  // Simple validation
  if (name && email && message) {
    alert(
      `Thank you ${name}! Your message has been sent. I'll get back to you soon.`
    );
    this.reset(); // Clear form
  } else {
    alert("Please fill in all fields.");
  }
});

// Add active class to navigation on scroll
window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Simple typing effect restart on hover
const typingText = document.querySelector(".typing-text");
typingText.addEventListener("mouseover", function () {
  this.style.animation = "none";
  setTimeout(() => {
    this.style.animation = "typing 3s steps(20) forwards, blink 1s infinite";
  }, 50);
});
