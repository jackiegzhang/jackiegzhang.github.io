$(window).on("load",function(){
    $(".spinner-wrapper").fadeOut("slow");
});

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
  const track = carousel.querySelector(".photo-carousel-track");
  const cards = Array.from(carousel.querySelectorAll(".photo-carousel-card"));
  const buttons = Array.from(carousel.querySelectorAll(".photo-carousel-button"));
  let activeIndex = 0;

  const getVisibleCount = () => {
    if (window.innerWidth <= 560) return 1;
    if (window.innerWidth <= 860) return 2;
    return 3;
  };

  const updateCarousel = () => {
    const visibleCount = getVisibleCount();
    
    // 1. Boundary Safety Caps
    if (activeIndex < 0) activeIndex = 0;
    if (activeIndex > cards.length - visibleCount) {
      activeIndex = Math.max(0, cards.length - visibleCount);
    }

    // 2. Slide Math (Applies to ALL cards, don't toggle visibility classes here!)
    if (cards.length > 0 && track) {
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = 14; 
      const amountToSlide = activeIndex * (cardWidth + gap);
      
      track.style.transform = `translateX(-${amountToSlide}px)`;
    }

    // 3. Arrow Disabling Logic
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
      activeIndex += direction;

      updateCarousel();
    });
  });

  // Keep sliding calculations mathematically sound if user rotates/resizes viewport
  window.addEventListener("resize", () => {
    updateCarousel();
  });

  updateCarousel();
}
