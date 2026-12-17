// PROCON SAC — interacciones del sitio (sin librerías externas).
(() => {
  const WHATSAPP = '51984100622';

  // Año actual en el pie
  document.getElementById('anio').textContent = new Date().getFullYear();

  // Sombra de la cabecera al desplazarse
  const cabecera = document.getElementById('cabecera');
  const sombra = () => cabecera.classList.toggle('con-sombra', window.scrollY > 10);
  window.addEventListener('scroll', sombra, { passive: true });
  sombra();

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

  // Aparición suave de bloques y contadores animados
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bloques = document.querySelectorAll('.tarjeta, .servicios article, .linea-tiempo li, .marcas-img, details, .seccion-cab');
  const contar = el => {
    const fin = Number(el.dataset.contar);
    const prefijo = el.textContent.trim().startsWith('+') ? '+' : '';
    if (reducir) { el.textContent = prefijo + fin; return; }
    const t0 = performance.now(), dur = 1200;
    const paso = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = prefijo + Math.round(fin * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  if ('IntersectionObserver' in window) {
    bloques.forEach(b => b.classList.add('revelar'));
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('visible');
        if (en.target.dataset.contar) contar(en.target);
        obs.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    bloques.forEach(b => obs.observe(b));
    document.querySelectorAll('[data-contar]').forEach(b => obs.observe(b));
  }

  // Formulario de contacto: arma el mensaje y lo abre en WhatsApp (no necesita servidor).
  const form = document.getElementById('formulario');
  const aviso = document.getElementById('aviso-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const faltan = [];
    form.querySelectorAll('[required]').forEach(c => {
      const vacio = !c.value.trim();
      c.classList.toggle('invalido', vacio);
      if (vacio) faltan.push(c.name);
    });
    const email = form.elements.email;
    const emailMalo = email.value && !email.checkValidity();
    email.classList.toggle('invalido', emailMalo);
    if (faltan.length || emailMalo) {
      aviso.textContent = faltan.length ? 'Complete los campos obligatorios marcados con *.' : 'Revise el correo electrónico.';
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
