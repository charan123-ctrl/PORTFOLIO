
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// DARK AND LIGHT THEME

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeIcon.textContent = isDark ? "☀" : "☾";
});


// FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// CONTACT DETAILS
// Replace these with approved business contact details.
// WhatsApp number: country code + number, no spaces or +.
// Email: your approved business email.

const whatsappNumber = "91XXXXXXXXXX";
const emailAddress = "your-business-email@example.com";


// WHATSAPP LINK

const whatsappMessage =
  "Hello Charan! I am interested in getting a website developed. I would like to discuss my project.";

document.getElementById("whatsappLink").href =
  "https://wa.me/" + whatsappNumber +
  "?text=" + encodeURIComponent(whatsappMessage);


// EMAIL LINK

const emailSubject = "Website Development Enquiry";

const emailBody =
  "Hello Charan,\n\nI am interested in discussing a website development project.\n\nPlease let me know the next steps.\n\nThank you.";

document.getElementById("emailLink").href =
  "mailto:" + emailAddress +
  "?subject=" + encodeURIComponent(emailSubject) +
  "&body=" + encodeURIComponent(emailBody);
