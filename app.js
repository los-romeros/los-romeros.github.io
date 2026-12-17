(function () {
  'use strict';

  var CLAVE_SESION = 'programas-sesion-v1';
  var CLAVE_DATOS = 'programas-datos-v2';
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var ESTADOS_EDITABLES = ['Pendiente', 'Confirmado', 'Rechazado', 'Sin confirmación', 'Avisar manualmente'];
  var CLASE_ESTADO = {
    'Confirmado': 'ok', 'Pendiente': 'pend', 'Rechazado': 'rech', 'Sin confirmación': 'neutro',
    'Avisar manualmente': 'manual', 'Borrador': 'neutro'
  };
  var COLOR_SECCION = {
    'tesoros de la biblia': 'var(--tesoros)',
    'seamos mejores maestros': 'var(--maestros)',
    'nuestra vida cristiana': 'var(--vida)'
  };

  var ICONOS = {
    libro: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 7h7M9 10.5h5"/>',
    atril: '<path d="M12 2a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10a7 7 0 0 1-14 0M12 17v5M8 22h8"/>',
    audio: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    mapa: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    escoba: '<path d="M19 3 11 11"/><path d="M8.5 10.5 13.5 15.5 10 21H3.5L5 14z"/><path d="M6.5 17.5 5 21M9 18l-1 3"/>',
    grupo: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    calendario: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    check: '<path d="M4 12.5 9.5 18 20 6.5"/>',
    megafono: '<path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    chat: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.3z"/><path d="M9 10.5h6M9 13.5h4"/>',
    alto: '<path d="M8.5 2.5h7l5 5v7l-5 5h-7l-5-5v-7z"/><path d="M8 12h8"/>',
    plano: '<path d="m3 6.5 6-3 6 3 6-3v14l-6 3-6-3-6 3z"/><path d="M9 3.5v14M15 6.5v14"/>',
    video: '<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>',
    telefono: '<path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 5.6 5.6l1.4-2.3 4.5 1.8V18a2.5 2.5 0 0 1-2.5 2.5A15.5 15.5 0 0 1 2.5 6 2.5 2.5 0 0 1 5 3.5z"/>',
    cruz: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7.5v9M7.5 12h9"/>',
    conteo: '<rect x="3.5" y="3" width="17" height="18" rx="2"/><path d="M7.5 8h2M7.5 12h2M7.5 16h2M12.5 8h4M12.5 12h4M12.5 16h4"/>',
    ajustes: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    llave: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l2 2M15 8l2 2"/>'
  };

  function svg(nombre, extra) {
    var p = ICONOS[nombre] || ICONOS.calendario;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + p + '</svg>';
  }
  var VERSION_APP = 'v66'; // igual que VERSION en sw.js
  var SVG_CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var SVG_ATRAS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  var SVG_LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  var SVG_PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';

  // Costa de Concón: mar, cerros y edificios (decorativo)
  var PAISAJE = '<svg class="paisaje" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<path d="M0 78 C60 60 110 66 160 72 S260 58 310 50 S370 44 400 46 V120 H0z" fill="var(--cerro)"/>' +
    '<g fill="var(--edificio)"><rect x="300" y="18" width="12" height="36"/><rect x="316" y="8" width="13" height="44"/><rect x="333" y="22" width="10" height="28"/><rect x="348" y="12" width="12" height="36"/></g>' +
    '<path d="M0 88 C50 82 90 92 140 88 S240 80 300 86 S370 90 400 84 V120 H0z" fill="var(--mar)"/>' +
    '<path d="M0 98 C40 94 80 101 120 98 S200 92 250 98 S340 103 400 96" fill="none" stroke="var(--espuma)" stroke-width="2"/>' +
    '<path d="M210 120 C260 104 330 100 400 104 V120z" fill="var(--arena)"/>' +
    '<path d="M240 30 q6 -6 12 0 q6 -6 12 0M272 42 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="var(--edificio)" stroke-width="1.6"/>' +
    '</svg>';

  var cfg = window.APP_CONFIG || {};
  var DEMO = /[?&]demo\b/.test(location.search);
  var estado = { verComo: leerSesionVerComo(), datos: null, token: null, sinConexion: false, busqueda: '', verAnteriores: false, error: '', confirmarAprobar: '' };
  var app = document.getElementById('app');
  var eventoInstalar = null;

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
  function partes(iso) { var p = iso.split('-'); return { a: +p[0], m: +p[1], d: +p[2] }; }
  function diaSemana(iso) { var p = partes(iso); return new Date(Date.UTC(p.a, p.m - 1, p.d)).getUTCDay(); }
  function hoyISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fechaLarga(iso) { var p = partes(iso); return DIAS[diaSemana(iso)] + ' ' + p.d + ' de ' + MESES[p.m - 1]; }
  function fechaCorta(iso) { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso))) return String(iso || ''); var p = partes(iso); return DIAS_CORTOS[diaSemana(iso)].toLowerCase() + ' ' + p.d + ' ' + MESES_CORTOS[p.m - 1]; }
  function cuando(iso, hoy) {
    if (iso === hoy) return 'Hoy';
    var p = partes(hoy), man = new Date(Date.UTC(p.a, p.m - 1, p.d + 1));
    if (iso === man.toISOString().slice(0, 10)) return 'Mañana';
    return fechaCorta(iso);
  }
  // Para Maps solo sirve "Calle Número, Comuna": se quitan depto, block, casa, referencias entre paréntesis, etc.
  function direccionMaps(texto) {
    var t = String(texto || '').replace(/\u00a0/g, ' ');
    var comuna = /re[nñ]aca/i.test(t) ? 'Reñaca' : /vi[nñ]a del mar/i.test(t) ? 'Viña del Mar' : 'Concón';
    t = t.replace(/\(.*?\)/g, ' ').replace(/#\s*/g, ' ').replace(/\s+/g, ' ').trim();
    var m = /^(.*?[A-Za-zÁÉÍÓÚÑáéíóúñ.]\s+\d+)/.exec(t);
    var base = m ? m[1] : t.replace(/^(esquina|plaza)\s+/i, '').split(/\s+-\s+|,/)[0].replace(/\s+con\s+/i, ' & ');
    base = base.replace(/^(pasaje|pje\.?|psje\.?)\s+/i, 'Pasaje ').replace(/\bpta\b\.?/i, 'Punta');
    return base.trim() + ', ' + comuna + ', Chile';
  }
  /** Enlace de WhatsApp con el mensaje ya escrito. Números chilenos: 9 1234 5678 -> 56912345678. */
  function whatsappURL(telefono, texto) {
    var n = String(telefono || '').replace(/\D/g, '');
    if (n.length === 8) n = '569' + n;
    else if (n.length === 9 && n.charAt(0) === '9') n = '56' + n;
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(texto);
  }
  function mensajeAsignacion(nombre, asignacion, fecha, hora, programa) {
    return 'Hola ' + primerNombre(nombre) + ', te escribo por el programa de la congregación (' + programa + '). ' +
      'Tienes la asignación: ' + asignacion + ', el ' + fechaLarga(fecha) + (hora ? ' a las ' + hora : '') + '. ' +
      '¿Me confirmas si puedes cumplirla? ¡Gracias!';
  }
  function mensajeInforme(nombre, mesNombre) {
    return 'Hola ' + primerNombre(nombre) + ', ¿cómo estás? Te escribo para recordarte que aún no hemos recibido tu informe de predicación de ' +
      String(mesNombre || '').split(' ')[0].toLowerCase() + '. Por favor envíalo desde la app: ' + location.origin + location.pathname +
      ' (o respóndeme por aquí si te resulta más fácil). ¡Muchas gracias!';
  }
  function mapsURL(q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }
  // ubic = "lat,lng" corregido por el admin (Casas de predicación); si no, se limpia el texto
  function urlLugar(lugar, ubic) { return mapsURL(ubic || direccionMaps(lugar)); }
  function mayuscula(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function primerNombre(n) { return String(n || '').split(' ')[0]; }
  // Admin: "ver como" otra persona (solo lectura; dura mientras la pestaña esté abierta)
  function leerSesionVerComo() { try { return JSON.parse(sessionStorage.getItem('ver-como') || 'null'); } catch (e) { return null; } }
  function cambiarVerComo(v) {
    estado.verComo = v;
    estado.territoriosDatos = null; estado.noPasar = null; frescos = {};
    try { if (v) sessionStorage.setItem('ver-como', JSON.stringify(v)); else sessionStorage.removeItem('ver-como'); } catch (e) { /* nada */ }
    estado.datos = null;
    location.hash = '';
    render();
    cargar();
  }
  function leer(clave) { try { return JSON.parse(localStorage.getItem(clave) || 'null'); } catch (e) { return null; } }
  function guardar(clave, v) { try { if (v == null) localStorage.removeItem(clave); else localStorage.setItem(clave, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }

  /* Territorios y No pasar: se muestra lo último guardado al instante y se trae lo nuevo por detrás (una vez por apertura) */
  var PANTALLAS_GUARDADAS = { territoriosDatos: 'programas-territorios', noPasar: 'programas-nopasar' };
  var frescos = {};
  function conGuardado(campo) {
    if (!estado[campo] && !DEMO && !estado.verComo) estado[campo] = leer(PANTALLAS_GUARDADAS[campo]);
    return estado[campo];
  }
  function guardarPantalla(campo, r) {
    estado[campo] = r;
    frescos[campo] = true;
    if (!DEMO && !estado.verComo) guardar(PANTALLAS_GUARDADAS[campo], r);
  }
  function olvidarPantalla(campo) {
    estado[campo] = null;
    frescos[campo] = false;
    if (!estado.verComo) guardar(PANTALLAS_GUARDADAS[campo], null);
  }
  // Repintar con lo nuevo solo si no se está escribiendo (no borrar un formulario ni la búsqueda)
  function puedeRepintar() {
    var a = document.activeElement;
    return !app.querySelector('form') && !(a && a !== document.body && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
  }

  /* ---------- servidor ---------- */
  function api(accion, datos) {
    if (DEMO) return demoApi(accion, datos || {});
    var cuerpo = Object.assign({ accion: accion, token: estado.token }, estado.verComo ? { verComo: estado.verComo.quien } : {}, datos || {});
    return fetch(cfg.apiUrl, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(cuerpo) })
      .then(function (r) { if (!r.ok) throw new Error('red'); return r.json(); })
      .then(function (r) {
        if (!r.ok && r.codigo === 'sesion') { salir(r.error); throw new Error('sesion'); }
        return r;
      });
  }

  function cargar() {
    if (!estado.token && !DEMO) { renderLogin(); return; }
    var cache = DEMO || estado.verComo ? null : leer(CLAVE_DATOS);
    if (cache && !estado.datos) { estado.datos = cache; render(); }
    var pedido = DEMO ? fetch(/[?&]estudiante\b/.test(location.search) ? 'dev-data-estudiante.json' : 'dev-data.json', { cache: 'no-store' }).then(function (r) { return r.json(); }) : api('datos');
    pedido.then(function (d) {
      if (!d || !d.ok) throw new Error(d && d.error || 'respuesta inválida');
      var demoEst = !!(d.usuario && d.usuario.estudiante); // ?demo&estudiante: tal como lo entrega el servidor
      if (DEMO && !demoEst && !d.territorios) d.territorios = { puedeVer: true };
      if (DEMO && !demoEst && !d.config) d.config = /permisos/.test(location.search) ? { admin: false, permisos: true } : { admin: true, permisos: true }; // ?demo&permisos
      if (DEMO && !demoEst && d.publicarAvisos == null) d.publicarAvisos = !/permisos/.test(location.search);
      if (DEMO && !demoEst && !d.informe) d.informe = { mes: '2026-10', mesNombre: 'Octubre 2026', enviado: { servicio: 'Publicador', participo: 'Sí', estudios: 1, horas: '' }, editable: true, editableHasta: '2026-11-20', servicio: 'Publicador', verGrupos: true, pedir: true };
      if (DEMO && !demoEst && d.informe && d.informe.verTodos == null) d.informe.verTodos = !/permisos/.test(location.search);
      if (DEMO && !demoEst && !d.demoHijo) {
        d.demoHijo = true;
        var ej = (d.resumen || []).filter(function (x) { return x.puedeResponder; })[0];
        if (ej) {
          var hijo = Object.assign({}, ej, { clave: ej.clave + '|hijo', de: 'Alonso Ejemplo', estado: 'Pendiente' });
          d.resumen.splice(d.resumen.indexOf(ej) + 1, 0, hijo);
          if (d.misAsignaciones) d.misAsignaciones.splice(d.misAsignaciones.findIndex(function (x) { return x.clave === ej.clave; }) + 1, 0, Object.assign({}, hijo));
        }
      }
      if (DEMO && !demoEst && d.informe && !d.informe.hijos) d.informe.hijos = [{ nombre: 'Tomás Ejemplo', enviado: null, servicio: 'Publicador', pedir: true }, { nombre: 'Sofía Ejemplo', enviado: { servicio: 'Publicador', participo: 'Sí', estudios: 0, horas: '' }, servicio: 'Publicador', pedir: true }];
      if (DEMO && !demoEst && d.asistencia && /acomodador/.test(location.search)) { d.asistencia.encargado = false; d.asistencia.porAprobar = 0; } // ?demo&acomodador
      estado.datos = d;
      estado.sinConexion = false;
      if (DEMO && estado.verComo) d = Object.assign({}, d, { usuario: Object.assign({}, d.usuario, { nombre: estado.verComo.nombre, apodo: '', rol: '' }), config: null, publicarAvisos: false });
      estado.datos = d;
      if (!DEMO && !estado.verComo) guardar(CLAVE_DATOS, d);
      render();
      // Mapa: mantenerlo guardado y al día para quien lo usa (y capitanes/ancianos desde el inicio)
      if (d.documentos && d.documentos.mapa && (leer(MAPA_VERSION) || (d.territorios && d.territorios.puedeVer))) setTimeout(precargarMapa, 3000);
      if (!estado.verComo && avisosDisponibles() && Notification.permission === 'granted' && !estado.avisoRefrescado) { estado.avisoRefrescado = true; activarAvisos(false); }
    }).catch(function (e) {
      if (e.message === 'sesion') return;
      estado.sinConexion = true;
      render();
    });
  }

  function salir(mensaje) {
    estado.verComo = null;
    try { sessionStorage.removeItem('ver-como'); } catch (e) { /* nada */ }
    estado.token = null;
    estado.datos = null;
    estado.error = mensaje || '';
    guardar(CLAVE_SESION, null);
    guardar(CLAVE_DATOS, null);
    Object.keys(PANTALLAS_GUARDADAS).forEach(function (k) { estado[k] = null; guardar(PANTALLAS_GUARDADAS[k], null); });
    frescos = {};
    try { if (window.google) google.accounts.id.disableAutoSelect(); } catch (e) { /* nada */ }
    location.hash = '';
    renderLogin();
  }

  /* ---------- inicio de sesión ---------- */
  function renderLogin() {
    document.title = 'Cong. Los Romeros · Entrar';
    app.innerHTML =
      '<section class="login">' +
      '<div class="login-marca">' + svg('calendario', ' class="hero-logo"') + '<span>Cong. Los Romeros</span></div>' +
      '<h1>Programas y asignaciones de la congregación</h1>' +
      (location.hash === '#datos'
        ? '<p>Para completar o actualizar tus datos, entra con la cuenta de Google que usas en tu teléfono.</p>'
        : '<p>Entra con tu cuenta de Google para ver tus responsabilidades de la semana y todos los programas.</p>') +
      '<div id="google-btn" class="google-btn"></div>' +
      (estado.error ? '<p class="login-error" role="alert">' + esc(estado.error) + '</p>' : '') +
      '<p class="login-nota">Usa el mismo correo que entregaste a la congregación. Solo se entra una vez en cada teléfono.</p>' +
      '</section>';
    if (!cfg.googleClientId) {
      document.getElementById('google-btn').innerHTML = '<p class="login-error">Falta configurar el acceso con Google.</p>';
      return;
    }
    cargarGoogle(function () {
      google.accounts.id.initialize({ client_id: cfg.googleClientId, callback: alEntrar, auto_select: true, ux_mode: 'popup' });
      google.accounts.id.renderButton(document.getElementById('google-btn'), { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', locale: 'es', width: 280 });
    });
  }

  function cargarGoogle(listo) {
    if (window.google && google.accounts) { listo(); return; }
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = listo;
    s.onerror = function () { estado.error = 'No se pudo cargar el acceso de Google. Revisa tu conexión.'; renderLogin(); };
    document.head.appendChild(s);
  }

  function alEntrar(resp) {
    estado.error = '';
    app.innerHTML = '<p class="cargando">Entrando…</p>';
    api('entrar', { credential: resp.credential }).then(function (r) {
      if (!r.ok && r.codigo === 'no-registrado' && r.token) { estado.token = r.token; renderDatos(true); return; }
      if (!r.ok) { estado.error = r.error; renderLogin(); return; }
      estado.token = r.token;
      guardar(CLAVE_SESION, r.token);
      cargar();
    }).catch(function () { estado.error = 'No se pudo conectar. Intenta de nuevo.'; renderLogin(); });
  }

  /* ---------- vistas ---------- */
  function render() {
    renderVista();
    var b = document.getElementById('barra-ver-como');
    if (!estado.verComo) { if (b) b.remove(); document.body.classList.remove('con-ver-como'); return; }
    if (!b) { b = document.createElement('div'); b.id = 'barra-ver-como'; b.className = 'barra-ver-como'; b.setAttribute('role', 'status'); document.body.insertBefore(b, document.body.firstChild); }
    document.body.classList.add('con-ver-como');
    b.innerHTML = '<span>Viendo como <strong>' + esc(estado.verComo.nombre) + '</strong> · solo lectura</span>' +
      '<a href="#vercomo">Cambiar</a><button type="button" id="vc-salir">Volver a mi vista</button>';
    b.querySelector('#vc-salir').onclick = function () { cambiarVerComo(null); };
  }

  function renderVista() {
    if (location.hash === '#vercomo' && (estado.verComo || (estado.datos && (estado.datos.usuario || {}).rol === 'admin'))) { renderVerComo(); return; }
    if (!estado.datos) {
      app.innerHTML = estado.sinConexion
        ? '<p class="cargando">No se pudieron cargar los programas. Revisa tu conexión e intenta de nuevo.</p>'
        : '<p class="cargando">Cargando programas…</p>';
      return;
    }
    var ruta = location.hash.replace(/^#\/?/, '');
    if (ruta === 'territorios' && estado.datos.territorios && estado.datos.territorios.puedeVer) { renderTerritorios(); return; }
    if (ruta === 's13' && estado.datos.territorios && estado.datos.territorios.puedeVer) { renderS13(); return; }
    if (ruta === 'informes' && estado.datos.informe && estado.datos.informe.verGrupos) { renderInformes(); return; }
    if (ruta === 'config' && estado.datos.config && estado.datos.config.admin) { renderConfig(); return; }
    if (ruta === 'permisos' && estado.datos.config && estado.datos.config.permisos) { renderConfig(); return; }
    var docs = estado.datos.documentos || {};
    var np = /^nopasar(?:\/(\w+))?$/.exec(ruta);
    if (np && docs.noPasar) { renderNoPasar(np[1] || ''); return; }
    if (ruta === 'mapa' && docs.mapa) { renderMapa(); return; }
    var tt = /^t\/(\d+)$/.exec(ruta);
    if (tt && (docs.mapa || docs.noPasar)) { renderTerritorio(tt[1]); return; }
    var m = /^p\/([\w-]+)/.exec(ruta);
    if (ruta === 'registrar' || ruta === 'informe') { renderInicio(); return; }
    if (ruta === 'datos') { renderDatos(false); return; }
    if (ruta === 'mias') { renderMias(); return; }
    if (ruta === 'eventos') { renderEventos(); return; }
    if (ruta === 'emergencias' && estado.datos.emergencias && estado.datos.emergencias.puedeVer) { renderEmergencias(); return; }
    if (ruta === 'asistencia' && estado.datos.asistencia && estado.datos.asistencia.puedeVer) { renderAsistencia(); return; }
    var prog = m && estado.datos.programas.filter(function (p) { return p.id === m[1]; })[0];
    if (prog) renderPrograma(prog); else renderInicio();
  }

  function proximaDe(prog, hoy) {
    return prog.reuniones.filter(function (r) { return !r.borrador && r.fecha >= hoy; })[0];
  }

  function renderInicio() {
    var d = estado.datos, hoy = d.hoy || hoyISO(), u = d.usuario || {};
    document.title = 'Cong. Los Romeros';

    var tuerca = d.config && (d.config.admin || d.config.permisos)
      ? '<a class="cab-tuerca" href="' + (d.config.admin ? '#config' : '#permisos') + '" aria-label="' + (d.config.admin ? 'Configuración' : 'Permisos') + '" title="' + (d.config.admin ? 'Configuración' : 'Permisos') + '">' + svg('ajustes') + '</a>' : '';
    var h = '<header class="cabecera-app">' + svg('calendario', ' class="cab-logo"') + '<span>' + esc(d.inicio.congregacion || 'Congregación') + '</span>' + tuerca + '</header>' +
      '<section class="saludo"><div class="saludo-fecha">' + esc(mayuscula(fechaLarga(hoy))) + '</div>' +
      '<h1>Hola, ' + esc(u.apodo || primerNombre(u.nombre)) + '</h1><p>Tu semana de un vistazo</p></section>';
    if (estado.sinConexion) h += '<div class="estado-red">Sin conexión. Estás viendo los últimos datos guardados.</div>';

    // Confirmación anual de datos de contacto y de emergencia
    if (d.confirmarDatos) {
      h += '<a class="confirmar-datos" href="#datos"><span class="circulo">' + svg('cruz') + '</span>' +
        '<span><span class="registrar-t">Confirma tus datos de contacto</span>' +
        '<span class="registrar-d">Cada año revisamos el teléfono, la dirección y el contacto de emergencia de todos. Toma un minuto.</span></span>' + SVG_CHEVRON + '</a>';
    }

    // Requiere tu atención: asignaciones rechazadas y solicitudes de No pasar por aprobar
    var solic = (d.solicitudesNoPasar && d.solicitudesNoPasar.porAprobar) || [];
    var datosPend = d.datosPendientes || [];
    var choques = d.choques || [];
    if ((d.alertas || []).length || solic.length || datosPend.length) {
      h += '<section class="atencion" aria-label="Requiere tu atención"><h2>Requiere tu atención</h2>' +
        (d.alertas || []).map(function (a) {
          return '<div class="atencion-item"><div><div class="atencion-t">' + esc(a.nombre) + ' no puede</div>' +
            '<div class="atencion-d">' + esc(a.programaNombre) + ' · ' + esc(cuando(a.fecha, hoy)) + (a.hora ? ' · ' + esc(a.hora) : '') + ' · ' + esc(a.rol) + '</div></div>' +
            '<button type="button" class="btn" data-reasignar="' + esc(a.clave) + '" data-prog="' + esc(a.programa) + '">Reasignar</button></div>';
        }).join('') +
        solic.map(function (x) {
          return '<div class="atencion-item sol"><div><div class="atencion-t">No pasar: ' + esc(x.direccion) + '</div>' +
            '<div class="atencion-d">Territorio ' + esc(x.territorio) + (x.manzana ? ' · manzana ' + esc(x.manzana) : '') + ' · pedida por ' + esc(x.por) + (x.notas ? ' · ' + esc(x.notas) : '') + '</div></div>' +
            '<div class="sol-acc"><button type="button" class="btn ok" data-resolver="aprobar" data-fila="' + x.fila + '">Aprobar</button>' +
            '<button type="button" class="btn btn-sec" data-resolver="rechazar" data-fila="' + x.fila + '">Rechazar</button></div></div>';
        }).join('') +
        datosPend.map(function (x) {
          return '<div class="atencion-item sol"><div><div class="atencion-t">Datos de ' + esc(x.persona) + '</div>' +
            '<div class="atencion-d">' + esc(x.correo) + ' · tel. ' + esc(x.telefono) + (x.apodo ? ' · le dicen ' + esc(x.apodo) : '') +
            (x.nombreCorrecto ? ' · nombre correcto: ' + esc(x.nombreCorrecto) : '') + '<br>' + esc(x.motivo) + '</div></div>' +
            '<div class="sol-acc"><button type="button" class="btn ok" data-datos="aprobar" data-fila="' + x.fila + '">Aprobar</button>' +
            '<button type="button" class="btn btn-sec" data-datos="rechazar" data-fila="' + x.fila + '">Rechazar</button></div></div>';
        }).join('') + '</section>';
    }

    // Posibles choques (responsables): la misma persona con dos asignaciones a la misma hora
    if (choques.length) {
      h += '<details class="whatsapp choques-det"' + (estado.abrirChoques ? ' open' : '') + ' id="ch-det"><summary><span class="circulo ambar">!</span>' +
        '<span><span class="registrar-t">Posibles choques (' + choques.length + ')</span><span class="registrar-d">Misma persona con dos asignaciones a la misma hora</span></span></summary>' +
        choques.map(function (c) {
          var mias = c.items.filter(function (x) { return (u.editables || []).indexOf(x.programa) >= 0; });
          var mio = mias.filter(function (x) { return x.programa !== 'vmc' && x.programa !== 'finsemana'; })[0] || mias[0] || c.items[0];
          return '<div class="wa-item"><div class="atencion-t">' + esc(c.nombre) + '</div>' +
            '<div class="atencion-d">' + esc(mayuscula(cuando(c.fecha, hoy))) + ' · ' + c.items.map(function (x) {
              return esc(x.asignacion) + ' (' + esc(x.programaNombre) + (x.hora ? ', ' + esc(x.hora) : '') + ')';
            }).join(' y ') + '</div>' +
            '<div class="sol-acc"><button type="button" class="btn" data-reasignar="' + esc(mio.clave) + '" data-prog="' + esc(mio.programa) + '">Cambiar ' + esc(mio.asignacion) + '</button>' +
            '<button type="button" class="btn btn-sec" data-choque="' + esc(c.id) + '">Está bien así</button></div></div>';
        }).join('') + '</details>';
    }

    // Avisar por WhatsApp (responsables): asignaciones de personas sin correo
    var manual = d.avisarManual || [];
    if (manual.length) {
      h += '<details class="whatsapp"' + (estado.abrirWhatsapp ? ' open' : '') + ' id="wa-det"><summary><span class="circulo wa">' + svg('chat') + '</span>' +
        '<span><span class="registrar-t">Avisar por WhatsApp (' + manual.length + ')</span><span class="registrar-d">Asignaciones de hermanos sin correo</span></span></summary>' +
        manual.map(function (x) {
          var msj = mensajeAsignacion(x.nombre, x.asignacion, x.fecha, x.hora, x.programaNombre);
          return '<div class="wa-item"><div class="atencion-t">' + esc(x.nombre) + '</div>' +
            '<div class="atencion-d">' + esc(x.asignacion) + ' · ' + esc(cuando(x.fecha, hoy)) + (x.hora ? ' · ' + esc(x.hora) : '') + ' · ' + esc(x.programaNombre) + '</div>' +
            '<div class="sol-acc"><a class="btn wa" target="_blank" rel="noopener" href="' + esc(whatsappURL(x.telefono, msj)) + '">' + svg('chat') + (x.telefono ? 'WhatsApp' : 'WhatsApp (sin número)') + '</a>' +
            '<button type="button" class="btn btn-sec" data-marcar="Confirmado" data-clave="' + esc(x.clave) + '">Confirmó</button>' +
            '<button type="button" class="btn btn-sec" data-marcar="Rechazado" data-clave="' + esc(x.clave) + '">No puede</button></div></div>';
        }).join('') + '</details>';
    }

    // Informe mensual
    var inf = d.informe;
    if (inf && inf.pedir !== false && !inf.enviado) {
      h += '<button type="button" class="informe-aviso" id="abrir-informe"><span class="circulo">' + svg('libro') + '</span>' +
        '<span><span class="registrar-t">Envía tu informe de ' + esc(inf.mesNombre.split(' ')[0].toLowerCase()) + '</span>' +
        '<span class="registrar-d">Toca aquí para informar tu predicación del mes</span></span>' + SVG_CHEVRON + '</button>';
    }
    // Informes de los hijos (Personas ▸ "Informa por él/ella")
    ((inf && inf.hijos) || []).forEach(function (x, i) {
      if (x.pedir === false || x.enviado) return;
      h += '<button type="button" class="informe-aviso" data-informe-hijo="' + i + '"><span class="circulo">' + svg('libro') + '</span>' +
        '<span><span class="registrar-t">Envía el informe de ' + esc(primerNombre(x.nombre)) + '</span>' +
        '<span class="registrar-d">' + esc(x.nombre) + ' · ' + esc(inf.mesNombre.split(' ')[0].toLowerCase()) + '</span></span>' + SVG_CHEVRON + '</button>';
    });

    // Asistencia enviada por acomodadores, esperando aprobación (encargados)
    if (d.asistencia && d.asistencia.porAprobar) {
      h += '<a class="registrar-aviso" href="#asistencia"><span class="circulo beige">' + svg('conteo') + '</span><span><span class="registrar-t">Asistencia por aprobar (' + d.asistencia.porAprobar + ')</span>' +
        '<span class="registrar-d">Revisa lo que enviaron y apruébalo para que quede registrado</span></span>' + SVG_CHEVRON + '</a>';
    }
    // Asistencia por registrar (desde que empieza la reunión hasta que se registra)
    ((d.asistencia && d.asistencia.pendientes) || []).slice(-3).forEach(function (r) {
      h += '<button type="button" class="registrar-aviso" data-asistencia="' + esc(r.fecha + '|' + r.reunion) + '">' +
        '<span class="circulo beige">' + svg('conteo') + '</span><span><span class="registrar-t">Registra la asistencia</span>' +
        '<span class="registrar-d">Reunión ' + (r.reunion === 'Entre semana' ? 'de entre semana' : 'del fin de semana') + ' · ' + esc(cuando(r.fecha, hoy)) + '</span></span>' + SVG_CHEVRON + '</button>';
    });

    // Registro de predicación pendiente (capitanes)
    (d.registrosPendientes || []).forEach(function (g) {
      h += '<button type="button" class="registrar-aviso" data-registrar="' + esc(g.clave) + '">' +
        '<span class="circulo beige">' + svg('mapa') + '</span><span><span class="registrar-t">Registra lo trabajado</span>' +
        '<span class="registrar-d">Territorio ' + esc(g.territorios.join(' y ')) + ' · ' + esc(cuando(g.fecha, hoy)) + (g.lugar ? ' · ' + esc(g.lugar) : '') + '</span></span>' + SVG_CHEVRON + '</button>';
    });

    // Avisos (solo informativos, no se pueden tocar)
    // Avisos: días que faltan, agregar al calendario y quitar (los fijos no se quitan;
    // uno quitado vuelve a aparecer como recordatorio los últimos días antes del evento)
    var ocultos = leer('avisos-ocultos') || {};
    var avisos = (d.inicio.avisos || []).filter(function (a) { return !a.desde || a.desde <= hoy; }).map(function (a) {
      var faltan = a.fecha ? diasEntre(hoy, a.fecha) : null;
      // Vuelve a aparecer en los días de recordatorio solo si se quitó antes de que empezaran
      var inicioRecordatorio = a.fecha ? sumarDiasISO(a.fecha, -(a.recordar || 0)) : '';
      var recordando = faltan != null && faltan >= 0 && faltan <= (a.recordar || 0) && !!ocultos[a.id] && ocultos[a.id] < inicioRecordatorio;
      return { a: a, faltan: faltan, recordando: recordando, oculto: !a.fijo && ocultos[a.id] && !recordando };
    }).filter(function (x) { return !x.oculto; });
    if (avisos.length) {
      h += '<section class="avisos" aria-label="Avisos">';
      avisos.forEach(function (x) {
        var a = x.a;
        var cuando = '';
        if (a.fecha) {
          var enCurso = x.faltan < 0 && a.fin && a.fin >= hoy;
          cuando = enCurso ? 'En curso · hasta el ' + fechaCorta(a.fin)
            : x.faltan === 0 ? 'Hoy' : x.faltan === 1 ? 'Mañana' : 'Faltan ' + x.faltan + ' días';
          cuando += ' · ' + mayuscula(fechaCorta(a.fecha)) + (a.fin && !enCurso ? ' al ' + fechaCorta(a.fin) : '') + (a.hora ? ' · ' + a.hora : '');
        }
        h += '<div class="aviso-item"><span class="circulo ' + (a.icono === 'megafono' ? 'beige' : 'teal') + '">' + svg(a.icono || 'megafono') + '</span>' +
          '<div>' + (x.recordando ? '<div class="aviso-rec">Recordatorio</div>' : '') + '<div class="aviso-t">' + esc(a.titulo) + '</div>' + (a.detalle ? '<div class="aviso-d">' + esc(a.detalle) + '</div>' : '') +
          (cuando ? '<div class="aviso-f' + (x.faltan != null && x.faltan <= 7 && x.faltan >= 0 ? ' pronto' : '') + '">' + esc(cuando) + '</div>' : '') +
          (a.lugar ? '<div class="aviso-d">' + esc(a.lugar) + '</div>' : '') +
          (a.fecha || !a.fijo ? '<div class="aviso-acc">' +
            (a.fecha && (x.faltan >= 0 || (a.fin && a.fin >= hoy)) ? '<button type="button" class="enlace-boton" data-cal-aviso="' + esc(a.id) + '">Agregar al calendario</button>' : '') +
            (!a.fijo ? '<button type="button" class="enlace-boton quitar" data-quitar-aviso="' + esc(a.id) + '">' + 'Quitar' + '</button>' : '') +
            '</div>' : '') +
          '</div></div>';
      });
      h += '<a class="aviso-todos" href="#eventos">' + (d.publicarAvisos ? 'Publicar o quitar avisos · ' : '') + 'Ver todos los eventos (' + (d.inicio.avisos || []).length + ')' + SVG_CHEVRON + '</a></section>';
    } else if ((d.inicio.avisos || []).length || d.publicarAvisos) {
      h += '<a class="aviso-todos solo" href="#eventos">' + svg('calendario') + ((d.inicio.avisos || []).length ? 'Ver los eventos importantes (' + d.inicio.avisos.length + ')' : 'Publicar un aviso importante') + SVG_CHEVRON + '</a>';
    }

    // Activar notificaciones en este teléfono
    if (avisosDisponibles() && !avisosActivos()) {
      h += '<button type="button" class="activar-avisos" id="activar-avisos"><span class="circulo teal">' + svg('megafono') + '</span>' +
        '<span><span class="registrar-t">Activar avisos en este teléfono</span><span class="registrar-d">Te avisamos de nuevas asignaciones, el día anterior y lo que tengas pendiente.</span></span>' + SVG_CHEVRON + '</button>';
    }

    // Resumen personal
    var items = d.resumen || [];
    var todas = d.misAsignaciones || items;
    h += '<section class="resumen' + (items.length ? '' : ' vacio-r') + '" aria-labelledby="t-resumen">' +
      '<a class="resumen-cab enlace" href="#mias"><span class="circulo teal">' + svg('calendario') + '</span>' +
      '<div><h2 id="t-resumen">Tus próximos 7 días</h2>' +
      (items.length ? '' : '<p class="resumen-vacio">No tienes asignaciones en los próximos 7 días.</p>') +
      '<span class="resumen-todas">Ver todas mis asignaciones' + (todas.length ? ' (' + todas.length + ')' : '') + '</span></div>' + SVG_CHEVRON + '</a>';
    items.forEach(function (x) { h += itemResumenHTML(x, hoy); });
    h += '</section>';

    if (inf && inf.enviado) {
      h += '<div class="informe-ok">' + svg('check') + '<span>Informe de ' + esc(inf.mesNombre.split(' ')[0].toLowerCase()) + ' enviado</span>' +
        (inf.editable ? '<button type="button" class="enlace-boton" id="abrir-informe">Corregir</button>' : '') + '</div>';
    }
    ((inf && inf.hijos) || []).forEach(function (x, i) {
      if (!x.enviado) return;
      h += '<div class="informe-ok">' + svg('check') + '<span>Informe de ' + esc(primerNombre(x.nombre)) + ' enviado</span>' +
        (inf.editable ? '<button type="button" class="enlace-boton" data-informe-hijo="' + i + '">Corregir</button>' : '') + '</div>';
    });

    // Programas por aprobar
    var porAprobar = [];
    d.programas.forEach(function (p) { (p.borradores || []).forEach(function (b) { porAprobar.push({ p: p, b: b }); }); });
    if (porAprobar.length) {
      h += '<section class="bloque"><h2>Por aprobar</h2><div class="aprobar-lista">';
      porAprobar.forEach(function (x) {
        var id = x.p.id + '|' + x.b.periodo;
        var confirmando = estado.confirmarAprobar === id;
        h += '<div class="aprobar">' +
          '<div><div class="aprobar-t">' + esc(x.p.nombre) + ' · ' + esc(x.b.periodo) + '</div>' +
          (x.b.desde ? '<div class="aprobar-d">Del ' + esc(fechaCorta(x.b.desde)) + ' al ' + esc(fechaCorta(x.b.hasta)) + '</div>' : '') +
          (x.b.avisos ? '<div class="aprobar-aviso">' + esc(x.b.avisos) + '</div>' : '') + '</div>' +
          '<div class="aprobar-acc"><a class="btn btn-sec" href="#p/' + esc(x.p.id) + '">Revisar</a>' +
          '<button class="btn" type="button" data-aprobar="' + esc(id) + '">' + (confirmando ? '¿Publicar? Sí, aprobar' : 'Aprobar') + '</button>' +
          (x.p.id === 'acomodacion' ? '<button class="btn btn-sec btn-peligro" type="button" data-eliminar-acom="' + esc(x.b.periodo) + '">Eliminar</button>' : '') + '</div></div>';
      });
      h += '</div></section>';
    }

    // Programas
    var proximas = d.programas.map(function (p) { return { p: p, r: proximaDe(p, hoy) }; })
      .filter(function (x) { return x.r; })
      .sort(function (a, b) { return (a.r.fecha + (a.r.hora || '')).localeCompare(b.r.fecha + (b.r.hora || '')); });
    var destacada = proximas[0];
    h += '<section class="bloque"><h2>Programas</h2><nav class="mosaico" aria-label="Programas">';
    d.programas.forEach(function (p) {
      var prox = proximaDe(p, hoy);
      var sub = prox ? mayuscula(cuando(prox.fecha, hoy)) + (prox.hora ? ' · ' + prox.hora : '') : 'Sin fechas próximas';
      var activo = destacada && destacada.p.id === p.id;
      h += '<a class="baldosa' + (activo ? ' activa' : '') + '" href="#p/' + esc(p.id) + '">' +
        '<span class="baldosa-top"><span class="circulo">' + svg(p.icono) + '</span>' +
        (activo && prox.fecha === hoy ? '<span class="tag-hoy">Hoy</span>' : '') + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">' + esc(p.nombre) + '</span>' +
        (prox && detalleBaldosa(p, prox) ? '<span class="baldosa-det">' + esc(detalleBaldosa(p, prox)) + '</span>' : '') +
        '<span class="baldosa-fecha">' + svg('calendario') + esc(sub) + '</span></a>';
    });
    if (d.documentos && d.documentos.noPasar) {
      h += '<a class="baldosa" href="#nopasar"><span class="baldosa-top"><span class="circulo beige">' + svg('alto') + '</span>' + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">No pasar</span><span class="baldosa-det">Direcciones por territorio</span>' +
        '<span class="baldosa-fecha">' + svg('mapa') + 'Ver listado</span></a>';
    }
    if (d.documentos && d.documentos.mapa) {
      h += '<a class="baldosa" href="#mapa"><span class="baldosa-top"><span class="circulo">' + svg('plano') + '</span>' + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">Mapa del territorio</span><span class="baldosa-det">PDF con todos los territorios</span>' +
        '<span class="baldosa-fecha">' + svg('mapa') + 'Abrir mapa</span></a>';
    }
    if (d.informe && d.informe.verGrupos) {
      h += '<a class="baldosa" href="#informes"><span class="baldosa-top"><span class="circulo">' + svg('grupo') + '</span>' + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">Informes</span><span class="baldosa-det">De ' + esc(d.informe.mesNombre.split(' ')[0].toLowerCase()) + '</span>' +
        '<span class="baldosa-fecha">' + svg('calendario') + 'Quién falta</span></a>';
    }
    if (d.emergencias && d.emergencias.puedeVer) {
      h += '<a class="baldosa" href="#emergencias"><span class="baldosa-top"><span class="circulo rojo">' + svg('cruz') + '</span>' + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">Emergencias</span><span class="baldosa-det">Contactos de los hermanos</span>' +
        '<span class="baldosa-fecha">' + svg('telefono') + 'Llamar rápido</span></a>';
    }
    if (d.asistencia && d.asistencia.puedeVer) {
      h += '<a class="baldosa" href="#asistencia"><span class="baldosa-top"><span class="circulo">' + svg('conteo') + '</span>' + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">Asistencia</span><span class="baldosa-det">' + (d.asistencia.encargado ? 'S-88 y formularios' : 'S-88 y registro') + '</span>' +
        '<span class="baldosa-fecha">' + svg('calendario') + (d.asistencia.porAprobar ? d.asistencia.porAprobar + ' por aprobar' : 'Año de servicio') + '</span></a>';
    }
    if (d.territorios && d.territorios.puedeVer) {
      h += '<a class="baldosa" href="#territorios"><span class="baldosa-top"><span class="circulo">' + svg('mapa') + '</span>' + SVG_CHEVRON + '</span>' +
        '<span class="baldosa-nombre">Registro de territorios</span><span class="baldosa-det">Resumen de lo trabajado</span>' +
        '<span class="baldosa-fecha">' + svg('calendario') + 'Registrar y revisar</span></a>';
    }
    h += '</nav></section>';

    if (d.inicio.mensaje || d.inicio.direccion) {
      h += '<section class="tarjeta">' + (d.inicio.mensaje ? '<p class="mensaje">' + esc(d.inicio.mensaje) + '</p>' : '') +
        (d.inicio.direccion ? '<a class="mapa" target="_blank" rel="noopener" href="' + esc(d.inicio.comoLlegar || mapsURL('Salón del Reino ' + d.inicio.direccion)) + '">' + SVG_PIN + '<span><strong>Salón del Reino</strong><br>' + esc(d.inicio.direccion) +
          '</span><span class="mapa-ir">Cómo llegar</span></a>' : '') + '</section>';
    }
    var publicos = (d.enlaces || []).filter(function (l) { return !l.privilegiado; });
    var especiales = (d.enlaces || []).filter(function (l) { return l.privilegiado; });
    h += enlacesHTML('Enlaces', publicos) + enlacesHTML('Contenido especial', especiales);
    h += instalarHTML();
    h += '<p class="pie"><a href="#datos">Mis datos</a> · <a href="#eventos">Eventos</a>' + ' · <button type="button" class="enlace-boton" id="probar-avisos">Probar avisos</button>' + ' · <a href="guia.html">Cómo usar la app</a>' + ((u.editables || []).length || (d.informe && d.informe.verGrupos) ? ' · <a href="guia-responsables.html">Guía para responsables</a>' : '') + (u.rol === 'admin' ? ' · <a href="https://github.com/los-romeros/app-los-romeros/blob/main/docs/MANUAL-ADMIN.md" target="_blank" rel="noopener">Manual de administración</a> · <a href="#vercomo">Ver la app como otro hermano</a>' : '') + '</p><p class="pie version">Versión ' + VERSION_APP + '</p>';
    h += '<p class="pie">Conectado como ' + esc(u.nombre || '') + (u.rol ? ' · ' + esc(u.rol) : '') +
      ' · <button type="button" class="enlace-boton" id="salir">Salir</button><br>Actualizado ' +
      esc(new Date(d.generado).toLocaleString('es-CL', { dateStyle: 'medium', timeStyle: 'short' })) + '</p>';
    h += PAISAJE;
    app.innerHTML = h;

    app.querySelectorAll('[data-responder]').forEach(function (b) {
      b.addEventListener('click', function () { responder(b.getAttribute('data-clave'), b.getAttribute('data-responder')); });
    });
    var waDet = document.getElementById('wa-det');
    if (waDet) waDet.addEventListener('toggle', function () { estado.abrirWhatsapp = waDet.open; });
    var chDet = document.getElementById('ch-det');
    if (chDet) chDet.addEventListener('toggle', function () { estado.abrirChoques = chDet.open; });
    app.querySelectorAll('[data-marcar]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('estado', { clave: b.getAttribute('data-clave'), estado: b.getAttribute('data-marcar') }).then(function (r) {
          if (!r.ok) throw new Error(r.error);
          aviso(b.getAttribute('data-marcar') === 'Confirmado' ? 'Marcado como confirmado.' : 'Marcado como rechazado: queda para reasignar.');
          cargar();
        }).catch(function (e) { b.disabled = false; if (e.message !== 'sesion') aviso(e.message || 'No se pudo guardar.', true); });
      });
    });
    app.querySelectorAll('[data-datos]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('resolverDatos', { fila: +b.getAttribute('data-fila'), decision: b.getAttribute('data-datos') }).then(function (r) {
          if (!r.ok) throw new Error(r.error);
          aviso(b.getAttribute('data-datos') === 'aprobar' ? 'Datos aprobados.' : 'Actualización rechazada.');
          cargar();
        }).catch(function (e) { b.disabled = false; if (e.message !== 'sesion') aviso(e.message || 'No se pudo guardar.', true); });
      });
    });
    app.querySelectorAll('[data-choque]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('aceptarChoque', { id: b.getAttribute('data-choque') }).then(function (r) {
          if (!r.ok) throw new Error(r.error);
          d.choques = (d.choques || []).filter(function (c) { return c.id !== b.getAttribute('data-choque'); });
          render();
        }).catch(function (e) { b.disabled = false; if (e.message !== 'sesion') aviso(e.message || 'No se pudo guardar.', true); });
      });
    });
    app.querySelectorAll('[data-resolver]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('resolverNoPasar', { fila: +b.getAttribute('data-fila'), decision: b.getAttribute('data-resolver') }).then(function (r) {
          if (!r.ok) throw new Error(r.error);
          aviso(b.getAttribute('data-resolver') === 'aprobar' ? 'Aprobada: se agregó al listado No pasar.' : 'Solicitud rechazada.');
          olvidarPantalla('noPasar');
          cargar();
        }).catch(function (e) { b.disabled = false; if (e.message !== 'sesion') aviso(e.message || 'No se pudo guardar.', true); });
      });
    });
    app.querySelectorAll('[data-reasignar]').forEach(function (b) {
      b.addEventListener('click', function () { estado.abrirClave = b.getAttribute('data-reasignar'); location.hash = 'p/' + b.getAttribute('data-prog'); });
    });
    app.querySelectorAll('[data-quitar-aviso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var o = leer('avisos-ocultos') || {};
        o[b.getAttribute('data-quitar-aviso')] = hoyISO();
        guardar('avisos-ocultos', o);
        aviso('Aviso quitado. Te lo recordaremos unos días antes.');
        render();
      });
    });
    app.querySelectorAll('[data-cal-aviso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = (d.inicio.avisos || []).filter(function (x) { return x.id === b.getAttribute('data-cal-aviso'); })[0];
        if (a) agregarAlCalendario(a);
      });
    });
    app.querySelectorAll('[data-asistencia]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-asistencia').split('|');
        abrirAsistencia({ fecha: k[0], reunion: k[1] }, cargar);
      });
    });
    app.querySelectorAll('[data-registrar]').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = (d.registrosPendientes || []).filter(function (x) { return x.clave === b.getAttribute('data-registrar'); })[0];
        abrirRegistro(g);
      });
    });
    app.querySelectorAll('[data-cambiar]').forEach(function (b) {
      b.addEventListener('click', function () { estado.cambiando = b.getAttribute('data-cambiar'); render(); });
    });
    app.querySelectorAll('[data-aprobar]').forEach(function (b) {
      b.addEventListener('click', function () { aprobar(b.getAttribute('data-aprobar')); });
    });
    app.querySelectorAll('[data-eliminar-acom]').forEach(function (b) {
      b.addEventListener('click', function () { eliminarAcomodacion(b.getAttribute('data-eliminar-acom')); });
    });
    var bi2 = document.getElementById('abrir-informe');
    if (bi2) bi2.addEventListener('click', function () { abrirInforme(null); });
    app.querySelectorAll('[data-informe-hijo]').forEach(function (b) {
      b.addEventListener('click', function () { abrirInformeHijo(+b.getAttribute('data-informe-hijo')); });
    });
    var ba = document.getElementById('activar-avisos');
    if (ba) ba.addEventListener('click', function () { activarAvisos(true); });
    var bp = document.getElementById('probar-avisos');
    if (bp) bp.addEventListener('click', function () {
      var motivo = motivoSinAvisos();
      if (motivo) { aviso(motivo, true); return; }
      if (!avisosActivos()) { activarAvisos(true); return; }
      bp.disabled = true;
      aviso('Enviando un aviso de prueba…');
      activarAvisos(false, true).then(function () { return api('probarAviso'); }).then(function (r) {
        bp.disabled = false;
        if (!r.ok) throw new Error(r.error);
        aviso('Enviado. Debería llegarte en unos segundos.');
      }).catch(function (e) {
        bp.disabled = false;
        if (e.message === 'sesion') return;
        if (/no está registrado/.test(e.message)) guardar('programas-push', null);
        aviso(e.message || 'No se pudo enviar.', true);
        if (/no está registrado/.test(e.message)) render();
      });
    });
    // Desde una notificación de informe pendiente
    if (location.hash === '#informe') {
      history.replaceState(null, '', location.pathname + location.search);
      if (d.informe && d.informe.pedir !== false && !d.informe.enviado) abrirInforme(null);
      else if (d.informe) (d.informe.hijos || []).some(function (x, i) { if (x.pedir !== false && !x.enviado) { abrirInformeHijo(i); return true; } });
    }
    // Desde una notificación de registro pendiente
    if (location.hash === '#registrar') {
      history.replaceState(null, '', location.pathname + location.search);
      if ((d.registrosPendientes || []).length) abrirRegistro(d.registrosPendientes[0]);
    }
    var bs = document.getElementById('salir');
    if (bs) bs.addEventListener('click', function () { salir(); });
    var bi = document.getElementById('btn-instalar');
    if (bi) bi.addEventListener('click', function () {
      eventoInstalar.prompt();
      eventoInstalar.userChoice.finally(function () { eventoInstalar = null; render(); });
    });
  }

  // Línea pequeña bajo el nombre del programa: grupo de aseo, o lugar y territorio de la próxima salida
  function detalleBaldosa(p, r) {
    var asignados = [];
    r.secciones.forEach(function (s) { s.filas.forEach(function (f) { f.asignados.forEach(function (a) { asignados.push({ a: a, f: f }); }); }); });
    if (p.id === 'aseo') {
      var g = asignados.filter(function (x) { return x.a.grupo; })[0];
      return g ? g.a.nombre : '';
    }
    if (p.id === 'predicacion') {
      if (/grupo/i.test(r.titulo || '')) return 'Por grupos';
      var det = asignados[0] ? asignados[0].f.detalle || '' : '';
      var terr = /Territorio ([^·]+)/.exec(det);
      return [r.lugar, terr ? 'Terr. ' + terr[1].trim() : ''].filter(Boolean).join(' · ');
    }
    return '';
  }

  function itemResumenHTML(x, hoy) {
    var p = partes(x.fecha);
    var h = '<article class="mia"><div class="mia-fecha"><span class="ds">' + DIAS_CORTOS[diaSemana(x.fecha)] + '</span><span class="dn">' + p.d + '</span>' +
      '<span class="ms">' + MESES_CORTOS[p.m - 1] + '</span></div><div class="mia-cuerpo">' +
      '<div class="mia-prog">' + esc(x.programaNombre) + ' · ' + esc(cuando(x.fecha, hoy)) + (x.hora ? ' · ' + esc(x.hora) : '') + '</div>' +
      (x.de ? '<div class="mia-de">De ' + esc(primerNombre(x.de)) + '</div>' : '') +
      tituloResumen(x) +
      (x.lugar ? lugarResumen(x.lugar, x.ubic) : '');
    if (x.puedeResponder && (x.estado === 'Confirmado' || x.estado === 'Rechazado') && estado.cambiando !== x.clave) {
      h += '<div class="mia-acc">' + (x.estado === 'Confirmado'
        ? '<span class="estado ok">' + svg('check') + ' Confirmado</span>'
        : '<span class="estado rech">' + (x.de ? 'Avisaste que ' + esc(primerNombre(x.de)) + ' no puede' : 'Avisaste que no puedes') + ' · el responsable fue notificado</span>') +
        '<button type="button" class="enlace-boton" data-cambiar="' + esc(x.clave) + '">Cambiar</button></div>';
    } else if (x.puedeResponder) {
      h += '<div class="mia-acc">' +
        '<button type="button" class="btn-resp si' + (x.estado === 'Confirmado' ? ' marcado' : '') + '" data-responder="Confirmado" data-clave="' + esc(x.clave) + '">' + svg('check') + 'Confirmo</button>' +
        '<button type="button" class="btn-resp no' + (x.estado === 'Rechazado' ? ' marcado' : '') + '" data-responder="Rechazado" data-clave="' + esc(x.clave) + '">No puedo</button></div>';
    }
    return h + '</div></article>';
  }

  /** Todas mis asignaciones futuras, por mes, con Confirmo / No puedo. */
  function renderMias() {
    var d = estado.datos, hoy = d.hoy || hoyISO();
    document.title = 'Mis asignaciones · Cong. Los Romeros';
    var lista = d.misAsignaciones || d.resumen || [];
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button>' +
      '<h1>Mis asignaciones</h1></div></div>';
    var porResponder = lista.filter(function (x) { return x.puedeResponder && x.estado === 'Pendiente'; }).length;
    h += '<p class="ayuda-editar">' + (porResponder ? 'Tienes ' + porResponder + (porResponder === 1 ? ' asignación' : ' asignaciones') + ' por confirmar.' : 'Todas tus asignaciones publicadas, de hoy en adelante.') + '</p>';
    if (!lista.length) h += '<p class="vacio">No tienes asignaciones publicadas por ahora.</p>';
    var mes = '';
    lista.forEach(function (x) {
      var m = x.fecha.slice(0, 7);
      if (m !== mes) {
        if (mes) h += '</section>';
        mes = m;
        h += '<section class="resumen mias-mes"><h2 class="mias-t">' + esc(mayuscula(MESES[+m.slice(5, 7) - 1])) + ' ' + m.slice(0, 4) + '</h2>';
      }
      h += itemResumenHTML(x, hoy);
    });
    if (mes) h += '</section>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    app.querySelectorAll('[data-responder]').forEach(function (b) {
      b.addEventListener('click', function () { responder(b.getAttribute('data-clave'), b.getAttribute('data-responder')); });
    });
    app.querySelectorAll('[data-cambiar]').forEach(function (b) {
      b.addEventListener('click', function () { estado.cambiando = b.getAttribute('data-cambiar'); render(); });
    });
  }

  // Título del resumen: la parte del programa cuando el rol es genérico ("Asignado", "Titular"…)
  function tituloResumen(x) {
    var generico = /^(asignado|titular|ayudante)$/i.test(x.rol);
    var corto = /^acomodaci[oó]n · /i.test(x.rol) ? 'Acomodación ' + x.rol.split(' · ')[1]
      : x.rol.indexOf(' · ') >= 0 ? x.rol.split(' · ').pop() : /^micr[oó]fonos$/i.test(x.rol) ? 'Micrófono' : x.rol;
    var principal = x.grupo ? 'Tu grupo (' + x.grupo + '): ' + x.rol : generico && x.parte ? x.parte : corto;
    var secundario = generico ? x.rol : x.parte && norm(x.rol).indexOf(norm(x.parte)) < 0 ? x.parte : '';
    if (x.sala) secundario = (secundario ? secundario + ' · ' : '') + x.sala;
    return '<div class="mia-rol">' + esc(principal) + '</div>' + (secundario ? '<div class="mia-parte">' + esc(secundario) + '</div>' : '');
  }

  function lugarResumen(lugar, ubic) {
    var z = estado.datos.inicio.zoom && estado.datos.inicio.zoom.predicacion;
    if (/zoom/i.test(lugar) && z) return '<a class="lugar lugar-link" target="_blank" rel="noopener" href="' + esc(z) + '">' + svg('video') + '<span>Entrar a Zoom</span></a>';
    if (/tel[eé]fono|cartas/i.test(lugar)) return '<div class="lugar">' + SVG_PIN + '<span>' + esc(lugar) + '</span></div>';
    return '<a class="lugar lugar-link" target="_blank" rel="noopener" href="' + esc(urlLugar(lugar, ubic)) + '">' + SVG_PIN + '<span>' + esc(lugar) + '</span></a>';
  }

  function pastilla(e) {
    return '<span class="estado ' + (CLASE_ESTADO[e] || 'neutro') + '">' + esc(e) + '</span>';
  }

  function enlacesHTML(titulo, lista) {
    if (!lista.length) return '';
    var h = '<section class="bloque"><h2>' + esc(titulo) + '</h2><div class="enlaces">';
    lista.forEach(function (l) {
      h += '<a href="' + esc(l.url) + '" target="_blank" rel="noopener"><span><div class="t">' + esc(l.titulo) + '</div>' +
        (l.descripcion ? '<div class="d">' + esc(l.descripcion) + '</div>' : '') + '</span>' + SVG_CHEVRON + '</a>';
    });
    return h + '</div></section>';
  }

  function instalarHTML() {
    var instalada = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (instalada) return '';
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var h = '<section class="instalar"><strong>Tenla a mano como una app</strong>';
    if (eventoInstalar) {
      h += '<p>Agrega el ícono a la pantalla de inicio de tu teléfono.</p><button class="btn" id="btn-instalar" type="button">Instalar</button>';
    } else if (ios) {
      h += '<p>En Safari toca el botón Compartir y luego «Agregar a inicio».</p>';
    } else {
      h += '<p>En el menú del navegador (⋮) elige «Instalar aplicación» o «Agregar a la pantalla principal».</p>';
    }
    return h + '</section>';
  }

  function responder(clave, respuesta) {
    var d = estado.datos;
    var copias = (d.resumen || []).concat(d.misAsignaciones || []).filter(function (x) { return x.clave === clave; });
    var item = copias[0];
    var antes = item.estado;
    var poner = function (v) { copias.forEach(function (x) { x.estado = v; }); };
    poner(respuesta);
    estado.cambiando = '';
    render();
    api('responder', { clave: clave, respuesta: respuesta }).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      aviso(respuesta === 'Confirmado' ? 'Gracias, quedó confirmado.' : 'Listo. Se avisó al responsable del programa.');
    }).catch(function (e) {
      if (e.message === 'sesion') return;
      poner(antes);
      render();
      aviso(e.message && e.message !== 'red' ? e.message : 'No se pudo guardar. Revisa tu conexión.', true);
    });
  }

  /** Acomodación por aprobar: borrar el programa (pestaña incluida) para volver a generarlo. */
  function eliminarAcomodacion(periodo) {
    if (!window.confirm('¿Eliminar el programa de acomodación «' + periodo + '»?\n\nSe borra su pestaña de la hoja de acomodación y deja de aparecer por aprobar. Después puedes ajustar las condiciones y volver a generarlo.')) return;
    aviso('Eliminando…');
    api('acomodacion', { op: 'eliminar', periodo: periodo }).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      aviso('Programa «' + periodo + '» eliminado. Ya puedes volver a generarlo.');
      cargar();
    }).catch(function (e) { if (e.message !== 'sesion') aviso(e.message || 'No se pudo eliminar.', true); });
  }

  function aprobar(id) {
    if (estado.confirmarAprobar !== id) { estado.confirmarAprobar = id; render(); return; }
    estado.confirmarAprobar = '';
    var p = id.split('|');
    aviso('Aprobando…');
    api('aprobar', { programa: p[0], periodo: p.slice(1).join('|') }).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      aviso('Programa aprobado y publicado.');
      cargar();
    }).catch(function (e) { if (e.message !== 'sesion') aviso(e.message || 'No se pudo aprobar.', true); });
  }

  /* ---------- programa ---------- */
  function renderPrograma(prog) {
    var d = estado.datos, hoy = d.hoy || hoyISO();
    document.title = prog.nombre + ' · Cong. Los Romeros';
    var q = norm(estado.busqueda);

    var dias = [];
    prog.reuniones.forEach(function (r) {
      var ult = dias[dias.length - 1];
      if (ult && ult.fecha === r.fecha) ult.reuniones.push(r);
      else dias.push({ fecha: r.fecha, reuniones: [r] });
    });
    if (q) {
      dias = dias.map(function (x) {
        return { fecha: x.fecha, reuniones: x.reuniones.filter(function (r) { return reunionTiene(r, q); }) };
      }).filter(function (x) { return x.reuniones.length; });
    }
    // Predicación: filtros por horario (mañana/tarde) y por día (entre semana/fin de semana), combinables
    var fp = estado.filtroPred = estado.filtroPred || { hora: '', dia: '' };
    if (prog.id === 'predicacion' && (fp.hora || fp.dia)) {
      dias = dias.map(function (x) {
        return { fecha: x.fecha, reuniones: x.reuniones.filter(function (r) {
          var tarde = (r.hora || '10:30') >= '13:00', finde = [0, 6].indexOf(diaSemana(r.fecha)) >= 0;
          return (!fp.hora || (fp.hora === 'tarde') === tarde) && (!fp.dia || (fp.dia === 'finde') === finde);
        }) };
      }).filter(function (x) { return x.reuniones.length; });
    }
    var anteriores = dias.filter(function (x) { return x.fecha < hoy; });
    var visibles = estado.verAnteriores || q ? dias : dias.filter(function (x) { return x.fecha >= hoy; });
    var proxima = dias.filter(function (x) { return x.fecha >= hoy && x.reuniones.some(function (r) { return !r.borrador; }); })[0];

    var h = '<div class="barra"><div class="barra-top">' +
      '<button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button>' +
      '<h1>' + esc(prog.nombre) + '</h1></div>' +
      '<label class="buscar">' + SVG_LUPA +
      '<input id="buscar" type="search" placeholder="Buscar un nombre" autocomplete="off" value="' + esc(estado.busqueda) + '" aria-label="Buscar un nombre"></label></div>';

    var zoom = d.inicio.zoom && d.inicio.zoom[prog.id];
    if (zoom) h += '<a class="zoom" href="' + esc(zoom) + '" target="_blank" rel="noopener">' + svg('video') + '<span>Conectarse por Zoom</span>' + SVG_CHEVRON + '</a>';
    if (estado.sinConexion) h += '<div class="estado-red">Sin conexión. Estás viendo los últimos datos guardados.</div>';
    if (prog.id === 'predicacion') {
      var chip = function (grupo, valor, texto) {
        var activo = valor ? fp[grupo] === valor : !fp.hora && !fp.dia;
        return '<button type="button" class="filtro' + (activo ? ' activo' : '') + '" data-fpred="' + grupo + '" data-valor="' + valor + '" aria-pressed="' + activo + '">' + texto + '</button>';
      };
      h += '<div class="filtros" role="group" aria-label="Filtrar salidas">' + chip('todas', '', 'Todas') + chip('hora', 'manana', 'Mañana') + chip('hora', 'tarde', 'Tarde') +
        chip('dia', 'semana', 'Entre semana') + chip('dia', 'finde', 'Fin de semana') + '</div>';
    }
    if (d.estados) {
      h += '<p class="leyenda"><span><i class="punto ok"></i> Confirmado</span><span><i class="punto pend"></i> Pendiente</span>' +
        '<span><i class="punto rech"></i> Rechazado</span><span><i class="punto manual"></i> Avisar a mano</span></p>';
    }
    if (prog.editable) h += '<p class="ayuda-editar">Toca un nombre para cambiar el asignado o su estado.</p>';
    else if (prog.confirmable) h += '<p class="ayuda-editar">Toca un nombre para escribirle por WhatsApp o marcar si confirmó (no cambia al asignado).</p>';
    // Acomodación: generar el programa del mes siguiente (cuando entre semana y fin de semana están aprobados)
    if (prog.id === 'acomodacion' && prog.editable) (prog.borradores || []).forEach(function (b) {
      h += '<section class="gen-acom"><div class="gen-t">Por aprobar: ' + esc(b.periodo) + '</div>' +
        '<div class="gen-d">Revísalo abajo. Si te faltó una condición, elimínalo, agrégala y vuelve a generarlo.</div>' +
        '<div class="aprobar-acc"><button type="button" class="btn" data-aprobar-acom="' + esc(b.periodo) + '">Aprobar</button>' +
        '<button type="button" class="btn btn-sec btn-peligro" data-eliminar-acom="' + esc(b.periodo) + '">Eliminar programa</button></div></section>';
    });
    var ga = prog.id === 'acomodacion' && d.generarAcomodacion;
    if (ga) {
      h += '<section class="gen-acom"><div class="gen-t">Programa de ' + esc(ga.nombre) + '</div>' +
        '<div class="gen-d">' + (ga.listo ? 'Las reuniones de entre semana y del fin de semana ya están aprobadas. Se arma solo, sin choques y repartido parejo; luego lo revisas y apruebas.'
          : 'Se podrá generar cuando esté aprobada la ' + esc(ga.faltan.join(' y la ').toLowerCase()) + ' de ' + esc(ga.nombre.split(' ')[0]) + '. Mientras tanto puedes agregar condiciones.') + '</div>' +
        '<button type="button" class="btn' + (ga.listo ? '' : ' btn-sec') + '" id="gen-acom">' + (ga.listo ? 'Generar programa de ' + esc(ga.nombre.split(' ')[0]) : 'Ver y agregar condiciones') + '</button></section>';
    }
    if (anteriores.length && !estado.verAnteriores && !q) {
      h += '<button class="btn btn-sec" type="button" id="anteriores">Ver fechas anteriores (' + anteriores.length + ')</button>';
    }
    if (!visibles.length) {
      h += '<p class="vacio">' + (q ? 'No hay asignaciones para «' + esc(estado.busqueda) + '».' : (fp.hora || fp.dia) && prog.id === 'predicacion' ? 'No hay salidas con ese filtro.' : 'Aún no hay un programa publicado con fechas próximas.') + '</p>';
    }
    var mesActual = '';
    visibles.forEach(function (x) {
      var p = partes(x.fecha);
      var mes = MESES[p.m - 1] + ' ' + p.a;
      if (mes !== mesActual) { h += '<h2 class="mes">' + esc(mes) + '</h2>'; mesActual = mes; }
      var clase = 'dia' + (x.fecha < hoy ? ' pasado' : '') + (proxima && x.fecha === proxima.fecha ? ' proximo' : '');
      h += '<article class="' + clase + '">' +
        '<div class="fecha"><span class="ds">' + DIAS_CORTOS[diaSemana(x.fecha)] + '</span><span class="dn">' + p.d + '</span>' +
        '<span class="ms">' + MESES_CORTOS[p.m - 1] + '</span>' +
        (x.fecha === hoy ? '<span class="tag">Hoy</span>' : proxima && x.fecha === proxima.fecha ? '<span class="tag">Próxima</span>' : '') +
        '</div><div class="reuniones">' + x.reuniones.map(function (r) { return reunionHTML(r, q, prog); }).join('') + '</div></article>';
    });
    app.innerHTML = h;

    document.getElementById('volver').addEventListener('click', function () {
      estado.busqueda = ''; estado.verAnteriores = false;
      if (history.length > 1 && /#p\//.test(location.hash)) history.back(); else location.hash = '';
    });
    var input = document.getElementById('buscar');
    input.addEventListener('input', function () {
      estado.busqueda = input.value;
      var pos = input.selectionStart;
      renderPrograma(prog);
      var nuevo = document.getElementById('buscar');
      nuevo.focus();
      try { nuevo.setSelectionRange(pos, pos); } catch (e) { /* no aplica */ }
    });
    var ant = document.getElementById('anteriores');
    if (ant) ant.addEventListener('click', function () { estado.verAnteriores = true; renderPrograma(prog); });
    app.querySelectorAll('[data-fpred]').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-fpred'), v = b.getAttribute('data-valor');
        if (g === 'todas') estado.filtroPred = { hora: '', dia: '' };
        else estado.filtroPred[g] = estado.filtroPred[g] === v ? '' : v; // tocar de nuevo lo quita
        renderPrograma(prog);
      });
    });
    app.querySelectorAll('[data-editar]').forEach(function (b) {
      b.addEventListener('click', function () { abrirEditor(prog, b.getAttribute('data-editar')); });
    });
    app.querySelectorAll('[data-mover]').forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-mover');
        var r = prog.reuniones.filter(function (x) { return x.fecha === f && !x.borrador; })[0];
        if (r) abrirMover(r);
      });
    });
    app.querySelectorAll('[data-deshacer-mover]').forEach(function (b) {
      b.addEventListener('click', function () { deshacerMover(b.getAttribute('data-deshacer-mover')); });
    });
    app.querySelectorAll('[data-casa]').forEach(function (b) {
      b.addEventListener('click', function () { abrirCasa(b.getAttribute('data-casa'), b.getAttribute('data-familia')); });
    });
    var bg = document.getElementById('gen-acom');
    if (bg) bg.addEventListener('click', function () { abrirGenerarAcomodacion(d.generarAcomodacion); });
    app.querySelectorAll('[data-eliminar-acom]').forEach(function (b) {
      b.addEventListener('click', function () { eliminarAcomodacion(b.getAttribute('data-eliminar-acom')); });
    });
    app.querySelectorAll('[data-aprobar-acom]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!window.confirm('¿Aprobar y publicar el programa de acomodación «' + b.getAttribute('data-aprobar-acom') + '»? Se enviarán las invitaciones.')) return;
        estado.confirmarAprobar = 'acomodacion|' + b.getAttribute('data-aprobar-acom');
        aprobar(estado.confirmarAprobar);
      });
    });
    if (estado.abrirClave) {
      var c = estado.abrirClave;
      estado.abrirClave = '';
      var el = app.querySelector('[data-editar="' + c.replace(/"/g, '') + '"]');
      if (el) el.scrollIntoView({ block: 'center' });
      abrirEditor(prog, c);
    }
  }

  /** Detalle de una fila; en el fin de semana, el título del discurso enlaza a su bosquejo en jw.org. */
  function detalleHTML(f, prog) {
    var url = prog.id === 'finsemana' && /^discurso/i.test(f.texto || '') ? urlBosquejo(f.detalle) : '';
    return url ? '<a class="bosquejo" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(f.detalle) + '</a>' : esc(f.detalle);
  }
  /** "45. Título…" -> enlace al bosquejo n.º 45 (docid 1000000 + número - 1). */
  function urlBosquejo(titulo) {
    var m = /^\s*(?:n[°º.]?\s*)?(\d{1,3})\s*[.\-–:)]/i.exec(String(titulo || ''));
    if (!m || +m[1] < 1 || +m[1] > 250) return '';
    return 'https://www.jw.org/finder?srcid=jwlshare&wtlocale=S&prefer=lang&docid=' + (1000000 + +m[1] - 1);
  }

  function reunionTiene(r, q) {
    return r.secciones.some(function (s) {
      return s.filas.some(function (f) { return f.asignados.some(function (a) { return norm(a.nombre).indexOf(q) >= 0; }); });
    });
  }

  /**
   * Mover una reunión (con todo lo de ese día): entre semana el encargado de la VMC, fin de semana el del fin de semana, el admin ambas.
   * En acomodación y aseo solo aparece si ese día ya no hay VMC/fin de semana (p. ej. se cambió a mano en su hoja): alinea el resto del día.
   */
  function puedeMover(prog, r) {
    var d = estado.datos;
    if (!d || estado.verComo || !r.fecha || r.borrador || r.tipo === 'salida') return false;
    var hoy = hoyISO();
    if (r.fecha < hoy && !(r.movidaDe && r.movidaDe >= hoy)) return false;
    var dia = diaSemana(r.movidaDe || r.fecha), principal = dia === 0 || dia === 6 ? 'finsemana' : 'vmc';
    if (prog.id === 'acomodacion' || prog.id === 'aseo') {
      if (r.movidaDe) return false; // se deshace o cambia desde la reunión principal
      var p = (d.programas || []).filter(function (x) { return x.id === principal; })[0];
      if (!p || p.reuniones.some(function (x) { return x.fecha === r.fecha; })) return false;
    } else if (prog.id !== principal) return false;
    var u = d.usuario || {};
    return u.rol === 'admin' || (u.editables || []).indexOf(principal) >= 0;
  }

  function abrirMover(r) {
    var original = r.movidaDe || r.fecha;
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="mv-t">' +
      '<div class="editor-cab"><div id="mv-t" class="editor-t">Mover reunión</div>' +
      '<div class="editor-d">' + esc(r.titulo || 'Reunión') + ' del ' + esc(fechaLarga(original)) + (r.movidaDe ? ' (hoy movida al ' + esc(fechaLarga(r.fecha)) + ')' : '') + '</div></div>' +
      '<label for="mv-fecha">Nueva fecha</label><input id="mv-fecha" type="date" required min="' + hoyISO() + '" value="' + esc(r.movidaDe ? r.fecha : '') + '">' +
      '<label for="mv-hora">Hora (opcional)</label><input id="mv-hora" type="time">' +
      '<p class="editor-nota">Vacío = la hora de siempre para ese día.</p>' +
      '<label for="mv-nota">Motivo (opcional)</label><input id="mv-nota" maxlength="120" placeholder="Por ejemplo: visita del superintendente de circuito">' +
      '<label class="rg-check"><input type="checkbox" id="mv-avisar" checked> Avisar a toda la congregación (aviso en el inicio hasta ese día)</label>' +
      '<p class="editor-nota">También se mueven la acomodación/audio y video y el aseo de ese día. Los asignados recibirán una invitación nueva y deberán confirmar otra vez. Las hojas de los responsables no cambian.</p>' +
      '<p class="editor-msg" id="mv-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="mv-cancelar">Cancelar</button><button type="submit" class="btn" id="mv-guardar">Mover</button></div></form>';
    document.body.appendChild(cont);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('mv-cancelar').addEventListener('click', cerrar);
    var msg = document.getElementById('mv-msg');
    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var nueva = document.getElementById('mv-fecha').value;
      if (!nueva) { msg.textContent = 'Elige la nueva fecha.'; return; }
      if (nueva === original) { msg.textContent = 'Es la misma fecha de la reunión.'; return; }
      document.getElementById('mv-guardar').disabled = true;
      msg.textContent = 'Moviendo la reunión… (puede tardar un minuto)';
      api('mover', { op: 'mover', fecha: original, nueva: nueva, hora: document.getElementById('mv-hora').value, nota: document.getElementById('mv-nota').value.trim(), avisar: document.getElementById('mv-avisar').checked }).then(function (res) {
        if (!res.ok) throw new Error(res.error);
        cerrar();
        aviso(res.mensaje || 'Reunión movida.');
        cargar();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo mover. Revisa tu conexión.';
        document.getElementById('mv-guardar').disabled = false;
      });
    });
  }

  function deshacerMover(original) {
    if (!window.confirm('¿Volver la reunión a su fecha original, el ' + fechaLarga(original) + '? Los asignados recibirán una invitación nueva.')) return;
    aviso('Volviendo la reunión a su fecha…');
    api('mover', { op: 'deshacer', fecha: original }).then(function (res) {
      if (!res.ok) throw new Error(res.error);
      aviso(res.mensaje || 'Listo.');
      cargar();
    }).catch(function (err) {
      if (err.message === 'sesion') return;
      aviso(err.message && err.message !== 'red' ? err.message : 'No se pudo deshacer. Revisa tu conexión.', true);
    });
  }

  function reunionHTML(r, q, prog) {
    var h = '<div class="reunion"><div class="reunion-cab"><span class="t">' + esc(r.titulo || '') + '</span>' +
      (r.hora ? '<span class="h">' + esc(r.hora) + ' h</span>' : '') +
      (r.borrador ? '<span class="estado neutro">Borrador · ' + esc(r.periodo) + '</span>' : '') + '</div>';
    if (r.lugar) {
      var esDireccion = !/zoom|tel[eé]fono|cartas/i.test(r.lugar);
      var zoomPred = /zoom/i.test(r.lugar) && estado.datos.inicio.zoom && estado.datos.inicio.zoom.predicacion;
      if (zoomPred) h += '<a class="lugar lugar-link" target="_blank" rel="noopener" href="' + esc(zoomPred) + '">' + svg('video') + '<span>' + esc(r.lugar) + ' · Entrar</span></a>';
      else h += esDireccion
        ? '<a class="lugar lugar-link" target="_blank" rel="noopener" href="' + esc(urlLugar(r.lugar, r.ubic)) + '">' + SVG_PIN + '<span>' + esc(r.lugar) + '</span></a>'
        : '<div class="lugar">' + SVG_PIN + '<span>' + esc(r.lugar) + '</span></div>';
      // Solo el admin: corregir dónde queda la casa en el mapa y quiénes viven ahí
      if (esDireccion && !zoomPred && prog.id === 'predicacion' && estado.datos.usuario.rol === 'admin') {
        var fam = '';
        r.secciones.forEach(function (s) { s.filas.forEach(function (f) { var m = /^Familia ([^·]+)/.exec(f.detalle || ''); if (m && !fam) fam = m[1].trim(); }); });
        h += '<button type="button" class="lugar-editar" data-casa="' + esc(r.lugar) + '" data-familia="' + esc(fam) + '">' + SVG_PIN + 'Corregir mapa' + (r.ubic ? '' : ' · sin ubicar') + '</button>';
      }
    }
    if (r.nota) h += '<div class="nota">' + esc(r.nota) + '</div>';
    if (puedeMover(prog, r)) {
      h += '<button type="button" class="lugar-editar" data-mover="' + esc(r.fecha) + '">' + svg('calendario') + 'Mover reunión</button>';
      if (r.movidaDe) h += '<button type="button" class="lugar-editar" data-deshacer-mover="' + esc(r.movidaDe) + '">Deshacer cambio de fecha</button>';
    }
    var docsP = estado.datos.documentos || {};
    if (prog.id === 'predicacion' && (docsP.noPasar || docsP.mapa)) {
      var terrs = [];
      r.secciones.forEach(function (s) { s.filas.forEach(function (f) {
        var m = /Territorio ([^·]+)/.exec(f.detalle || '');
        if (m) terrs = terrs.concat((m[1].match(/\d+/g) || []));
      }); });
      terrs.forEach(function (t) { h += '<a class="nopasar-link" href="#t/' + esc(t) + '">' + svg('mapa') + 'Territorio ' + esc(t) + (docsP.noPasar ? ' y No pasar' : '') + '</a>'; });
    }
    r.secciones.forEach(function (s) {
      var color = COLOR_SECCION[norm(s.titulo)];
      h += '<div class="seccion"' + (color ? ' style="--sec:' + color + '"' : '') + '>';
      if (s.titulo) h += '<div class="seccion-t">' + esc(s.titulo) + '</div>';
      s.filas.forEach(function (f) {
        var soloNombres = !f.texto && !f.detalle;
        h += '<div class="fila' + (soloNombres ? ' solo-nombres' : '') + '">';
        if (!soloNombres) {
          h += '<div class="izq">' + (f.texto ? '<div class="txt">' + esc(f.texto) + '</div>' : '') +
            (f.detalle ? '<div class="det">' + detalleHTML(f, prog) + '</div>' : '') + '</div>';
        }
        h += nombresHTML(f, q, prog) + '</div>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }

  function nombresHTML(f, q, prog) {
    if (!f.asignados.length) return '<div class="nombres"><span class="sin-nombre">—</span></div>';
    var conSala = f.asignados.some(function (a) { return a.sala === 'Sala auxiliar'; });
    if (!conSala) return '<div class="nombres">' + f.asignados.map(function (a) { return personaHTML(a, q, prog); }).join('') + '</div>';
    var grupo = function (aux) {
      var lista = f.asignados.filter(function (a) { return (a.sala === 'Sala auxiliar') === aux; });
      if (!lista.length) return '';
      return '<div class="sala' + (aux ? ' aux' : '') + '"><span class="sala-t">' + (aux ? 'Sala auxiliar' : 'Sala principal') + '</span>' +
        '<div class="nombres">' + lista.map(function (a) { return personaHTML(a, q, prog); }).join('') + '</div></div>';
    };
    return '<div class="salas">' + grupo(false) + grupo(true) + '</div>';
  }

  function personaHTML(a, q, prog) {
    var d = estado.datos, yo = d.usuario && d.usuario.nombre;
    var extra = [];
    if (a.rol === 'Ayudante') extra.push('ayudante');
    var clase = 'persona' + ((q && norm(a.nombre).indexOf(q) >= 0) || (yo && norm(a.nombre) === norm(yo)) ? ' resaltado' : '');
    var est = d.estados && a.clave ? d.estados[a.clave] : '';
    var choque = prog.editable && a.clave ? choqueDe(a.clave) : null;
    if (choque) clase += ' con-choque';
    var contenido = (choque ? '<span class="aviso-choque" title="' + esc('También tiene ' + choque) + '">!</span>' : '') +
      esc(a.nombre) + (extra.length ? '<small>' + esc(extra.join(' · ')) + '</small>' : '') +
      (est && est !== 'Sin confirmación' && est !== 'Borrador' ? ' <i class="punto ' + (CLASE_ESTADO[est] || 'neutro') + '" title="' + esc(est) + '"></i>' : '');
    var enc = a.sub ? '<span class="encargados">' + esc(a.sub) + '</span>' : '';
    if ((prog.editable || prog.confirmable) && a.clave) {
      return '<span class="persona-bloque"><button type="button" class="' + clase + ' editable" data-editar="' + esc(a.clave) + '">' + contenido + '</button>' + enc + '</span>';
    }
    return '<span class="persona-bloque"><span class="' + clase + '">' + contenido + '</span>' + enc + '</span>';
  }

  /** Si la asignación está en un choque, describe la otra: "Video (Acomodación, 19:30)". */
  function choqueDe(clave) {
    var c = (estado.datos.choques || []).filter(function (c) { return c.items.some(function (x) { return x.clave === clave; }); })[0];
    if (!c) return null;
    return c.items.filter(function (x) { return x.clave !== clave; }).map(function (x) { return x.asignacion + ' (' + x.programaNombre + ')'; }).join(' y ');
  }

  function haceCuanto(iso, hoy) {
    if (!iso) return 'aún no la ha hecho';
    var dias = Math.round((Date.UTC(partes(hoy).a, partes(hoy).m - 1, partes(hoy).d) - Date.UTC(partes(iso).a, partes(iso).m - 1, partes(iso).d)) / 86400000);
    if (dias < 0) return 'la tiene el ' + fechaCorta(iso);
    if (dias < 7) return 'la hizo hace ' + dias + (dias === 1 ? ' día' : ' días');
    var sem = Math.round(dias / 7);
    return 'la hizo hace ' + sem + (sem === 1 ? ' semana' : ' semanas');
  }

  /* ---------- edición (con privilegios) ---------- */
  function buscarAsignado(prog, clave) {
    var out = null;
    prog.reuniones.forEach(function (r) {
      r.secciones.forEach(function (s) { s.filas.forEach(function (f) { f.asignados.forEach(function (a) {
        if (a.clave === clave) out = { r: r, f: f, a: a };
      }); }); });
    });
    return out;
  }

  function abrirEditor(prog, clave) {
    var x = buscarAsignado(prog, clave);
    if (!x) return;
    var d = estado.datos, est = (d.estados || {})[clave] || '';
    var soloEstado = !prog.editable; // "Pueden confirmar": cambia el estado, no al asignado
    var opciones = ESTADOS_EDITABLES.map(function (e) { return '<option' + (e === est ? ' selected' : '') + '>' + esc(e) + '</option>'; }).join('');
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="ed-t">' +
      '<div class="editor-cab"><div id="ed-t" class="editor-t">' + esc(x.f.texto || x.a.rol) + '</div>' +
      '<div class="editor-d">' + esc(fechaLarga(x.r.fecha)) + (x.r.hora ? ' · ' + esc(x.r.hora) : '') + ' · ' + esc(x.a.rol) + '</div></div>' +
      (soloEstado ? '<label>Asignado</label><div class="dt-fijo ed-fijo">' + esc(x.a.nombre) + '</div>'
      : x.a.grupo && (d.grupos || []).length
        // Aseo y hospitalidad: se elige el grupo
        ? '<label for="ed-nombre">Grupo asignado</label><select id="ed-nombre">' + d.grupos.map(function (g) {
          return '<option value="Grupo ' + g + '"' + (+g === +x.a.grupo ? ' selected' : '') + '>Grupo ' + g + '</option>';
        }).join('') + '</select>'
        : '<label for="ed-nombre">Asignado</label>' +
          '<input id="ed-nombre" list="ed-personas" value="' + esc(x.a.nombre) + '" autocomplete="off">' +
          '<datalist id="ed-personas">' + (d.personas || []).map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>') +
      (choqueDe(clave) ? '<p class="editor-choque">⚠ ' + esc(primerNombre(x.a.nombre)) + ' también tiene ' + esc(choqueDe(clave)) + ' a esa hora.</p>' : '') +
      (x.a.grupo || soloEstado ? '' : '<div class="sugerencias" id="ed-sug"><span class="sug-t">Buscando a quién sugerir…</span></div>') +
      (est && est !== 'Borrador' ? '<label for="ed-estado">Estado</label><select id="ed-estado">' + opciones + '</select>' : '') +
      ((d.telefonos || {})[x.a.nombre] ? '<a class="btn wa" target="_blank" rel="noopener" href="' + esc(whatsappURL(d.telefonos[x.a.nombre],
        mensajeAsignacion(x.a.nombre, x.f.texto && !/^(asignado|titular|ayudante)$/i.test(x.a.rol) ? x.a.rol : (x.f.texto || x.a.rol).replace(/^\d+\.\s*/, '').replace(/\s*\(\d+ ?mins?\.?\)/i, ''), x.r.fecha, x.r.hora, prog.nombre))) + '">' + svg('chat') + 'Escribir por WhatsApp a ' + esc(primerNombre(x.a.nombre)) + '</a>' : '') +
      '<p class="editor-nota">' + (soloEstado ? 'Puedes marcar el estado (por ejemplo, Confirmado). Para cambiar al asignado, avisa al responsable del programa.'
        : 'Si cambias ' + (x.a.grupo ? 'el grupo' : 'el nombre') + ', también se cambia en la hoja oficial del programa y la asignación vuelve a quedar pendiente.') + '</p>' +
      '<p class="editor-msg" id="ed-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="ed-cancelar">Cancelar</button><button type="submit" class="btn" id="ed-guardar">Guardar</button></div>' +
      '</form>';
    document.body.appendChild(cont);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('ed-cancelar').addEventListener('click', cerrar);
    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = soloEstado ? x.a.nombre : document.getElementById('ed-nombre').value.trim();
      var sel = document.getElementById('ed-estado');
      var nuevoEstado = sel ? sel.value : est;
      var msg = document.getElementById('ed-msg');
      var pedido;
      if (nombre && nombre !== x.a.nombre) pedido = api('asignar', { clave: clave, nombre: nombre });
      else if (nuevoEstado !== est) pedido = api('estado', { clave: clave, estado: nuevoEstado });
      else { cerrar(); return; }
      document.getElementById('ed-guardar').disabled = true;
      msg.textContent = 'Guardando…';
      pedido.then(function (r) {
        if (!r.ok) throw new Error(r.error);
        cerrar();
        aviso(r.aviso || 'Cambio guardado.', !!r.aviso);
        cargar();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo guardar. Revisa tu conexión.';
        document.getElementById('ed-guardar').disabled = false;
      });
    });
    if (!x.a.grupo && !soloEstado) {
      var cajaSug = document.getElementById('ed-sug');
      api('sugerencias', { clave: clave }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        if (!r.sugerencias.length) { cajaSug.innerHTML = '<span class="sug-t">Sin sugerencias: nadie más ha tenido esta asignación todavía, o todos tienen algo a esa hora.</span>'; return; }
        var hoy = d.hoy || hoyISO();
        cajaSug.innerHTML = '<span class="sug-t">Sugerencias (lleva más tiempo sin ' + esc(r.tipo ? r.tipo.toLowerCase() : 'esta asignación') + ')</span>' +
          r.sugerencias.map(function (sg) {
            return '<button type="button" class="sug" data-sug="' + esc(sg.nombre) + '"><span class="sug-n">' + esc(sg.nombre) + '</span>' +
              '<span class="sug-d">' + esc(haceCuanto(sg.ultima, hoy)) + (sg.proxima ? ' · próxima: ' + esc(fechaCorta(sg.proxima)) : '') + '</span></button>';
          }).join('');
        cajaSug.querySelectorAll('[data-sug]').forEach(function (b) {
          b.addEventListener('click', function () {
            document.getElementById('ed-nombre').value = b.getAttribute('data-sug');
            cajaSug.querySelectorAll('.sug').forEach(function (o) { o.classList.toggle('elegida', o === b); });
          });
        });
      }).catch(function (e) { if (cajaSug) cajaSug.innerHTML = e.message === 'sesion' ? '' : '<span class="sug-t">No se pudieron cargar sugerencias.</span>'; });
    }
    var foco = document.getElementById('ed-nombre') || document.getElementById('ed-estado');
    if (foco) foco.focus();
  }

  /* ---------- casa de predicación (admin): dirección para el mapa y dueños de casa ---------- */
  function claveCasa(l) { return norm(l).replace(/\s+/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function abrirCasa(lugar, familia) {
    var d = estado.datos;
    var c = (d.casas || []).filter(function (x) { return claveCasa(x.lugar) === claveCasa(lugar); })[0] ||
      { lugar: lugar, familia: familia, duenos: [], direccion: '', texto: '', lat: null, lng: null };
    var duenos = c.duenos.slice();
    var automatico = c.texto && !c.direccion ? c.texto : direccionMaps(lugar);
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="cs-t">' +
      '<div class="editor-cab"><div id="cs-t" class="editor-t">Ubicación en el mapa</div>' +
      '<div class="editor-d">' + esc(lugar) + (c.familia || familia ? ' · Familia ' + esc(c.familia || familia) : '') + '</div></div>' +
      '<label for="cs-dir">Dirección para el mapa</label>' +
      '<input id="cs-dir" autocomplete="off" value="' + esc(c.direccion) + '" placeholder="' + esc(automatico.replace(/, Chile$/, '')) + '">' +
      '<p class="editor-nota">Solo calle, número y comuna (sin depto. ni block). Vacío = se usa la dirección del programa. Sirve para todas las salidas desde esta casa.</p>' +
      '<div id="cs-mapa" class="dt-mapa cs-mapa" aria-label="Mapa con la ubicación de la casa"></div>' +
      '<p class="editor-nota" id="cs-nota">Cargando el mapa…</p>' +
      '<a class="cs-probar" id="cs-probar" target="_blank" rel="noopener" href="' + esc(urlLugar(lugar, c.lat != null ? c.lat + ',' + c.lng : '')) + '">' + SVG_PIN + 'Probar en Google Maps</a>' +
      '<label for="cs-nuevo">Dueños de casa</label><div class="cs-duenos" id="cs-duenos"></div>' +
      '<div class="cs-agregar"><input id="cs-nuevo" list="cs-personas" autocomplete="off" placeholder="Agregar a alguien que vive ahí">' +
      '<button type="button" class="btn btn-sec" id="cs-mas">Agregar</button></div>' +
      '<datalist id="cs-personas">' + (d.personas || []).map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>' +
      '<p class="editor-nota">Los dueños de casa ven la salida en sus asignaciones y reciben un aviso 7 días antes y el día anterior.</p>' +
      '<p class="editor-msg" id="cs-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="cs-cancelar">Cancelar</button><button type="submit" class="btn" id="cs-guardar">Guardar</button></div></form>';
    document.body.appendChild(cont);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('cs-cancelar').addEventListener('click', cerrar);
    var msg = document.getElementById('cs-msg');
    var pintarDuenos = function () {
      document.getElementById('cs-duenos').innerHTML = duenos.length ? duenos.map(function (n, i) {
        return '<span class="cs-dueno">' + esc(n) + '<button type="button" data-quitar-dueno="' + i + '" aria-label="Quitar a ' + esc(n) + '">✕</button></span>';
      }).join('') : '<span class="sug-t">Nadie todavía: no se avisará a nadie de esta casa.</span>';
      cont.querySelectorAll('[data-quitar-dueno]').forEach(function (b) {
        b.addEventListener('click', function () { duenos.splice(+b.getAttribute('data-quitar-dueno'), 1); pintarDuenos(); });
      });
    };
    pintarDuenos();
    var agregar = function () {
      var n = document.getElementById('cs-nuevo').value.trim();
      if (!n) return;
      if ((d.personas || []).length && d.personas.indexOf(n) < 0) { msg.textContent = 'Elige el nombre de la lista.'; return; }
      if (duenos.indexOf(n) < 0) duenos.push(n);
      document.getElementById('cs-nuevo').value = '';
      msg.textContent = '';
      pintarDuenos();
    };
    document.getElementById('cs-mas').addEventListener('click', agregar);
    document.getElementById('cs-nuevo').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); agregar(); } });

    // Mapa con pin que se puede mover (OpenStreetMap)
    var pin = { marker: null, movido: false };
    var nota = function (t) { var el = document.getElementById('cs-nota'); if (el) el.textContent = t; };
    var probar = function (ll) { document.getElementById('cs-probar').href = mapsURL(ll.lat.toFixed(6) + ',' + ll.lng.toFixed(6)); };
    cargarLeaflet().then(function () {
      var caja = document.getElementById('cs-mapa');
      if (!caja) return;
      var mapa = L.map(caja).setView([-32.93, -71.52], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(mapa);
      var poner = function (lat, lng, zoom) {
        if (!pin.marker) {
          pin.marker = L.marker([lat, lng], { draggable: true, autoPan: true }).addTo(mapa);
          pin.marker.on('dragend', function () { pin.movido = true; probar(pin.marker.getLatLng()); nota('Listo: se guardará esta ubicación exacta.'); });
        } else pin.marker.setLatLng([lat, lng]);
        mapa.setView([lat, lng], zoom || 17);
        probar({ lat: lat, lng: lng });
      };
      mapa.on('click', function (e) { poner(e.latlng.lat, e.latlng.lng, mapa.getZoom()); pin.movido = true; nota('Listo: se guardará esta ubicación exacta.'); });
      var buscar = function (texto, primera) {
        nota('Buscando la dirección…');
        api('geocodificar', { texto: texto }).then(function (g) {
          if (!g.ok) throw new Error(g.error);
          if (!g.encontrada) { nota('Google no encuentra esa dirección. Toca el mapa o arrastra el pin hasta la casa.'); return; }
          poner(g.lat, g.lng);
          pin.movido = false;
          nota(g.exacta ? 'Así la encuentra Google. Si el pin no está en la casa, arrástralo.' : 'Google encontró la calle, pero quizás no el número: arrastra el pin hasta la casa.');
        }).catch(function () { nota(primera ? 'Toca el mapa para marcar la casa.' : 'No se pudo buscar la dirección.'); });
      };
      if (c.lat != null) { poner(c.lat, c.lng); nota(c.confirmada ? 'Esta es la ubicación marcada. Arrastra el pin si hay que corregirla.' : 'Así la ubica Google hoy. Si no está en la casa, arrastra el pin o corrige la dirección.'); }
      else buscar(c.direccion || lugar, true);
      document.getElementById('cs-dir').addEventListener('change', function (e) { buscar(e.target.value.trim() || lugar, false); });
      setTimeout(function () { mapa.invalidateSize(); }, 200);
    }).catch(function () { nota('No se pudo cargar el mapa. Puedes guardar la dirección igual.'); });

    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var pendiente = document.getElementById('cs-nuevo').value.trim();
      if (pendiente) { agregar(); if (msg.textContent) return; }
      var datos = { lugar: lugar, familia: c.familia || familia || '', direccion: document.getElementById('cs-dir').value.trim(), duenos: duenos };
      if (pin.movido && pin.marker) { var ll = pin.marker.getLatLng(); datos.ubicacion = { lat: ll.lat, lng: ll.lng }; }
      document.getElementById('cs-guardar').disabled = true;
      msg.textContent = 'Guardando…';
      api('guardarCasa', datos).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        d.casas = (d.casas || []).filter(function (x) { return claveCasa(x.lugar) !== claveCasa(lugar); }).concat([r.casa]);
        cerrar();
        aviso(r.casa.lat != null ? 'Guardado. El enlace al mapa ya lleva a la casa.' : 'Guardado, pero Google no encontró la dirección: marca la casa en el mapa.', r.casa.lat == null);
        cargar();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo guardar. Revisa tu conexión.';
        document.getElementById('cs-guardar').disabled = false;
      });
    });
  }

  /* ---------- generar el programa de acomodación del mes ---------- */
  var AYUDA_CONDICION = {
    'No asignar en': 'Acomodación, Micrófonos, Plataforma, Audio o Video', 'Solo asignar en': 'Acomodación, Micrófonos, Plataforma, Audio o Video',
    'Máximo al mes': 'Un número, por ejemplo 1', 'No disponible': 'Fechas, por ejemplo 10 al 20 de diciembre'
  };
  function abrirGenerarAcomodacion(ga) {
    var mesN = ga.nombre.split(' ')[0];
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML = '<div class="editor" role="dialog" aria-modal="true" aria-labelledby="ga-t"><div class="editor-cab">' +
      '<div id="ga-t" class="editor-t">Generar acomodación · ' + esc(ga.nombre) + '</div>' +
      '<div class="editor-d">Usa la lista de quiénes pueden participar de la hoja de acomodación: no asigna a quien tiene parte en la reunión de ese día, reparte parejo y respeta las condiciones.</div></div>' +
      '<div class="ga-cuerpo" id="ga-cuerpo"><p class="sug-t">Cargando…</p></div></div>';
    document.body.appendChild(cont);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    var cuerpo = document.getElementById('ga-cuerpo');
    var error = function (e) {
      if (e.message === 'sesion') { cerrar(); return; }
      var m = document.getElementById('ga-msg');
      var t = e.message && e.message !== 'red' ? e.message : 'No se pudo conectar. Revisa tu conexión.';
      if (m) m.textContent = t; else cuerpo.innerHTML = '<p class="editor-msg">' + esc(t) + '</p><div class="editor-acc"><button type="button" class="btn btn-sec" id="ga-cerrar">Cerrar</button></div>';
      var b = document.getElementById('ga-cerrar'); if (b) b.addEventListener('click', cerrar);
      cuerpo.querySelectorAll('button').forEach(function (x) { x.disabled = false; });
    };
    var pedir = function (datos) {
      return api('acomodacion', Object.assign({ mes: ga.mes }, datos)).then(function (r) { if (!r.ok) throw new Error(r.error); return r; });
    };
    var pintar = function (r, abierta) {
      var h = '<label>Reuniones de ' + esc(mesN) + '</label><div class="ga-reus">' + (r.reuniones.map(function (x) {
        return '<span class="ga-reu' + (x.especial ? ' esp' : '') + '">' + esc(fechaCorta(x.fecha)) + (x.especial ? ' · ' + esc(x.especial.toLowerCase()) : '') + '</span>';
      }).join('') || '<span class="sug-t">Aparecerán cuando estén aprobados los programas de ' + esc(mesN) + '.</span>') + '</div>';
      h += '<label>Condiciones</label>' + (r.condiciones.length ? '<div class="ga-conds">' + r.condiciones.map(function (c, i) {
        return '<div class="ga-cond"><span><strong>' + esc(c.nombre) + '</strong> · ' + esc(c.condicion) + (c.detalle ? ': ' + esc(c.detalle) : '') + '</span>' +
          '<button type="button" class="ga-quitar" data-quitar="' + i + '" aria-label="Quitar condición de ' + esc(c.nombre) + '">✕</button></div>';
      }).join('') + '</div>' : '<p class="sug-t">Sin condiciones. Por ejemplo: Patricio Quiroz · Solo fin de semana.</p>');
      h += '<details class="ga-nueva"' + (abierta ? ' open' : '') + '><summary>Agregar condición</summary>' +
        '<label for="ga-nombre">Hermano</label><input id="ga-nombre" list="ga-lista" autocomplete="off" placeholder="Nombre">' +
        '<datalist id="ga-lista">' + r.habilitados.map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>' +
        '<label for="ga-cond">Condición</label><select id="ga-cond">' + r.tipos.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') + '</select>' +
        '<div id="ga-det-c" hidden><label for="ga-det">Detalle</label><input id="ga-det" autocomplete="off"></div>' +
        '<button type="button" class="btn btn-sec" id="ga-agregar">Agregar condición</button></details>';
      h += '<p class="editor-nota"><a href="guia-responsables.html#condiciones" target="_blank" rel="noopener">¿Qué significa cada condición?</a> Quedan en la pestaña «Condiciones» de la hoja de acomodación (<a href="' + esc(r.url) + '" target="_blank" rel="noopener">abrir</a>) y se usan todos los meses.</p>' +
        (ga.listo ? '' : '<p class="editor-choque">Podrás generar el programa cuando esté aprobada la ' + esc(ga.faltan.join(' y la ').toLowerCase()) + ' de ' + esc(mesN) + '. Las condiciones ya se pueden agregar.</p>') +
        '<p class="editor-msg" id="ga-msg" role="status"></p>' +
        '<div class="editor-acc"><button type="button" class="btn btn-sec" id="ga-cerrar">' + (ga.listo ? 'Cancelar' : 'Cerrar') + '</button>' +
        (ga.listo ? '<button type="button" class="btn" id="ga-generar">Generar programa</button>' : '') + '</div>';
      cuerpo.innerHTML = h;
      document.getElementById('ga-cerrar').addEventListener('click', cerrar);
      var sel = document.getElementById('ga-cond');
      var ayuda = function () {
        var a = AYUDA_CONDICION[sel.value];
        document.getElementById('ga-det-c').hidden = !a;
        document.getElementById('ga-det').placeholder = a || '';
      };
      sel.addEventListener('change', ayuda);
      ayuda();
      document.getElementById('ga-agregar').addEventListener('click', function (e) {
        var nombre = document.getElementById('ga-nombre').value.trim();
        if (!nombre) { document.getElementById('ga-msg').textContent = 'Escribe el nombre del hermano.'; return; }
        e.target.disabled = true;
        pedir({ op: 'agregarCondicion', nombre: nombre, condicion: sel.value, detalle: AYUDA_CONDICION[sel.value] ? document.getElementById('ga-det').value.trim() : '' })
          .then(function (r2) { pintar(r2, false); aviso('Condición agregada.'); }).catch(error);
      });
      cuerpo.querySelectorAll('[data-quitar]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = r.condiciones[+b.getAttribute('data-quitar')];
          b.disabled = true;
          pedir({ op: 'quitarCondicion', fila: c.fila, nombre: c.nombre, condicion: c.condicion }).then(function (r2) { pintar(r2, false); }).catch(error);
        });
      });
      if (ga.listo) document.getElementById('ga-generar').addEventListener('click', function (e) {
        e.target.disabled = true;
        document.getElementById('ga-msg').textContent = 'Generando… puede tardar hasta un minuto.';
        pedir({ op: 'generar' }).then(resultado).catch(error);
      });
    };
    var resultado = function (r) {
      var h = '<p>Listo: se creó la pestaña <strong>«' + esc(r.pestana) + '»</strong> en la hoja de acomodación, con ' + r.reuniones + ' reuniones. ' +
        'Quedó como <strong>borrador</strong>: revísalo en la app (puedes cambiar nombres tocándolos) y apruébalo para enviar las invitaciones.</p>';
      if (r.vacios.length) h += '<p class="editor-choque">⚠ No hubo a quién asignar en: ' + esc(r.vacios.map(function (v) { return fechaCorta(v.fecha) + ' ' + v.rol; }).join(', ')) + '. Complétalo en la hoja o en la app.</p>';
      if (r.sinReconocer.length) h += '<p class="editor-choque">Estos nombres de la lista no están en el directorio (se escribieron tal cual): ' + esc(r.sinReconocer.join(', ')) + '.</p>';
      h += '<details class="ga-nueva"><summary>Asignaciones por hermano</summary><div class="ga-conteo">' + r.conteo.map(function (c) {
        return '<span>' + esc(c.nombre) + '</span><b>' + c.n + '</b>';
      }).join('') + '</div></details>' +
        '<div class="editor-acc"><a class="btn btn-sec" href="' + esc(r.url) + '" target="_blank" rel="noopener">Abrir la hoja</a><button type="button" class="btn" id="ga-ok">Ver borrador</button></div>';
      cuerpo.innerHTML = h;
      document.getElementById('ga-ok').addEventListener('click', function () { cerrar(); cargar(); });
    };
    pedir({ op: 'estado' }).then(function (r) { pintar(r, false); }).catch(error);
  }

  /* ---------- registro de predicación (capitanes) ---------- */
  /** Campos del registro. terrFijo: el territorio ya está decidido (vista del territorio). conMapa: muestra el mapa del territorio elegido. */
  function camposRegistroHTML(terrs, terr, fecha, terrFijo, conMapa) {
    return '<div class="rg-fila' + (terrFijo ? ' una' : '') + '"><div><label for="rg-fecha">Fecha</label><input id="rg-fecha" type="date" value="' + esc(fecha) + '" max="' + hoyISO() + '" required></div>' +
      (terrFijo ? '<input type="hidden" id="rg-terr" value="' + esc(terr) + '">'
        : '<div><label for="rg-terr">Territorio</label><select id="rg-terr">' + terrs.map(function (t) { return '<option' + (t === terr ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></div>') + '</div>' +
      (conMapa ? '<div class="rg-mapa"><p class="mensaje mapa-msg" id="rg-mapa-msg"></p><div id="rg-mapa"></div></div>' : '') +
      '<label>Manzanas trabajadas</label><div class="manzanas" id="rg-mz"></div>' +
      '<label class="rg-check"><input type="checkbox" id="rg-no"> No se predicó</label>' +
      '<label for="rg-notas">Notas</label><textarea id="rg-notas" rows="3" placeholder="Opcional"></textarea>' +
      '<p class="editor-msg" id="rg-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="rg-cancelar">Cancelar</button><button type="submit" class="btn" id="rg-guardar">Guardar</button></div>';
  }

  /** Conecta el formulario: manzanas (y mapa) del territorio elegido, y guardar. */
  function enlazarRegistro(form, conMapa, alCancelar, alGuardar) {
    var mz = (estado.datos.territorios && estado.datos.territorios.manzanas) || {};
    var mapaDe = '';
    var pintar = function () {
      var t = document.getElementById('rg-terr').value;
      document.getElementById('rg-mz').innerHTML = (mz[t] || []).map(function (m) {
        return '<label class="mz"><input type="checkbox" value="' + esc(m) + '"><span>' + esc(m) + '</span></label>';
      }).join('') || '<span class="sin-nombre">Sin manzanas registradas</span>';
      if (conMapa && t !== mapaDe) {
        mapaDe = t;
        mostrarMapaTerritorio(t, document.getElementById('rg-mapa'), document.getElementById('rg-mapa-msg'),
          function () { return mapaDe === t && document.body.contains(form); });
      }
    };
    pintar();
    document.getElementById('rg-terr').addEventListener('change', pintar);
    document.getElementById('rg-no').addEventListener('change', function (e) { document.getElementById('rg-mz').classList.toggle('apagado', e.target.checked); });
    document.getElementById('rg-cancelar').addEventListener('click', alCancelar);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('rg-msg');
      var datos = {
        fecha: document.getElementById('rg-fecha').value,
        territorio: document.getElementById('rg-terr').value,
        manzanas: Array.prototype.map.call(form.querySelectorAll('#rg-mz input:checked'), function (i) { return i.value; }),
        noSePredico: document.getElementById('rg-no').checked,
        notas: document.getElementById('rg-notas').value
      };
      if (!datos.noSePredico && !datos.manzanas.length) { msg.textContent = 'Marca las manzanas trabajadas, o indica que no se predicó.'; return; }
      document.getElementById('rg-guardar').disabled = true;
      msg.textContent = 'Guardando…';
      api('registrar', datos).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        aviso('Registro guardado. ¡Gracias!');
        olvidarPantalla('territoriosDatos');
        alGuardar(datos);
      }).catch(function (err) {
        if (err.message === 'sesion') { alCancelar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo guardar. Revisa tu conexión.';
        document.getElementById('rg-guardar').disabled = false;
      });
    });
  }

  function abrirRegistro(pend) {
    var d = estado.datos, mz = (d.territorios && d.territorios.manzanas) || {};
    var terrs = Object.keys(mz).sort(function (a, b) { return +a - +b; });
    var terr = pend && pend.territorios[0] ? pend.territorios[0] : terrs[0];
    var conMapa = !!(d.documentos && d.documentos.mapa);
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="rg-t">' +
      '<div class="editor-cab"><div id="rg-t" class="editor-t">Registrar predicación</div>' +
      '<div class="editor-d">' + (pend ? esc(pend.lugar || '') : 'Lo que se trabajó del territorio') + '</div></div>' +
      camposRegistroHTML(terrs, terr, pend ? pend.fecha : hoyISO(), false, conMapa) + '</form>';
    document.body.appendChild(cont);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    enlazarRegistro(cont.querySelector('form'), conMapa, cerrar, function () { cerrar(); cargar(); });
  }

  /** Mapa de un territorio (guardado en el teléfono; se revisa si hay versión nueva). vigente() = la vista sigue abierta. */
  function mostrarMapaTerritorio(t, cont, msg, vigente, alMostrar) {
    var mostrar = function (blob) {
      if (!vigente()) return;
      if (alMostrar) alMostrar(blob);
      dibujarMapa(blob, cont, msg, '');
    };
    cont.innerHTML = '';
    msg.textContent = 'Abriendo el mapa…';
    mapaGuardado(t).then(function (g) {
      if (g) mostrar(g.blob);
      else if (vigente()) msg.textContent = 'Descargando el mapa del territorio…';
      return actualizarMapa(g, t).then(function (nuevo) {
        if (nuevo) mostrar(nuevo);
        else if (nuevo === false && !g && vigente()) msg.textContent = 'El mapa de este territorio aún no está disponible.';
      }).catch(function (e) {
        if (!g && vigente() && e.message !== 'sesion') msg.textContent = e.message && e.message !== 'red' && e.message !== 'Failed to fetch'
          ? 'No se pudo mostrar el mapa: ' + e.message : 'No se pudo obtener el mapa. Revisa tu conexión.';
      });
    });
  }

  /* ---------- resumen de territorios ---------- */
  function renderTerritorios() {
    document.title = 'Registro de territorios · Cong. Los Romeros';
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button>' +
      '<h1>Registro de territorios</h1></div>' +
      '<label class="buscar">' + SVG_LUPA + '<input id="buscar-t" type="search" inputmode="numeric" placeholder="Buscar territorio" autocomplete="off" value="' + esc(estado.buscarTerr || '') + '" aria-label="Buscar territorio"></label></div>';
    h += '<div class="filtros" role="group" aria-label="Filtrar">' + [['todos', 'Todos'], ['pendientes', 'Con pendientes del mes'], ['antiguos', 'Sin trabajar +30 días']].map(function (f) {
      return '<button type="button" class="filtro' + ((estado.filtroTerr || 'todos') === f[0] ? ' activo' : '') + '" data-filtro="' + f[0] + '">' + f[1] + '</button>';
    }).join('') + '</div>';
    h += '<button type="button" class="btn" id="registrar-nuevo">Registrar predicación</button>';
    var t = conGuardado('territoriosDatos');
    if (!t || !frescos.territoriosDatos) {
      frescos.territoriosDatos = true; // un solo pedido a la vez
      var habia = !!t;
      api('territorios').then(function (r) {
        if (!r.ok) throw new Error(r.error);
        guardarPantalla('territoriosDatos', r);
        if (location.hash === '#territorios' && (!habia || puedeRepintar())) renderTerritorios();
      }).catch(function (e) { frescos.territoriosDatos = false; if (e.message !== 'sesion' && !habia) aviso(e.message || 'No se pudo cargar.', true); });
    }
    if (!t) {
      h += '<p class="vacio">Cargando territorios…</p>';
      app.innerHTML = h;
      enlazarTerritorios();
      return;
    }
    // Salidas sin registrar (solo para quienes están en Inicio ▸ registrosPendientesVer)
    if (t.pendientes && t.pendientes.length) {
      h += '<details class="whatsapp pend-reg"' + (estado.abrirPendReg ? ' open' : '') + ' id="pend-reg"><summary><span class="circulo ambar">' + t.pendientes.length + '</span>' +
        '<span><span class="registrar-t">Registros pendientes</span><span class="registrar-d">Salidas de los últimos 30 días sin registrar</span></span></summary>' +
        t.pendientes.map(function (x) {
          var msj = 'Hola ' + primerNombre(x.encargado) + ', ¿cómo estás? Te recuerdo registrar lo trabajado en la salida del ' + fechaLarga(x.fecha) +
            ' (territorio ' + x.territorios.join(' y ') + '). Puedes hacerlo en la app: ' + location.origin + location.pathname + ' ¡Muchas gracias!';
          return '<div class="wa-item"><div class="atencion-t">' + esc(x.encargado) + '</div>' +
            '<div class="atencion-d">' + esc(mayuscula(cuando(x.fecha, t.hoy))) + (x.hora ? ' · ' + esc(x.hora) : '') + ' · Territorio ' + esc(x.territorios.join(' y ')) + '</div>' +
            '<div class="sol-acc"><a class="btn wa" target="_blank" rel="noopener" href="' + esc(whatsappURL(x.telefono, msj)) + '">' + svg('chat') + (x.telefono ? 'Recordar por WhatsApp' : 'WhatsApp (sin número)') + '</a></div></div>';
        }).join('') + '</details>';
    } else if (t.pendientes) {
      h += '<p class="pend-ok">' + svg('check') + ' No hay salidas sin registrar.</p>';
    }
    if (t.s13) h += '<a class="btn btn-sec s13-btn" href="#s13">' + svg('libro') + 'Ver S-13 · Registro de asignación de territorio</a>';
    var hoy = t.hoy, q = String(estado.buscarTerr || '').replace(/\D/g, ''), f = estado.filtroTerr || 'todos';
    var diasDesde = function (iso) { return iso ? Math.round((Date.parse(hoy) - Date.parse(iso)) / 864e5) : null; };
    var lista = t.territorios.filter(function (x) {
      if (q && x.territorio !== q) return false;
      if (f === 'pendientes') return x.pendientesMes.length > 0;
      if (f === 'antiguos') { var dd = diasDesde(x.ultima); return dd === null || dd > 30; }
      return true;
    });
    var mesNombre = function (ym) { return MESES[+ym.slice(5, 7) - 1]; };
    if (!lista.length) h += '<p class="vacio">No hay territorios con ese filtro.</p>';
    lista.forEach(function (x) {
      var dd = diasDesde(x.ultima);
      var pct = x.manzanas.length ? Math.round(100 * x.trabajadasMes.length / x.manzanas.length) : 0;
      h += '<article class="terr">' +
        '<div class="terr-cab"><span class="terr-n">' + esc(x.territorio) + '</span><div><div class="terr-t">Territorio ' + esc(x.territorio) + '</div>' +
        '<div class="terr-u' + (dd === null || dd > 30 ? ' viejo' : '') + '">' + (x.ultima ? 'Última vez: ' + esc(fechaCorta(x.ultima)) + ' · hace ' + dd + ' día' + (dd === 1 ? '' : 's') : 'Sin registros') + '</div></div></div>' +
        '<div class="terr-barra" role="img" aria-label="' + x.trabajadasMes.length + ' de ' + x.manzanas.length + ' manzanas este mes"><span style="width:' + pct + '%"></span></div>' +
        '<div class="terr-cifra">' + x.trabajadasMes.length + ' de ' + x.manzanas.length + ' manzanas en ' + esc(mesNombre(t.mesActual)) + '</div>' +
        (x.pendientesMes.length ? '<div class="terr-l"><span>Pendientes del mes</span>' + esc(x.pendientesMes.join(', ')) + '</div>' : '<div class="terr-l ok">Completo este mes</div>') +
        (x.noTrabajadasMesAnterior.length ? '<div class="terr-l"><span>No trabajadas en ' + esc(mesNombre(t.mesAnterior)) + '</span>' + esc(x.noTrabajadasMesAnterior.join(', ')) + '</div>' : '') +
        (x.historial.length ? '<details class="terr-h"><summary>Historial (' + x.historial.length + ')</summary>' + x.historial.map(function (g) {
          return '<div class="terr-hi"><span class="f">' + esc(fechaCorta(g.fecha)) + '</span><span>' + esc(g.manzanas || '—') + (g.notas ? '<small>' + esc(g.notas) + '</small>' : '') + '</span></div>';
        }).join('') + '</details>' : '') +
        '</article>';
    });
    app.innerHTML = h;
    enlazarTerritorios();
  }

  /** S-13 (registro de asignación de territorio) del año de servicio: se completa solo con el registro de predicación. */
  function renderS13() {
    document.title = 'S-13 · Cong. Los Romeros';
    var t = estado.s13Datos;
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Territorios</button><h1>S-13</h1></div></div>';
    var volver = function () { document.getElementById('volver').addEventListener('click', function () { location.hash = '#territorios'; }); };
    if (!t) {
      app.innerHTML = h + '<p class="vacio">Cargando el S-13…</p>';
      volver();
      api('s13', { recalcular: estado.s13Recalcular ? 1 : '' }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        estado.s13Datos = r; estado.s13Recalcular = false;
        if (location.hash === '#s13') renderS13();
      }).catch(function (e) { if (e.message !== 'sesion') { app.innerHTML = h + '<p class="vacio">' + esc(e.message || 'No se pudo cargar.') + '</p>'; volver(); } });
      return;
    }
    var anio = estado.s13Anio || t.anioActual;
    var ini = (anio - 1) + '-09-01', fin = anio + '-08-31';
    var fc = function (iso) { return iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(2, 4) : ''; };
    h += '<div class="meses-nav">';
    for (var a = t.desde; a <= t.anioActual; a++) h += '<button type="button" class="filtro' + (a === anio ? ' activo' : '') + '" data-s13-anio="' + a + '">' + a + '</button>';
    h += '</div><div class="as-acc"><a class="btn btn-sec" href="' + esc(t.url) + '" target="_blank" rel="noopener">Abrir planilla para imprimir (S-13)</a>' +
      '<button type="button" class="btn btn-sec" id="s13-recalcular">Actualizar ahora</button></div>';
    h += '<p class="ayuda-editar">Año de servicio ' + anio + ' (septiembre ' + (anio - 1) + ' a agosto ' + anio + '). Cada vuelta empieza la primera vez que se trabaja el territorio después de completado y termina cuando se trabajaron todas sus manzanas (o cuando se vuelve a trabajar sobre manzanas ya hechas, con más de la mitad cubierta).</p>';
    t.territorios.forEach(function (n) {
      var propias = t.vueltas.filter(function (v) { return v.t === n; });
      // En el año actual también se ven las vueltas que siguen en curso desde el año anterior
      var delAnio = propias.filter(function (v) { return (v.i >= ini && v.i <= fin) || (!v.f && v.i < ini && anio === t.anioActual); });
      var previa = propias.filter(function (v) { return v.f && v.i < ini; }).reduce(function (m, v) { return v.f > m ? v.f : m; }, '');
      h += '<article class="terr s13"><div class="terr-cab"><span class="terr-n">' + esc(n) + '</span><div><div class="terr-t">Territorio ' + esc(n) + '</div>' +
        '<div class="terr-u">' + (previa ? 'Completado antes del año: ' + esc(fc(previa)) : 'Sin vuelta anterior registrada') + '</div></div></div>' +
        (delAnio.length ? delAnio.map(function (v) {
          return '<div class="s13-v' + (v.f ? '' : ' curso') + '"><span class="s13-n">' + esc(v.a || '—') + (v.n ? '<small>' + esc(v.n) + '</small>' : '') + '</span>' +
            '<span class="s13-f">' + esc(fc(v.i)) + ' → ' + (v.f ? esc(fc(v.f)) : 'en curso') + '</span></div>';
        }).join('') : '<div class="terr-l">Sin asignaciones este año</div>') + '</article>';
    });
    app.innerHTML = h;
    volver();
    app.querySelectorAll('[data-s13-anio]').forEach(function (b) { b.addEventListener('click', function () { estado.s13Anio = +b.getAttribute('data-s13-anio'); renderS13(); }); });
    document.getElementById('s13-recalcular').addEventListener('click', function () { estado.s13Datos = null; estado.s13Recalcular = true; renderS13(); });
  }

  function enlazarTerritorios() {
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    var pr = document.getElementById('pend-reg');
    if (pr) pr.addEventListener('toggle', function () { estado.abrirPendReg = pr.open; });
    app.querySelectorAll('[data-filtro]').forEach(function (b) {
      b.addEventListener('click', function () { estado.filtroTerr = b.getAttribute('data-filtro'); renderTerritorios(); });
    });
    var bq = document.getElementById('buscar-t');
    bq.addEventListener('input', function () {
      estado.buscarTerr = bq.value;
      renderTerritorios();
      var n = document.getElementById('buscar-t'); n.focus();
    });
    document.getElementById('registrar-nuevo').addEventListener('click', function () { abrirRegistro(null); });
  }

  /* ---------- Ver como otro hermano (solo admin) ---------- */
  var NOMBRES_PERFIL = { anciano: 'Anciano', siervo: 'Siervo', participa: 'Participa', capitan: 'Capitán', secretario: 'Secretario',
    'precursor regular': 'Precursor regular', 'precursor auxiliar': 'Precursor auxiliar', estudiante: 'Estudiante' };
  function renderVerComo() {
    document.title = 'Ver como · Cong. Los Romeros';
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button><h1>Ver la app como…</h1></div>' +
      '<label class="buscar">' + SVG_LUPA + '<input id="vc-buscar" type="search" placeholder="Buscar nombre, grupo o perfil" autocomplete="off" aria-label="Buscar"></label></div>' +
      '<p class="vc-ayuda">Elige a un hermano para ver la app tal como la ve él, con sus permisos, asignaciones y avisos. Es solo para revisar: mientras tanto no se guarda nada (respuestas, informes, registros) y no se le envían notificaciones.</p>' +
      '<div id="vc-filtros" class="filtros"></div><div id="vc-lista"><p class="cargando">Cargando hermanos…</p></div>';
    app.innerHTML = h;
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    var lista = [], filtro = '';
    var FILTROS = [['', 'Todos'], ['anciano', 'Ancianos'], ['siervo', 'Siervos'], ['precursor', 'Precursores'], ['publicador', 'Publicadores'], ['estudiante', 'Estudiantes'], ['encargado', 'Encargados']];
    var etiquetas = function (x) {
      var t = (x.perfiles || []).map(function (p) { return NOMBRES_PERFIL[p] || p; });
      if (x.rol && x.rol !== 'lector') t.unshift(x.rol === 'admin' ? 'Admin' : 'Encargado');
      if (!x.perfiles.some(function (p) { return /^precursor/.test(p); }) && /publicador/i.test(x.servicio)) t.push('Publicador');
      if (x.grupo) t.push('Grupo ' + x.grupo);
      return t;
    };
    var pasa = function (x) {
      if (filtro === 'publicador') return /publicador/i.test(x.servicio);
      if (filtro === 'precursor') return x.perfiles.some(function (p) { return /^precursor/.test(p); });
      if (filtro === 'encargado') return !!x.rol && x.rol !== 'lector';
      return !filtro || x.perfiles.indexOf(filtro) >= 0;
    };
    var pintar = function () {
      var q = norm(document.getElementById('vc-buscar').value);
      document.getElementById('vc-filtros').innerHTML = FILTROS.map(function (f) {
        return '<button type="button" class="filtro' + (filtro === f[0] ? ' activo' : '') + '" data-vcf="' + f[0] + '">' + f[1] + '</button>';
      }).join('');
      var vis = lista.filter(function (x) { return pasa(x) && (!q || norm(x.nombre + ' ' + etiquetas(x).join(' ')).indexOf(q) >= 0); });
      document.getElementById('vc-lista').innerHTML = vis.length ? '<div class="vc-lista">' + vis.map(function (x) {
        var i = lista.indexOf(x);
        return '<button type="button" class="vc-fila" data-vc="' + i + '"><strong>' + esc(x.nombre) + '</strong><span>' + esc(etiquetas(x).join(' · ') || 'Sin perfiles') +
          (x.correo ? '' : ' · sin correo (no ha entrado)') + '</span></button>';
      }).join('') + '</div>' : '<p class="vacio">Nadie coincide con la búsqueda.</p>';
    };
    document.getElementById('vc-buscar').addEventListener('input', pintar);
    document.getElementById('vc-filtros').addEventListener('click', function (e) {
      var f = e.target.closest('[data-vcf]');
      if (f) { filtro = f.getAttribute('data-vcf'); pintar(); }
    });
    document.getElementById('vc-lista').addEventListener('click', function (e) {
      var b = e.target.closest('[data-vc]');
      if (b) { var x = lista[+b.getAttribute('data-vc')]; cambiarVerComo({ quien: x.quien, nombre: x.nombre }); }
    });
    api('verComoLista').then(function (r) {
      if (!r.ok) throw new Error(r.error);
      lista = r.lista || [];
      pintar();
    }).catch(function (err) {
      if (err.message === 'sesion') return;
      document.getElementById('vc-lista').innerHTML = '<p class="vacio">' + esc(err.message && err.message !== 'red' ? err.message : 'No se pudo cargar la lista. Revisa tu conexión.') + '</p>';
    });
  }

  /* ---------- Todos los eventos y avisos ---------- */
  function cuandoAviso(a, hoy) {
    if (!a.fecha) return '';
    var faltan = diasEntre(hoy, a.fecha), enCurso = faltan < 0 && a.fin && a.fin >= hoy;
    return (enCurso ? 'En curso · hasta el ' + fechaCorta(a.fin) : faltan === 0 ? 'Hoy' : faltan === 1 ? 'Mañana' : 'Faltan ' + faltan + ' días') +
      ' · ' + mayuscula(fechaCorta(a.fecha)) + (a.fin && !enCurso ? ' al ' + fechaCorta(a.fin) : '') + (a.hora ? ' · ' + a.hora : '');
  }
  var ICONOS_AVISO = [['megafono', 'Anuncio'], ['calendario', 'Fecha o evento'], ['grupo', 'Reunión'], ['escoba', 'Aseo'], ['mapa', 'Predicación'],
    ['libro', 'Estudio'], ['video', 'Zoom'], ['alto', 'Importante']];
  var AUDIENCIAS_AVISO = [['todos', 'Todos'], ['privilegiados', 'Con responsabilidades'], ['anciano', 'Ancianos'], ['siervo', 'Siervos ministeriales'],
    ['participa', 'Varones que participan'], ['capitan', 'Capitanes'], ['precursor regular', 'Precursores regulares'], ['precursor auxiliar', 'Precursores auxiliares'],
    ['estudiante', 'Estudiantes']];
  function abrirNuevoAviso(ed) {
    // ed = aviso a editar (de Eventos); sin ed = nuevo
    var hoja = ed ? ed.hoja || {} : {};
    var opciones = AUDIENCIAS_AVISO.concat((estado.datos.grupos || []).map(function (g) { return ['grupo ' + g, 'Grupo ' + g]; }));
    var marcados = ed ? String(ed.visiblePara || 'todos').split(/[,;]+/).map(function (x) { return norm(x); }).filter(Boolean) : ['todos'];
    if (!marcados.length) marcados = ['todos'];
    if (marcados.indexOf('precursores') >= 0) marcados = marcados.concat(['precursor regular', 'precursor auxiliar']).filter(function (x) { return x !== 'precursores'; });
    var conocidos = opciones.map(function (o) { return o[0]; });
    // Lo que no está entre las opciones (nombres, correos, "ancianos"…) se conserva tal cual
    var extras = (ed ? String(ed.visiblePara || '').split(/[,;]+/) : []).map(function (x) { return x.trim(); }).filter(function (x) {
      var k = norm(x);
      return k && k !== 'precursores' && conocidos.indexOf(k) < 0 && conocidos.indexOf(k.replace(/s$/, '')) < 0;
    });
    var marcado = function (v) { return marcados.indexOf(v) >= 0 || marcados.indexOf(v + 's') >= 0; };
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="na-t">' +
      '<div class="editor-cab"><div id="na-t" class="editor-t">' + (ed ? 'Editar aviso' : 'Publicar un aviso importante') + '</div>' +
      '<div class="editor-d">' + (ed ? 'Los cambios se ven al abrir la app. Si cambias la fecha, el recordatorio se envía de nuevo para la fecha nueva.' : 'Aparece en el inicio de la app. Si tiene fecha, se recuerda con una notificación unos días antes.') + '</div></div>' +
      '<label for="na-titulo">Título</label><input id="na-titulo" maxlength="120" required placeholder="Ej.: Asamblea de circuito">' +
      '<label for="na-detalle">Detalle</label><textarea id="na-detalle" rows="7" placeholder="Opcional"></textarea>' +
      '<label>Ícono</label><div class="manzanas na-iconos" id="na-iconos">' + ICONOS_AVISO.map(function (o, i) {
        var sel = ed ? (ed.icono || 'megafono') === o[0] : i === 0;
        return '<label class="mz"><input type="radio" name="na-icono" value="' + o[0] + '"' + (sel ? ' checked' : '') + '><span>' + svg(o[0]) + esc(o[1]) + '</span></label>';
      }).join('') + '</div>' +
      '<div class="rg-fila"><div><label for="na-fecha">Fecha del evento</label><input id="na-fecha" type="date"></div>' +
      '<div><label for="na-fin">Hasta (si dura varios días)</label><input id="na-fin" type="date"></div></div>' +
      '<div class="rg-fila"><div><label for="na-hora">Hora</label><input id="na-hora" type="time"></div>' +
      '<div><label for="na-recordar">Recordar días antes</label><input id="na-recordar" type="number" min="0" max="60" placeholder="7"></div></div>' +
      '<label for="na-lugar">Lugar</label><input id="na-lugar" placeholder="Opcional">' +
      '<label for="na-hasta">Mostrar hasta (si no tiene fecha de evento)</label><input id="na-hasta" type="date">' +
      '<label for="na-desde">Mostrar desde (opcional)</label><input id="na-desde" type="date">' +
      '<p class="na-ayuda">Si eliges una fecha futura, el aviso queda guardado y aparece a todos ese día (también su recordatorio). Vacío = desde hoy.</p>' +
      '<label>Quiénes lo ven</label><p class="na-ayuda">Elige uno o varios. Lo ve quien esté en cualquiera de ellos.</p>' +
      '<div class="manzanas na-para" id="na-para">' + opciones.map(function (o) {
        return '<label class="mz"><input type="checkbox" value="' + esc(o[0]) + '"' + (marcado(o[0]) ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
      }).join('') + '</div>' +
      (extras.length ? '<p class="na-ayuda">También lo ven (escrito en la planilla): ' + esc(extras.join(', ')) + '. Se mantiene.</p>' : '') +
      '<p class="editor-msg" id="na-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="na-cancelar">Cancelar</button><button type="submit" class="btn" id="na-enviar">' + (ed ? 'Guardar cambios' : 'Publicar') + '</button></div></form>';
    document.body.appendChild(cont);
    if (ed) {
      var poner = function (id, v) { document.getElementById(id).value = v == null ? '' : v; };
      poner('na-titulo', ed.titulo); poner('na-detalle', ed.detalle); poner('na-fecha', hoja.fecha != null ? hoja.fecha || ed.fecha : ed.fecha);
      poner('na-fin', hoja.fin != null ? hoja.fin : ed.fin); poner('na-hora', ed.hora); poner('na-recordar', hoja.recordar != null ? hoja.recordar : '');
      poner('na-lugar', ed.lugar); poner('na-hasta', hoja.hasta || ''); poner('na-desde', ed.desde || '');
    }
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('na-cancelar').addEventListener('click', cerrar);
    var val = function (id) { return document.getElementById(id).value.trim(); };
    // "Todos" excluye al resto; sin nada marcado vuelve a "Todos"
    var para = document.getElementById('na-para');
    para.addEventListener('change', function (e) {
      var cajas = [].slice.call(para.querySelectorAll('input')), todos = cajas[0];
      if (e.target === todos && todos.checked) { cajas.forEach(function (c) { if (c !== todos) c.checked = false; }); extras = []; }
      else if (e.target !== todos && e.target.checked) todos.checked = false;
      if (!cajas.some(function (c) { return c.checked; })) todos.checked = true;
    });
    var valPara = function () {
      var v = [].slice.call(para.querySelectorAll('input:checked')).map(function (c) { return c.value; }).filter(function (x) { return !(x === 'todos' && extras.length); });
      return v.concat(extras).join(', ') || 'todos';
    };
    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('na-msg');
      if (!val('na-fecha') && !val('na-hasta')) { msg.textContent = 'Indica la fecha del evento o hasta cuándo se muestra.'; return; }
      var desde = val('na-desde'), finAviso = val('na-hasta') || val('na-fin') || val('na-fecha');
      if (desde && desde > finAviso) { msg.textContent = '"Mostrar desde" es posterior al fin del aviso.'; return; }
      document.getElementById('na-enviar').disabled = true;
      msg.textContent = ed ? 'Guardando…' : 'Publicando…';
      api('avisos', { op: ed ? 'editar' : 'crear', id: ed ? ed.id : '', icono: (cont.querySelector('input[name="na-icono"]:checked') || {}).value || (ed ? ed.icono : ''), titulo: val('na-titulo'), detalle: val('na-detalle'), fecha: val('na-fecha'), fin: val('na-fin'), hora: val('na-hora'),
        recordar: val('na-recordar'), lugar: val('na-lugar'), hasta: val('na-hasta'), desde: desde, visiblePara: valPara() }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        cerrar();
        aviso(ed ? (desde && desde > hoyISO() ? 'Cambios guardados. El aviso aparecerá desde el ' + fechaCorta(desde) + '.' : 'Cambios guardados.')
          : desde && desde > hoyISO() ? 'Aviso programado: aparecerá desde el ' + fechaCorta(desde) + '. Mientras tanto lo ves en Eventos.'
          : valPara() === 'todos' ? 'Aviso publicado. Lo verán todos al abrir la app.' : 'Aviso publicado. Lo verán las personas elegidas al abrir la app.');
        cargar();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : ed ? 'No se pudo guardar. Revisa tu conexión.' : 'No se pudo publicar. Revisa tu conexión.';
        document.getElementById('na-enviar').disabled = false;
      });
    });
  }

  function renderEventos() {
    var d = estado.datos, hoy = d.hoy || hoyISO();
    document.title = 'Eventos · Cong. Los Romeros';
    var ocultos = leer('avisos-ocultos') || {};
    var lista = (d.inicio.avisos || []).slice().sort(function (a, b) { return String(a.fecha || '9999').localeCompare(String(b.fecha || '9999')); });
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button><h1>Eventos y avisos</h1></div></div>';
    if (d.publicarAvisos) h += '<button type="button" class="btn" id="nuevo-aviso">Publicar un aviso importante</button>';
    if (!lista.length) h += '<p class="vacio">No hay eventos ni avisos por ahora.</p>';
    var mes = '';
    lista.forEach(function (a) {
      var m = a.fecha ? a.fecha.slice(0, 7) : 'sin-fecha';
      if (m !== mes) {
        if (mes) h += '</section>';
        mes = m;
        h += '<section class="avisos eventos-mes"><h2 class="t-h">' + (a.fecha ? esc(mayuscula(MESES[+m.slice(5, 7) - 1]) + ' ' + m.slice(0, 4)) : 'Otros avisos') + '</h2>';
      }
      var cuando = cuandoAviso(a, hoy), faltan = a.fecha ? diasEntre(hoy, a.fecha) : null;
      var programado = a.desde && a.desde > hoy;
      h += '<div class="aviso-item' + (programado ? ' programado' : '') + '"><span class="circulo ' + (a.icono === 'megafono' ? 'beige' : 'teal') + '">' + svg(a.icono || 'megafono') + '</span><div>' +
        (programado ? '<div class="aviso-prog">Programado · se muestra desde el ' + esc(fechaCorta(a.desde)) + '</div>' : '') +
        '<div class="aviso-t">' + esc(a.titulo) + '</div>' + (a.detalle ? '<div class="aviso-d">' + esc(a.detalle) + '</div>' : '') +
        (cuando ? '<div class="aviso-f' + (faltan != null && faltan >= 0 && faltan <= 7 ? ' pronto' : '') + '">' + esc(cuando) + '</div>' : '') +
        (a.lugar ? '<div class="aviso-d">' + esc(a.lugar) + '</div>' : '') +
        '<div class="aviso-acc">' + (a.fecha ? '<button type="button" class="enlace-boton" data-cal-aviso="' + esc(a.id) + '">Agregar al calendario</button>' : '') +
        (!a.fijo && ocultos[a.id] ? '<button type="button" class="enlace-boton quitar" data-mostrar-aviso="' + esc(a.id) + '">Mostrar en el inicio</button>' : '') +
        (d.publicarAvisos && !a.fijo && a.hoja ? '<button type="button" class="enlace-boton" data-editar-aviso="' + esc(a.id) + '">Editar</button>' : '') +
        (d.publicarAvisos && !a.fijo ? '<button type="button" class="enlace-boton quitar" data-borrar-aviso="' + esc(a.id) + '">Quitar para todos</button>' : '') + '</div>' +
        '</div></div>';
    });
    if (mes) h += '</section>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    app.querySelectorAll('[data-cal-aviso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = lista.filter(function (x) { return x.id === b.getAttribute('data-cal-aviso'); })[0];
        if (a) agregarAlCalendario(a);
      });
    });
    var bn = document.getElementById('nuevo-aviso');
    if (bn) bn.addEventListener('click', function () { abrirNuevoAviso(); });
    app.querySelectorAll('[data-editar-aviso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = lista.filter(function (x) { return x.id === b.getAttribute('data-editar-aviso'); })[0];
        if (a) abrirNuevoAviso(a);
      });
    });
    app.querySelectorAll('[data-borrar-aviso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-borrar-aviso');
        var a = lista.filter(function (x) { return x.id === id; })[0];
        if (!a || !confirm('¿Quitar "' + a.titulo + '" para todos? Dejará de verse en la app.')) return;
        b.disabled = true;
        api('avisos', { op: 'quitar', id: id }).then(function (r) {
          if (!r.ok) throw new Error(r.error);
          d.inicio.avisos = (d.inicio.avisos || []).filter(function (x) { return x.id !== id; });
          aviso('Aviso quitado.');
          renderEventos();
          cargar();
        }).catch(function (e) { b.disabled = false; if (e.message !== 'sesion') aviso(e.message || 'No se pudo quitar.', true); });
      });
    });
    app.querySelectorAll('[data-mostrar-aviso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var o = leer('avisos-ocultos') || {};
        delete o[b.getAttribute('data-mostrar-aviso')];
        guardar('avisos-ocultos', o);
        aviso('Volverá a aparecer en el inicio.');
        renderEventos();
      });
    });
  }

  /* ---------- Agregar un aviso al calendario ---------- */
  function diasEntre(desde, hasta) {
    var a = partes(desde), b = partes(hasta);
    return Math.round((Date.UTC(b.a, b.m - 1, b.d) - Date.UTC(a.a, a.m - 1, a.d)) / 864e5);
  }
  function sumarDiasISO(iso, n) {
    var p = partes(iso), f = new Date(Date.UTC(p.a, p.m - 1, p.d + n));
    return f.getUTCFullYear() + '-' + ('0' + (f.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + f.getUTCDate()).slice(-2);
  }
  /** iPhone: archivo .ics (lo abre Calendario). Otros: Google Calendar con el evento ya escrito. */
  function agregarAlCalendario(a) {
    var compacta = function (iso) { return iso.replace(/-/g, ''); };
    var fin = a.fin || a.fecha;
    var inicioTxt, finTxt;
    if (a.hora) {
      var hm = a.hora.replace(':', '') + '00';
      var h2 = ('0' + Math.min(23, +a.hora.slice(0, 2) + 2)).slice(-2) + a.hora.slice(3, 5) + '00';
      inicioTxt = compacta(a.fecha) + 'T' + hm; finTxt = compacta(fin) + 'T' + h2;
    } else {
      inicioTxt = compacta(a.fecha); finTxt = compacta(sumarDiasISO(fin, 1)); // todo el día (fin exclusivo)
    }
    var detalle = [a.detalle, 'Cong. Los Romeros'].filter(Boolean).join('\n');
    if (/iphone|ipad|ipod|macintosh/i.test(navigator.userAgent) && !/android/i.test(navigator.userAgent)) {
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cong Los Romeros//Avisos//ES', 'BEGIN:VEVENT',
        'UID:' + encodeURIComponent(a.id) + '@los-romeros', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
        (a.hora ? 'DTSTART;TZID=America/Santiago:' : 'DTSTART;VALUE=DATE:') + inicioTxt,
        (a.hora ? 'DTEND;TZID=America/Santiago:' : 'DTEND;VALUE=DATE:') + finTxt,
        'SUMMARY:' + String(a.titulo).replace(/[,;]/g, '\\$&'), 'DESCRIPTION:' + detalle.replace(/[,;]/g, '\\$&').replace(/\n/g, '\\n'),
        a.lugar ? 'LOCATION:' + String(a.lugar).replace(/[,;]/g, '\\$&') : '', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
      var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      var l = document.createElement('a'); l.href = url; l.download = 'evento.ics'; document.body.appendChild(l); l.click(); l.remove();
      return;
    }
    var g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(a.titulo) +
      '&dates=' + inicioTxt + '/' + finTxt + (a.hora ? '&ctz=America/Santiago' : '') +
      '&details=' + encodeURIComponent(detalle) + (a.lugar ? '&location=' + encodeURIComponent(a.lugar) : '');
    window.open(g, '_blank', 'noopener');
  }

  /* ---------- Contactos de emergencia ---------- */
  /** Maps en las coordenadas ubicadas por el servidor; si no hay, busca el texto limpio de la dirección. */
  function urlMapaPersona(m, direccion) {
    if (m && m.lat != null && m.lng != null) return mapsURL(m.lat + ',' + m.lng);
    return mapsURL((m && m.texto) || direccionMaps(direccion));
  }
  function telURL(t) {
    var n = String(t || '').replace(/\D/g, '');
    if (n.length === 8) n = '569' + n; else if (n.length === 9 && n.charAt(0) === '9') n = '56' + n;
    return n ? 'tel:+' + n : '';
  }
  /** Los datos se piden cada vez (no se guardan en el teléfono): solo quedan en memoria mientras la app está abierta. */
  function renderEmergencias() {
    document.title = 'Emergencias · Cong. Los Romeros';
    var t = estado.emergencias;
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button><h1>Emergencias</h1></div>' +
      '<label class="buscar">' + SVG_LUPA + '<input id="buscar-em" type="search" placeholder="Buscar un hermano o contacto" autocomplete="off" value="' + esc(estado.buscarEm || '') + '" aria-label="Buscar"></label></div>';
    if (!t) {
      app.innerHTML = h + '<p class="vacio">Cargando contactos…</p>';
      document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
      api('emergencias').then(function (r) {
        if (!r.ok) throw new Error(r.error);
        estado.emergencias = r;
        if (location.hash === '#emergencias') renderEmergencias();
      }).catch(function (e) {
        if (e.message === 'sesion') return;
        app.innerHTML = h + '<p class="vacio">' + esc(e.message && e.message !== 'red' ? e.message : 'No se pudieron cargar los contactos. Revisa tu conexión.') + '</p>';
        document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
      });
      return;
    }
    var q = norm(estado.buscarEm || ''), g = estado.grupoEm || '';
    var grupos = t.lista.map(function (x) { return x.grupo; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    if (grupos.length > 1) {
      h += '<div class="filtros terr-chips" role="group" aria-label="Grupo"><button type="button" class="filtro' + (!g ? ' activo' : '') + '" data-grupo-em="">Todos</button>' +
        grupos.map(function (x) { return '<button type="button" class="filtro' + (+g === x ? ' activo' : '') + '" data-grupo-em="' + x + '">Grupo ' + x + '</button>'; }).join('') + '</div>';
    }
    var lista = t.lista.filter(function (x) {
      if (g && x.grupo !== +g) return false;
      return !q || norm(x.nombre + ' ' + x.contacto.nombre + ' ' + x.direccion).indexOf(q) >= 0;
    });
    var sin = lista.filter(function (x) { return !x.contacto.nombre && !x.contacto.telefono; }).length;
    h += '<p class="ayuda-editar">' + (t.todos ? '' : 'Tu grupo. ') + lista.length + ' hermano' + (lista.length === 1 ? '' : 's') + (sin ? ' · <span class="em-sin-t">' + sin + ' sin contacto de emergencia</span>' : '') + '</p>';
    if (t.url) h += '<a class="btn btn-sec" href="' + esc(t.url) + '" target="_blank" rel="noopener">Abrir planilla para imprimir</a>';
    var grupoActual = null;
    lista.forEach(function (x) {
      if (x.grupo !== grupoActual) { grupoActual = x.grupo; h += '<h2 class="t-h">' + (x.grupo ? 'Grupo ' + x.grupo : 'Sin grupo') + '</h2>'; }
      var c = x.contacto, tieneC = c.nombre || c.telefono;
      h += '<article class="tarjeta em' + (tieneC ? '' : ' em-sin') + '">' +
        '<div class="em-cab"><div><div class="em-n">' + esc(x.nombre) + '</div>' +
        (x.direccion ? '<a class="em-dir" target="_blank" rel="noopener" href="' + esc(urlMapaPersona(x.mapa, x.direccion)) + '">' + SVG_PIN + esc(x.direccion) + '</a>' : '') + '</div>' +
        (x.telefono ? '<a class="em-btn" href="' + esc(telURL(x.telefono)) + '" aria-label="Llamar a ' + esc(x.nombre) + '">' + svg('telefono') + '</a>' : '') + '</div>' +
        (tieneC
          ? '<div class="em-c"><span class="em-et">Contacto de emergencia</span><div class="em-cn">' + esc(c.nombre || '—') + (c.parentesco ? ' <small>· ' + esc(c.parentesco) + '</small>' : '') + '</div>' +
            (c.direccion ? '<a class="em-cd em-dir" target="_blank" rel="noopener" href="' + esc(mapsURL(x.mapaContacto || direccionMaps(c.direccion))) + '">' + SVG_PIN + esc(c.direccion) + '</a>' : '') +
            (c.telefono ? '<div class="em-acc"><a class="btn em-llamar" href="' + esc(telURL(c.telefono)) + '">' + svg('telefono') + 'Llamar</a>' +
              '<a class="btn wa" target="_blank" rel="noopener" href="' + esc(whatsappURL(c.telefono, '')) + '">' + svg('chat') + 'WhatsApp</a></div>' : '') + '</div>'
          : '<div class="em-c em-falta">Sin contacto de emergencia registrado</div>') +
        '<div class="em-conf' + (x.confirmadosEl ? '' : ' no') + '">' + (x.confirmadosEl ? 'Datos confirmados el ' + esc(fechaCorta(x.confirmadosEl)) + ' ' + x.confirmadosEl.slice(0, 4) : 'Datos sin confirmar') + '</div>' +
        '</article>';
    });
    if (!lista.length) h += '<p class="vacio">No hay resultados.</p>';
    app.innerHTML = h;
    document.getElementById('volver').addEventListener('click', function () { estado.emergencias = null; location.hash = ''; });
    var bq = document.getElementById('buscar-em');
    bq.addEventListener('input', function () {
      estado.buscarEm = bq.value;
      var pos = bq.selectionStart;
      renderEmergencias();
      var n = document.getElementById('buscar-em'); n.focus();
      try { n.setSelectionRange(pos, pos); } catch (e) { /* no aplica */ }
    });
    app.querySelectorAll('[data-grupo-em]').forEach(function (b) {
      b.addEventListener('click', function () { estado.grupoEm = b.getAttribute('data-grupo-em'); renderEmergencias(); });
    });
  }

  /* ---------- Asistencia a las reuniones ---------- */
  /** Ventana para registrar (o corregir) la asistencia. r = { fecha, reunion, presencial, zoom, notas } o null para elegir fecha. */
  function abrirAsistencia(r, alGuardar) {
    r = r || {};
    var manual = !r.fecha, hoy = estado.datos.hoy || hoyISO();
    var conAprobacion = !(estado.datos.asistencia && estado.datos.asistencia.encargado);
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="as-t">' +
      '<div class="editor-cab"><div id="as-t" class="editor-t">Asistencia</div>' +
      (manual ? '' : '<div class="editor-d">Reunión ' + (r.reunion === 'Entre semana' ? 'de entre semana' : 'del fin de semana') + ' · ' + esc(fechaLarga(r.fecha)) + '</div>') + '</div>' +
      (manual ? '<label for="as-fecha">Fecha</label><input id="as-fecha" type="date" max="' + hoy + '" value="' + hoy + '" required>' +
        '<label for="as-reu">Reunión</label><select id="as-reu"><option>Entre semana</option><option>Fin de semana</option></select>' : '') +
      '<label for="as-pres">Presencial (en el Salón)</label><input id="as-pres" type="number" inputmode="numeric" min="0" max="2000" required value="' + (r.presencial != null ? r.presencial : '') + '">' +
      '<label for="as-zoom">Por Zoom</label><input id="as-zoom" type="number" inputmode="numeric" min="0" max="2000" value="' + (r.zoom != null ? r.zoom : '') + '" placeholder="0">' +
      '<p class="as-total">Total: <strong id="as-tot">' + ((+r.presencial || 0) + (+r.zoom || 0) || '—') + '</strong></p>' +
      '<label for="as-notas">Notas (opcional)</label><input id="as-notas" value="' + esc(r.notas || '') + '" placeholder="Por ejemplo: visita del superintendente">' +
      '<p class="editor-nota">Se cuenta una sola vez, a mitad de la reunión. En Zoom cuenta a cada persona conectada (si hay varias en una pantalla, súmalas).' +
        (conAprobacion ? ' Se enviará a los encargados de la asistencia y quedará registrada cuando la aprueben.' : '') + '</p>' +
      '<p class="editor-msg" id="as-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="as-cancelar">Cancelar</button><button type="submit" class="btn" id="as-guardar">' + (conAprobacion ? 'Enviar para aprobar' : 'Guardar') + '</button></div></form>';
    document.body.appendChild(cont);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('as-cancelar').addEventListener('click', cerrar);
    var tot = function () {
      var p = parseInt(document.getElementById('as-pres').value, 10) || 0, z = parseInt(document.getElementById('as-zoom').value, 10) || 0;
      document.getElementById('as-tot').textContent = p + z || '—';
    };
    document.getElementById('as-pres').addEventListener('input', tot);
    document.getElementById('as-zoom').addEventListener('input', tot);
    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('as-msg');
      var datos = {
        fecha: manual ? document.getElementById('as-fecha').value : r.fecha,
        reunion: manual ? document.getElementById('as-reu').value : r.reunion,
        presencial: document.getElementById('as-pres').value, zoom: document.getElementById('as-zoom').value || '0',
        notas: document.getElementById('as-notas').value
      };
      document.getElementById('as-guardar').disabled = true;
      msg.textContent = 'Guardando…';
      api('asistencia', datos).then(function (res) {
        if (!res.ok) throw new Error(res.error);
        cerrar();
        aviso(res.pendiente ? 'Enviada (' + res.total + ' en total). Quedará registrada cuando la aprueben. ¡Gracias!' : 'Asistencia guardada: ' + res.total + ' en total. ¡Gracias!');
        if (estado.datos.asistencia) estado.datos.asistencia.pendientes = (estado.datos.asistencia.pendientes || []).filter(function (x) { return !(x.fecha === datos.fecha && x.reunion === datos.reunion); });
        if (alGuardar) alGuardar(); else render();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo guardar. Revisa tu conexión.';
        document.getElementById('as-guardar').disabled = false;
      });
    });
    document.getElementById('as-pres').focus();
  }

  /** Asistencia: S-88 del año de servicio, solicitudes por aprobar, reuniones sin registrar y las últimas registradas. */
  function renderAsistencia() {
    document.title = 'Asistencia · Cong. Los Romeros';
    var t = estado.asistenciaDatos;
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button><h1>Asistencia</h1></div></div>';
    var anioPedido = estado.asistenciaAnio || 0;
    if (!t || (anioPedido && t.anio !== anioPedido)) {
      app.innerHTML = h + '<p class="vacio">Cargando asistencia…</p>';
      document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
      api('resumenAsistencia', { anio: anioPedido || '' }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        estado.asistenciaDatos = r;
        if (location.hash === '#asistencia') renderAsistencia();
      }).catch(function (e) { if (e.message !== 'sesion') { app.innerHTML = h + '<p class="vacio">' + esc(e.message || 'No se pudo cargar.') + '</p>'; document.getElementById('volver').addEventListener('click', function () { location.hash = ''; }); } });
      return;
    }
    var hoy = estado.datos.hoy || hoyISO();
    h += '<div class="meses-nav"><button type="button" class="filtro" data-anio="' + (t.anio - 1) + '">‹ ' + (t.anio - 1) + '</button>' +
      (t.anio !== t.anioActual ? '<button type="button" class="filtro" data-anio="' + t.anioActual + '">Año actual ›</button>' : '') + '</div>';
    h += '<div class="as-acc"><button type="button" class="btn" id="as-nueva">Registrar una reunión</button>' +
      (t.url ? '<a class="btn btn-sec" href="' + esc(t.url) + '" target="_blank" rel="noopener">Abrir planilla para imprimir (S-1, S-3, S-88)</a>' : '') + '</div>';
    if (!t.encargado) h += '<p class="ayuda-editar">Lo que registres o corrijas se envía a los encargados de la asistencia y queda registrado cuando lo aprueban.</p>';
    // Solicitudes: los encargados las aprueban; los demás ven las suyas en espera
    var sol = t.solicitudes || [];
    if (sol.length) {
      h += '<section class="tarjeta as-pend as-sol"><strong>' + (t.encargado ? 'Por aprobar (' + sol.length + ')' : 'Enviadas, esperando aprobación (' + sol.length + ')') + '</strong>' + sol.map(function (x, i) {
        return '<div class="as-sol-item"><div><span class="as-sol-t">' + esc(mayuscula(fechaCorta(x.fecha))) + ' · ' + esc(x.reunion) + ' · <strong>' + x.total + '</strong></span>' +
          '<small>' + x.presencial + ' presencial + ' + x.zoom + ' Zoom' + (t.encargado ? ' · ' + esc(x.por) : '') + (x.notas ? ' · ' + esc(x.notas) : '') + '</small>' +
          (x.tipo === 'Corrección' ? '<small>Corrección · antes: ' + esc(x.antes) + '</small>' : '') + '</div>' +
          (t.encargado ? '<div class="sol-acc"><button type="button" class="btn" data-as-aprobar="' + i + '">Aprobar</button><button type="button" class="btn btn-sec" data-as-rechazar="' + i + '">Rechazar</button></div>' : '') + '</div>';
      }).join('') + '</section>';
    }
    if (t.sinRegistrar.length) {
      h += '<section class="tarjeta as-pend"><strong>Sin registrar (' + t.sinRegistrar.length + ')</strong>' + t.sinRegistrar.slice().reverse().map(function (r) {
        return '<button type="button" class="as-fila" data-as-reg="' + esc(r.fecha + '|' + r.reunion) + '"><span>' + esc(mayuscula(fechaCorta(r.fecha))) + ' · ' + esc(r.reunion) + '</span>' +
          '<span class="as-ir">' + (r.enviada ? 'Enviada, por aprobar' : 'Registrar ›') + '</span></button>';
      }).join('') + '</section>';
    }
    var celda = function (x) { return x ? '<td>' + x.reuniones + '</td><td>' + x.total + '</td><td><strong>' + x.promedio + '</strong></td>' : '<td></td><td></td><td></td>'; };
    var tabla = function (clave, titulo, prom) {
      return '<section class="tarjeta s88"><h2 class="t-h">' + titulo + '</h2><div class="s88-scroll"><table><thead><tr><th>' + esc(t.anio) + '</th><th>Reuniones</th><th>Total</th><th>Promedio</th></tr></thead><tbody>' +
        t.meses.map(function (m) { return '<tr' + (m[clave] ? '' : ' class="vacia"') + '><td>' + esc(m.mes) + '</td>' + celda(m[clave]) + '</tr>'; }).join('') +
        '</tbody><tfoot><tr><td colspan="3">Promedio de asistencia mensual</td><td><strong>' + (prom != null ? prom : '—') + '</strong></td></tr></tfoot></table></div></section>';
    };
    h += '<p class="ayuda-editar">Registro de asistencia (S-88) del año de servicio ' + esc(t.anio) + ' (septiembre ' + (t.anio - 1) + ' a agosto ' + t.anio + ').</p>';
    h += tabla('semana', 'Reunión de entre semana', t.promedioSemana) + tabla('finde', 'Reunión del fin de semana', t.promedioFinde);
    if (t.recientes.length) {
      h += '<details class="tarjeta terr-h as-recientes"><summary>Reuniones registradas (' + t.recientes.length + ')</summary>' + t.recientes.map(function (x, i) {
        return '<button type="button" class="as-fila" data-as-ed="' + i + '"><span>' + esc(mayuscula(fechaCorta(x.fecha))) + ' · ' + esc(x.reunion) +
          '<small>' + x.presencial + ' presencial + ' + x.zoom + ' Zoom' + (x.por ? ' · ' + esc(x.por) : '') + (x.notas ? ' · ' + esc(x.notas) : '') + '</small></span><strong>' + x.total + '</strong></button>';
      }).join('') + '</details>';
    }
    app.innerHTML = h;
    var recargar = function () { estado.asistenciaDatos = null; renderAsistencia(); };
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    document.getElementById('as-nueva').addEventListener('click', function () { abrirAsistencia(null, recargar); });
    app.querySelectorAll('[data-anio]').forEach(function (b) { b.addEventListener('click', function () { estado.asistenciaAnio = +b.getAttribute('data-anio'); renderAsistencia(); }); });
    app.querySelectorAll('[data-as-reg]').forEach(function (b) {
      b.addEventListener('click', function () { var k = b.getAttribute('data-as-reg').split('|'); abrirAsistencia({ fecha: k[0], reunion: k[1] }, recargar); });
    });
    app.querySelectorAll('[data-as-ed]').forEach(function (b) {
      b.addEventListener('click', function () { abrirAsistencia(t.recientes[+b.getAttribute('data-as-ed')], recargar); });
    });
    var resolver = function (b, aprobar) {
      var x = sol[+b.getAttribute(aprobar ? 'data-as-aprobar' : 'data-as-rechazar')];
      var motivo = '';
      if (!aprobar) { motivo = window.prompt('¿Por qué no se aprueba? (opcional, se le avisa a ' + primerNombre(x.por) + ')', ''); if (motivo === null) return; }
      b.parentNode.querySelectorAll('button').forEach(function (o) { o.disabled = true; });
      api('resolverAsistencia', { fila: x.fila, fecha: x.fecha, reunion: x.reunion, aprobar: aprobar, motivo: motivo }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        aviso(aprobar ? 'Aprobada: quedó registrada.' : 'Rechazada. Se le avisó a ' + primerNombre(x.por) + '.');
        if (estado.datos.asistencia && estado.datos.asistencia.porAprobar) estado.datos.asistencia.porAprobar--;
        recargar();
      }).catch(function (e) {
        if (e.message === 'sesion') return;
        aviso(e.message && e.message !== 'red' ? e.message : 'No se pudo guardar. Revisa tu conexión.', true);
        b.parentNode.querySelectorAll('button').forEach(function (o) { o.disabled = false; });
      });
    };
    app.querySelectorAll('[data-as-aprobar]').forEach(function (b) { b.addEventListener('click', function () { resolver(b, true); }); });
    app.querySelectorAll('[data-as-rechazar]').forEach(function (b) { b.addEventListener('click', function () { resolver(b, false); }); });
  }

  /* ---------- Un territorio: mapa, registro (ancianos y capitanes) y No pasar ---------- */
  function renderTerritorio(t) {
    var d = estado.datos, docs = d.documentos || {}, hoy = d.hoy || hoyISO();
    var verRegistro = !!(d.territorios && d.territorios.puedeVer);
    var sn = d.solicitudesNoPasar || {};
    document.title = 'Territorio ' + t + ' · Cong. Los Romeros';
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Volver</button><h1>Territorio ' + esc(t) + '</h1></div></div>';
    if (docs.mapa) h += '<section class="t-bloque"><div class="mapa-acc" id="mapa-acc"></div><p class="mensaje mapa-msg" id="mapa-estado">Abriendo el mapa…</p><div class="mapa-paginas" id="mapa-paginas"></div></section>';
    if (verRegistro) h += '<section class="t-bloque" id="t-registro"><div class="t-h-fila"><h2 class="t-h">Registro</h2>' +
      '<button type="button" class="t-registrar" id="t-registrar" aria-expanded="false">+ Registrar predicación</button></div>' +
      '<div id="t-reg-form"></div><div id="t-reg-cuerpo"><p class="vacio">Cargando registro…</p></div></section>';
    if (docs.noPasar) h += '<section class="t-bloque" id="t-nopasar"><h2 class="t-h">No pasar</h2><p class="vacio">Cargando listado…</p></section>';
    if (sn.puedeSolicitar) h += '<button type="button" class="btn" id="solicitar-np">Solicitar agregar una dirección</button>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
    document.getElementById('volver').addEventListener('click', volverAtras);
    var bs = document.getElementById('solicitar-np');
    if (bs) bs.addEventListener('click', function () { abrirSolicitudNoPasar(t); });
    var aqui = function () { return location.hash === '#t/' + t; };

    // Mapa del territorio (guardado en el teléfono; se revisa si hay versión nueva)
    if (docs.mapa) {
      mostrarMapaTerritorio(t, document.getElementById('mapa-paginas'), document.getElementById('mapa-estado'), aqui, function (blob) {
        var url = URL.createObjectURL(blob);
        document.getElementById('mapa-acc').innerHTML = '<a class="btn btn-sec" href="' + url + '" target="_blank" rel="noopener">Pantalla completa</a>' +
          '<button type="button" class="btn btn-sec" id="mapa-guardar">Guardar</button>';
        document.getElementById('mapa-guardar').addEventListener('click', function () { guardarMapa(blob, url); });
      });
    }

    // Registro: solo ancianos y capitanes
    if (verRegistro) {
      var pintarRegistro = function () {
        var cont = document.getElementById('t-reg-cuerpo');
        if (!cont || !aqui()) return;
        var td = estado.territoriosDatos, x = td && td.territorios.filter(function (y) { return y.territorio === String(t); })[0];
        var proximas = proximasSalidas(t, hoy);
        var hh = '';
        if (!x) hh += '<p class="vacio">No hay registro para este territorio.</p>';
        else {
          var mesN = function (ym) { return MESES[+ym.slice(5, 7) - 1]; };
          var dd = x.ultima ? Math.round((Date.parse(hoy) - Date.parse(x.ultima)) / 864e5) : null;
          var pct = x.manzanas.length ? Math.round(100 * x.trabajadasMes.length / x.manzanas.length) : 0;
          // Sugeridas: pendientes de este mes que tampoco se trabajaron el mes anterior
          var sugeridas = x.pendientesMes.filter(function (m) { return x.noTrabajadasMesAnterior.indexOf(m) >= 0; });
          hh += '<div class="terr t-resumen">' +
            '<div class="terr-u' + (dd === null || dd > 30 ? ' viejo' : '') + '">' + (x.ultima ? 'Última vez trabajado: ' + esc(fechaCorta(x.ultima)) + ' · hace ' + dd + ' día' + (dd === 1 ? '' : 's') : 'Sin registros') + '</div>' +
            '<div class="terr-barra"><span style="width:' + pct + '%"></span></div>' +
            '<div class="terr-cifra">' + x.trabajadasMes.length + ' de ' + x.manzanas.length + ' manzanas en ' + esc(mesN(td.mesActual)) + '</div>' +
            (!x.pendientesMes.length ? '<div class="terr-l ok">Completo este mes</div>'
              : sugeridas.length ? '<div class="terr-l sug"><span>Sugeridas para trabajar</span>' + esc(sugeridas.join(', ')) + '<small>Pendientes este mes que tampoco se trabajaron en ' + esc(mesN(td.mesAnterior)) + '</small></div>' : '') +
            (x.pendientesMes.length ? '<div class="terr-l"><span>Pendientes de ' + esc(mesN(td.mesActual)) + '</span>' + esc(x.pendientesMes.join(', ')) + '</div>' : '') +
            (x.noTrabajadasMesAnterior.length ? '<div class="terr-l"><span>No trabajadas en ' + esc(mesN(td.mesAnterior)) + '</span>' + esc(x.noTrabajadasMesAnterior.join(', ')) + '</div>' : '') +
            '<div class="terr-l"><span>Próxima salida programada</span>' + (proximas.length ? proximas.map(function (p) {
              var faltan = Math.round((Date.parse(p.fecha) - Date.parse(hoy)) / 864e5);
              return esc(mayuscula(fechaLarga(p.fecha))) + (p.hora ? ' · ' + esc(p.hora) : '') + (p.encargado ? ' · ' + esc(p.encargado) : '') +
                ' <span class="t-faltan">(' + (faltan === 0 ? 'hoy' : faltan === 1 ? 'mañana' : faltan + ' días más') + ')</span>';
            }).join('<br>') : 'No hay salidas programadas a este territorio') + '</div>' +
            (x.historial.length ? '<details class="terr-h"><summary>Últimos registros (' + x.historial.length + ')</summary>' + x.historial.map(function (g) {
              return '<div class="terr-hi"><span class="f">' + esc(fechaCorta(g.fecha)) + '</span><span>' + esc(g.manzanas || '—') + (g.notas ? '<small>' + esc(g.notas) + '</small>' : '') + '</span></div>';
            }).join('') + '</details>' : '') + '</div>';
        }
        cont.innerHTML = hh;
      };
      var traerRegistro = function () {
        api('territorios').then(function (r) {
          if (!r.ok) throw new Error(r.error);
          guardarPantalla('territoriosDatos', r);
          pintarRegistro();
        }).catch(function (e) {
          var c = document.getElementById('t-reg-cuerpo');
          if (c && !estado.territoriosDatos && e.message !== 'sesion') c.innerHTML = '<p class="vacio">' + esc(e.message || 'No se pudo cargar.') + '</p>';
        });
      };
      if (conGuardado('territoriosDatos')) pintarRegistro();
      traerRegistro();

      // Registrar aquí mismo: el formulario se abre bajo el título, sin tapar el mapa
      var btnReg = document.getElementById('t-registrar');
      var cerrarForm = function () {
        document.getElementById('t-reg-form').innerHTML = '';
        btnReg.textContent = '+ Registrar predicación';
        btnReg.setAttribute('aria-expanded', 'false');
      };
      btnReg.addEventListener('click', function () {
        var caja = document.getElementById('t-reg-form');
        if (caja.firstChild) { cerrarForm(); return; }
        // Si hay una salida pendiente de registrar en este territorio, se propone su fecha
        var pend = (d.registrosPendientes || []).filter(function (p) { return p.territorios.indexOf(String(t)) >= 0; })[0];
        caja.innerHTML = '<form class="editor t-form" aria-label="Registrar predicación del territorio ' + esc(t) + '">' +
          camposRegistroHTML([], String(t), pend ? pend.fecha : hoyISO(), true, false) + '</form>';
        btnReg.textContent = 'Cerrar formulario';
        btnReg.setAttribute('aria-expanded', 'true');
        enlazarRegistro(caja.querySelector('form'), false, cerrarForm, function (datos) {
          cerrarForm();
          d.registrosPendientes = (d.registrosPendientes || []).filter(function (p) { return !(p.fecha === datos.fecha && p.territorios.indexOf(datos.territorio) >= 0); });
          traerRegistro();
        });
        document.getElementById('rg-fecha').focus();
      });
    }

    // No pasar de este territorio
    if (docs.noPasar) {
      var pintarNoPasar = function () {
        var cont = document.getElementById('t-nopasar');
        if (!cont || !aqui()) return;
        var x = estado.noPasar.territorios.filter(function (y) { return y.territorio === String(t); })[0];
        var mias = (sn.mias || []).filter(function (m) { return m.territorio === String(t) && m.estado === 'Pendiente'; });
        cont.innerHTML = '<h2 class="t-h">No pasar</h2>' + '<div class="terr">' +
          (x && x.direcciones.length ? x.direcciones.map(function (dd) {
            return '<div class="np-item"><span class="np-mz">' + esc(dd.manzana || '—') + '</span><span>' + esc(dd.direccion) +
              (dd.fecha ? '<small>Desde ' + esc(/^\d{4}-\d{2}-\d{2}$/.test(dd.fecha) ? fechaCorta(dd.fecha) + ' ' + dd.fecha.slice(0, 4) : dd.fecha) + '</small>' : '') + '</span></div>';
          }).join('') : '<p class="vacio">No hay direcciones en el listado para este territorio.</p>') +
          mias.map(function (m) { return '<div class="np-item"><span class="np-mz">' + esc(m.manzana || '—') + '</span><span>' + esc(m.direccion) + '<small>Solicitud pendiente de aprobación</small></span></div>'; }).join('') +
          '</div>';
      };
      if (conGuardado('noPasar')) pintarNoPasar();
      api('nopasar').then(function (r) {
        if (!r.ok) throw new Error(r.error);
        guardarPantalla('noPasar', r);
        pintarNoPasar();
      }).catch(function (e) {
        var c = document.getElementById('t-nopasar');
        if (c && !estado.noPasar && e.message !== 'sesion') c.innerHTML = '<h2 class="t-h">No pasar</h2><p class="vacio">' + esc(e.message || 'No se pudo cargar.') + '</p>';
      });
    }
  }

  /** Salidas de predicación programadas que aún no ocurren a un territorio: [{ fecha, hora, encargado }] */
  function proximasSalidas(t, hoy) {
    var prog = (estado.datos.programas || []).filter(function (p) { return p.id === 'predicacion'; })[0];
    var out = [], d = new Date();
    var ahora = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    if (!prog) return out;
    prog.reuniones.forEach(function (r) {
      // Solo las futuras: de hoy, únicamente si aún no llega su hora (p. ej. una salida en la tarde)
      if (r.borrador || r.fecha < hoy || (r.fecha === hoy && (!r.hora || r.hora <= ahora))) return;
      r.secciones.forEach(function (s) { s.filas.forEach(function (f) {
        var m = /Territorio ([^·]+)/.exec(f.detalle || '');
        if (m && (m[1].match(/\d+/g) || []).indexOf(String(t)) >= 0) {
          out.push({ fecha: r.fecha, hora: r.hora || '', encargado: f.asignados.map(function (a) { return a.nombre; }).join(', ') });
        }
      }); });
    });
    return out.sort(function (a, b) { return (a.fecha + a.hora).localeCompare(b.fecha + b.hora); }).slice(0, 3);
  }

  /* ---------- Mis datos / registro ---------- */
  function renderDatos(primeraVez) {
    document.title = 'Mis datos · Cong. Los Romeros';
    app.innerHTML = '<section class="login datos-pantalla"><div class="login-marca">' + svg('calendario', ' class="hero-logo"') + '<span>Cong. Los Romeros</span></div>' +
      '<p class="cargando-datos">Cargando…</p></section>';
    api('misDatos').then(function (r) {
      if (!r.ok) throw new Error(r.error);
      var nuevo = !r.registrado;
      var h = '<section class="login datos-pantalla"><div class="login-marca">' + svg('calendario', ' class="hero-logo"') + '<span>Cong. Los Romeros</span></div>' +
        '<h1>' + (nuevo ? 'Completa tus datos' : 'Mis datos') + '</h1>' +
        '<p>' + (nuevo ? 'Es la primera vez que entras con <strong>' + esc(r.correo) + '</strong>. Confirma quién eres para quedar registrado.' : 'Revisa que tus datos estén bien. Entras con ' + esc(r.correo) + '.') + '</p>' +
        '<form class="datos-form" id="datos-form">' +
        (nuevo
          ? '<label for="dt-nombre">Busca y elige tu nombre</label><input id="dt-nombre" list="dt-lista" autocomplete="off" placeholder="Escribe tu nombre o apellido" required>' +
            '<datalist id="dt-lista">' + r.nombres.map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>'
          : '<label>Tu nombre en los programas</label><div class="dt-fijo">' + esc(r.nombre) + '</div>') +
        '<label class="dt-check"><input type="checkbox" id="dt-corregir"> Mi nombre se escribe distinto</label>' +
        '<div id="dt-correcto-c" hidden><label for="dt-correcto">Nombre completo correcto</label><input id="dt-correcto" autocomplete="name" placeholder="Nombre y apellido, como quieres que aparezca"></div>' +
        '<label for="dt-apodo">¿Cómo te gusta que te llamen?</label><input id="dt-apodo" autocomplete="nickname" placeholder="Opcional, por ejemplo: Pepe" value="' + esc(r.apodo || '') + '">' +
        '<label for="dt-tel">Teléfono con WhatsApp</label><input id="dt-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+56 9 1234 5678" value="' + esc(r.telefono || '') + '" required>' +
        (nuevo ? '' : (function () {
          var em = r.emergencia || {};
          return '<label for="dt-dir">Tu dirección</label><input id="dt-dir" autocomplete="street-address" placeholder="Calle, número, depto., comuna" value="' + esc(r.direccion || '') + '">' +
            '<div class="dt-mapa-c"><div id="dt-mapa" class="dt-mapa" aria-label="Mapa con la ubicación de tu casa"></div>' +
            '<p class="dt-nota" id="dt-mapa-nota">Cargando el mapa…</p>' +
            '<button type="button" class="enlace-boton" id="dt-aqui">Estoy en mi casa: usar mi ubicación actual</button></div>' +
            '<fieldset class="dt-grupo"><legend>Contacto de emergencia</legend>' +
            '<label for="dt-em-nom">Nombre</label><input id="dt-em-nom" autocomplete="off" value="' + esc(em.nombre || '') + '">' +
            '<label for="dt-em-par">Parentesco o relación</label><input id="dt-em-par" autocomplete="off" placeholder="Por ejemplo: hija, esposo, vecino" value="' + esc(em.parentesco || '') + '">' +
            '<label for="dt-em-dir">Dirección</label><input id="dt-em-dir" autocomplete="off" value="' + esc(em.direccion || '') + '">' +
            '<label for="dt-em-tel">Teléfono</label><input id="dt-em-tel" type="tel" inputmode="tel" autocomplete="off" placeholder="+56 9 1234 5678" value="' + esc(em.telefono || '') + '">' +
            '<p class="dt-nota">Queda en el directorio de la congregación, para usarlo en caso de emergencia. No se muestra a otros hermanos en la app.</p></fieldset>';
        })()) +
        (nuevo ? '' : '<p class="dt-nota">' + (r.confirmadosEl ? 'Confirmaste tus datos por última vez el ' + esc(fechaLarga(r.confirmadosEl)) + ' de ' + r.confirmadosEl.slice(0, 4) + '.' : 'Aún no has confirmado tus datos.') +
          ' Si todo está bien, toca el botón igual: así queda confirmado para este año.</p>') +
        '<p class="login-error" id="dt-msg" role="alert" hidden></p>' +
        '<button type="submit" class="btn" id="dt-enviar">' + (nuevo ? 'Confirmar y entrar' : estado.datos && estado.datos.confirmarDatos ? 'Confirmar mis datos' : 'Guardar') + '</button>' +
        (nuevo ? '<button type="button" class="enlace-boton" id="dt-salir">Entrar con otra cuenta</button>' : '<a class="enlace-boton" href="#">Volver</a>') +
        '</form></section>';
      app.innerHTML = h;
      document.getElementById('dt-corregir').addEventListener('change', function (e) { document.getElementById('dt-correcto-c').hidden = !e.target.checked; });
      var pin = { valido: false, marker: null };
      if (!nuevo) iniciarMapaDatos(r.ubicacion, pin);
      var bs = document.getElementById('dt-salir');
      if (bs) bs.addEventListener('click', function () { salir(); });
      document.getElementById('datos-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = document.getElementById('dt-msg');
        var nombre = nuevo ? document.getElementById('dt-nombre').value.trim() : r.nombre;
        if (nuevo && r.nombres.indexOf(nombre) < 0) { msg.hidden = false; msg.textContent = 'Elige tu nombre tal como aparece en la lista. Si no estás, habla con un anciano.'; return; }
        var datos = {
          nombre: nombre,
          nombreCorrecto: document.getElementById('dt-corregir').checked ? document.getElementById('dt-correcto').value.trim() : '',
          apodo: document.getElementById('dt-apodo').value.trim(),
          telefono: document.getElementById('dt-tel').value.trim()
        };
        if (!nuevo) {
          var val = function (id) { return document.getElementById(id).value.trim(); };
          datos.direccion = val('dt-dir');
          if (pin.valido && pin.marker) { var ll = pin.marker.getLatLng(); datos.ubicacion = { lat: ll.lat, lng: ll.lng }; }
          datos.emergencia = { nombre: val('dt-em-nom'), parentesco: val('dt-em-par'), direccion: val('dt-em-dir'), telefono: val('dt-em-tel') };
        }
        document.getElementById('dt-enviar').disabled = true;
        msg.hidden = true;
        api('actualizarDatos', datos).then(function (res) {
          if (!res.ok) throw new Error(res.error);
          if (nuevo && res.registrado) {
            guardar(CLAVE_SESION, estado.token);
            aviso('¡Listo! Ya estás registrado.');
            location.hash = '';
            cargar();
          } else if (nuevo) {
            app.innerHTML = '<section class="login"><h1>¡Gracias!</h1><p>Recibimos tus datos. Un anciano los confirmará pronto y te avisaremos para que puedas entrar.</p>' +
              '<button type="button" class="btn" id="dt-ok">Entendido</button></section>';
            document.getElementById('dt-ok').addEventListener('click', function () { salir(); });
          } else {
            if (estado.datos) estado.datos.confirmarDatos = false;
            aviso(res.estado === 'Pendiente' ? 'Guardado. El cambio de nombre lo revisará un anciano.' : 'Tus datos quedaron confirmados. ¡Gracias!');
            location.hash = '';
            cargar();
          }
        }).catch(function (err) {
          if (err.message === 'sesion') return;
          msg.hidden = false;
          msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo guardar. Revisa tu conexión.';
          document.getElementById('dt-enviar').disabled = false;
        });
      });
    }).catch(function (e) {
      if (e.message === 'sesion') return;
      app.innerHTML = '<section class="login"><p class="login-error">' + esc(e.message || 'No se pudo cargar.') + '</p></section>';
    });
  }

  /* ---------- mapa de "Mis datos": pin que se puede mover ---------- */
  var LEAFLET = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
  function cargarLeaflet() {
    if (window.L) return Promise.resolve();
    if (!document.getElementById('leaflet-css')) {
      var l = document.createElement('link'); l.id = 'leaflet-css'; l.rel = 'stylesheet'; l.href = LEAFLET + 'leaflet.min.css'; document.head.appendChild(l);
    }
    return cargarScript(LEAFLET + 'leaflet.min.js');
  }
  /** pin = { valido, marker }: valido cuando el pin está en una ubicación real (guardada, buscada, arrastrada o del GPS). */
  function iniciarMapaDatos(u, pin) {
    var nota = document.getElementById('dt-mapa-nota'), cont = document.getElementById('dt-mapa');
    var texto = function (t) { if (nota) nota.textContent = t; };
    var CONCON = [-32.93, -71.52];
    cargarLeaflet().then(function () {
      if (!document.body.contains(cont)) return;
      var tiene = u && u.lat != null && u.lng != null;
      var mapa = L.map(cont, { zoomControl: true, attributionControl: true }).setView(tiene ? [u.lat, u.lng] : CONCON, tiene ? 17 : 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(mapa);
      pin.marker = L.marker(tiene ? [u.lat, u.lng] : CONCON, { draggable: true, autoPan: true }).addTo(mapa);
      pin.valido = !!tiene;
      var arrastrado = false;
      var listo = function (t) { pin.valido = true; texto(t); };
      texto(tiene ? (u.confirmada ? 'Esta es la ubicación que confirmaste. Si no está bien, mueve el pin hasta tu casa.' : 'Revisa que el pin esté en tu casa. Si no, arrástralo hasta el lugar correcto.')
        : 'Escribe tu dirección y te mostraremos el lugar; luego ajusta el pin si hace falta.');
      pin.marker.on('dragend', function () { arrastrado = true; listo('Listo: guardaremos esta ubicación al tocar el botón de abajo.'); });
      mapa.on('click', function (e) { pin.marker.setLatLng(e.latlng); arrastrado = true; listo('Listo: guardaremos esta ubicación al tocar el botón de abajo.'); });
      // Al cambiar la dirección escrita, se busca y se mueve el pin (si no lo movió a mano)
      var dir = document.getElementById('dt-dir'), ultima = dir.value.trim();
      dir.addEventListener('change', function () {
        var v = dir.value.trim();
        if (!v || v === ultima || arrastrado) return;
        ultima = v;
        texto('Buscando la dirección en el mapa…');
        api('geocodificar', { texto: v }).then(function (g) {
          if (!g.ok) throw new Error(g.error);
          if (!g.encontrada) { texto('No encontramos esa dirección: mueve el pin hasta tu casa (puedes acercar el mapa).'); return; }
          pin.marker.setLatLng([g.lat, g.lng]); mapa.setView([g.lat, g.lng], 17);
          listo(g.exacta ? 'Revisa que el pin esté en tu casa. Si no, arrástralo.' : 'Encontramos la calle, pero quizás no el número: mueve el pin hasta tu casa.');
        }).catch(function () { texto('No se pudo buscar la dirección. Puedes mover el pin a mano.'); });
      });
      var aqui = document.getElementById('dt-aqui');
      if (!('geolocation' in navigator)) aqui.hidden = true;
      aqui.addEventListener('click', function () {
        texto('Obteniendo tu ubicación…');
        navigator.geolocation.getCurrentPosition(function (pos) {
          var ll = [pos.coords.latitude, pos.coords.longitude];
          pin.marker.setLatLng(ll); mapa.setView(ll, 18); arrastrado = true;
          listo('Usamos tu ubicación actual. Si no es exacta, ajusta el pin.');
        }, function () { texto('No pudimos obtener tu ubicación. Mueve el pin a mano.'); }, { enableHighAccuracy: true, timeout: 15000 });
      });
      setTimeout(function () { mapa.invalidateSize(); }, 200);
    }).catch(function () { texto('No se pudo cargar el mapa. Puedes guardar tus datos igual.'); if (cont) cont.hidden = true; });
  }

  /* ---------- informe mensual ---------- */
  // Informe de un hijo (el papá lo envía desde su app)
  function abrirInformeHijo(i) {
    var inf = estado.datos.informe, x = inf && (inf.hijos || [])[i];
    if (!x) return;
    abrirInforme({ nombre: x.nombre, informe: x.enviado, servicio: x.servicio, hijo: true });
  }
  // para = { nombre, informe } cuando un superintendente ingresa el de otra persona; null = el propio
  function abrirInforme(para, mesOtro, alGuardar) {
    var d = estado.datos, inf = d.informe || {};
    var previo = para ? para.informe : inf.enviado;
    var mes = mesOtro || inf.mes;
    var mesNom = mesOtro ? (estado.informesDatos && estado.informesDatos.mesNombre) || mesOtro : inf.mesNombre;
    var servicio = (previo && previo.servicio) || (para ? para.servicio || 'Publicador' : inf.servicio) || 'Publicador';
    var participo = previo ? String(previo.participo || 'Sí') : 'Sí';
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="if-t">' +
      '<div class="editor-cab"><div id="if-t" class="editor-t">Informe de ' + esc(mesNom) + '</div>' +
      '<div class="editor-d">' + esc(para ? para.nombre : d.usuario.nombre) + '</div></div>' +
      '<label for="if-serv">Servicio</label><select id="if-serv">' + ['Publicador', 'Precursor Auxiliar', 'Precursor Regular'].map(function (x) {
        return '<option' + (x === servicio ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>' +
      '<label>¿Participó en el ministerio?</label><div class="si-no">' +
      '<label class="mz"><input type="radio" name="if-part" value="Sí"' + (/^s/i.test(participo) ? ' checked' : '') + '><span>Sí</span></label>' +
      '<label class="mz"><input type="radio" name="if-part" value="No"' + (/^n/i.test(participo) ? ' checked' : '') + '><span>No</span></label></div>' +
      '<div class="rg-fila"><div><label for="if-est">Estudios bíblicos</label><input id="if-est" type="number" min="0" max="99" inputmode="numeric" value="' + esc(previo && previo.estudios !== '' && previo.estudios != null ? previo.estudios : 0) + '"></div>' +
      '<div id="if-horas-c"><label for="if-horas">Horas</label><input id="if-horas" type="number" min="0" max="300" step="0.5" inputmode="decimal" value="' + esc(previo && previo.horas ? previo.horas : '') + '"></div></div>' +
      '<div id="if-otros-c"><label for="if-otros">Horas otros servicios</label><input id="if-otros" type="number" min="0" max="300" step="0.5" inputmode="decimal" placeholder="Ej.: LDC, Escuela de precursores" value="' + esc(previo && previo.otros ? previo.otros : '') + '"></div>' +
      '<label for="if-com" id="if-com-l">Comentarios</label><textarea id="if-com" rows="2" placeholder="Opcional">' + esc(previo ? previo.comentarios || '' : '') + '</textarea>' +
      '<p class="editor-msg" id="if-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="if-cancelar">Cancelar</button><button type="submit" class="btn" id="if-guardar">Enviar informe</button></div></form>';
    document.body.appendChild(cont);
    var horasVisibles = function () {
      var serv = document.getElementById('if-serv').value;
      document.getElementById('if-horas-c').hidden = !/precursor/i.test(serv);
      document.getElementById('if-otros-c').hidden = serv !== 'Precursor Regular';
      var pideNota = serv === 'Precursor Regular' && +document.getElementById('if-otros').value > 0;
      document.getElementById('if-com-l').textContent = pideNota ? 'Comentarios (indica a qué corresponden las horas de otros servicios)' : 'Comentarios';
      document.getElementById('if-com').placeholder = pideNota ? 'Ej.: 20 h LDC' : 'Opcional';
    };
    horasVisibles();
    document.getElementById('if-serv').addEventListener('change', horasVisibles);
    document.getElementById('if-otros').addEventListener('input', horasVisibles);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('if-cancelar').addEventListener('click', cerrar);
    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('if-msg');
      var datos = {
        mes: mes, nombre: para ? para.nombre : '',
        servicio: document.getElementById('if-serv').value,
        participo: (cont.querySelector('input[name="if-part"]:checked') || {}).value || 'Sí',
        estudios: document.getElementById('if-est').value,
        horas: document.getElementById('if-horas').value,
        otros: document.getElementById('if-serv').value === 'Precursor Regular' ? document.getElementById('if-otros').value : '',
        comentarios: document.getElementById('if-com').value
      };
      if (+datos.otros > 0 && !datos.comentarios.trim()) { msg.textContent = 'Indica en comentarios a qué corresponden las horas de otros servicios (por ejemplo, LDC).'; document.getElementById('if-com').focus(); return; }
      if (/precursor/i.test(datos.servicio) && datos.participo === 'Sí' && !datos.horas) { msg.textContent = 'Indica las horas.'; return; }
      document.getElementById('if-guardar').disabled = true;
      msg.textContent = 'Enviando…';
      api('informe', datos).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        cerrar();
        aviso('Informe enviado. ¡Gracias!');
        // Marcarlo enviado de inmediato (la recarga lo confirma)
        var inf = estado.datos.informe;
        if (!para && inf && mes === inf.mes) {
          inf.enviado = { servicio: datos.servicio, participo: datos.participo, estudios: datos.estudios, horas: datos.horas, otros: datos.otros, comentarios: datos.comentarios, origen: 'app' };
          inf.servicio = datos.servicio;
          render();
        }
        if (para && para.hijo && inf && mes === inf.mes) {
          (inf.hijos || []).forEach(function (x) {
            if (x.nombre === para.nombre) { x.enviado = { servicio: datos.servicio, participo: datos.participo, estudios: datos.estudios, horas: datos.horas, otros: datos.otros, comentarios: datos.comentarios, origen: 'app' }; x.servicio = datos.servicio; }
          });
          render();
        }
        if (alGuardar) alGuardar(); else cargar();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo enviar. Revisa tu conexión.';
        document.getElementById('if-guardar').disabled = false;
      });
    });
  }

  var VISTAS_INFORMES = [['falta', 'Quién falta'], ['actividad', 'Actividad'], ['precursores', 'Precursores'], ['s1', 'S-1']];
  function pestanasInformes(vista) {
    var todos = estado.datos.informe.verTodos;
    var analisis = vista === 'grupo'
      ? '<button type="button" class="link-analisis" data-vista="falta">' + SVG_ATRAS + 'Volver a los informes del mes</button>'
      : '<button type="button" class="link-analisis" data-vista="grupo">' + svg('conteo') + (todos ? 'Ver análisis por grupo' : 'Ver análisis de mi grupo') + SVG_CHEVRON + '</button>';
    if (vista === 'grupo') return analisis;
    return analisis + '<div class="filtros vistas-inf" role="tablist" aria-label="Tipo de informe">' + VISTAS_INFORMES.filter(function (v) { return v[0] !== 's1' || todos; }).map(function (v) {
      return '<button type="button" role="tab" class="filtro' + (v[0] === vista ? ' activo' : '') + '" aria-selected="' + (v[0] === vista) + '" data-vista="' + v[0] + '">' + v[1] + '</button>';
    }).join('') + '</div>';
  }
  // Quien ve todos los grupos puede filtrar por uno (se recuerda en este teléfono)
  function filtroGrupoHTML(grupos) {
    var sel = estado.filtroGrupo || 'todos';
    if (sel !== 'todos' && grupos.map(String).indexOf(String(sel)) < 0) sel = estado.filtroGrupo = 'todos';
    if (!estado.datos.informe.verTodos || grupos.length < 2) { estado.filtroGrupo = 'todos'; return ''; }
    return '<div class="filtros terr-chips" role="group" aria-label="Grupo"><button type="button" class="filtro' + (sel === 'todos' ? ' activo' : '') + '" data-fgrupo="todos">Todos</button>' +
      grupos.map(function (g) { return '<button type="button" class="filtro' + (String(sel) === String(g) ? ' activo' : '') + '" data-fgrupo="' + g + '">' + g + '</button>'; }).join('') + '</div>';
  }
  function pasaFiltroGrupo(g) { var sel = estado.filtroGrupo || 'todos'; return sel === 'todos' || String(sel) === String(g); }
  function enlazarFiltroGrupo(volver) {
    app.querySelectorAll('[data-fgrupo]').forEach(function (b) {
      b.addEventListener('click', function () { estado.filtroGrupo = b.getAttribute('data-fgrupo'); guardar('informes-grupo', estado.filtroGrupo); volver(); });
    });
  }
  function enlazarPestanas() {
    app.querySelectorAll('[data-vista]').forEach(function (b) {
      b.addEventListener('click', function () { estado.informesVista = b.getAttribute('data-vista'); renderInformes(); });
    });
  }

  function renderInformes() {
    if (estado.filtroGrupo == null) estado.filtroGrupo = leer('informes-grupo') || 'todos';
    var vista = estado.informesVista || 'falta';
    if (vista === 'grupo') { renderReporte(vista); return; }
    if (vista === 's1' && !estado.datos.informe.verTodos) vista = 'falta';
    if (vista !== 'falta') { renderReporte(vista); return; }
    document.title = 'Informes · Cong. Los Romeros';
    var t = estado.informesDatos;
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button>' +
      '<h1>Informes' + (t ? ' de ' + esc(t.mesNombre) : '') + '</h1></div></div>' + pestanasInformes('falta');
    var mesPedido = estado.informesMes || estado.datos.informe.mes;
    if (!t || t.mes !== mesPedido) {
      app.innerHTML = h + '<p class="vacio">Cargando informes…</p>';
      document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
      enlazarPestanas();
      api('informes', { mes: mesPedido }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        estado.informesDatos = r;
        if (location.hash === '#informes') renderInformes();
      }).catch(function (e) { if (e.message !== 'sesion') aviso(e.message || 'No se pudo cargar.', true); });
      return;
    }
    var esActual = t.mes === estado.datos.informe.mes;
    h += '<div class="meses-nav"><button type="button" class="filtro" data-mes="' + esc(t.mesAnterior) + '">‹ ' + esc(MESES[+t.mesAnterior.slice(5, 7) - 1]) + '</button>' +
      (esActual ? '' : '<button type="button" class="filtro" data-mes="' + esc(estado.datos.informe.mes) + '">Volver al mes actual ›</button>') + '</div>';
    var verEnviados = !!estado.verEnviados;
    h += filtroGrupoHTML(t.grupos.map(function (g) { return g.grupo; }));
    h += '<button type="button" class="enlace-boton ver-enviados" id="ver-enviados">' + (verEnviados ? 'Mostrar solo los pendientes' : 'Mostrar también los que ya enviaron') + '</button>';
    var completos = [];
    t.grupos.filter(function (g) { return pasaFiltroGrupo(g.grupo); }).forEach(function (g) {
      var faltan = g.miembros.filter(function (m) { return !m.informe && !m.inactivo; });
      var inact = g.miembros.filter(function (m) { return !m.informe && m.inactivo; });
      var lista = verEnviados ? g.miembros : faltan;
      if (!lista.length) { completos.push(g.grupo); return; }
      var aCuenta = g.enviados + inact.length;
      h += '<article class="terr"><div class="terr-cab"><span class="terr-n">' + g.grupo + '</span><div><div class="terr-t">Grupo ' + g.grupo + '</div>' +
        '<div class="terr-u' + (faltan.length ? ' viejo' : '') + '">' + (faltan.length ? 'Faltan ' + faltan.length + ' · ' : 'Completo · ') + g.enviados + ' de ' + g.miembros.length + ' enviaron' + (inact.length ? ' · ' + inact.length + ' inactivo' + (inact.length === 1 ? '' : 's') : '') + '</div></div></div>' +
        '<div class="terr-barra"><span style="width:' + (g.miembros.length ? Math.round(100 * aCuenta / g.miembros.length) : 0) + '%"></span></div>' +
        (verEnviados ? '<div class="terr-cifra">Participaron ' + g.participaron + ' · Horas (precursores) ' + g.horas + (g.otros ? ' + ' + g.otros + ' otros servicios' : '') + ' · Estudios ' + g.estudios + '</div>' : '') +
        '<div class="miembros">' + lista.map(function (m) {
          var x = m.informe;
          var wa = !x && !m.inactivo && esActual ? '<a class="btn wa wa-mini" target="_blank" rel="noopener" href="' + esc(whatsappURL(m.telefono, mensajeInforme(m.nombre, t.mesNombre))) + '" aria-label="Recordar por WhatsApp a ' + esc(m.nombre) + '">' + svg('chat') + 'Recordar</a>' : '';
          var det = x ? esc((/^n/i.test(String(x.participo)) ? 'No participó' : 'Participó') + (x.horas ? ' · ' + x.horas + ' h' : '') + (+x.otros ? ' + ' + x.otros + ' h otros' : '') + (+x.estudios ? ' · ' + x.estudios + ' est.' : '') + (/precursor/i.test(x.servicio) ? ' · ' + x.servicio : ''))
            : m.inactivo ? 'No predicó (inactivo) · tocar si informó' : 'Pendiente · tocar para ingresar';
          return '<div class="miembro-fila">' + '<button type="button" class="miembro' + (x || m.inactivo ? ' ok' : '') + '" data-miembro="' + esc(m.nombre) + '">' +
            '<span class="m-nombre">' + esc(m.nombre) + '</span><span class="m-det">' + det + '</span></button>' + wa + '</div>';
        }).join('') + '</div></article>';
    });
    if (completos.length) h += '<p class="grupos-completos">' + svg('check') + (completos.length === 1 ? 'Grupo ' + completos[0] + ' completo' : 'Grupos ' + completos.join(', ') + ' completos') + '</p>';
    if (!t.grupos.length) h += '<p class="vacio">No hay personas con grupo asignado en el directorio.</p>';
    app.innerHTML = h;
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    enlazarPestanas();
    enlazarFiltroGrupo(renderInformes);
    document.getElementById('ver-enviados').addEventListener('click', function () { estado.verEnviados = !estado.verEnviados; renderInformes(); });
    app.querySelectorAll('[data-mes]').forEach(function (b) {
      b.addEventListener('click', function () { estado.informesMes = b.getAttribute('data-mes'); renderInformes(); });
    });
    app.querySelectorAll('[data-miembro]').forEach(function (b) {
      b.addEventListener('click', function () {
        var nombre = b.getAttribute('data-miembro'), m = null;
        t.grupos.forEach(function (g) { g.miembros.forEach(function (x) { if (x.nombre === nombre) m = x; }); });
        abrirInforme(m, t.mes, function () { estado.informesDatos = null; renderInformes(); if (norm(nombre) === norm(estado.datos.usuario.nombre)) cargar(); });
      });
    });
  }

  /* ---------- Reportes de informes (actividad, precursores, S-1) ---------- */
  function mesNombre(ym) { return mayuscula(MESES[+String(ym).slice(5, 7) - 1]) + ' ' + String(ym).slice(0, 4); }
  function mesSumar(ym, n) { var d = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1 + n, 1); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }

  function renderReporte(vista) {
    document.title = 'Informes · Cong. Los Romeros';
    var inf = estado.datos.informe;
    var mes = estado.reporteMes || inf.mes, anio = estado.reporteAnio || 0;
    var clave = vista + '|' + (vista === 'precursores' ? anio : vista === 'grupo' ? (estado.analisisGrupo || '') : mes);
    estado.reportes = estado.reportes || {};
    var r = estado.reportes[clave];
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button><h1>Informes</h1></div></div>' + pestanasInformes(vista);
    var fin = function () {
      app.innerHTML = h;
      document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
      enlazarPestanas();
    };
    if (!r) {
      h += '<p class="vacio">Cargando…</p>';
      fin();
      api('reportes', vista === 'precursores' ? { tipo: vista, anio: anio || '' } : vista === 'grupo' ? { tipo: vista, grupo: estado.analisisGrupo || '' } : { tipo: vista, mes: mes }).then(function (x) {
        if (!x.ok) throw new Error(x.error);
        estado.reportes[clave] = x;
        if (vista === 'grupo') { estado.analisisGrupo = x.grupo; estado.reportes['grupo|' + x.grupo] = x; }
        if (location.hash === '#informes' && (estado.informesVista || 'falta') === vista) renderReporte(vista);
      }).catch(function (e) {
        if (e.message === 'sesion') return;
        estado.informesVista = 'falta';
        aviso(e.message || 'No se pudo cargar.', true);
        if (location.hash === '#informes') renderInformes();
      });
      return;
    }
    var navMes = function () {
      return '<div class="meses-nav"><button type="button" class="filtro" data-rmes="' + mesSumar(r.mes, -1) + '">‹ ' + esc(mayuscula(MESES[+mesSumar(r.mes, -1).slice(5, 7) - 1])) + '</button>' +
        '<strong class="mes-actual">' + esc(mesNombre(r.mes)) + '</strong>' +
        (r.mes < r.mesActual ? '<button type="button" class="filtro" data-rmes="' + mesSumar(r.mes, 1) + '">' + esc(mayuscula(MESES[+mesSumar(r.mes, 1).slice(5, 7) - 1])) + ' ›</button>' : '') + '</div>';
    };
    var avisoHistorial = r.historialCargado === 0
      ? '<p class="ayuda-editar">Aún no se carga el historial anterior a la app: los publicadores activos se cuentan solo con los meses informados aquí.</p>' : '';

    if (vista === 'grupo') {
      h += analisisGrupoHTML(r);
    } else if (vista === 's1') {
      var t = r.s1, a = r.asistencia || {};
      h += navMes() + '<section class="tarjeta s88"><div class="s1-cab"><strong>Informe de la congregación (S-1) · ' + esc(mesNombre(r.mes)) + '</strong>' +
        (r.urlS1 ? '<a class="s1-abrir" href="' + esc(r.urlS1) + '" target="_blank" rel="noopener">Abrir planilla</a>' : '') + '</div>' +
        '<table><tbody>' +
        '<tr><td>Publicadores activos <small class="s1-nota">(informaron al menos una vez en los últimos ' + r.mesesActivo + ' meses)</small></td><td><b>' + t.activos + '</b></td></tr>' +
        '<tr><td>Promedio de asistencia fin de semana</td><td>' + (a.finde ? a.finde.promedio : '—') + '</td></tr>' +
        '<tr><td>Promedio de asistencia entre semana</td><td>' + (a.semana ? a.semana.promedio : '—') + '</td></tr>' +
        '</tbody></table>' +
        '<table><thead><tr><th></th><th>Informan</th><th>Horas</th><th>Cursos</th></tr></thead><tbody>' +
        '<tr><td>Publicadores</td><td>' + t.publicadores.informaron + '</td><td>—</td><td>' + t.publicadores.estudios + '</td></tr>' +
        '<tr><td>Precursores auxiliares</td><td>' + t.auxiliares.informaron + '</td><td>' + t.auxiliares.horas + '</td><td>' + t.auxiliares.estudios + '</td></tr>' +
        '<tr><td>Precursores regulares</td><td>' + t.regulares.informaron + '</td><td>' + t.regulares.horas + (t.regulares.otros ? ' <small>+' + t.regulares.otros + '</small>' : '') + '</td><td>' + t.regulares.estudios + '</td></tr>' +
        '</tbody></table>' +
        (t.noParticiparon ? '<p class="terr-cifra">' + t.noParticiparon + ' informaron que no participaron (no se cuentan arriba).</p>' : '') + '</section>';
      h += '<section class="tarjeta s88"><strong>Por grupo</strong><table><thead><tr><th>Grupo</th><th>Informaron</th><th>Activos</th><th>Faltan</th></tr></thead><tbody>' +
        r.grupos.map(function (g) { return '<tr><td>Grupo ' + g.grupo + '</td><td>' + g.informaron + ' de ' + g.miembros + '</td><td>' + g.activos + '</td><td' + (g.faltan ? ' class="falta"' : '') + '>' + g.faltan + '</td></tr>'; }).join('') +
        '</tbody></table></section>';
      if (r.historia.length > 1) {
        var max = Math.max.apply(null, r.historia.map(function (x) { return x.informaron; }).concat([1]));
        h += '<section class="tarjeta s88"><strong>Mes a mes</strong><div class="s88-scroll"><table><thead><tr><th>Mes</th><th>Activos</th><th>Informaron</th><th>Horas</th><th>Cursos</th></tr></thead><tbody>' +
          r.historia.slice().reverse().map(function (x) {
            return '<tr><td>' + esc(mayuscula(MESES[+x.mes.slice(5, 7) - 1]).slice(0, 3) + ' ' + x.mes.slice(2, 4)) + '</td><td>' + x.activos + '</td><td><span class="mini-barra"><span style="width:' + Math.round(100 * x.informaron / max) + '%"></span></span>' + x.informaron + '</td><td>' + x.horas + '</td><td>' + x.estudios + '</td></tr>';
          }).join('') + '</tbody></table></div></section>';
      }
      h += avisoHistorial;
    } else if (vista === 'actividad') {
      var filtro = estado.actividadFiltro || 'todos';
      var tot = { activo: 0, inactivo: 0, sinDatos: 0 };
      r.grupos.filter(function (g) { return pasaFiltroGrupo(g.grupo); }).forEach(function (g) { tot.activo += g.activos; tot.inactivo += g.inactivos; tot.sinDatos += g.sinDatos; });
      var ETQ = { activo: 'Activo', inactivo: 'Inactivo', sinDatos: 'Sin datos' };
      h += navMes() + '<p class="ayuda-editar">Activo: informó haber participado al menos una vez en los últimos ' + r.mesesActivo + ' meses (hasta ' + esc(mesNombre(r.mes).toLowerCase()) + ').</p>' +
        '<div class="filtros" role="group" aria-label="Mostrar">' + [['todos', 'Todos (' + (tot.activo + tot.inactivo + tot.sinDatos) + ')'], ['activo', 'Activos (' + tot.activo + ')'], ['inactivo', 'Inactivos (' + tot.inactivo + ')'], ['sinDatos', 'Sin datos (' + tot.sinDatos + ')']].map(function (f) {
          return '<button type="button" class="filtro' + (filtro === f[0] ? ' activo' : '') + '" data-afiltro="' + f[0] + '">' + f[1] + '</button>';
        }).join('') + '</div>';
      h += filtroGrupoHTML(r.grupos.map(function (g) { return g.grupo; }));
      r.grupos.filter(function (g) { return pasaFiltroGrupo(g.grupo); }).forEach(function (g) {
        var l = g.personas.filter(function (x) { return filtro === 'todos' || x.estado === filtro; });
        if (!l.length) return;
        h += '<article class="terr"><div class="terr-cab"><span class="terr-n">' + g.grupo + '</span><div><div class="terr-t">Grupo ' + g.grupo + '</div>' +
          '<div class="terr-u">' + g.activos + ' activos · ' + g.inactivos + ' inactivos' + (g.sinDatos ? ' · ' + g.sinDatos + ' sin datos' : '') + '</div></div></div>' +
          '<div class="miembros">' + l.map(function (x) {
            return '<div class="act-fila"><span><span class="m-nombre">' + esc(x.nombre) + '</span><small>' + esc(x.servicio && /precursor/i.test(x.servicio) ? x.servicio + ' · ' : '') +
              (x.ultimo ? 'Último: ' + esc(mesNombre(x.ultimo).toLowerCase()) : x.estado === 'inactivo' ? 'Informó sin participar' : 'Sin informes registrados') + ' · ' + x.meses + ' de ' + r.mesesActivo + ' meses</small></span>' +
              '<span class="estado ' + (x.estado === 'activo' ? 'ok' : x.estado === 'inactivo' ? 'rech' : 'pend') + '">' + ETQ[x.estado] + '</span></div>';
          }).join('') + '</div></article>';
      });
      h += avisoHistorial;
    } else {
      h += '<div class="meses-nav"><button type="button" class="filtro" data-ranio="' + (r.anio - 1) + '">‹ ' + (r.anio - 1) + '</button><strong class="mes-actual">Año de servicio ' + r.anio + '</strong>' +
        (r.anio < r.anioActual ? '<button type="button" class="filtro" data-ranio="' + (r.anio + 1) + '">' + (r.anio + 1) + ' ›</button>' : '') + '</div>' +
        '<p class="ayuda-editar">Septiembre ' + (r.anio - 1) + ' a agosto ' + r.anio + '. Meta anual: ' + r.metaAnual + ' horas (esperado a la fecha: proporcional desde que empezó). Cuenta como precursor quien lo indicó en su informe' + (r.anio === r.anioActual ? '; en el año en curso, solo si su último informe es de precursor regular' : '') + '.</p>';
      var gruposP = r.precursores.map(function (x) { return x.grupo; }).filter(function (g, i, a) { return g && a.indexOf(g) === i; }).sort(function (a, b) { return a - b; });
      h += filtroGrupoHTML(gruposP);
      var precs = r.precursores.filter(function (x) { return pasaFiltroGrupo(x.grupo); });
      if (!precs.length) h += '<p class="vacio">No hay precursores regulares con informes en este año' + ((estado.filtroGrupo || 'todos') !== 'todos' ? ' en este grupo' : '') + '.</p>';
      precs.forEach(function (x) {
        var pct = Math.min(100, Math.round(100 * x.horas / r.metaAnual));
        var bien = x.horas >= x.meta;
        h += '<article class="terr"><div class="terr-cab"><span class="terr-n">' + (x.grupo || '–') + '</span><div><div class="terr-t">' + esc(x.nombre) + '</div>' +
          '<div class="terr-u' + (bien ? '' : ' viejo') + '">' + x.horas + ' h' + (x.otros ? ' + ' + x.otros + ' otros servicios' : '') + ' · ' + (r.anio === r.anioActual ? 'esperado a la fecha ' + x.meta : 'meta ' + r.metaAnual) + '</div></div></div>' +
          '<div class="terr-barra"><span style="width:' + pct + '%"></span></div>' +
          '<div class="s88-scroll s88"><table><thead><tr>' + r.meses.map(function (m) { return '<th>' + esc(m) + '</th>'; }).join('') + '</tr></thead><tbody><tr>' +
          x.meses.map(function (m) { return '<td>' + (m ? m.horas + (m.otros ? '<small>+' + m.otros + '</small>' : '') : '·') + '</td>'; }).join('') + '</tr></tbody></table></div>' +
          '<div class="terr-cifra">' + x.informados + ' mes(es) como precursor regular · cursos promedio ' + (x.informados ? Math.round(10 * x.estudios / x.informados) / 10 : 0) +
          (x.anterior ? ' · año ' + x.anterior.anio + ': ' + x.anterior.horas + ' h' : '') + '</div></article>';
      });
      var guard = r.guardados.filter(function (g) { return g.grupo == null || pasaFiltroGrupo(g.grupo); });
      if (guard.length) {
        h += '<section class="tarjeta s88"><strong>Años anteriores</strong><div class="s88-scroll"><table><thead><tr><th>Precursor</th><th>Año</th><th>Meses</th><th>Horas</th></tr></thead><tbody>' +
          guard.map(function (g) { return '<tr><td>' + esc(g.nombre) + '</td><td>' + g.anio + '</td><td>' + g.meses + '</td><td>' + g.horas + (g.otros ? ' <small>+' + g.otros + '</small>' : '') + '</td></tr>'; }).join('') +
          '</tbody></table></div></section>';
      }
    }
    fin();
    app.querySelectorAll('[data-rmes]').forEach(function (b) { b.addEventListener('click', function () { estado.reporteMes = b.getAttribute('data-rmes'); renderReporte(vista); }); });
    app.querySelectorAll('[data-ranio]').forEach(function (b) { b.addEventListener('click', function () { estado.reporteAnio = +b.getAttribute('data-ranio'); renderReporte(vista); }); });
    app.querySelectorAll('[data-afiltro]').forEach(function (b) { b.addEventListener('click', function () { estado.actividadFiltro = b.getAttribute('data-afiltro'); renderReporte(vista); }); });
    enlazarFiltroGrupo(function () { renderReporte(vista); });
    app.querySelectorAll('[data-agrupo]').forEach(function (b) { b.addEventListener('click', function () { estado.analisisGrupo = +b.getAttribute('data-agrupo'); renderReporte(vista); }); });
  }

  function graficoInformaron(serie) {
    var W = 320, H = 150, izq = 28, abajo = 22, arriba = 14, ancho = (W - izq - 4) / serie.length, alto = H - abajo - arriba;
    var y = function (v) { return arriba + alto * (1 - v / 100); };
    var g = '<svg class="graf" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Porcentaje del grupo que informó cada mes, comparado con la congregación">';
    [0, 50, 100].forEach(function (v) { g += '<line class="graf-grid" x1="' + izq + '" x2="' + W + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="graf-eje" x="' + (izq - 4) + '" y="' + (y(v) + 3) + '" text-anchor="end">' + v + '%</text>'; });
    serie.forEach(function (m, i) {
      var x = izq + i * ancho + 2, bw = Math.max(4, ancho - 4), top = y(m.pct), alt = Math.max(0, y(0) - top);
      g += '<g class="graf-col"><title>' + esc(mesNombre(m.mes)) + ': informó ' + m.pct + '% del grupo (' + m.informaron + ') · congregación ' + m.pctCong + '%</title>' +
        '<rect class="graf-hit" x="' + (izq + i * ancho) + '" y="' + arriba + '" width="' + ancho + '" height="' + alto + '"/>' +
        '<path class="graf-barra" d="M' + x + ',' + y(0) + 'V' + (top + Math.min(4, alt)) + 'q0,-4 4,-4h' + (bw - 8) + 'q4,0 4,4V' + y(0) + 'Z"/></g>';
      if (i % 2 === serie.length % 2 || serie.length <= 6) g += '<text class="graf-eje" x="' + (x + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(MESES[+m.mes.slice(5, 7) - 1].slice(0, 3)) + '</text>';
    });
    g += '<polyline class="graf-linea" points="' + serie.map(function (m, i) { return (izq + i * ancho + ancho / 2) + ',' + y(m.pctCong); }).join(' ') + '"/>';
    var u = serie[serie.length - 1];
    if (u) g += '<text class="graf-valor" x="' + (izq + (serie.length - 1) * ancho + ancho / 2) + '" y="' + (y(u.pct) - 4) + '" text-anchor="middle">' + u.pct + '%</text>';
    return g + '</svg><div class="graf-leyenda"><span><i class="lg-barra"></i>Grupo</span><span><i class="lg-linea"></i>Congregación</span></div>';
  }

  function analisisGrupoHTML(r) {
    var h = '';
    if (r.gruposLista.length > 1) h += '<div class="filtros terr-chips" role="group" aria-label="Grupo">' + r.gruposLista.map(function (g) {
      return '<button type="button" class="filtro' + (g === r.grupo ? ' activo' : '') + '" data-agrupo="' + g + '">' + g + '</button>';
    }).join('') + '</div>';
    var s = r.resumen, u = r.serie[r.serie.length - 1] || { informaron: 0, pct: 0, participaron: 0 }, ant = r.serie[r.serie.length - 2];
    var dif = function (a, b) { if (b == null) return ''; var d = a - b; return d ? ' <small class="' + (d > 0 ? 'sube' : 'baja') + '">' + (d > 0 ? '▲ ' : '▼ ') + Math.abs(d) + '</small>' : ' <small>=</small>'; };
    h += '<section class="tarjeta"><div class="an-tit"><strong>Grupo ' + r.grupo + '</strong><span>' + r.miembros + ' personas · ' + esc(mesNombre(r.mesActual).toLowerCase()) + '</span></div>' +
      '<div class="an-cifras">' +
      '<div><b>' + u.informaron + dif(u.informaron, ant && ant.informaron) + '</b><span>informaron (' + u.pct + '%)</span></div>' +
      '<div><b>' + s.activos + '</b><span>activos</span></div>' +
      '<div><b>' + s.irregulares + '</b><span>irregulares</span></div>' +
      '<div><b>' + s.inactivos + '</b><span>inactivos</span></div>' +
      '</div>' + (s.sinDatos ? '<p class="terr-cifra">' + s.sinDatos + ' sin ningún informe registrado.</p>' : '') +
      '<p class="terr-cifra">Irregular: activo, pero no informó participación en alguno de los últimos ' + r.mesesActivo + ' meses.</p></section>';
    if (r.serie.length > 1) {
      h += '<section class="tarjeta"><strong>Cuántos informan, mes a mes</strong>' + graficoInformaron(r.serie) +
        '<details class="terr-h"><summary>Ver tabla</summary><div class="s88-scroll s88"><table><thead><tr><th>Mes</th><th>Informaron</th><th>Particip.</th><th>Horas prec.</th><th>Cursos</th><th>Aux.</th></tr></thead><tbody>' +
        r.serie.map(function (m) { return '<tr><td>' + esc(mayuscula(MESES[+m.mes.slice(5, 7) - 1]).slice(0, 3) + ' ' + m.mes.slice(2, 4)) + '</td><td>' + m.informaron + ' (' + m.pct + '%)</td><td>' + m.participaron + '</td><td>' + m.horas + '</td><td>' + m.estudios + '</td><td>' + m.auxiliares + '</td></tr>'; }).join('') +
        '</tbody></table></div></details></section>';
    }
    if (r.atencion.length) {
      h += '<section class="tarjeta"><strong>Para prestar atención</strong><div class="miembros">' + r.atencion.map(function (x) {
        var wa = x.telefono && !/reactiv/i.test(x.motivo) ? '<a class="btn wa wa-mini" target="_blank" rel="noopener" href="' + esc(whatsappURL(x.telefono, 'Hola ' + primerNombre(x.nombre) + ', ¿cómo estás?')) + '" aria-label="Escribir por WhatsApp a ' + esc(x.nombre) + '">' + svg('chat') + 'Escribir</a>' : '';
        return '<div class="act-fila"><span><span class="m-nombre">' + esc(x.nombre) + '</span><small>' + esc(x.motivo) + '</small></span>' + wa + '</div>';
      }).join('') + '</div></section>';
    }
    if (r.precursores.length || r.auxiliares.length) {
      h += '<section class="tarjeta"><strong>Precursores · año de servicio ' + r.anio + '</strong>' + r.precursores.map(function (x) {
        return '<div class="an-prec"><div><span class="m-nombre">' + esc(x.nombre) + '</span><small class="' + (x.horas >= x.meta ? '' : 'baja') + '">' + x.horas + ' h' + (x.otros ? ' + ' + x.otros + ' crédito' : '') + ' de ' + x.meta + ' esperadas</small></div>' +
          '<div class="terr-barra"><span style="width:' + Math.min(100, Math.round(100 * x.horas / 600)) + '%"></span></div></div>';
      }).join('') + (r.auxiliares.length ? '<p class="terr-cifra">Auxiliares en ' + esc(mesNombre(r.mesActual).toLowerCase()) + ': ' + r.auxiliares.map(function (x) { return esc(x.nombre) + ' (' + x.horas + ' h)'; }).join(', ') + '</p>' : '') + '</section>';
    }
    if (r.puntualidad.length) {
      h += '<section class="tarjeta s88"><strong>Puntualidad</strong><p class="terr-cifra">Día del mes siguiente en que se enviaron los informes en la app.</p><table><thead><tr><th>Mes</th><th>Enviados</th><th>Hasta el 10</th><th>Día típico</th><th>Último</th></tr></thead><tbody>' +
        r.puntualidad.map(function (p) { return '<tr><td>' + esc(mayuscula(MESES[+p.mes.slice(5, 7) - 1])) + '</td><td>' + p.enviados + '</td><td>' + p.antesDel10 + '</td><td>' + p.mediana + '</td><td>' + p.ultimo + '</td></tr>'; }).join('') + '</tbody></table></section>';
    }
    var ETQ = { activo: 'Activo', irregular: 'Irregular', inactivo: 'Inactivo', sinDatos: 'Sin datos' };
    h += '<details class="cfg-sec"><summary>Todas las personas del grupo</summary>' + r.personas.map(function (x) {
      return '<div class="act-fila"><span><span class="m-nombre">' + esc(x.nombre) + '</span><small>' + (x.ultimo ? 'Último: ' + esc(mesNombre(x.ultimo).toLowerCase()) : 'Sin participación registrada') + ' · ' + x.meses + ' de ' + r.mesesActivo + ' meses</small></span>' +
        '<span class="estado ' + (x.estado === 'activo' ? 'ok' : x.estado === 'irregular' ? 'pend' : x.estado === 'inactivo' ? 'rech' : 'neutro') + '">' + ETQ[x.estado] + '</span></div>';
    }).join('') + '</details>';
    return h;
  }

  /* ---------- Configuración (admin) y permisos (encargados) ---------- */
  var CAMPOS_LISTA = ['Visible para', 'Estados visibles para', 'Pueden editar', 'Pueden confirmar', 'Pueden ver informes'];
  var AYUDA_CAMPOS = {
    'Pueden editar': 'Además del responsable, quiénes editan y aprueban este programa.',
    'Pueden confirmar': 'Quiénes ven los estados y marcan si cada uno confirmó, sin cambiar al asignado.',
    'Visible para': 'Quiénes ven el programa (vacío = todos).',
    'Estados visibles para': 'Quiénes ven si cada asignado confirmó.',
    'Pueden ver informes': 'Además del superintendente y el auxiliar, quiénes ven y anotan los informes de este grupo.',
    'Responsable (correo)': 'Correo del responsable: edita, aprueba y da permisos.',
    'Superintendente': 'Ve los informes del grupo y recibe los recordatorios de los que faltan.',
    'Auxiliar': 'Igual que el superintendente.'
  };
  function listaValores(v) { return String(v || '').split(/[,;]+/).map(function (x) { return x.trim(); }).filter(Boolean); }

  function renderConfig() {
    var admin = estado.datos.config.admin;
    var titulo = admin ? 'Configuración' : 'Permisos';
    document.title = titulo + ' · Cong. Los Romeros';
    var c = estado.config;
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Inicio</button><h1>' + titulo + '</h1></div></div>';
    if (!c) {
      app.innerHTML = h + '<p class="vacio">Cargando…</p>';
      document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
      api('config', { op: 'leer' }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        estado.config = r;
        if (/^#(config|permisos)$/.test(location.hash)) renderConfig();
      }).catch(function (e) { if (e.message !== 'sesion') aviso(e.message || 'No se pudo cargar.', true); });
      return;
    }
    estado.cfgAbiertas = estado.cfgAbiertas || {};
    var abierta = function (k) { return estado.cfgAbiertas[k] ? ' open' : ''; };
    h += '<p class="ayuda-editar">' + (admin
      ? 'Los cambios se guardan en la planilla central (pestañas Inicio, Programas y Grupos) y quedan en Registro. Si algo no se entiende, déjalo como está.'
      : 'Aquí das o quitas acceso a otros hermanos en lo que tienes a cargo. Escribe un nombre y toca Agregar.') + '</p>';
    h += '<datalist id="cfg-opciones">' + c.personas.concat(admin ? c.perfiles : []).map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>';
    var chipsHTML = function (tipo, id, campo, valor) {
      var l = listaValores(valor);
      return '<div class="cfg-campo"><div class="cfg-l">' + esc(campo) + '</div>' + (AYUDA_CAMPOS[campo] ? '<div class="cfg-d">' + esc(AYUDA_CAMPOS[campo]) + '</div>' : '') +
        '<div class="cfg-chips">' + (l.length ? l.map(function (x, i) {
          return '<span class="cfg-chip">' + esc(x) + '<button type="button" aria-label="Quitar ' + esc(x) + '" data-quitar="' + i + '" data-tipo="' + tipo + '" data-id="' + esc(id) + '" data-campo="' + esc(campo) + '">×</button></span>';
        }).join('') : '<span class="cfg-vacio">Nadie más</span>') + '</div>' +
        '<div class="cfg-agregar"><input list="cfg-opciones" autocomplete="off" placeholder="' + (admin ? 'Nombre, perfil o correo' : 'Nombre del hermano') + '" aria-label="Agregar a ' + esc(campo) + '" data-nuevo="' + tipo + '|' + esc(id) + '|' + esc(campo) + '">' +
        '<button type="button" class="btn btn-sec" data-agregar="' + tipo + '|' + esc(id) + '|' + esc(campo) + '">Agregar</button></div></div>';
    };
    var textoHTML = function (tipo, id, campo, valor, opciones) {
      var ctrl = opciones
        ? '<select data-valor="' + tipo + '|' + esc(id) + '|' + esc(campo) + '">' + opciones.map(function (o) { return '<option' + (o === valor ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'
        : '<input ' + (campo === 'Superintendente' || campo === 'Auxiliar' ? 'list="cfg-opciones" ' : '') + 'autocomplete="off" value="' + esc(valor) + '" data-valor="' + tipo + '|' + esc(id) + '|' + esc(campo) + '">';
      return '<div class="cfg-campo"><div class="cfg-l">' + esc(campo) + '</div>' + (AYUDA_CAMPOS[campo] ? '<div class="cfg-d">' + esc(AYUDA_CAMPOS[campo]) + '</div>' : '') +
        '<div class="cfg-agregar">' + ctrl + '<button type="button" class="btn btn-sec" disabled data-guardar="' + tipo + '|' + esc(id) + '|' + esc(campo) + '">Guardar</button></div></div>';
    };
    var campoHTML = function (tipo, id, campo, valor) {
      if (CAMPOS_LISTA.indexOf(campo) >= 0) return chipsHTML(tipo, id, campo, valor);
      if (campo === 'Visible' || campo === 'Requiere confirmación') return textoHTML(tipo, id, campo, valor || 'Sí', ['Sí', 'No']);
      return textoHTML(tipo, id, campo, valor);
    };
    if (c.grupos.length) {
      h += '<details class="cfg-sec"' + abierta('grupos') + ' data-sec="grupos"><summary>Informes por grupo</summary>' + c.grupos.map(function (g) {
        return '<article class="terr"><div class="terr-cab"><span class="terr-n">' + g.grupo + '</span><div><div class="terr-t">Grupo ' + g.grupo + '</div>' +
          '<div class="terr-u">' + esc([g.superintendente, g.auxiliar].filter(Boolean).join(' y ') || 'Sin encargados') + '</div></div></div>' +
          Object.keys(g.campos).map(function (k) { return campoHTML('grupo', g.grupo, k, g.campos[k]); }).join('') + '</article>';
      }).join('') + '</details>';
    }
    if (c.programas.length) {
      h += '<details class="cfg-sec"' + abierta('programas') + ' data-sec="programas"><summary>Programas</summary>' + c.programas.map(function (p) {
        return '<article class="terr"><div class="terr-t">' + esc(p.nombre) + '</div>' + Object.keys(p.campos).map(function (k) { return campoHTML('programa', p.id, k, p.campos[k]); }).join('') + '</article>';
      }).join('') + '</details>';
    }
    (c.secciones || []).forEach(function (s, i) {
      h += '<details class="cfg-sec"' + abierta('s' + i) + ' data-sec="s' + i + '"><summary>' + esc(s.titulo) + '</summary><div class="tarjeta">' + s.claves.map(function (k) {
        var largo = k.valor.length > 40 || /mensaje|aviso|Formularios|Planilla|registroPredicacion|comoLlegar/.test(k.clave);
        return '<div class="cfg-campo"><div class="cfg-l">' + esc(k.clave) + '</div><div class="cfg-d">' + esc(k.descripcion) + '</div><div class="cfg-agregar">' +
          (largo ? '<textarea rows="2" data-valor="clave||' + esc(k.clave) + '">' + esc(k.valor) + '</textarea>' : '<input autocomplete="off" value="' + esc(k.valor) + '" data-valor="clave||' + esc(k.clave) + '">') +
          '<button type="button" class="btn btn-sec" disabled data-guardar="clave||' + esc(k.clave) + '">Guardar</button></div></div>';
      }).join('') + '</div></details>';
    });
    if (admin && c.urlPlanilla) h += '<p class="pie"><a href="' + esc(c.urlPlanilla) + '" target="_blank" rel="noopener">Abrir la planilla central</a></p>';
    if (!c.grupos.length && !c.programas.length && !(c.secciones || []).length) h += '<p class="vacio">No tienes programas ni grupos a cargo.</p>';
    app.innerHTML = h;
    document.getElementById('volver').addEventListener('click', function () { location.hash = ''; });
    app.querySelectorAll('details[data-sec]').forEach(function (d) { d.addEventListener('toggle', function () { estado.cfgAbiertas[d.getAttribute('data-sec')] = d.open; }); });

    var buscar = function (tipo, id) {
      if (tipo === 'grupo') return c.grupos.filter(function (g) { return String(g.grupo) === String(id); })[0];
      return c.programas.filter(function (p) { return p.id === id; })[0];
    };
    var guardarCampo = function (tipo, id, campo, valor, boton) {
      if (boton) boton.disabled = true;
      var datos = tipo === 'clave' ? { op: 'clave', clave: campo, valor: valor } : tipo === 'grupo' ? { op: 'grupo', grupo: +id, campo: campo, valor: valor } : { op: 'programa', id: id, campo: campo, valor: valor };
      return api('config', datos).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        if (tipo === 'clave') (c.secciones || []).forEach(function (s) { s.claves.forEach(function (k) { if (k.clave === campo) k.valor = valor; }); });
        else buscar(tipo, id).campos[campo] = valor;
        aviso('Guardado.');
        renderConfig();
      }).catch(function (e) { if (boton) boton.disabled = false; if (e.message !== 'sesion') aviso(e.message || 'No se pudo guardar.', true); });
    };
    app.querySelectorAll('[data-valor]').forEach(function (el) {
      var b = app.querySelector('[data-guardar="' + el.getAttribute('data-valor').replace(/"/g, '\\"') + '"]');
      var inicial = el.value;
      var cambio = function () { if (b) b.disabled = el.value === inicial; };
      el.addEventListener('input', cambio); el.addEventListener('change', cambio);
    });
    app.querySelectorAll('[data-guardar]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-guardar').split('|');
        var el = app.querySelector('[data-valor="' + b.getAttribute('data-guardar').replace(/"/g, '\\"') + '"]');
        guardarCampo(k[0], k[1], k.slice(2).join('|'), el.value.trim(), b);
      });
    });
    app.querySelectorAll('[data-quitar]').forEach(function (b) {
      b.addEventListener('click', function () {
        var tipo = b.getAttribute('data-tipo'), id = b.getAttribute('data-id'), campo = b.getAttribute('data-campo');
        var l = listaValores(buscar(tipo, id).campos[campo]);
        l.splice(+b.getAttribute('data-quitar'), 1);
        guardarCampo(tipo, id, campo, l.join(', '), b);
      });
    });
    var agregar = function (clave) {
      var k = clave.split('|'), tipo = k[0], id = k[1], campo = k.slice(2).join('|');
      var input = app.querySelector('[data-nuevo="' + clave.replace(/"/g, '\\"') + '"]');
      var v = input.value.trim().replace(/[,;]+/g, ' ');
      if (!v) { input.focus(); return; }
      if (!admin && c.personas.map(norm).indexOf(norm(v)) < 0) { aviso('Elige un nombre de la lista.', true); input.focus(); return; }
      var l = listaValores(buscar(tipo, id).campos[campo]);
      if (l.map(norm).indexOf(norm(v)) >= 0) { input.value = ''; return; }
      l.push(v);
      guardarCampo(tipo, id, campo, l.join(', '), app.querySelector('[data-agregar="' + clave.replace(/"/g, '\\"') + '"]'));
    };
    app.querySelectorAll('[data-agregar]').forEach(function (b) { b.addEventListener('click', function () { agregar(b.getAttribute('data-agregar')); }); });
    app.querySelectorAll('[data-nuevo]').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); agregar(i.getAttribute('data-nuevo')); } }); });
  }

  /* ---------- No pasar ---------- */
  function renderNoPasar(sel) {
    document.title = 'No pasar · Cong. Los Romeros';
    var t = conGuardado('noPasar');
    var h = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Volver</button><h1>No pasar</h1></div></div>';
    if (!t || !frescos.noPasar) {
      frescos.noPasar = true;
      var habia = !!t;
      api('nopasar').then(function (r) {
        if (!r.ok) throw new Error(r.error);
        guardarPantalla('noPasar', r);
        if (/^#nopasar/.test(location.hash) && (!habia || puedeRepintar())) render();
      }).catch(function (e) {
        frescos.noPasar = false;
        if (e.message !== 'sesion' && !habia) { app.innerHTML = h + '<p class="vacio">' + esc(e.message || 'No se pudo cargar.') + '</p>'; document.getElementById('volver').addEventListener('click', volverAtras); }
      });
    }
    if (!t) {
      app.innerHTML = h + '<p class="vacio">Cargando listado…</p>';
      document.getElementById('volver').addEventListener('click', volverAtras);
      return;
    }
    h += '<p class="ayuda-editar">Casas donde los dueños pidieron que no se les visite. Respeta su petición.</p>';
    var sn = estado.datos.solicitudesNoPasar || {};
    if (sn.puedeSolicitar) h += '<button type="button" class="btn" id="solicitar-np">Solicitar agregar una dirección</button>';
    if ((sn.mias || []).length) {
      h += '<div class="tarjeta"><strong>Tus solicitudes</strong>' + sn.mias.map(function (x) {
        return '<div class="np-sol"><span>' + esc(x.direccion) + ' · territorio ' + esc(x.territorio) + '</span>' +
          '<span class="estado ' + (x.estado === 'Aprobada' ? 'ok' : x.estado === 'Rechazada' ? 'rech' : 'pend') + '">' + esc(x.estado) + '</span></div>';
      }).join('') + '</div>';
    }
    h += '<div class="filtros terr-chips" role="group" aria-label="Territorio"><a class="filtro' + (!sel ? ' activo' : '') + '" href="#nopasar">Todos</a>' +
      t.territorios.map(function (x) { return '<a class="filtro' + (sel === x.territorio ? ' activo' : '') + '" href="#nopasar/' + esc(x.territorio) + '">' + esc(x.territorio) + '</a>'; }).join('') + '</div>';
    var lista = t.territorios.filter(function (x) { return !sel || x.territorio === sel; });
    if (sel && !lista.length) h += '<p class="vacio">El territorio ' + esc(sel) + ' no tiene direcciones en el listado.</p>';
    lista.forEach(function (x) {
      h += '<article class="terr"><div class="terr-cab"><span class="terr-n">' + esc(x.territorio) + '</span><div><div class="terr-t">Territorio ' + esc(x.territorio) + '</div>' +
        '<div class="terr-u">' + x.direcciones.length + ' dirección' + (x.direcciones.length === 1 ? '' : 'es') + '</div></div></div>' +
        x.direcciones.map(function (dd) {
          return '<div class="np-item"><span class="np-mz">' + esc(dd.manzana || '—') + '</span><span>' + esc(dd.direccion) +
            (dd.fecha ? '<small>Desde ' + esc(/^\d{4}-\d{2}-\d{2}$/.test(dd.fecha) ? fechaCorta(dd.fecha) + ' ' + dd.fecha.slice(0, 4) : dd.fecha) + '</small>' : '') + '</span></div>';
        }).join('') + '</article>';
    });
    h += '<p class="pie">Fuente: ' + esc(t.archivo) + '</p>';
    app.innerHTML = h;
    document.getElementById('volver').addEventListener('click', volverAtras);
    var bs = document.getElementById('solicitar-np');
    if (bs) bs.addEventListener('click', function () { abrirSolicitudNoPasar(sel); });
  }

  function abrirSolicitudNoPasar(terrInicial) {
    var mz = (estado.datos.territorios && estado.datos.territorios.manzanas) || {};
    var terrs = Object.keys(mz).length ? Object.keys(mz).sort(function (a, b) { return +a - +b; }) : Array.apply(null, Array(21)).map(function (_, i) { return String(i + 1); });
    var cont = document.createElement('div');
    cont.className = 'editor-fondo';
    cont.innerHTML =
      '<form class="editor" role="dialog" aria-modal="true" aria-labelledby="sn-t">' +
      '<div class="editor-cab"><div id="sn-t" class="editor-t">Solicitar agregar a "No pasar"</div>' +
      '<div class="editor-d">La solicitud la revisa el administrador antes de agregarla al listado.</div></div>' +
      '<div class="rg-fila"><div><label for="sn-terr">Territorio</label><select id="sn-terr">' + terrs.map(function (t) { return '<option' + (t === terrInicial ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></div>' +
      '<div><label for="sn-mz">Manzana</label><select id="sn-mz"></select></div></div>' +
      '<label for="sn-dir">Dirección</label><input id="sn-dir" autocomplete="off" placeholder="Calle y número" required>' +
      '<label for="sn-notas">Notas</label><textarea id="sn-notas" rows="2" placeholder="Opcional: qué dijo el dueño de casa, referencias"></textarea>' +
      '<p class="editor-msg" id="sn-msg" role="status"></p>' +
      '<div class="editor-acc"><button type="button" class="btn btn-sec" id="sn-cancelar">Cancelar</button><button type="submit" class="btn" id="sn-enviar">Enviar solicitud</button></div></form>';
    document.body.appendChild(cont);
    var pintar = function () {
      var t = document.getElementById('sn-terr').value;
      document.getElementById('sn-mz').innerHTML = '<option value="">No sé</option>' + (mz[t] || []).map(function (m) { return '<option>' + esc(m) + '</option>'; }).join('');
    };
    pintar();
    document.getElementById('sn-terr').addEventListener('change', pintar);
    var cerrar = function () { cont.remove(); };
    cont.addEventListener('click', function (e) { if (e.target === cont) cerrar(); });
    document.getElementById('sn-cancelar').addEventListener('click', cerrar);
    cont.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('sn-msg');
      document.getElementById('sn-enviar').disabled = true;
      msg.textContent = 'Enviando…';
      api('solicitarNoPasar', {
        territorio: document.getElementById('sn-terr').value, manzana: document.getElementById('sn-mz').value,
        direccion: document.getElementById('sn-dir').value, notas: document.getElementById('sn-notas').value
      }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        cerrar();
        aviso('Solicitud enviada. Te avisaremos cuando se revise.');
        cargar();
      }).catch(function (err) {
        if (err.message === 'sesion') { cerrar(); return; }
        msg.textContent = err.message && err.message !== 'red' ? err.message : 'No se pudo enviar. Revisa tu conexión.';
        document.getElementById('sn-enviar').disabled = false;
      });
    });
  }

  function volverAtras() {
    if (history.length > 1) history.back(); else location.hash = '';
  }

  /* ---------- Mapa del territorio ---------- */
  function renderMapa() {
    document.title = 'Mapa del territorio · Cong. Los Romeros';
    app.innerHTML = '<div class="barra"><div class="barra-top"><button class="volver" type="button" id="volver">' + SVG_ATRAS + 'Volver</button><h1>Mapa del territorio</h1></div></div>' +
      '<div class="mapa-acc" id="mapa-acc"></div><p class="mensaje mapa-msg" id="mapa-estado">Abriendo el mapa…</p><div class="mapa-paginas" id="mapa-paginas"></div>';
    document.getElementById('volver').addEventListener('click', volverAtras);
    var mostrar = function (blob, nota) {
      if (location.hash !== '#mapa') return;
      var url = URL.createObjectURL(blob);
      var acc = document.getElementById('mapa-acc');
      acc.innerHTML = '<a class="btn btn-sec" href="' + url + '" target="_blank" rel="noopener">Abrir en pantalla completa</a>' +
        '<button type="button" class="btn btn-sec" id="mapa-guardar">Guardar en el teléfono</button>';
      document.getElementById('mapa-guardar').addEventListener('click', function () { guardarMapa(blob, url); });
      dibujarMapa(blob, document.getElementById('mapa-paginas'), document.getElementById('mapa-estado'), nota);
    };
    mapaGuardado('').then(function (g) {
      if (g) mostrar(g.blob, 'Usa dos dedos para acercar.');
      else document.getElementById('mapa-estado').textContent = 'Descargando el mapa… (solo la primera vez, puede tardar unos segundos)';
      // Revisar si hay una versión nueva (sin hacer esperar si ya hay uno guardado)
      return actualizarMapa(g, '').then(function (nuevo) {
        if (nuevo) mostrar(nuevo, g ? 'Se actualizó el mapa a la versión más reciente.' : 'Usa dos dedos para acercar. Quedó guardado en este teléfono.');
      }).catch(function (e) {
        if (e.message === 'sesion') return;
        if (!g) document.getElementById('mapa-estado').textContent = e.message && e.message !== 'red' ? e.message : 'No se pudo obtener el mapa. Revisa tu conexión.';
      });
    });
  }

  var MAPA_VERSION = 'programas-mapa-version', MAPA_URL = './__mapa-territorio.pdf';
  // Mapa general (t vacío) o de un territorio: cada uno se guarda aparte en el teléfono
  function claveMapa(t) { return t ? { version: MAPA_VERSION + '-' + t, url: './__mapa-territorio-' + t + '.pdf' } : { version: MAPA_VERSION, url: MAPA_URL }; }
  function mapaGuardado(t) {
    var k = claveMapa(t);
    if (!('caches' in window)) return Promise.resolve(null);
    return caches.open('mapa').then(function (c) { return c.match(k.url); })
      .then(function (r) { return r ? r.blob() : null; })
      .then(function (b) { return b && b.size ? { blob: b, version: leer(k.version) || '' } : null; })
      .catch(function () { return null; });
  }
  /** Pide el mapa solo si cambió. Devuelve el PDF nuevo, null si el guardado sigue vigente, o false si el territorio no tiene mapa. */
  function actualizarMapa(g, t) {
    var k = claveMapa(t);
    return api('mapa', { version: g ? g.version : '', territorio: t || '' }).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      if (r.sinMapa) return false;
      if (r.sinCambios && g) return null;
      var tipo = r.tipo || 'application/pdf';
      var bin = atob(r.datos || r.pdf), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var blob = new Blob([bytes], { type: tipo });
      if ('caches' in window) {
        caches.open('mapa').then(function (c) { return c.put(k.url, new Response(blob, { headers: { 'Content-Type': tipo } })); })
          .then(function () { guardar(k.version, r.version); }).catch(function () {});
      }
      return blob;
    });
  }
  /** Descarga el mapa en segundo plano (una vez al día) para que se abra al instante. */
  function precargarMapa() {
    if (DEMO || !navigator.onLine || leer('programas-mapa-revisado') === hoyISO()) return;
    guardar('programas-mapa-revisado', hoyISO());
    mapaGuardado('').then(function (g) { return actualizarMapa(g, ''); }).catch(function () {});
  }
  function guardarMapa(blob, url) {
    var archivo = null;
    var ext = /jpe?g/.test(blob.type) ? '.jpg' : /png/.test(blob.type) ? '.png' : '.pdf';
    try { archivo = new File([blob], 'Mapa del territorio' + ext, { type: blob.type || 'application/pdf' }); } catch (e) { /* navegador antiguo */ }
    if (archivo && navigator.canShare && navigator.canShare({ files: [archivo] })) {
      navigator.share({ files: [archivo], title: 'Mapa del territorio' }).catch(function () {});
      return;
    }
    var a = document.createElement('a');
    a.href = url; a.download = 'Mapa del territorio' + ext;
    document.body.appendChild(a); a.click(); a.remove();
  }
  /** Dibuja el PDF dentro de la app con PDF.js (en iPhone un PDF suelto no se ve bien dentro de la app). */
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  function dibujarMapa(blob, cont, msg, nota) {
    if (/^image\//.test(blob.type)) {
      // Imagen: se muestra directo (se acerca con dos dedos)
      cont.innerHTML = '<img class="mapa-pagina" alt="Mapa" src="' + URL.createObjectURL(blob) + '">';
      msg.textContent = nota || '';
      return;
    }
    var listo = window.pdfjsLib ? Promise.resolve() : cargarScript(PDFJS + 'pdf.min.js');
    listo.then(function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
      return blob.arrayBuffer();
    }).then(function (buf) {
      return window.pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise;
    }).then(function (pdf) {
      cont.innerHTML = '';
      var ancho = cont.clientWidth || window.innerWidth;
      var dibujar = function (n) {
        if (n > pdf.numPages) return null;
        return pdf.getPage(n).then(function (page) {
          var base = page.getViewport({ scale: 1 });
          // Resolución alta para poder acercar, sin pasar el límite de memoria de los teléfonos (~16 MP por imagen)
          var escala = Math.min(ancho * 3 / base.width, Math.sqrt(16e6 / (base.width * base.height)));
          var vp = page.getViewport({ scale: escala });
          var canvas = document.createElement('canvas');
          canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
          canvas.className = 'mapa-pagina';
          cont.appendChild(canvas);
          return page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise.then(function () { return dibujar(n + 1); });
        });
      };
      return dibujar(1);
    }).then(function () {
      msg.textContent = nota || '';
    }).catch(function () {
      // Si no se pudo dibujar, queda el botón para abrirlo en pantalla completa
      msg.textContent = 'Toca “Abrir en pantalla completa” para ver el mapa.';
    });
  }

  /* ---------- notificaciones en el teléfono ---------- */
  var FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  function avisosDisponibles() {
    return !!(cfg.avisos !== false && cfg.firebase && cfg.vapidKey && 'Notification' in window && 'serviceWorker' in navigator && location.protocol === 'https:' && !DEMO);
  }
  function avisosActivos() {
    return Notification.permission === 'granted' && !!leer('programas-push');
  }
  function cargarScript(src) {
    return new Promise(function (ok, mal) {
      var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
  }
  /** Pide permiso (si pidePermiso) y registra el teléfono en el servidor. */
  /** Por qué este teléfono no puede recibir avisos (o '' si puede). */
  function motivoSinAvisos() {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var instalada = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (DEMO) return 'Los avisos no funcionan en el modo de prueba.';
    if (ios && !instalada) return 'En iPhone, los avisos solo funcionan con la app agregada a la pantalla de inicio (Compartir ▸ Agregar a inicio) y abierta desde ese ícono.';
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return 'Este navegador no permite avisos. En Android usa Chrome; en iPhone, la app agregada a la pantalla de inicio.';
    if (!cfg.firebase || !cfg.vapidKey || cfg.avisos === false) return 'Los avisos no están configurados en la app.';
    if (Notification.permission === 'denied') return 'Bloqueaste los avisos para esta app. Permítelos en la configuración del teléfono (Notificaciones) y vuelve a intentar.';
    return '';
  }
  function activarAvisos(pidePermiso, forzar) {
    if (!avisosDisponibles()) return Promise.resolve();
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var instalada = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (pidePermiso && ios && !instalada) {
      aviso('En iPhone, primero agrega la app a la pantalla de inicio (Compartir ▸ Agregar a inicio) y ábrela desde ahí.', true);
      return;
    }
    var permiso = pidePermiso ? Notification.requestPermission() : Promise.resolve(Notification.permission);
    return permiso.then(function (p) {
      if (p !== 'granted') { if (pidePermiso) aviso('No se activaron los avisos. Puedes permitirlos en la configuración del navegador.', true); throw new Error('sin permiso'); }
      return window.firebase ? null : cargarScript(FIREBASE_SDK + 'firebase-app-compat.js').then(function () { return cargarScript(FIREBASE_SDK + 'firebase-messaging-compat.js'); });
    }).then(function () {
      if (!firebase.apps.length) firebase.initializeApp(cfg.firebase);
      return navigator.serviceWorker.ready;
    }).then(function (reg) {
      // Con la app abierta en pantalla, Firebase entrega el aviso a la página (no al service worker): mostrarlo igual
      if (!estado.escuchaAvisos) {
        estado.escuchaAvisos = true;
        firebase.messaging().onMessage(function (m) {
          var dd = m.data || {};
          reg.showNotification(dd.titulo || 'Cong. Los Romeros', { body: dd.cuerpo || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: dd.tag || undefined, data: { url: dd.url || './' } })
            .catch(function () { aviso((dd.titulo || '') + (dd.cuerpo ? ': ' + dd.cuerpo : '')); });
        });
      }
      return firebase.messaging().getToken({ vapidKey: cfg.vapidKey, serviceWorkerRegistration: reg });
    }).then(function (token) {
      if (!token) throw new Error('sin token');
      if (leer('programas-push') === token && !pidePermiso && !forzar) return null;
      return api('dispositivo', { dispositivo: token, plataforma: navigator.userAgent.slice(0, 60) }).then(function (r) {
        if (!r.ok) throw new Error(r.error);
        guardar('programas-push', token);
        if (pidePermiso) { aviso('Listo, este teléfono recibirá los avisos.'); render(); }
      });
    }).catch(function (e) {
      if (pidePermiso && e.message !== 'sin permiso' && e.message !== 'sesion') aviso('No se pudieron activar los avisos: ' + e.message, true);
    });
  }

  /* ---------- avisos breves ---------- */
  function aviso(texto, esError) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.className = 'toast' + (esError ? ' error' : '');
    t.textContent = texto;
    clearTimeout(aviso.t);
    aviso.t = setTimeout(function () { t.className = 'toast oculto'; }, 4000);
  }

  /* ---------- modo demo (solo local) ---------- */
  function demoReporte(p) {
    var gente = (estado.datos.personas || []).slice(0, 40);
    if (!gente.length) gente = ['Ana Pérez', 'Juan Soto', 'Marta Díaz', 'Pedro Rojas', 'Luis Mora', 'Sara Vega'];
    var mes = p.mes || estado.datos.informe.mes;
    var base = { ok: true, tipo: p.tipo, todos: true, mes: mes, mesNombre: mes, mesActual: estado.datos.informe.mes, mesesActivo: 6, historialCargado: 0 };
    if (p.tipo === 'grupo') {
      var g = +p.grupo || 2, serie = [];
      for (var k = 11; k >= 0; k--) serie.push({ mes: mesSumar(mes, -k), informaron: 14 + (k * 3) % 5, participaron: 13 + (k * 3) % 5, horas: 300 + k * 9, estudios: 8 + k % 4, auxiliares: k % 3, pct: 70 + (k * 7) % 25, pctCong: 82 + k % 6 });
      return Object.assign(base, { grupo: g, gruposLista: [1, 2, 3, 4, 5, 6, 7, 8, 9], miembros: 19, serie: serie, resumen: { activos: 15, irregulares: 2, inactivos: 1, sinDatos: 1 }, anio: 2027,
        personas: gente.slice(0, 19).map(function (n, i) { return { nombre: n, estado: ['activo', 'activo', 'irregular', 'activo', 'inactivo', 'activo', 'sinDatos'][i % 7], ultimo: '2026-0' + (3 + i % 7), meses: 6 - i % 4 }; }),
        atencion: [{ nombre: gente[2], telefono: '56900000000', motivo: 'No informa participación desde agosto 2026' }, { nombre: gente[4], telefono: '56900000001', motivo: 'Si no informa este mes queda inactivo' }, { nombre: gente[5], telefono: '', motivo: 'Se reactivó este mes' }],
        precursores: [{ nombre: gente[0], horas: 104, otros: 20, meses: 2, meta: 100 }, { nombre: gente[1], horas: 88, otros: 0, meses: 2, meta: 100 }], auxiliares: [{ nombre: gente[3], horas: 30 }],
        puntualidad: [{ mes: '2026-09', enviados: 12, antesDel10: 9, mediana: 5, ultimo: 18 }, { mes: '2026-10', enviados: 15, antesDel10: 11, mediana: 6, ultimo: 21 }] });
    }
    if (p.tipo === 's1') {
      var hist = [];
      for (var i = 5; i >= 0; i--) hist.push({ mes: mesSumar(mes, -i), activos: 150 + i, informaron: 120 + (i * 7) % 13, horas: 900 + i * 40, estudios: 60 + i });
      return Object.assign(base, { urlS1: 'https://docs.google.com/spreadsheets', s1: { activos: 152, publicadores: { informaron: 118, estudios: 40 }, auxiliares: { informaron: 6, horas: 180, estudios: 5 }, regulares: { informaron: 18, horas: 920, otros: 60, estudios: 22 }, noParticiparon: 3 },
        asistencia: { semana: { reuniones: 4, promedio: 96 }, finde: { reuniones: 4, promedio: 112 } }, historia: hist,
        grupos: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (g) { return { grupo: g, miembros: 20, informaron: 14 + g % 5, activos: 17, faltan: g % 3 }; }) });
    }
    if (p.tipo === 'precursores') {
      var anio = +p.anio || 2027;
      return Object.assign(base, { anio: anio, anioActual: 2027, meses: ['Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago'], transcurridos: 2, metaAnual: 600,
        precursores: gente.slice(0, 5).map(function (n, i) {
          var m = [{ horas: 48 + i, otros: i === 2 ? 20 : 0, estudios: 2 }, { horas: 52 - i * 3, otros: 0, estudios: 3 }].concat([null, null, null, null, null, null, null, null, null, null]);
          return { nombre: n, grupo: i + 1, meses: m, horas: 100 - i * 2, otros: i === 2 ? 20 : 0, estudios: 5, informados: 2, meta: 100, anterior: i < 3 ? { anio: anio - 1, horas: 610 - i * 30 } : null };
        }),
        guardados: gente.slice(0, 3).map(function (n, i) { return { nombre: n, anio: anio - 1, meses: 12, horas: 610 - i * 30, otros: 0 }; }) });
    }
    var est = ['activo', 'activo', 'activo', 'inactivo', 'sinDatos'];
    return Object.assign(base, { grupos: [1, 2, 3].map(function (g) {
      var l = gente.slice((g - 1) * 6, g * 6).map(function (n, i) { var e = est[(i + g) % 5]; return { nombre: n, servicio: i === 0 ? 'Precursor Regular' : 'Publicador', ultimo: e === 'sinDatos' ? '' : e === 'activo' ? mes : '2026-01', estado: e, meses: e === 'activo' ? 2 : 0, informoEste: e === 'activo' }; });
      return { grupo: g, personas: l, activos: l.filter(function (x) { return x.estado === 'activo'; }).length, inactivos: l.filter(function (x) { return x.estado === 'inactivo'; }).length, sinDatos: l.filter(function (x) { return x.estado === 'sinDatos'; }).length };
    }) });
  }

  function demoConfig(p) {
    var c = estado.demoConfig;
    if (!c) {
      var admin = estado.datos.config.admin;
      c = estado.demoConfig = { ok: true, admin: admin, urlPlanilla: admin ? 'https://docs.google.com' : '',
        personas: (estado.datos.personas || ['Felipe González', 'Daniel Gaete', 'Santiago Acevedo']).slice().sort(), perfiles: ['anciano', 'participa', 'capitan', 'secretario', 'todos', 'privilegiados', 'admin', 'editor'],
        grupos: (admin ? [1, 2, 3] : [2]).map(function (g) { return { grupo: g, superintendente: 'Superintendente ' + g, auxiliar: 'Auxiliar ' + g, campos: admin ? { 'Superintendente': 'Superintendente ' + g, 'Auxiliar': 'Auxiliar ' + g, 'Pueden ver informes': g === 2 ? 'Felipe González' : '' } : { 'Pueden ver informes': 'Felipe González' } }; }),
        programas: [{ id: 'vmc', nombre: 'Reunión de entre semana', campos: admin ? { 'Responsable (correo)': 'vmc@example.com', 'Visible': 'Sí', 'Visible para': 'todos', 'Estados visibles para': 'anciano', 'Requiere confirmación': 'Sí', 'Pueden editar': '', 'Pueden confirmar': 'Santiago Acevedo' } : { 'Pueden editar': '', 'Pueden confirmar': 'Santiago Acevedo' } }],
        secciones: admin ? [{ titulo: 'Informes', claves: [{ clave: 'informesVen', valor: 'secretario, Daniel Gaete', descripcion: 'Quiénes ven los informes de todos los grupos' }, { clave: 'diasRecordatorioInformeGrupo', valor: '3,5,7,10,15+', descripcion: 'Días del mes en que se avisa al superintendente y al auxiliar' }, { clave: 'mesesActivo', valor: '6', descripcion: 'Meses para considerar activo' }] },
          { titulo: 'General', claves: [{ clave: 'mensaje', valor: 'Bienvenidos. Aquí encontrarás los programas y asignaciones de la congregación.', descripcion: 'Texto de bienvenida' }] }] : [] };
    }
    return JSON.parse(JSON.stringify(c));
  }

  function demoApi(accion, p) {
    var d = estado.datos;
    if (accion === 'verComoLista') return Promise.resolve({ ok: true, lista: [
      { quien: 'Hermano Anciano', nombre: 'Hermano Anciano', grupo: 1, servicio: 'Publicador', perfiles: ['anciano', 'capitan'], rol: 'editor', correo: true },
      { quien: 'Hermano Siervo', nombre: 'Hermano Siervo', grupo: 2, servicio: 'Precursor Regular', perfiles: ['participa', 'siervo', 'precursor regular'], rol: '', correo: true },
      { quien: 'Hermana Precursora', nombre: 'Hermana Precursora', grupo: 3, servicio: 'Precursor Auxiliar', perfiles: ['precursor auxiliar'], rol: '', correo: true },
      { quien: 'Hermana Publicadora', nombre: 'Hermana Publicadora', grupo: 3, servicio: 'Publicador', perfiles: [], rol: '', correo: false },
      { quien: 'Hermano Estudiante', nombre: 'Hermano Estudiante', grupo: null, servicio: 'Estudiante', perfiles: ['estudiante'], rol: '', correo: true }] });
    if (estado.verComo && ['datos', 'misDatos', 'sugerencias', 'emergencias', 'resumenAsistencia', 'territorios', 's13', 'informes', 'reportes', 'nopasar', 'mapa', 'dispositivo'].indexOf(accion) < 0 &&
      !(accion === 'config' && p.op === 'leer') && !(accion === 'acomodacion' && p.op === 'estado'))
      return Promise.resolve({ ok: false, error: 'Estás viendo la app como otra persona: aquí no se guardan cambios. Vuelve a tu vista para hacerlo.' });
    if (accion === 'territorios') return fetch('dev-territorios.json').then(function (r) { return r.json(); }).then(function (r) { r.s13 = true; return r; });
    if (accion === 's13') return Promise.resolve((function () {
      var gente = (d.personas || ['Hermano Uno', 'Hermano Dos', 'Hermano Tres']).slice(0, 6), vueltas = [], terrs = [];
      for (var n = 1; n <= 21; n++) {
        terrs.push(String(n));
        var f = '2025-0' + (1 + n % 8) + '-1' + (n % 9);
        vueltas.push({ t: String(n), a: gente[n % gente.length], i: '2025-06-01', f: f < '2025-06-01' ? '2025-08-20' : f, n: '', m: true });
        vueltas.push({ t: String(n), a: gente[(n + 1) % gente.length], i: '2025-10-0' + (1 + n % 9), f: '2026-0' + (1 + n % 7) + '-15', n: n % 4 ? '' : 'Se dio por completado (faltó C)', m: false });
        vueltas.push({ t: String(n), a: gente[(n + 2) % gente.length], i: '2026-09-1' + (n % 9), f: n % 3 ? '' : '2026-10-20', n: n % 3 ? 'En curso · faltan A, B' : '', m: false });
      }
      return { ok: true, hoy: '2026-10-26', anioActual: 2027, desde: 2026, url: 'https://docs.google.com', territorios: terrs, vueltas: vueltas };
    })());
    if (accion === 'reportes') return Promise.resolve(demoReporte(p));
    if (accion === 'config') return Promise.resolve(demoConfig(p));
    if (accion === 'nopasar') return fetch('dev-nopasar.json').then(function (r) { return r.json(); });
    if (accion === 'informes') return fetch('dev-informes.json').then(function (r) { return r.json(); }).then(function (r) { if (p.mes) { r.mes = p.mes; r.mesNombre = mesNombre(p.mes); r.mesAnterior = mesSumar(p.mes, -1); }
      r.grupos.forEach(function (g) { var sin = g.miembros.filter(function (m) { return !m.informe; }); if (sin.length > 1) sin[sin.length - 1].inactivo = true; });
      return r; });
    if (accion === 'mapa') return fetch('dev-mapa.pdf').then(function (r) { return r.arrayBuffer(); }).then(function (b) {
      var u = new Uint8Array(b), t = '';
      for (var i = 0; i < u.length; i++) t += String.fromCharCode(u[i]);
      return { ok: true, version: 'demo-' + u.length, sinCambios: p.version === 'demo-' + u.length, pdf: btoa(t) };
    });
    if (accion === 'misDatos') return Promise.resolve({ ok: true, registrado: true, nombre: d.usuario.nombre, apodo: '', telefono: '56900000000', correo: 'demo@example.com',
      direccion: 'Los Lobos 610 block N depto 402, Concón', confirmadosEl: '', ubicacion: { lat: -32.9361, lng: -71.5231, texto: 'Los Lobos 610, Concón, Chile', confirmada: false },
      emergencia: { nombre: 'Ana Pérez', parentesco: 'Hermana', direccion: 'Centinela 630, Concón', telefono: '56911111111' } });
    if (accion === 'geocodificar') return Promise.resolve({ ok: true, encontrada: true, lat: -32.9301, lng: -71.5201, exacta: true });
    if (accion === 'emergencias') return Promise.resolve({ ok: true, todos: true, url: 'https://docs.google.com', grupos: [], lista: [
      { nombre: 'Carmen Carrera', grupo: 1, telefono: '56900000001', direccion: 'Los Castaños 188, Concón', contacto: { nombre: 'Vladimir Vergara', parentesco: 'Hijo', direccion: 'Los Castaños 188, Concón', telefono: '56900000002' } },
      { nombre: 'Sergio Droguett', grupo: 1, telefono: '56900000003', direccion: 'Francisco de Asís 490, Concón', contacto: { nombre: '', parentesco: '', direccion: '', telefono: '' } },
      { nombre: 'Elcira Fajardo', grupo: 2, telefono: '56900000004', direccion: 'Villa Comercio Block 12', contacto: { nombre: 'Carolina Torres', parentesco: 'Hija, testigo', direccion: 'Villa Comercio Block 1', telefono: '56900000005' } }] });
    if (accion === 'asistencia') return Promise.resolve({ ok: true, total: (+p.presencial || 0) + (+p.zoom || 0), pendiente: !d.asistencia.encargado });
    if (accion === 'resolverAsistencia') return Promise.resolve({ ok: true });
    if (accion === 'resumenAsistencia') return Promise.resolve((function () {
      var anio = +p.anio || 2027, meses = ['Septiembre', 'Octubre', 'Noviembre', 'Diciembre', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto'];
      return { ok: true, encargado: d.asistencia.encargado, solicitudes: [{ fila: 2, fecha: '2026-10-22', reunion: 'Entre semana', presencial: 95, zoom: 11, total: 106, notas: '', por: 'Vladimir Vergara', tipo: 'Corrección', antes: '90 + 11 Zoom = 101 (Hermes Moraga)' }], anio: anio, anioActual: 2027, url: d.asistencia.encargado ? 'https://docs.google.com' : '', promedioSemana: 92, promedioFinde: 108,
        meses: meses.map(function (m, i) { return { mes: m, semana: i < 2 ? { reuniones: 4, total: 360 + i * 12, promedio: 90 + i * 3 } : null, finde: i < 2 ? { reuniones: 4, total: 420 + i * 20, promedio: 105 + i * 5 } : null }; }),
        sinRegistrar: [{ fecha: '2026-10-22', reunion: 'Entre semana' }],
        recientes: [{ fecha: '2026-10-18', reunion: 'Fin de semana', presencial: 98, zoom: 12, total: 110, por: 'Hermes Moraga', notas: '' }] };
    })());
    if (accion === 'sugerencias') return Promise.resolve({ ok: true, tipo: 'Micrófono', sugerencias: (d.personas || []).slice(3, 7).map(function (n, i) {
      return { nombre: n, ultima: i === 0 ? '' : '2026-0' + (9 - i) + '-1' + i, proxima: i === 3 ? '2026-11-20' : '' };
    }) });
    if (accion === 'guardarCasa') return Promise.resolve({ ok: true, casa: { lugar: p.lugar, familia: p.familia, duenos: p.duenos, direccion: p.direccion, texto: p.direccion || direccionMaps(p.lugar),
      lat: p.ubicacion ? p.ubicacion.lat : -32.9301, lng: p.ubicacion ? p.ubicacion.lng : -71.5201, confirmada: !!p.ubicacion, revisado: true } });
    if (accion === 'acomodacion') return Promise.resolve((function () {
      var c = estado.demoCondiciones = estado.demoCondiciones || [{ fila: 2, nombre: 'Patricio Quiroz', condicion: 'Solo fin de semana', detalle: '' }];
      if (p.op === 'agregarCondicion') c.push({ fila: c.length + 2, nombre: p.nombre, condicion: p.condicion, detalle: p.detalle });
      if (p.op === 'quitarCondicion') c.splice(c.map(function (x) { return x.fila; }).indexOf(p.fila), 1);
      if (p.op === 'eliminar') {
        d.programas.forEach(function (x) {
          if (x.id !== 'acomodacion') return;
          x.borradores = (x.borradores || []).filter(function (b) { return b.periodo !== p.periodo; });
          x.reuniones = x.reuniones.filter(function (r) { return !(r.borrador && r.periodo === p.periodo); });
        });
        return { ok: true, periodo: p.periodo };
      }
      if (p.op === 'generar') return { ok: true, pestana: 'Noviembre 2026', url: 'https://docs.google.com', reuniones: 9,
        conteo: (d.personas || []).slice(0, 30).map(function (n, i) { return { nombre: n, n: i < 22 ? 2 : 1 }; }), vacios: [{ fecha: '2026-11-21', rol: 'Video' }], sinReconocer: ['Max Wilson'] };
      return { ok: true, condiciones: c, tipos: ['Solo fin de semana', 'Solo entre semana', 'No asignar en', 'Solo asignar en', 'Máximo al mes', 'No disponible', 'No asignar'],
        habilitados: (d.personas || []).slice(0, 30), url: 'https://docs.google.com',
        reuniones: ['2026-11-05', '2026-11-07', '2026-11-12', '2026-11-14', '2026-11-19', '2026-11-21', '2026-11-26', '2026-11-28'].map(function (f) { return { fecha: f, especial: f === '2026-11-14' ? 'ASAMBLEA DE CIRCUITO' : '' }; }) };
    })());
    if (accion === 'responder' || accion === 'estado') { if (d.estados) d.estados[p.clave] = p.respuesta || p.estado; }
    if (accion === 'aprobar') d.programas.forEach(function (x) {
      if (x.id === p.programa) { x.borradores = []; x.reuniones.forEach(function (r) { r.borrador = false; }); }
    });
    return Promise.resolve({ ok: true, aviso: accion === 'asignar' ? '(demo) En la app real se escribe en la hoja oficial.' : '' });
  }

  /* ---------- arranque ---------- */
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); eventoInstalar = e; if (estado.datos) render(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && (estado.token || DEMO)) cargar(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    var habiaVersion = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      // Al volver a la app, revisar si hay una versión nueva
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () { /* sin conexión */ }); });
    }).catch(function () { /* sin modo offline */ });
    // La app se abre con lo guardado: si llegó una versión nueva, ofrecer cargarla
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!habiaVersion || document.getElementById('nueva-version')) return;
      var b = document.createElement('div');
      b.id = 'nueva-version'; b.className = 'toast nueva-version'; b.setAttribute('role', 'status');
      b.innerHTML = 'Hay una versión nueva de la app <button type="button" class="btn">Actualizar</button>';
      b.querySelector('button').addEventListener('click', function () { location.reload(); });
      document.body.appendChild(b);
    });
  }
  estado.token = leer(CLAVE_SESION);
  cargar();
})();
