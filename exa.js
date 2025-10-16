
const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');

formulario.addEventListener('submit', function (e) {
  e.preventDefault();
  mensaje.textContent = '';
  mensaje.className = '';

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const edad = document.getElementById('edad').value.trim();
  const pais = document.getElementById('pais').value;

  if (!nombre) {
    mensaje.textContent = 'Por favor, ingrese su nombre.';
    mensaje.classList.add('error');
    return;
  }

  const emailRegex = /@/;
  if (!email || !emailRegex.test(email)) {
    mensaje.textContent = 'Por favor, ingrese un correo electrónico válido.';
    mensaje.classList.add('error');
    return;
  }

  const edadNum = Number(edad);
  if (!edad || isNaN(edadNum) || edadNum < 18 || edadNum > 99) {
    mensaje.textContent = 'Por favor, ingrese una edad entre 18 y 99 años.';
    mensaje.classList.add('error');
    return;
  }

  if (!pais) {
    mensaje.textContent = 'Por favor, seleccione un país.';
    mensaje.classList.add('error');
    return;
  }

  mensaje.textContent = `Su formulario ha sido enviado correctamente.`;
  mensaje.classList.add('success');

});
