const year = document.querySelector("#year");
const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && siteNav) {
  const toggleIcon = navToggle.querySelector(".nav-toggle-icon");

  // Helper function to force the menu closed
  const closeMenu = () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    if (toggleIcon) {
      toggleIcon.src = "assets/external-favicons/hamburger-menu.svg";
      toggleIcon.style.transform = "rotate(0deg)";
    }
  };

  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));

    if (toggleIcon) {
      toggleIcon.src = isOpen
        ? "assets/external-favicons/chevron-right.svg"
        : "assets/external-favicons/hamburger-menu.svg";
      toggleIcon.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";
    }
  });

  // Listen for scrolling to handle state resets
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
      // When the user scrolls back to the very top, force close the mobile state
      closeMenu();
    }
  });
}

const carousel = document.querySelector(".photo-carousel");

if (carousel) {
  const cards = Array.from(carousel.querySelectorAll(".photo-carousel-card"));
  const buttons = Array.from(carousel.querySelectorAll(".photo-carousel-button"));
  let activeIndex = 0;

  const getVisibleCount = () => (window.innerWidth < 700 ? 1 : 3);

  const updateCarousel = () => {
    const visibleCount = getVisibleCount();
    const start = activeIndex;
    cards.forEach((card, index) => {
      const isVisible = index >= start && index < start + visibleCount;
      card.classList.toggle("is-active", isVisible);
    });

    const hasMoreNext = activeIndex + visibleCount < cards.length;
    const hasMorePrev = activeIndex > 0;

    buttons.forEach((button) => {
      const isPrev = button.dataset.direction === "prev";
      const shouldDisable = isPrev ? !hasMorePrev : !hasMoreNext;
      button.disabled = shouldDisable;
      button.classList.toggle("is-disabled", shouldDisable);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.disabled) return;

      const direction = button.dataset.direction === "next" ? 1 : -1;
      const visibleCount = getVisibleCount();
      activeIndex = (activeIndex + direction + cards.length) % cards.length;

      if (window.innerWidth < 700) {
        activeIndex = (activeIndex + cards.length) % cards.length;
      } else {
        activeIndex = Math.max(0, Math.min(activeIndex, cards.length - visibleCount));
      }

      updateCarousel();
    });
  });

  window.addEventListener("resize", () => {
    updateCarousel();
  });

  updateCarousel();
}

if (siteHeader) {
  const updateHeader = () => {
    const shouldCollapse = window.scrollY > 56;
    siteHeader.classList.toggle("scrolled", shouldCollapse);

    if (!shouldCollapse && siteNav && navToggle) {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}
