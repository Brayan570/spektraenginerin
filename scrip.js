// Año dinámico en footer
document.getElementById("year").textContent = new Date().getFullYear();

// Animación al hacer scroll
const fadeElements = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });
fadeElements.forEach(el => observer.observe(el));

// Toast Notification
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = "show";
  setTimeout(() => toast.className = toast.className.replace("show", ""), 3000);
}

// Validación y envío de formulario
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();

  if (!nombre || !email || !mensaje) {
    showToast("⚠️ Por favor, completa todos los campos.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("❌ Ingresa un correo válido.");
    return;
  }

  showToast(`✅ Gracias por contactarnos, ${nombre}. Te responderemos pronto.`);
  this.reset();
});

// Modal de proyectos
const modal = document.getElementById("projectModal");
const modalFrame = document.getElementById("modalFrame");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".demo-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const url = btn.getAttribute("data-url");
    modalFrame.src = url;
    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modalFrame.src = "";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalFrame.src = "";
  }
});
