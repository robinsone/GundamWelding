const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const navLinks = navigation.querySelectorAll("a");
const form = document.querySelector("#quote-form");
const formStatus = document.querySelector("#form-status");
const year = document.querySelector("#year");
const contactEmail = "hello@gundamwelding.com";
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-toggle__label");
const themeStylesheet = document.querySelector("#theme-stylesheet");
const themeColor = document.querySelector('meta[name="theme-color"]');
const validThemes = new Set(["gundam", "original"]);

function setTheme(theme, persist = true) {
  if (!validThemes.has(theme)) return;

  const isGundam = theme === "gundam";
  document.documentElement.dataset.theme = theme;
  themeStylesheet.setAttribute("href", isGundam ? "gundam.css" : "styles.css");
  themeColor.setAttribute("content", isGundam ? "#172a3d" : "#11100e");
  themeToggle.setAttribute("aria-pressed", String(isGundam));
  themeToggle.setAttribute("aria-label", isGundam ? "Switch to original theme" : "Switch to Gundam theme");
  themeToggle.setAttribute("title", isGundam ? "Switch to original theme" : "Switch to Gundam theme");
  themeLabel.textContent = isGundam ? "Gundam" : "Original";

  if (persist) {
    try {
      localStorage.setItem("gundam-welding-theme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  }
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "gundam" ? "original" : "gundam";
  setTheme(nextTheme);
  closeMenu();
});

setTheme(document.documentElement.dataset.theme, false);

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("nav-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = [...form.querySelectorAll("[required]")];
  let firstInvalid = null;

  requiredFields.forEach((field) => {
    const isValid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!isValid));

    if (!isValid && !firstInvalid) {
      firstInvalid = field;
    }
  });

  if (firstInvalid) {
    formStatus.textContent = "Please complete each field with valid contact details.";
    formStatus.classList.add("is-error");
    firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const subject = `Welding project request from ${data.get("name")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Email: ${data.get("email")}`,
    "",
    "Project details:",
    data.get("project"),
  ].join("\n");

  formStatus.textContent = "Opening your email app with the project details ready to send.";
  formStatus.classList.remove("is-error");
  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

form.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    formStatus.textContent = "This form opens your email app with the project details filled in.";
    formStatus.classList.remove("is-error");
  });
});

year.textContent = new Date().getFullYear();
