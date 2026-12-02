document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('formContacto');
  const alerta = document.getElementById('alertaEnvio');

  if (form && alerta) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alerta.classList.remove('d-none');
      form.reset();

      setTimeout(function () {
        alerta.classList.add('d-none');
      }, 5000);
    });
  }
});
