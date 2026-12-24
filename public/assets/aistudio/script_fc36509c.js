document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Header Shadow on Scroll
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.45)";
    } else {
      header.style.boxShadow = "none";
    }
  });

  // 2. Active Navigation Link Highlighting on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  const highlightNav = () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${current}` && !link.closest("li:last-child")) {
        link.style.color = "#f4f4f6";
      } else if (!link.closest("li:last-child")) {
        link.style.color = "";
      }
    });
  };
  window.addEventListener("scroll", highlightNav);

  // 3. Smooth Counter Animation for Agency Metrics
  const metricsSection = document.querySelector('section[aria-label="Agency Metrics"]');
  const statElements = document.querySelectorAll('section[aria-label="Agency Metrics"] strong');
  let animated = false;

  const animateStats = () => {
    statElements.forEach((el) => {
      const rawText = el.textContent.trim(); // e.g. "85M+", "$12M+", "40+"
      const match = rawText.match(/^([^\d]*)(\d+)(.*)$/);
      if (!match) return;

      const prefix = match[1];
      const target = parseInt(match[2], 10);
      const suffix = match[3];
      const duration = 1200; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const currentValue = Math.floor(eased * target);

        el.textContent = `${prefix}${currentValue}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = rawText;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  if (metricsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animated = true;
          animateStats();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(metricsSection);
  }

  // 4. Contact Form Handling with Inline Confirmation
  const form = document.querySelector("#contact form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const role = form.querySelector("#role").value;
      const submitBtn = form.querySelector('button[type="submit"]');

      // Remove any previous message
      const existingMsg = form.querySelector(".form-feedback");
      if (existingMsg) existingMsg.remove();

      // Disable button briefly to simulate submission
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      setTimeout(() => {
        const feedback = document.createElement("p");
        feedback.className = "form-feedback";
        feedback.style.color = "#5ce1a6";
        feedback.style.fontSize = "0.9rem";
        feedback.style.marginTop = "0.5rem";
        feedback.textContent = `Thanks, ${name}! We received your ${role} inquiry and will reach out to ${email} soon.`;

        form.appendChild(feedback);
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Inquiry";
      }, 600);
    });
  }
});
