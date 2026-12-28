document.addEventListener("DOMContentLoaded", () => {
  /* 1. Theme Toggle (Light / Dark Mode) */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle.querySelector(".theme-icon");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", "dark");
    themeIcon.textContent = "☀";
  }

  themeToggle.addEventListener("click", () => {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    themeIcon.textContent = nextTheme === "dark" ? "☀" : "☾";
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  /* 2. Mobile Hamburger Menu & Smooth Scrolling */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll('a[href^="#"]');

  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          event.preventDefault();
          closeMenu();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* 3. Project Category Filter */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* 4. Contact Form Inline Validation & Success Banner */
  const contactForm = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successBanner = document.getElementById("formSuccess");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (input, errorEl, message) => {
    input.classList.add("is-invalid");
    errorEl.textContent = message;
  };

  const clearError = (input, errorEl) => {
    input.classList.remove("is-invalid");
    errorEl.textContent = "";
  };

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError],
  ].forEach(([input, errorEl]) => {
    input.addEventListener("input", () => clearError(input, errorEl));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successBanner.hidden = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();
    let isValid = true;

    if (!nameVal) {
      setError(nameInput, nameError, "Please enter your name.");
      isValid = false;
    } else {
      clearError(nameInput, nameError);
    }

    if (!emailVal) {
      setError(emailInput, emailError, "Please enter your email address.");
      isValid = false;
    } else if (!emailPattern.test(emailVal)) {
      setError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    if (!messageVal) {
      setError(messageInput, messageError, "Please enter a short message.");
      isValid = false;
    } else if (messageVal.length < 10) {
      setError(
        messageInput,
        messageError,
        "Please provide at least 10 characters."
      );
      isValid = false;
    } else {
      clearError(messageInput, messageError);
    }

    if (isValid) {
      successBanner.hidden = false;
      contactForm.reset();
      successBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
});
