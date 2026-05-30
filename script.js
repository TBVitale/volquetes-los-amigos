const form = document.querySelector('form');
const alerta = document.getElementById('alerta-envio');

form.addEventListener('submit', async function(e) {
  e.preventDefault(); // Mantenemos esto para que NO recargue la página

  // 1. Validaciones básicas
  const nombre = document.getElementById('nombre').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();

  if (!nombre || !telefono || !mensaje) {
    mostrarAlerta('Por favor completa todos los campos ⚠️', '#dc3545'); // Rojo
    return; // Detenemos la ejecución si faltan datos
  }

  // 2. Enviar los datos a Formspree usando fetch
  try {
    const data = new FormData(form);
    
    // Mostramos que está cargando (opcional pero recomendado)
    const btnEnviar = form.querySelector('.btn-enviar');
    const textoOriginal = btnEnviar.innerText;
    btnEnviar.innerText = 'Enviando...';
    btnEnviar.disabled = true;

    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: {
          'Accept': 'application/json'
      }
    });

    // 3. Verificar si el envío fue exitoso
    if (response.ok) {
      mostrarAlerta('Mensaje enviado correctamente ✅', '#28a745'); // Verde
      form.reset(); // Limpia el formulario solo si se envió bien
    } else {
      // Si Formspree devuelve error (ej. spam o configuración)
      const errorData = await response.json();
      console.error('Error:', errorData);
      mostrarAlerta('Hubo un error al enviar. Intenta de nuevo.', '#dc3545');
    }

  } catch (error) {
    // Si falla la conexión a internet o algo grave
    console.error('Error de red:', error);
    mostrarAlerta('Error de conexión. Revisa tu internet.', '#dc3545');
  } finally {
    // Restaurar el botón pase lo que pase
    const btnEnviar = form.querySelector('.btn-enviar');
    btnEnviar.innerText = 'Enviar';
    btnEnviar.disabled = false;
  }
});

// Función auxiliar para mostrar la alerta y no repetir código
function mostrarAlerta(mensaje, color) {
  alerta.textContent = mensaje;
  alerta.style.backgroundColor = color;
  alerta.classList.add('mostrar');

  setTimeout(() => {
    alerta.classList.remove('mostrar');
  }, 4000); // 4 segundos para que se lea bien
}