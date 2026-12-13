
/* =====================================
   UZBEKISTAN GLOBAL CONNECTIONS
   Main JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  // LANGUAGE SWITCHING

  const enButton = document.getElementById("enButton");
  const ruButton = document.getElementById("ruButton");

  function setLanguage(language) {
    const elements = document.querySelectorAll("[data-en][data-ru]");

    elements.forEach(function (element) {
      element.textContent = element.getAttribute(
        language === "ru" ? "data-ru" : "data-en"
      );
    });

    document.documentElement.lang = language;

    if (enButton) {
      enButton.setAttribute(
        "aria-pressed",
        language === "en" ? "true" : "false"
      );
    }

    if (ruButton) {
      ruButton.setAttribute(
        "aria-pressed",
        language === "ru" ? "true" : "false"
      );
    }

    try {
      localStorage.setItem("ugc-language", language);
    } catch (error) {
      // Language switching still works without storage.
    }
  }

  if (enButton) {
    enButton.addEventListener("click", function () {
      setLanguage("en");
    });
  }

  if (ruButton) {
    ruButton.addEventListener("click", function () {
      setLanguage("ru");
    });
  }

  // LOAD SAVED LANGUAGE

  let savedLanguage = "en";

  try {
    const storedLanguage = localStorage.getItem("ugc-language");

    if (storedLanguage === "en" || storedLanguage === "ru") {
      savedLanguage = storedLanguage;
    }
  } catch (error) {
    // English remains the default language.
  }

  setLanguage(savedLanguage);


  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
      );
    });

    // Close menu after selecting a page.

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close menu with Escape.

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close menu when clicking outside.

    document.addEventListener("click", function (event) {
      const clickedInsideMenu = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }
    });

  }

});
        
