// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const href = this.getAttribute("href");
    if (href === "#") return;

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const alerts = document.querySelectorAll(".alert");
  alerts.forEach((alert) => {
    setTimeout(() => {
      alert.style.animation = "slideOut 0.3s ease";
      setTimeout(() => alert.remove(), 300);
    }, 5000);
  });

  // Experience Modal Logic
  const expModalEl = document.getElementById("expModal");
  const currentCheck = document.getElementById("currentCheck");
  const endGroup = document.getElementById("endDateGroup");
  const endDateInput = document.getElementById("endDate");

  function updateEndVisibility() {
    if (!currentCheck || !endGroup) return;
    if (currentCheck.checked) {
      endGroup.style.display = "none";
      if (endDateInput) endDateInput.value = "";
    } else {
      endGroup.style.display = "block";
    }
  }

  if (currentCheck) {
    currentCheck.addEventListener("change", updateEndVisibility);
  }

  if (expModalEl) {
    expModalEl.addEventListener('show.bs.modal', event => {
      const form = document.querySelector("#expForm");
      if (form) form.reset();
      if (currentCheck) currentCheck.checked = false;
      updateEndVisibility();
    });
  }

  // Project Modal Logic
  const projectModalEl = document.getElementById("projectModal");
  if (projectModalEl) {
    projectModalEl.addEventListener('show.bs.modal', event => {
      const form = document.querySelector("#projectForm");
      if (form) form.reset();
    });
  }
});