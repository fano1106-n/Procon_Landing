// PROCON SAC — Página 3: interacciones (sin librerías externas).
(() => {
  const WHATSAPP = '51984100622';

  document.getElementById('anio').textContent = new Date().getFullYear();

  // Menú móvil
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu');
  const cerrarMenu = () => { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); boton.setAttribute('aria-label', 'Abrir menú'); };
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
    boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', cerrarMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });

  // Aparición suave al desplazarse
  const bloques = document.querySelectorAll('.cab-centro, .intro-texto, .atributos li, .destacado-grilla > *, .beneficios li, .duo-panel, .nivel, .producto, #razones h3, .marcas-img, .contacto-grilla > *');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('visible');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    bloques.forEach((b, i) => {
      b.classList.add('revelar');
      b.style.transitionDelay = `${(i % 3) * 90}ms`;
      obs.observe(b);
    });
  }

  // Formulario: arma el mensaje y lo abre en WhatsApp.
  const form = document.getElementById('formulario');
  const aviso = document.getElementById('aviso-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    let faltan = false;
    form.querySelectorAll('[required]').forEach(c => {
      const vacio = !c.value.trim();
      c.classList.toggle('invalido', vacio);
      faltan = faltan || vacio;
    });
    const email = form.elements.email;
    const emailMalo = email.value && !email.checkValidity();
    email.classList.toggle('invalido', emailMalo);
    if (faltan || emailMalo) {
      aviso.textContent = faltan ? 'Complete los campos obligatorios marcados con *.' : 'Revise el correo electrónico.';
      form.querySelector('.invalido').focus();
      return;
    }
    aviso.textContent = '';
    const texto = [
      'Hola PROCON, les escribo desde la página web.',
      `*Motivo:* ${d.motivo}`,
      `*Nombre:* ${d.nombre}`,
      d.empresa && `*Empresa:* ${d.empresa}`,
      `*Teléfono:* ${d.telefono}`,
      d.email && `*Correo:* ${d.email}`,
      `*Mensaje:* ${d.mensaje}`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
})();
