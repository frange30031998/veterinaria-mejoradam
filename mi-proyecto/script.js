// =============================================
//  LATIDOS & HUELLAS — script.js
//  ✅ Modo oscuro  ✅ Animaciones scroll
//  ✅ Validación visual  ✅ Formulario WhatsApp
// =============================================
 
 
/* ─────────────────────────────────────────────
   1. MODO OSCURO
   Guarda la preferencia en localStorage para
   que se mantenga al navegar entre páginas.
───────────────────────────────────────────── */
(function () {
  const guardado = localStorage.getItem('tema') || 'claro';
  document.documentElement.setAttribute('data-tema', guardado);
})();
 
function toggleTema() {
  const actual = document.documentElement.getAttribute('data-tema');
  const nuevo  = actual === 'oscuro' ? 'claro' : 'oscuro';
  document.documentElement.setAttribute('data-tema', nuevo);
  localStorage.setItem('tema', nuevo);
 
  const btn = document.getElementById('btnTema');
  if (btn) btn.textContent = nuevo === 'oscuro' ? '☀️' : '🌙';
}
 
window.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btnTema');
  if (btn) {
    const tema = localStorage.getItem('tema') || 'claro';
    btn.textContent = tema === 'oscuro' ? '☀️' : '🌙';
  }
});
 
 
/* ─────────────────────────────────────────────
   2. ANIMACIONES DE ENTRADA AL HACER SCROLL
   Cualquier elemento con class="animar"
   se revela suavemente al entrar en pantalla.
───────────────────────────────────────────── */
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.1 }
);
 
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.animar').forEach(el => observador.observe(el));
});
 
 
/* ─────────────────────────────────────────────
   3. VALIDACIÓN VISUAL DE FORMULARIOS
───────────────────────────────────────────── */
function campoOk(campo) {
  campo.classList.remove('campo-error');
  campo.classList.add('campo-ok');
  const err = campo.parentElement.querySelector('.msg-error');
  if (err) err.classList.remove('visible');
}
 
function campoError(campo, mensaje) {
  campo.classList.remove('campo-ok');
  campo.classList.add('campo-error');
  let err = campo.parentElement.querySelector('.msg-error');
  if (!err) {
    err = document.createElement('p');
    err.className = 'msg-error';
    campo.parentElement.appendChild(err);
  }
  err.textContent = '⚠️ ' + mensaje;
  err.classList.add('visible');
}
 
function campoLimpiar(campo) {
  campo.classList.remove('campo-ok', 'campo-error');
  const err = campo.parentElement.querySelector('.msg-error');
  if (err) err.classList.remove('visible');
}
 
function validarEnTiempoReal(campo, requerido = true, minLen = 2) {
  campo.addEventListener('input', () => {
    const val = campo.value.trim();
    if (requerido && val.length === 0) {
      campoLimpiar(campo);
    } else if (val.length < minLen) {
      campoError(campo, `Mínimo ${minLen} caracteres`);
    } else {
      campoOk(campo);
    }
  });
  campo.addEventListener('blur', () => {
    const val = campo.value.trim();
    if (requerido && val.length === 0) {
      campoError(campo, 'Este campo es requerido');
    }
  });
}
 
 
/* ─────────────────────────────────────────────
   4. FORMULARIO DE CITA → WHATSAPP
───────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  const formCita = document.getElementById('formCita');
  if (!formCita) return;
 
  formCita.querySelectorAll('input[required], select[required]')
    .forEach(c => validarEnTiempoReal(c));
 
  formCita.addEventListener('submit', function (e) {
    e.preventDefault();
 
    const mascota     = this.mascota.value.trim();
    const servicio    = this.servicio.value.trim();
    const fecha       = this.fecha.value;
    const hora        = this.hora.value;
    const propietario = this.propietario.value.trim();
    const telefono    = this.telefono.value.trim();
 
    let hayError = false;
    if (!mascota)     { campoError(this.mascota,     'Escribe el nombre de la mascota'); hayError = true; }
    if (!servicio)    { campoError(this.servicio,    'Selecciona un servicio');           hayError = true; }
    if (!fecha)       { campoError(this.fecha,       'Elige una fecha');                  hayError = true; }
    if (!propietario) { campoError(this.propietario, 'Escribe tu nombre');                hayError = true; }
    if (hayError) return;
 
    const mensaje =
      `Hola ..🐾 Latidos & Huellas 🐾\n\n` +
      `Me gustaría agendar una cita:\n\n` +
      `👤 Dueño: ${propietario}\n` +
      `🐾 Mascota: ${mascota}\n` +
      `🏥 Servicio: ${servicio}\n` +
      `📅 Fecha: ${fecha}\n` +
      `⏰ Hora: ${hora || 'A convenir'}\n` +
      `📞 Teléfono: ${telefono || 'No especificado'}\n\n¡Gracias! 🐾`;
 
    window.open('https://wa.me/573206659609?text=' + encodeURIComponent(mensaje), '_blank');
  });
});
 
 
/* ─────────────────────────────────────────────
   5. AÑO AUTOMÁTICO EN EL FOOTER
───────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  const span = document.getElementById('anioActual');
  if (span) span.textContent = new Date().getFullYear();
});
 
 
/* ─────────────────────────────────────────────
   6. HELPER NAVEGACIÓN
───────────────────────────────────────────── */
function irPagina(url) {
  window.location.href = url;
}
 