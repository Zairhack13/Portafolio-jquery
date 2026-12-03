// Modal dinámico: reutiliza un componente Bootstrap para mostrar cada proyecto.
const projectModal = document.getElementById('projectModal');
projectModal.addEventListener('show.bs.modal', (event) => {
  const trigger = event.relatedTarget;
  document.getElementById('projectModalLabel').textContent = trigger.getAttribute('data-project');
  document.getElementById('projectModalBody').textContent = trigger.getAttribute('data-detail');
});

// Validación del formulario con las reglas HTML5.
(() => {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      success.classList.add('d-none');
      form.classList.add('was-validated');
      return;
    }

    form.classList.add('was-validated');
    success.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
})();
