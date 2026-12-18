// Mobile navigation, footer year, and WhatsApp enquiry form.
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after a navigation link is selected.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const enquiryForm = document.querySelector("#enquiryForm");
enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const service = document.querySelector("#service").value;
  const message = document.querySelector("#message").value.trim();

  // WhatsApp number is international format without the + symbol.
  const companyWhatsApp = "917347731932";
  const enquiry = [
    "Hello BABA N CONSTRUCTION AND INFRA DEVELOPERS,",
    "",
    "I would like to enquire about your services.",
    `Name: ${name}`,
    `My phone: ${phone}`,
    `Service required: ${service}`,
    `Project details: ${message || "Not provided"}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(enquiry)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
