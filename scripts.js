/**
 * PORTFOLIO WEBSITE SCRIPTS
 * This file contains vanilla JavaScript for:
 * 1. Mobile Hamburger Navigation
 * 2. Theme Toggle (Light/Dark mode)
 * 3. Smooth Scrolling
 * 4. Active Nav Link Highlighting
 * 5. Contact Form Validation and Simulation
 * 6. Dynamic Footer Year
 */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     1. Mobile Navigation Toggle
     ========================================= */
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isActive = navLinks.classList.toggle("active");
      hamburger.classList.toggle("active");
      // Update ARIA for accessibility (Let screen readers know state)
      hamburger.setAttribute("aria-expanded", isActive);
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =========================================
     2. Theme Toggle (Light/Dark mode)
     ========================================= */
  const themeToggleBtn = document.getElementById("theme-toggle");
  
  // Check localStorage or OS preference
  const currentTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Set initial theme
  if (currentTheme === "dark" || (!currentTheme && prefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
    if(themeToggleBtn) themeToggleBtn.textContent = "☀️";
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      let theme = document.documentElement.getAttribute("data-theme");
      
      if (theme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        themeToggleBtn.textContent = "🌙";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggleBtn.textContent = "☀️";
      }
    });
  }

  /* =========================================
     3 & 4. Active Nav Link Highlighting
     ========================================= */
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-link");

  const updateActiveLink = () => {
    let current = "";
    
    // Get the current scroll position
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      // Subtracting arbitrary header/nav height to highlight correctly early
      if (scrollY >= sectionTop - 120) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  };

  // Run on scroll and initial load
  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink(); // Initial check

  /* =========================================
     5. Form Validation & Simulation
     ========================================= */
  const form = document.getElementById("contact-form");
  
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent actual form submission
      let isValid = true;

      // Define fields
      const nameField = document.getElementById("name");
      const emailField = document.getElementById("email");
      const messageField = document.getElementById("message");
      
      // Reset errors
      [nameField, emailField, messageField].forEach(field => {
        field.parentElement.classList.remove("error");
      });

      // Validate Name
      if (nameField.value.trim() === "") {
        nameField.parentElement.classList.add("error");
        isValid = false;
      }

      // Validate Email (simple regex)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailField.value.trim())) {
        emailField.parentElement.classList.add("error");
        isValid = false;
      }

      // Validate Message
      if (messageField.value.trim() === "") {
        messageField.parentElement.classList.add("error");
        isValid = false;
      }

      // If valid, show success message and clear form
      if (isValid) {
        const successDiv = document.getElementById("form-success");
        successDiv.style.display = "block";
        form.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
          successDiv.style.display = "none";
        }, 5000);
      }
    });
  }

  /* =========================================
     6. Dynamic Footer Year
     ========================================= */
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
