(function () {
  "use strict";

  AOS.init({
    once: true,
    duration: 1000,
    easing: "ease-out-cubic",
    offset: 0,
  });

  const header = document.querySelector(".site-header");

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const menuBtn = document.querySelector(".site-header__menu");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
  }

  function clearAnimateClasses(slideEl) {
    if (!slideEl) return;
    slideEl.querySelectorAll(".kv-animate").forEach(function (el) {
      el.classList.remove("animate__animated", "animate__fadeInUp");
      el.style.animationDelay = "";
    });
  }

  function runAnimateOnSlide(slideEl) {
    if (!slideEl) return;
    const elements = slideEl.querySelectorAll(".kv-animate");
    elements.forEach(function (el, index) {
      void el.offsetWidth;
      el.style.animationDelay = index * 0.12 + "s";
      el.classList.add("animate__animated", "animate__fadeInUp");
    });
  }

  function refreshSlideMotion(swiper) {
    const slides = swiper.slides;
    slides.forEach(function (slide) {
      if (!slide.classList.contains("swiper-slide-active")) {
        clearAnimateClasses(slide);
      }
    });

    const activeSlide = swiper.slides[swiper.activeIndex];
    clearAnimateClasses(activeSlide);
    requestAnimationFrame(function () {
      runAnimateOnSlide(activeSlide);
    });
  }

  new Swiper(".kv-swiper", {
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
    speed: 1000,
    rewind: true,
    autoplay: {
      delay: 5500,
      disableOnInteraction: false,
    },
    on: {
      init: function () {
        refreshSlideMotion(this);
      },
      slideChangeTransitionStart: function () {
        const slides = this.slides;
        slides.forEach(function (slide) {
          if (!slide.classList.contains("swiper-slide-active")) {
            clearAnimateClasses(slide);
          }
        });
      },
      slideChangeTransitionEnd: function () {
        refreshSlideMotion(this);
      },
    },
  });
})();
