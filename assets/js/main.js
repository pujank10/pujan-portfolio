const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section, footer#contact");
const backToTop = document.getElementById("back-to-top");
const roleElement = document.getElementById("job-role");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const verificationInput = document.getElementById("verification");
const captchaQuestion = document.getElementById("captcha-question");
const captchaRefresh = document.getElementById("captcha-refresh");
const revealElements = document.querySelectorAll(".reveal");
const animatedCards = document.querySelectorAll(".card, .hero-card");
const orbOne = document.querySelector(".orb-1");
const orbTwo = document.querySelector(".orb-2");
const copyrightYear = document.getElementById("copyright-year");
let captchaAnswer = null;

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

const setActiveLinkOnScroll = () => {
  let currentId = "home";

  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isMatch);
  });
};

const toggleBackToTop = () => {
  if (!backToTop) return;
  backToTop.style.display = window.scrollY > 320 ? "grid" : "none";
};

window.addEventListener("scroll", () => {
  setActiveLinkOnScroll();
  toggleBackToTop();
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const roles = ["QA Engineer", "Automation Specialist", "Software Tester"];
let roleIndex = 0;

if (roleElement) {
  setInterval(() => {
    roleElement.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0.25, transform: "translateY(3px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      { duration: 420, easing: "ease" }
    );
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
  }, 1800);
}

const generateCaptcha = () => {
  if (!captchaQuestion) return;

  const first = Math.floor(Math.random() * 16) + 4;
  const second = Math.floor(Math.random() * 10) + 1;
  const operators = ["+", "-"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  if (operator === "+") {
    captchaAnswer = first + second;
  } else {
    captchaAnswer = Math.max(first, second) - Math.min(first, second);
  }

  const left = operator === "+" ? first : Math.max(first, second);
  const right = operator === "+" ? second : Math.min(first, second);
  captchaQuestion.textContent = `What is ${left} ${operator} ${right}?`;
};

if (captchaRefresh) {
  captchaRefresh.addEventListener("click", generateCaptcha);
}

if (form && formStatus && verificationInput) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const answer = Number(verificationInput.value);

    if (answer !== captchaAnswer) {
      formStatus.textContent = "Verification failed. Please solve the captcha again.";
      formStatus.style.color = "#ff8a8a";
      verificationInput.value = "";
      generateCaptcha();
      return;
    }

    const to = "pujan.khatiwada2000@gmail.com";
    const subject = `Portfolio Contact from ${nameInput.value.trim() || "Website Visitor"}`;
    const body = [
      `Name: ${nameInput.value.trim()}`,
      `Email: ${emailInput.value.trim()}`,
      "",
      "Message:",
      messageInput.value.trim()
    ].join("\n");

    const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    formStatus.textContent = "Opening your email app to send the message.";
    formStatus.style.color = "#49dcb1";
    form.reset();
    generateCaptcha();
  });
}

if (revealElements.length) {
  revealElements.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${Math.min(index * 80, 420)}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

animatedCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -6;
    const rotateY = (x / rect.width - 0.5) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

const applyOrbParallax = (xRatio, yRatio) => {
  if (orbOne) {
    orbOne.style.transform = `translate(${xRatio * -18}px, ${yRatio * -14}px)`;
  }
  if (orbTwo) {
    orbTwo.style.transform = `translate(${xRatio * 14}px, ${yRatio * 12}px)`;
  }
};

window.addEventListener("mousemove", (event) => {
  const xRatio = event.clientX / window.innerWidth - 0.5;
  const yRatio = event.clientY / window.innerHeight - 0.5;
  applyOrbParallax(xRatio, yRatio);
});

window.addEventListener("scroll", () => {
  const scrollFactor = Math.min(window.scrollY / 900, 1);
  applyOrbParallax(0, scrollFactor - 0.5);
});

if (copyrightYear) {
  copyrightYear.textContent = String(new Date().getFullYear());
}

generateCaptcha();
setActiveLinkOnScroll();
toggleBackToTop();
