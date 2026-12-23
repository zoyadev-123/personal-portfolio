// Tells the CSS that JavaScript is working (used by the scroll animation)
document.documentElement.classList.add("js");

// ========== 1. MOBILE MENU ==========
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

function setMenu(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

// Open or close the menu when the button is clicked
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("open");
  setMenu(!isOpen);
});

// Close the menu after a link is clicked
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenu(false);
  }
});

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// ========== 2. HEADER LINE ON SCROLL ==========
const header = document.getElementById("site-header");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// ========== 3. REVEAL CONTENT ON SCROLL ==========
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // Animate only once
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// ========== 4. HIGHLIGHT THE CURRENT NAV LINK ==========
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // Find the nav link that matches this section (the hero has none)
      const link = navLinks.querySelector(`a[href="#${entry.target.id}"]`);
      if (link) {
        link.classList.toggle("active", entry.isIntersecting);
      }
    });
  },
  // Only watch a thin strip near the middle of the screen
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section").forEach((section) => {
  sectionObserver.observe(section);
});

// ========== 5. CONTACT FORM ==========
// A website without a server cannot send email by itself,
// so this opens the visitor's email app with the message filled in.
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");
const emailLink = document.getElementById("email-link");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stop the page from reloading

  // Read the email address from the link in index.html
  const email = emailLink.getAttribute("href").replace("mailto:", "");

  if (email === "your-email@example.com") {
    formNote.textContent = "The site owner still needs to add an email address in index.html.";
    return;
  }

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  // encodeURIComponent makes spaces and symbols safe inside a link
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}`);

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  formNote.textContent = "Your email app should now be open. Press send there to finish.";
});

// ========== 6. CURRENT YEAR IN THE FOOTER ==========
document.getElementById("year").textContent = new Date().getFullYear();