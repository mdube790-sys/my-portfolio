const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navLinkItems = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section[id]")];
const menuLinks = [...document.querySelectorAll(".nav-links a")];
const root = document.documentElement;
root.setAttribute("data-theme", "dark");
const revealItems = document.querySelectorAll(".reveal");
const interactiveButtons = document.querySelectorAll(".btn, .icon-button");
const siteHeader = document.querySelector(".site-header");

const CONTACT_EMAIL = "mdube790@gmail.com";
const FORM_ENDPOINT = "https://formsubmit.co/ajax/mdube790@gmail.com";

// Add scroll shadow to header
let lastScrollY = 0;
window.addEventListener("scroll", () => {
  lastScrollY = window.scrollY;
  
  if (siteHeader) {
    if (lastScrollY > 10) {
      siteHeader.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
    } else {
      siteHeader.style.boxShadow = "none";
    }
  }
});

const closeMenu = () => {
  if (!navLinks || !navToggle) return;
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

const openMenu = () => {
  if (!navLinks || !navToggle) return;
  navLinks.classList.add("open");
  navToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
};

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("open");
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const setActiveLink = () => {
  const scrollY = window.scrollY + 160;
  let currentId = sections[0]?.id;

  sections.forEach((section) => {
    if (scrollY >= section.offsetTop) {
      currentId = section.id;
    }
  });

  menuLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const initTestimonialSlider = () => {
  const slider = document.querySelector(".testimonials-section .testimonial-slider");
  if (!slider) return;

  const track = slider.querySelector(".testimonial-track");
  const cards = Array.from(track.querySelectorAll(".testimonial-card"));
  const prevButton = slider.querySelector(".slider-control.prev");
  const nextButton = slider.querySelector(".slider-control.next");
  const dotsContainer = document.querySelector(".testimonial-dots");
  let activeIndex = 0;
  let intervalId = null;

  const createDots = () => {
    cards.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
      dot.addEventListener("click", () => setActiveSlide(index));
      dotsContainer.appendChild(dot);
    });
  };

  const updateDots = () => {
    const dots = Array.from(dotsContainer.children);
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeIndex);
    });
  };

  const setActiveSlide = (index) => {
    activeIndex = (index + cards.length) % cards.length;
    const card = cards[activeIndex];
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    updateDots();
  };

  const showNextSlide = () => setActiveSlide(activeIndex + 1);
  const showPrevSlide = () => setActiveSlide(activeIndex - 1);

  const startAutoplay = () => {
    intervalId = window.setInterval(showNextSlide, 6000);
  };

  const stopAutoplay = () => {
    if (intervalId) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };

  createDots();
  updateDots();
  startAutoplay();

  nextButton?.addEventListener("click", showNextSlide);
  prevButton?.addEventListener("click", showPrevSlide);

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", stopAutoplay);
  slider.addEventListener("focusout", startAutoplay);

  window.addEventListener("resize", () => setActiveSlide(activeIndex));
};

initTestimonialSlider();

const initTypingEffect = () => {
  const typingElement = document.querySelector(".typing");
  const cursorElement = document.querySelector(".cursor");
  if (!typingElement || !cursorElement) return;

  const text = typingElement.dataset.text?.trim() || "Musawenkosi";
  let index = 0;
  let deleting = false;

  const tick = () => {
    typingElement.textContent = text.slice(0, index);

    if (!deleting) {
      if (index < text.length) {
        index += 1;
      } else {
        deleting = true;
      }
    } else {
      if (index > 0) {
        index -= 1;
      } else {
        deleting = false;
      }
    }

    const delay = deleting ? 60 : 120;
    const pause = !deleting && index === text.length ? 900 : 0;
    window.setTimeout(tick, delay + pause);
  };

  tick();
};

const initContactForm = () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = form.querySelector(".form-feedback");
  const submitButton = form.querySelector("button[type='submit']");

  const setFeedback = (message, type) => {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.remove("success", "error", "show");
    if (message) {
      feedback.classList.add("show", type);
    }
  };

  const setSubmittingState = (isSubmitting) => {
    if (!submitButton) return;
    submitButton.disabled = isSubmitting;
    submitButton.textContent = isSubmitting ? "Sending..." : "Send Message";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!submitButton) return;

    // Reset feedback
    setFeedback("", "");
    setSubmittingState(true);

    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "";

    // Validate fields
    if (!name || !email || !message) {
      setFeedback("Please complete all the fields before sending.", "error");
      setSubmittingState(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFeedback("Please enter a valid email address.", "error");
      setSubmittingState(false);
      return;
    }

    try {
      // Using FormSubmit.co AJAX endpoint
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `Portfolio Contact: ${name}`,
          _captcha: "false",
          _template: "table"
        })
      });

      const result = await response.json();

      if (result.success === "true" || response.ok) {
        setFeedback("Your message was sent successfully! I'll reply soon.", "success");
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      
      // Fallback to mailto if fetch fails
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      
      setFeedback("Opening your email client as a backup option...", "error");
    } finally {
      setSubmittingState(false);
    }
  });
};

initTypingEffect();
initContactForm();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { 
    threshold: window.innerWidth < 768 ? 0.1 : 0.15,
    rootMargin: "0px 0px -50px 0px"
  }
);

revealItems.forEach((item) => observer.observe(item));


interactiveButtons.forEach((button) => {
  button.addEventListener("mousemove", () => {
    button.classList.add("is-hovered");
  });

  button.addEventListener("mouseleave", () => {
    button.classList.remove("is-hovered");
  });
});

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}