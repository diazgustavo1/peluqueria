// ====== Configura aquí los datos reales del negocio ======
const CONFIG = {
  whatsapp: "34600000000", // número de WhatsApp sin "+", con prefijo de país
  business: "Bella Studio",
};

// Año dinámico en el pie de página
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ====== Menú móvil ======
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  // Cierra el menú al pulsar un enlace
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ====== Botón de WhatsApp directo ======
const waDirect = document.getElementById("whatsappDirect");
if (waDirect) {
  waDirect.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
    `Hola ${CONFIG.business}, me gustaría pedir cita.`
  )}`;
  waDirect.target = "_blank";
  waDirect.rel = "noopener";
}

// ====== Formulario de reservas -> WhatsApp ======
const form = document.getElementById("bookingForm");
const feedback = document.getElementById("formFeedback");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const service = (data.get("service") || "").toString().trim();
    const date = (data.get("date") || "").toString().trim();
    const time = (data.get("time") || "").toString().trim();
    const notes = (data.get("notes") || "").toString().trim();

    if (!name || !phone || !service || !date || !time) {
      feedback.textContent = "Por favor, completa todos los campos obligatorios.";
      feedback.classList.add("error");
      return;
    }

    feedback.classList.remove("error");
    feedback.textContent = "Abriendo WhatsApp con tu solicitud…";

    const message =
      `Hola ${CONFIG.business}, quiero reservar una cita.\n\n` +
      `• Nombre: ${name}\n` +
      `• Teléfono: ${phone}\n` +
      `• Servicio: ${service}\n` +
      `• Fecha: ${date}\n` +
      `• Hora: ${time}` +
      (notes ? `\n• Comentarios: ${notes}` : "");

    window.open(
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );

    form.reset();
  });
}
