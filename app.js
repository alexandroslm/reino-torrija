{
const { MOTIVACIONES, DONES, FEUDOS, CIUDADELA, LUGARES, ZONAS, ESCENARIOS, EVENTOS, TABLA_EVENTOS, ACCIONES, U, FACCIONES, COLORES } = window.T;
const app = document.getElementById('app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const F = id => FACCIONES.find(f => f.id === id);
const FEU = id => id === 'ciudadela' ? CIUDADELA : FEUDOS.find(f => f.id === id);
const clone = o => JSON.parse(JSON.stringify(o || {}));
const d6 = () => 1 + Math.floor(Math.random() * 6);
const NT = 6;

/* ---------- estado ---------- */
const S = { uid: null, usuario: '', admin: false, invitado: false, listo: false, jugadores: {}, bandas: {}, estado: { temporada: 1, revelada: {}, feudos: {}, nombres: {} }, fSel: 'reinos', sel: null, escSel: 0, verFronteras: false, draft: null, sucio: false, otra: '', editarPerfil: false, modoForm: 'entrar', error: '' };
const ALM = window.ALM;

/* ---------- iconos ---------- */
const I = {
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/></svg>',
  atras: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>',
  candado: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-3px"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  escenarios: '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="8" y="20" width="80" height="58" rx="2"/><path d="M8 36h80M8 62h80" stroke-dasharray="5 4" stroke-width="2"/><circle cx="32" cy="49" r="7" fill="currentColor" fill-opacity=".2"/><rect x="54" y="43" width="14" height="11" fill="currentColor" fill-opacity=".2"/><path d="M78 26v-14l10 4-10 4"/></svg>',
  corona: '<svg viewBox="0 0 64 48" fill="currentColor"><path d="M6 40 2 10l16 13L32 2l14 21 16-13-4 30z"/><rect x="6" y="42" width="52" height="5" rx="1"/></svg>',
  mapa: '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M12 22l22-8 28 10 22-8v58l-22 8-28-10-22 8z"/><path d="M34 14v58M62 24v58" opacity=".5"/><path d="M48 36l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="currentColor" stroke="none"/></svg>',
  campana: '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M14 22c12-6 24-6 34 2 10-8 22-8 34-2v56c-12-6-24-6-34 2-10-8-22-8-34-2z"/><path d="M48 24v56"/><path d="M22 36h18M22 46h18M22 56h14M56 36h18M56 46h18M56 56h12" stroke-width="2"/></svg>',
  desafios: '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M18 14l46 50M78 14L32 64"/><path d="M58 66l10-10M38 66L28 56" stroke-width="5"/><path d="M66 64l12 14M30 64L18 78"/><circle cx="80" cy="80" r="4" fill="currentColor"/><circle cx="16" cy="80" r="4" fill="currentColor"/></svg>',
  facciones: '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M14 10v80M48 6v84M82 10v80" stroke-width="2.5"/><path d="M14 14h22v26l-11-6-11 6zM48 10h26v30l-13-7-13 7zM82 14H60v26l11-6 11 6z" fill="currentColor" fill-opacity=".18"/></svg>',
  banda: '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M48 8l32 10v26c0 22-14 36-32 44C30 80 16 66 16 44V18z" fill="currentColor" fill-opacity=".12"/><path d="M32 38h32M32 50h32M32 62h20"/></svg>',
  incursion: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M10 38L34 14M28 12l8-2-2 8"/><path d="M14 30l4 4M8 40l4-4"/></svg>',
  invasion: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M12 42V6"/><path d="M12 8h26l-6 8 6 8H12" fill="currentColor" fill-opacity=".2"/></svg>',
  defensa: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" fill="currentColor" fill-opacity=".15"/></svg>'
};

/* ---------- utilidades de campaña ---------- */
const nom = uid => (S.estado.nombres && S.estado.nombres[uid]) || {};
const alias = uid => (S.jugadores[uid] && S.jugadores[uid].alias) || nom(uid).alias || 'Jugador sin nombre';
const colorJ = uid => (S.jugadores[uid] && S.jugadores[uid].color) || nom(uid).color || '#6a5238';
const bandasArr = () => Object.entries(S.bandas).map(([id, b]) => ({ ...b, jugador: id }));
const temporada = () => Number(S.estado.temporada) || 1;
const revelada = t => !!(S.estado.revelada && S.estado.revelada[t]);
const feudosDe = uid => [...FEUDOS, CIUDADELA].filter(f => S.estado.feudos && S.estado.feudos[f.id] === uid);
const nombreBanda = b => b ? (b.senor ? b.senor : alias(b.jugador)) : '';
const tirada = b => !!(b && b.tiradas && b.tiradas.fecha);
const rasgosDe = b => tirada(b) ? (b.rasgos || []).filter(Boolean) : [];
const donDe = b => tirada(b) ? (b.don || '') : '';
const enlaceBanda = (uid, texto) => `<button type="button" class="enlace" data-ver="${esc(uid)}">${esc(texto)}</button>`;
function tirar(b) {
  const f = F(b.faccion) || FACCIONES[0];
  const ley = b.leyenda ? f.leyendas.find(l => l[0] === b.leyenda) : null;
  const t = { fecha: new Date().toISOString(), por: S.usuario || '' };
  let rasgos;
  if (ley) { rasgos = [ley[3][0], ley[3][1]]; t.leyenda = ley[0]; }
  else {
    const mi = { tierras: [0, 1], riqueza: [2, 3], reputacion: [4, 5] }[b.motivacion] || [0, 1];
    const a = d6(), r1 = f.rasgos[mi[a <= 3 ? 0 : 1]][0], d2 = [];
    let r2;
    do { const x = d6(); d2.push(x); r2 = f.rasgos[x - 1][0]; } while (r2 === r1 && d2.length < 30);
    rasgos = [r1, r2]; t.rasgo1 = a; t.rasgo2 = d2;
  }
  const dd = d6(); t.don = dd;
  return { rasgos, don: DONES[dd - 1][0], tiradas: t };
}
function detalleRasgos(b) {
  if (!tirada(b)) return '<p class="muted" style="margin:0">Rasgos y Don pendientes de tirar.</p>';
  const f = F(b.faccion) || FACCIONES[0], d = DONES.find(x => x[0] === b.don);
  return rasgosDe(b).map(r => { const x = f.rasgos.find(y => y[0] === r); return `<p style="margin:0 0 6px"><b>${esc(r)}:</b> ${esc(x ? x[1] : '')}</p>`; }).join('')
    + (d ? `<p style="margin:0 0 6px"><b>Don · ${esc(d[0])}:</b> ${esc(d[1])}</p>` : '');
}
function textoTirada(b) {
  const t = b.tiradas || {}; const fecha = t.fecha ? new Date(t.fecha).toLocaleDateString('es-ES') : '';
  const partes = t.leyenda ? ['Rasgos fijos por la leyenda'] : [`Rasgo 1: ${t.rasgo1}`, `Rasgo 2: ${(t.rasgo2 || []).join(', ')}`];
  return `Tirados el ${fecha}. Dados: ${partes.join(' · ')} · Don: ${t.don}.`;
}
const nombreDe = uid => (S.bandas[uid] && S.bandas[uid].senor) || nom(uid).senor || alias(uid);

function pts(u) {
  if (!u || !u.t) return 0;
  if (u.t.startsWith('leg:')) { const l = legDe(u.t); return l ? Math.round((l.coste + (l.porPunto ? (Number(u.f) || 0) / l.porPunto : 0)) * 100) / 100 : 0; }
  if (u.t === 'otra') return Number(u.pts) || 0;
  const T = U[u.t]; if (!T) return 0;
  if (T.coste != null) return T.coste;
  return Math.round((Number(u.f) || 0) / T.porPunto * 100) / 100;
}
const num = x => String(x).replace('.', ',');
function costeTxt(k) { const u = U[k]; if (k === 'senor') return 'gratis'; const base = u.porPunto ? u.porPunto + ' figuras por punto' : num(u.coste) + ' punto' + (u.coste === 1 ? '' : 's'); return base + (u.canje ? `<br><span class="small muted">${u.porPunto ? 'o retira' : 'retira'} ${u.canje}</span>` : ''); }
function legDe(t) { const [, fid, i] = t.split(':'); const f = F(fid); return f && f.legendarias[Number(i)]; }
function clase(u) { if (u.t === 'otra') return u.clase || 'guerrero'; if (u.t.startsWith('leg:')) { const l = legDe(u.t); return l ? l.clase : 'guerrero'; } return U[u.t] ? U[u.t].clase : 'guerrero'; }
function nombreTipo(u) { if (u.t === 'otra') return 'Otra unidad'; if (u.t.startsWith('leg:')) { const l = legDe(u.t); return l ? l.nombre : 'Legendaria'; } return U[u.t] ? U[u.t].nombre : u.t; }
function legal(u) {
  const c = clase(u), f = Number(u.f) || 0;
  if (c === 'leva') return f >= (u.t === 'descerebrados' ? 12 : 4);
  if (c === 'guerrero') return u.t === 'equipo' ? f >= 1 : f >= 4;
  if (c === 'guardia' || c === 'criatura') return f >= 2;
  return f >= 1;
}
function calc(b) {
  const us = (b.unidades || []).filter(u => clase(u) !== 'senor');
  const leg = us.filter(legal);
  const T = Number(b.tierras) || 0, R = Number(b.riqueza) || 0, P = Number(b.reputacion) || 0;
  const poder = T + R + P + leg.length;
  const total = Math.round((b.unidades || []).reduce((a, u) => a + pts(u), 0) * 100) / 100;
  const n = c => us.filter(u => clase(u) === c).length;
  const f = F(b.faccion) || FACCIONES[0];
  const pret = poder >= 16;
  const leyenda = b.leyenda ? (f.leyendas.find(l => l[0] === b.leyenda) || null) : null;
  const inicio = leyenda && /Señor legendario/.test(leyenda[1]) ? 5 : 6;
  const lim = [
    ['Unidades de Levas', n('leva'), T, 'Tierras'],
    ['Unidades de Guerreros', n('guerrero'), R, 'Riqueza'],
    ['Guardias + Criaturas', n('guardia') + n('criatura'), P, 'Reputación'],
    ['Héroes adicionales', n('heroe'), Math.ceil(P / 2), 'mitad de Reputación'],
    ['Monstruos + Máquinas', n('monstruo') + n('maquina'), pret ? f.monstruos + f.maquinas : 1, pret ? 'máximo de facción' : 'hasta ser Pretendiente']
  ];
  return { poder, total, pret, lim, inicio, legales: leg.length };
}
const esFeudoObj = o => !!o && (o === 'ciudadela' || String(o).startsWith('feudo:'));
const feudoIdDe = o => o === 'ciudadela' ? 'ciudadela' : String(o).slice(6);
const duenoDe = fid => (S.estado.feudos || {})[fid] || '';
const accDe = (b, t) => (b && b.temporadas && b.temporadas[t]) || {};
function nombreObjetivo(o) {
  if (!o) return '';
  if (esFeudoObj(o)) { const fe = FEU(feudoIdDe(o)); return fe ? fe.nombre : o; }
  return nombreBanda(S.bandas[o]) || alias(o);
}
function feudosInvadibles(uid) {
  const b = S.bandas[uid]; if (!b) return [];
  const f = F(b.faccion) || FACCIONES[0];
  const mios = feudosDe(uid).map(x => x.id).filter(x => x !== 'ciudadela');
  const ok = new Set();
  const vecinos = id => { const k = FEUDOS.findIndex(x => x.id === id); return k < 0 ? [] : [FEUDOS[k].id, FEUDOS[(k + 5) % 6].id, FEUDOS[(k + 1) % 6].id]; };
  if (rasgosDe(b).includes('Excavador Infatigable')) FEUDOS.forEach(x => ok.add(x.id));
  vecinos(f.feudo).forEach(id => ok.add(id));
  mios.forEach(id => vecinos(id).forEach(v => ok.add(v)));
  mios.forEach(id => ok.delete(id));
  return FEUDOS.filter(x => ok.has(x.id));
}
// Todas las batallas de una Temporada: pugnas, asaltos a Feudos e Incursiones
function batallasDe(t) {
  const bs = bandasArr(), out = [], inv = {};
  bs.forEach(b => { const c = accDe(b, t); if (c.accion === 'invasion' && esFeudoObj(c.objetivo)) (inv[feudoIdDe(c.objetivo)] = inv[feudoIdDe(c.objetivo)] || []).push(b); });
  const ocupados = new Set();
  bs.forEach(b => { const c = accDe(b, t); if (c.accion && c.accion !== 'defensa' && c.objetivo) { ocupados.add(b.jugador); if (!esFeudoObj(c.objetivo)) ocupados.add(c.objetivo); } });
  Object.keys(inv).forEach(fid => { const d = duenoDe(fid); if (d) ocupados.add(d); });
  const libres = bs.filter(b => !ocupados.has(b.jugador) && (accDe(b, t).accion || 'defensa') === 'defensa').sort((a, z) => calc(a).poder - calc(z).poder);
  Object.entries(inv).forEach(([fid, lista]) => {
    const fe = FEU(fid), dueno = duenoDe(fid);
    const accDueno = dueno && S.bandas[dueno] ? (accDe(S.bandas[dueno], t).accion || 'defensa') : 'defensa';
    const letra = fid === 'ciudadela' ? 'X' : TABLA_EVENTOS.invasion[accDueno];
    if (lista.length > 1) out.push({ tipo: 'pugna', feudo: fe, aspirantes: lista, letra: 'F' });
    const guarnicion = dueno ? null : (libres.shift() || null);
    out.push({ tipo: 'asalto', feudo: fe, aspirantes: lista, dueno, guarnicion, letra });
  });
  const vistos = new Set();
  bs.forEach(b => {
    const c = accDe(b, t);
    if (!c.objetivo || esFeudoObj(c.objetivo) || !(c.accion === 'incursion' || c.accion === 'invasion')) return;
    const o = S.bandas[c.objetivo], oc = accDe(o, t);
    const clave = [b.jugador, c.objetivo].sort().join('|');
    const mutua = oc.objetivo === b.jugador && oc.accion === c.accion;
    if (mutua && vistos.has(clave)) return; vistos.add(clave);
    const letra = TABLA_EVENTOS[c.accion][oc.accion || 'defensa'];
    const atacante = mutua ? null : (oc.accion === 'invasion' && c.accion === 'incursion') ? c.objetivo : b.jugador;
    out.push({ tipo: 'rival', a: b, uidD: c.objetivo, letra, atacante, mutua });
  });
  return out;
}
function evento(b, t) {
  const c = accDe(b, t); if (!c.accion) return null;
  if (c.accion === 'defensa') return 'A';
  if (esFeudoObj(c.objetivo)) {
    const fid = feudoIdDe(c.objetivo);
    if (bandasArr().filter(x => { const y = accDe(x, t); return y.accion === 'invasion' && esFeudoObj(y.objetivo) && feudoIdDe(y.objetivo) === fid; }).length > 1) return 'F';
    if (fid === 'ciudadela') return 'X';
    const d = duenoDe(fid); return TABLA_EVENTOS.invasion[d && S.bandas[d] ? (accDe(S.bandas[d], t).accion || 'defensa') : 'defensa'];
  }
  const o = S.bandas[c.objetivo]; const oc = accDe(o, t);
  return TABLA_EVENTOS[c.accion][oc.accion || 'defensa'];
}
function puedeVer(b, t) { return S.admin || b.jugador === S.uid || revelada(t) || t < temporada(); }
function toast(msg) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 3800); }
async function guardar(fn, okMsg) {
  if (!S.uid) { toast('Entra con tu cuenta para poder guardar.'); return false; }
  try { await fn(); if (okMsg) toast(okMsg); return true; }
  catch (e) {
    const c = e && e.code;
    toast(c === 'permission-denied' ? 'No tienes permiso para guardar esto.' : c === 'unavailable' ? 'Sin conexión; inténtalo de nuevo.' : 'No se pudo guardar.');
    return false;
  }
}

/* ---------- navegación ---------- */
const RUTAS = ['bienvenida', 'inicio', 'mapa', 'campana', 'desafios', 'facciones', 'banda', 'escenarios'];
const PRIVADAS = ['campana', 'desafios', 'banda'];
let pasos = 0;
const ruta = () => { const h = location.hash.slice(1); return RUTAS.includes(h) ? h : 'bienvenida'; };
function ir(r) { if (ruta() === r) mostrar(); else location.hash = r; }
function atras() { if (pasos > 0) { pasos -= 2; history.back(); } else ir('inicio'); }
window.addEventListener('hashchange', () => { pasos++; S.sucio = false; S.draft = null; mostrar(); window.scrollTo(0, 0); });

function barra(titulo, sub) {
  return `<header class="barra"><span class="tit">${titulo}${sub ? `<small>${sub}</small>` : ''}</span>
  <button class="bnav" data-ir="atras">${I.atras}<span>Atrás</span></button>
  <button class="bnav" data-ir="inicio">${I.casa}<span>Inicio</span></button></header>`;
}

function mostrar() {
  const r = ruta();
  const v = PRIVADAS.includes(r) && !S.uid ? vBloqueo : { bienvenida: vBienvenida, inicio: vInicio, mapa: vMapa, campana: vCampana, desafios: vDesafios, facciones: vFacciones, banda: vBanda, escenarios: vEscenarios }[r];
  app.innerHTML = v();
  const fc = r === 'banda' && S.uid && !S.otra && S.draft ? (F(S.draft.faccion) || {}).color : r === 'banda' && S.otra && S.bandas[S.otra] ? (F(S.bandas[S.otra].faccion) || {}).color : '';
  document.body.classList.toggle('enmarcado', !!fc); if (fc) document.body.style.setProperty('--marco', fc);
  if (r === 'mapa') pintarFicha();
  if (r === 'banda') pintarResumen();
}
function refrescar() {
  const r = ruta();
  if ((r === 'banda' || r === 'desafios') && S.sucio) return;
  if (document.querySelector('.velo')) return;
  const y = window.scrollY; mostrar(); window.scrollTo(0, y);
}

/* ---------- BIENVENIDA ---------- */
const ERR = { 'auth/email-already-in-use': 'Ese nombre de usuario ya existe. Elige otro o entra con él.', 'auth/invalid-credential': 'Usuario o contraseña incorrectos.', 'auth/wrong-password': 'Usuario o contraseña incorrectos.', 'auth/user-not-found': 'Usuario o contraseña incorrectos.', 'auth/invalid-login-credentials': 'Usuario o contraseña incorrectos.', 'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.', 'auth/too-many-requests': 'Demasiados intentos. Espera un poco y vuelve a probar.', 'auth/network-request-failed': 'Sin conexión a internet.', 'auth/invalid-email': 'Ese nombre de usuario no es válido: usa letras, números, punto, guion o guion bajo.' };
function vBienvenida() {
  const yo = S.uid && (S.jugadores[S.uid] || { alias: S.usuario });
  let cuerpo;
  if (!S.listo) cuerpo = `<p class="fell">Abriendo las puertas de la Ciudadela…</p>`;
  else if (S.uid && !S.editarPerfil) cuerpo = `<p>Bienvenido de nuevo, <b>${esc(yo.alias)}</b>. Tu estandarte sigue en pie.</p>
    <p><button class="btn" data-ir="inicio">Entrar al reino</button></p>
    <p class="chips" style="justify-content:center"><button class="btn sec mini" id="editarPerfil">Cambiar color</button><button class="btn sec mini" id="salir">Cerrar sesión</button></p>`;
  else if (S.uid) cuerpo = `<form id="perfil" style="text-align:left"><div class="campo"><label>Color de tu estandarte</label>${colores(yo.color)}</div><button class="btn" type="submit" style="width:100%">Guardar y entrar</button></form>`;
  else {
    const reg = S.modoForm === 'crear';
    cuerpo = `<div class="chips" role="tablist" style="justify-content:center;margin-bottom:14px"><button class="chip" data-modo="entrar" aria-pressed="${!reg}">Entrar</button><button class="chip" data-modo="crear" aria-pressed="${reg}">Crear cuenta</button></div>
    <form id="${reg ? 'fCrear' : 'fEntrar'}" style="text-align:left" autocomplete="on">
      <div class="campo"><label for="aUsu">Nombre de usuario</label><input id="aUsu" required minlength="3" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${reg ? 'Cómo te verán los demás jugadores' : 'Tu nombre de usuario'}"></div>
      <div class="campo"><label for="aPass">Contraseña</label><input id="aPass" type="password" required minlength="6" autocomplete="${reg ? 'new-password' : 'current-password'}"></div>
      ${reg ? `<div class="campo"><label for="aPass2">Repite la contraseña</label><input id="aPass2" type="password" required minlength="6" autocomplete="new-password"></div>
      <div class="campo"><label>Color de tu estandarte</label>${colores(COLORES[0])}</div>
      <p class="small muted">Usuario de 3 a 20 caracteres: letras, números, punto, guion o guion bajo. Contraseña de al menos 6. Apúntala bien: si la olvidas, el organizador tendrá que borrarte la cuenta para que crees otra.</p>` : ''}
      ${S.error ? `<p class="mal small" role="alert">${esc(S.error)}</p>` : ''}
      <button class="btn" type="submit" style="width:100%">${reg ? 'Crear cuenta y entrar' : 'Entrar'}</button>
    </form>
    <hr class="sep" style="margin:18px 0"><button class="btn sec" id="invitado" style="width:100%">Entrar sin cuenta</button>
    <p class="small muted" style="margin:8px 0 0">Sin cuenta puedes ver el mapa, las facciones y los escenarios.</p>
    ${ALM.modo === 'demo' ? '<p class="small aviso" style="margin-top:12px;text-align:left">Modo demostración: las cuentas y los datos se guardan solo en este navegador.</p>' : ''}`;
  }
  return `<div class="portada"><div class="fondo"></div><div class="carta pliego">
    <div class="corona">${I.corona}</div>
    <p class="fell muted" style="margin:0">SAGA · Edad de la Magia</p>
    <h1>La Lucha por el Reino Torrija</h1>
    <p>Murió el rey Melquíades III sin heredero y la Corona aguarda en la Ciudadela. Seis potencias marchan hacia el valle durante seis Temporadas. Solo un Pretendiente digno se sentará en el trono.</p>
    <hr class="sep">${cuerpo}</div></div>`;
}
function colores(sel) { return `<div class="colores">${COLORES.map((c, i) => `<label title="Color ${i + 1}"><input type="radio" name="rColor" value="${c}" ${(sel || COLORES[0]) === c ? 'checked' : ''}><span style="background:${c}"></span></label>`).join('')}</div>`; }
function vBloqueo() {
  return barra('Solo para jugadores') + `<main><div class="pliego" style="max-width:620px;margin:0 auto;text-align:center"><div class="corona" style="margin:0 auto">${I.candado}</div><h2>Esta parte es solo para jugadores con cuenta</h2>
  <p>La crónica de la campaña, los desafíos y las bandas son de los jugadores inscritos. Sin cuenta puedes ver el mapa, las facciones y los escenarios.</p>
  <p class="chips" style="justify-content:center"><button class="btn" data-ir="bienvenida" data-modo="crear">Crear cuenta</button><button class="btn sec" data-ir="bienvenida" data-modo="entrar">Entrar</button></p></div></main>`;
}

/* ---------- INICIO ---------- */
function vInicio() {
  const t = temporada(), yo = S.uid && (S.jugadores[S.uid] || { alias: S.usuario, color: COLORES[0] }), mb = S.bandas[S.uid];
  const bs = bandasArr().map(b => ({ b, c: calc(b) })).sort((a, z) => (Number(z.b.pv) || 0) - (Number(a.b.pv) || 0) || z.c.poder - a.c.poder);
  const tiles = [['mapa', 'Mapa', 'Regiones, Feudos y sus ventajas'], ['campana', 'Campaña', 'La crónica de todas las Temporadas'], ['desafios', 'Desafíos', `Elige tu acción de la Temporada ${t}`], ['facciones', 'Facciones', 'Las seis potencias y sus reglas'], ['banda', mb ? 'Mira tu banda' : 'Crea tu banda', 'Lista de ejército y hoja de campaña'], ['escenarios', 'Escenarios', 'Despliegue, objetivos y plano de mesa']];
  const bloqueada = r => PRIVADAS.includes(r) && !S.uid;
  return `<header class="barra"><span class="tit">La Lucha por el Reino Torrija<small>SAGA · Edad de la Magia</small></span>${S.uid ? '<button class="bnav" id="salir">Cerrar sesión</button>' : '<button class="bnav" data-ir="bienvenida">Entrar o crear cuenta</button>'}</header>
  <main>
    <div class="cabecera"><div><p class="fell muted" style="margin:0">Temporada ${t} de ${NT}${revelada(t) ? ' · acciones reveladas' : ' · las bandas eligen sus acciones'}</p><h1 style="margin:0">El Reino Torrija</h1></div>
    ${yo ? `<span class="sello oro"><span class="dot" style="background:${esc(yo.color)}"></span>${esc(yo.alias)}${S.admin ? ' · organizador' : ''}</span>` : `<span class="sello">Visitante sin cuenta</span>`}</div>
    <nav class="losetas" aria-label="Secciones">${tiles.map(([r, n, d]) => `<button class="loseta pliego${bloqueada(r) ? ' cerrada' : ''}" data-ir="${r}">${I[r]}<b>${n}</b><span>${bloqueada(r) ? `${I.candado} Solo con cuenta` : d}</span></button>`).join('')}</nav>
    <hr class="sep">
    <div class="grid g2">
      <section class="pliego"><h3>Clasificación</h3>${S.uid ? '' : '<p class="small muted" style="margin-top:-4px">Pulsa un Señor para ver su banda.</p>'}${bs.length ? `<table class="stack"><thead><tr><th>Señor</th><th>Facción</th><th class="r">Poder</th><th class="r">PV</th></tr></thead><tbody>${bs.map(({ b, c }) => `<tr><td><span class="dot" style="background:${esc(colorJ(b.jugador))}"></span> ${enlaceBanda(b.jugador, nombreBanda(b))} <span class="small muted">· ${esc(alias(b.jugador))}</span>${c.pret ? ' <span class="sello oro">Pretendiente</span>' : ''}</td><td>${esc((F(b.faccion) || {}).nombre || '')}</td><td class="r">${c.poder}</td><td class="r">${Number(b.pv) || 0}</td></tr>`).join('')}</tbody></table>` : `<p class="muted">Aún no hay bandas inscritas. La primera en llegar elegirá dónde clavar su estandarte.</p>`}</section>
      ${S.uid ? `<section class="pliego"><h3>Tu banda</h3>${mb ? (() => { const c = calc(mb); const f = F(mb.faccion); return `<p><b>${esc(mb.senor || 'Señor sin nombre')}</b><br><span class="muted">${esc(mb.leyenda || (f ? f.nombre : ''))}</span></p><div class="marcador">${[['Tierras', mb.tierras], ['Riqueza', mb.riqueza], ['Reputación', mb.reputacion], ['Poder', c.poder], ['PV', mb.pv || 0]].map(([k, v]) => `<div class="cifra"><small>${k}</small><b>${Number(v) || 0}</b></div>`).join('')}</div>
        <p style="margin-top:12px">${(() => { const a = mb.temporadas && mb.temporadas[t]; return a && a.accion ? `Temporada ${t}: <span class="acc ${esc(a.accion)}">${ACCIONES[a.accion].nombre}</span>` : `Aún no has elegido tu acción de la Temporada ${t}.`; })()}</p>`; })() : `<p class="muted">Todavía no tienes banda. Elige facción, Señor y tropas para entrar en la campaña.</p><button class="btn" data-ir="banda">Crear mi banda</button>`}</section>
      ` : `<section class="pliego" ><h3>¿Quieres luchar por la Corona?</h3><p>Con una cuenta puedes crear tu banda, elegir tus acciones cada Temporada y seguir la crónica de la campaña.</p><p class="chips"><button class="btn" data-ir="bienvenida" data-modo="crear">Crear cuenta</button><button class="btn sec" data-ir="bienvenida" data-modo="entrar">Entrar</button></p></section>`}
    </div>
  </main>`;
}

/* ---------- MAPA ---------- */
const CIT = { x: 800, y: 468, rx: 80, ry: 58 };
function vMapa() {
  const zonas = FACCIONES.map(f => `<path class="zona" tabindex="0" role="button" aria-label="${esc(f.nombre)}" data-sel="f:${f.id}" d="${ZONAS.faccion[f.id]}"/>`).join('')
    + FEUDOS.map(fe => `<path class="zona feudo" tabindex="0" role="button" aria-label="${esc(fe.nombre)}" data-sel="d:${fe.id}" d="${ZONAS.feudo[fe.id]}"/>`).join('')
    + `<ellipse class="zona feudo" tabindex="0" role="button" aria-label="Ciudadela de Torrija" data-sel="d:ciudadela" cx="${CIT.x}" cy="${CIT.y}" rx="${CIT.rx}" ry="${CIT.ry}"/>`
    + LUGARES.map((l, i) => `<circle class="lugar" tabindex="0" role="button" aria-label="${esc(l.nombre)}" data-sel="l:${i}" cx="${l.x}" cy="${l.y}" r="30"/>`).join('');
  const banderas = [...FEUDOS, CIUDADELA].map(fe => { const u = S.estado.feudos && S.estado.feudos[fe.id]; if (!u) return ''; const c = esc(colorJ(u)); const x = fe.x + 70, y = fe.y - 34; return `<g pointer-events="none"><path d="M${x} ${y + 40}V${y}" stroke="#2b1d12" stroke-width="3"/><path d="M${x} ${y}h34l-8 10 8 10h-34z" fill="${c}" stroke="#2b1d12" stroke-width="1.5"/></g>`; }).join('');
  return barra('Mapa', 'del Reino Torrija') + `<main class="main-mapa">
    <div class="cabecera"><div><h2 style="margin:0">El mapa de la campaña</h2><p class="muted" style="margin:0">Pasa el ratón o toca una región, un Feudo o un lugar marcado en rojo.</p></div>
    <button class="chip" id="fronteras" aria-pressed="${S.verFronteras}">Mostrar fronteras</button></div>
    <div class="mapa-wrap"><div class="mapa ${S.verFronteras ? 'ver' : ''}"><div class="lienzo"><img src="mapa.jpg" alt="Mapa de pergamino del Reino Torrija con sus Feudos y las tierras natales de las seis facciones" width="1536" height="1024">
    <svg viewBox="0 0 1536 1024" aria-label="Regiones del mapa">${zonas}${banderas}</svg></div></div>
    <aside class="pliego ficha" id="ficha" aria-live="polite"></aside></div></main>`;
}
function pintarFicha() {
  const el = document.getElementById('ficha'); if (!el) return;
  document.querySelectorAll('[data-sel]').forEach(z => z.classList.toggle('on', z.dataset.sel === S.sel));
  const s = S.sel || '';
  if (s.startsWith('f:')) {
    const f = F(s.slice(2)), fe = FEU(f.feudo);
    const bs = bandasArr().filter(b => b.faccion === f.id);
    el.innerHTML = `<p class="small muted" style="margin:0">Tierra natal</p><h3>${esc(f.nombre)}</h3><p class="fell">${esc(f.lema)}</p>
    <dl class="kv"><dt>Territorio</dt><dd>${esc(f.tierra)}</dd><dt>Feudo vecino</dt><dd>${esc(fe.nombre)}</dd><dt>Terreno Sagrado</dt><dd>${esc(f.terreno[0])}</dd><dt>Magia</dt><dd>${esc(f.magia)}</dd></dl>
    <p class="small"><b>Qué desean sus Señores:</b> ${f.motiv.map((m, i) => `${MOTIVACIONES[i].valor}: ${esc(m)}`).join('; ')}.</p>
    <p class="small"><b>En esta campaña:</b> ${bs.length ? bs.map(b => `<span class="dot" style="background:${esc(colorJ(b.jugador))}"></span> ${enlaceBanda(b.jugador, nombreBanda(b))} (${esc(alias(b.jugador))})`).join(', ') : 'ninguna banda todavía.'}</p>
    <button class="btn sec mini" data-faccion="${f.id}">Ver reglas de la facción</button>`;
  } else if (s.startsWith('d:')) {
    const id = s.slice(2), fe = FEU(id), dueño = S.estado.feudos && S.estado.feudos[id];
    let lindes = '';
    if (id !== 'ciudadela') { const i = FEUDOS.findIndex(x => x.id === id); lindes = `<dt>Linda con</dt><dd>${esc(FEUDOS[(i + 5) % 6].nombre)}, ${esc(FEUDOS[(i + 1) % 6].nombre)}, la Ciudadela y ${esc(FACCIONES.find(f => f.sector === i).nombre)}</dd>`; }
    el.innerHTML = `<p class="small muted" style="margin:0">${id === 'ciudadela' ? 'Capital del reino' : 'Feudo del Reino Torrija'}</p><h3>${esc(fe.nombre)}</h3>
    <dl class="kv"><dt>Controlado por</dt><dd>${dueño ? `<span class="dot" style="background:${esc(colorJ(dueño))}"></span> ${esc(nombreDe(dueño))}` : 'Bajo la Regencia (sin señor)'}</dd>${lindes}</dl>
    <p><b>Ventaja mientras lo controlas:</b> ${esc(fe.ventaja)}</p>
    ${id !== 'ciudadela' ? '<p class="small muted">Se conquista declarando Invasión contra él y ganando el asalto. Pueden invadirlo las bandas de las tierras natales vecinas y quien controle un Feudo contiguo. Si varios lo invaden a la vez, antes luchan entre ellos. Cada Feudo vale +1 PV al final de la campaña.</p>' : ''}`;
  } else if (s.startsWith('l:')) {
    const l = LUGARES[Number(s.slice(2))], e = ESCENARIOS[l.esc - 1];
    el.innerHTML = `<p class="small muted" style="margin:0">Lugar de escenario</p><h3>${esc(l.nombre)}</h3><p><b>${l.esc}. ${esc(e.n)}</b> <span class="sello">${esc(e.tipo)}</span></p><p>${esc(e.resumen)}</p><p><button class="btn sec mini" data-esc="${l.esc - 1}">Ver el escenario</button></p><p class="small muted">Usadlo para ambientar las partidas que se jueguen cerca.</p>`;
  } else {
    el.innerHTML = `<h3>El corazón del continente</h3><p>El Reino Torrija ocupa el centro: la Ciudadela rodeada por seis Feudos. Cada Feudo linda con la tierra natal de una facción.</p>
    <p class="small muted">Las banderas de colores marcan los Feudos ya conquistados.</p>
    <ul class="limites">${[...FEUDOS, CIUDADELA].map(fe => { const u = S.estado.feudos && S.estado.feudos[fe.id]; return `<li><span>${esc(fe.nombre)}</span><span>${u ? `<span class="dot" style="background:${esc(colorJ(u))}"></span> ${esc(alias(u))}` : '<span class="muted">Bajo la Regencia</span>'}</span></li>`; }).join('')}</ul>`;
  }
}

/* ---------- CAMPAÑA ---------- */
function celda(b, t) {
  const c = (b.temporadas && b.temporadas[t]) || {};
  const editable = S.uid && (b.jugador === S.uid || S.admin);
  let h;
  if (!c.accion && !c.resultado) h = '<span class="muted">—</span>';
  else if (!puedeVer(b, t)) h = '<span class="sello">Sellada</span>';
  else {
    const ob = nombreObjetivo(c.objetivo);
    const ev = (revelada(t) || t < temporada()) ? evento(b, t) : null;
    const d = c.d || {}, ds = [['T', d.t], ['R', d.r], ['Rep', d.p], ['PV', d.pv]].filter(x => Number(x[1])).map(([k, v]) => `${v > 0 ? '+' : ''}${v} ${k}`).join(' ');
    h = `${c.accion ? `<span class="acc ${esc(c.accion)}">${ACCIONES[c.accion] ? ACCIONES[c.accion].nombre : ''}</span>` : ''}${ob ? ` <span class="small">→ ${esc(ob)}</span>` : ''}
      <div class="res">${ev ? `<span class="letra" title="${esc(EVENTOS[ev].nombre)}">${ev}</span>` : ''}${c.resultado ? esc(c.resultado) : ''}${c.escenario ? ` · ${esc(c.escenario)}` : ''}</div>${ds ? `<div class="res muted">${esc(ds)}</div>` : ''}`;
  }
  return `<button class="celda" ${editable ? `data-celda="${esc(b.jugador)}|${t}"` : 'disabled'}>${h}</button>`;
}
function lineaBatalla(x) {
  const L = x.letra && EVENTOS[x.letra] ? `<br><span class="letra">${x.letra}</span>${esc(EVENTOS[x.letra].nombre)}: <span class="small">${esc(EVENTOS[x.letra].esc)}</span>` : '';
  const nb = b => `<b>${esc(nombreBanda(b))}</b>`;
  if (x.tipo === 'pugna') return `<li style="display:block"><span class="sello">Pugna de aspirantes</span> por <b>${esc(x.feudo.nombre)}</b>: ${x.aspirantes.map(nb).join(', ')}${x.aspirantes.length > 2 ? ' (los dos de menos Poder empiezan; con 4 o más, emparejados al azar)' : ''}. El ganador asalta el Feudo.${L}<br><span class="small muted">Atacante: se tira 1D6.</span></li>`;
  if (x.tipo === 'asalto') {
    const inv = x.aspirantes.length > 1 ? 'el ganador de la pugna' : nombreBanda(x.aspirantes[0]);
    const def = x.dueno ? `<b>${esc(nombreDe(x.dueno))}</b>, su dueño` : `la <b>guarnición de la Regencia</b>${x.guarnicion ? `, que lleva <b>${esc(nombreBanda(x.guarnicion))}</b> (${esc(alias(x.guarnicion.jugador))})` : ' (la asigna el organizador)'}`;
    return `<li style="display:block"><span class="sello oro">Asalto</span> a <b>${esc(x.feudo.nombre)}</b>: ${x.aspirantes.length > 1 ? esc(inv) : `<b>${esc(inv)}</b>`} invade; defiende ${def}.${L}<br><span class="small muted">Atacante: el invasor.</span></li>`;
  }
  const at = x.atacante ? nombreDe(x.atacante) : '';
  return `<li style="display:block">${nb(x.a)} <span class="acc ${x.a.temporadas[temporada()] ? esc(x.a.temporadas[temporada()].accion) : ''}">${esc((ACCIONES[accDe(x.a, temporada()).accion] || {}).nombre || '')}</span> contra <b>${esc(nombreDe(x.uidD))}</b>${x.mutua ? ' (mutua)' : ''}${L}<br><span class="small muted">Atacante: ${x.atacante ? esc(at) : 'se tira 1D6'}.</span></li>`;
}
function vCampana() {
  const t = temporada();
  const bs = bandasArr().map(b => ({ b, c: calc(b) })).sort((a, z) => (Number(z.b.pv) || 0) - (Number(a.b.pv) || 0) || z.c.poder - a.c.poder);
  const batallas = batallasDe(t);
  const admin = S.admin ? `<section class="pliego" style="margin-top:22px"><h3>Mesa del organizador</h3>
    <div class="fila"><div><label for="aTemp">Temporada actual</label><select id="aTemp">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option ${n === t ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
    <div><label for="aRev">Acciones de la Temporada ${t}</label><select id="aRev"><option value="0" ${!revelada(t) ? 'selected' : ''}>Selladas (se pueden cambiar)</option><option value="1" ${revelada(t) ? 'selected' : ''}>Reveladas (cerradas)</option></select></div></div>
    <h3 style="margin-top:16px;font-size:19px">Control de los Feudos</h3>
    <div class="grid g3">${[...FEUDOS, CIUDADELA].map(fe => `<div><label for="aF-${fe.id}">${esc(fe.nombre)}</label><select id="aF-${fe.id}" data-feudo="${fe.id}"><option value="">Bajo la Regencia</option>${bandasArr().map(b => `<option value="${esc(b.jugador)}" ${S.estado.feudos && S.estado.feudos[fe.id] === b.jugador ? 'selected' : ''}>${esc(nombreBanda(b))} (${esc(alias(b.jugador))})</option>`).join('')}</select></div>`).join('')}</div>
    <p style="margin-top:14px"><button class="btn" id="aGuardar">Guardar cambios del organizador</button></p>
    <p class="small" style="margin-top:6px">${(() => { const n = bandasArr().filter(b => !tirada(b) && ((b.rasgos || []).some(Boolean) || b.don)).length; return n ? `<button class="btn sec mini" id="aLimpiar">Borrar Rasgos y Dones elegidos a mano (${n} banda${n > 1 ? 's' : ''})</button> <span class="muted">Esas bandas tendrán que tirarlos al azar.</span>` : '<span class="muted">Ninguna banda tiene Rasgos o Dones sin tirar al azar.</span>'; })()}</p>
    <p class="small muted">Como organizador puedes corregir cualquier casilla del registro.</p></section>` : '';
  return barra('Campaña', 'crónica de las Temporadas') + `<main>
    <div class="cabecera"><div><h2 style="margin:0">Crónica de la campaña</h2><p class="muted" style="margin:0">Temporada ${t} de ${NT}. Pulsa una casilla de tu fila para anotar acción, resultado y cambios.</p></div>
    <span class="sello ${revelada(t) ? 'ok' : ''}">${revelada(t) ? 'Acciones reveladas' : 'Acciones selladas'}</span></div>
    <section class="pliego"><div class="scroll"><table class="registro"><thead><tr><th>Banda</th>${Array.from({ length: Math.max(NT, t) }, (_, i) => `<th>T${i + 1}${i + 1 === t ? ' ·' : ''}</th>`).join('')}<th class="r">Tierras</th><th class="r">Riqueza</th><th class="r">Rep.</th><th class="r">Poder</th><th class="r">PV</th></tr></thead>
    <tbody>${bs.length ? bs.map(({ b, c }) => `<tr><td style="min-width:170px"><span class="dot" style="background:${esc(colorJ(b.jugador))}"></span> <b>${enlaceBanda(b.jugador, nombreBanda(b))}</b><br><span class="small muted">${esc(alias(b.jugador))} · ${esc((F(b.faccion) || {}).nombre || '')}</span>${c.pret ? '<br><span class="sello oro">Pretendiente</span>' : ''}${feudosDe(b.jugador).length ? `<br><span class="small">${feudosDe(b.jugador).map(f => esc(f.nombre)).join(', ')}</span>` : ''}</td>
      ${Array.from({ length: Math.max(NT, t) }, (_, i) => `<td>${celda(b, i + 1)}</td>`).join('')}
      <td class="r">${Number(b.tierras) || 0}</td><td class="r">${Number(b.riqueza) || 0}</td><td class="r">${Number(b.reputacion) || 0}</td><td class="r">${c.poder}</td><td class="r"><b>${Number(b.pv) || 0}</b></td></tr>`).join('') : `<tr><td colspan="12" class="muted">Aún no hay bandas. Cada jugador la crea en «Crea tu banda».</td></tr>`}</tbody></table></div></section>
    <div class="grid g2" style="margin-top:22px">
    <section class="pliego"><h3>Batallas de la Temporada ${t}</h3>${revelada(t) || S.admin ? (batallas.length ? `<ul class="limites">${batallas.map(lineaBatalla).join('')}</ul>` : '<p class="muted">Nadie ha declarado Incursión ni Invasión todavía.</p>') + (S.admin && !revelada(t) ? '<p class="small muted">Solo tú ves esta lista hasta que reveles las acciones.</p>' : '') : '<p class="muted">Las acciones siguen selladas. Las batallas aparecerán cuando el organizador las revele.</p>'}</section>
    <section class="pliego"><h3>Tabla de Eventos</h3><table><thead><tr><th>Tu acción \\ la de tu objetivo</th><th>Defensa</th><th>Incursión</th><th>Invasión</th></tr></thead><tbody>${['defensa', 'incursion', 'invasion'].map(a => `<tr><th>${ACCIONES[a].nombre}</th>${['defensa', 'incursion', 'invasion'].map(o => `<td><span class="letra">${TABLA_EVENTOS[a][o]}</span></td>`).join('')}</tr>`).join('')}</tbody></table>
    <ul class="limites" style="margin-top:10px">${Object.entries(EVENTOS).map(([k, e]) => `<li style="display:block"><span class="letra">${k}</span><b>${esc(e.nombre)}</b> <span class="small muted">${esc(e.esc)}</span></li>`).join('')}</ul></section></div>
    ${admin}</main>`;
}
function abrirCelda(uid, t) {
  const b = S.bandas[uid]; if (!b) return;
  const c = (b.temporadas && b.temporadas[t]) || {}; const d = c.d || {};
  const otros = bandasArr().filter(x => x.jugador !== uid);
  const v = document.createElement('div'); v.className = 'velo';
  v.innerHTML = `<form class="pliego" id="fCelda"><h3>${esc(nombreBanda(b))} · Temporada ${t}</h3>
    <div class="fila"><div><label for="cAcc">Acción</label><select id="cAcc"><option value="">—</option>${Object.entries(ACCIONES).map(([k, a]) => `<option value="${k}" ${c.accion === k ? 'selected' : ''}>${a.nombre}</option>`).join('')}</select></div>
    <div><label for="cObj">Objetivo</label><select id="cObj"><option value="">—</option>${otros.map(o => `<option value="${esc(o.jugador)}" ${c.objetivo === o.jugador ? 'selected' : ''}>${esc(nombreBanda(o))}</option>`).join('')}${FEUDOS.map(fe => `<option value="feudo:${fe.id}" ${c.objetivo === 'feudo:' + fe.id ? 'selected' : ''}>Feudo: ${esc(fe.nombre)}</option>`).join('')}<option value="ciudadela" ${c.objetivo === 'ciudadela' ? 'selected' : ''}>Ciudadela de Torrija</option></select></div></div>
    <div class="fila"><div><label for="cRes">Resultado</label><select id="cRes">${['', 'Victoria', 'Derrota', 'Empate', 'Varias batallas', 'Sin batalla', 'Tributo pagado'].map(r => `<option ${c.resultado === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
    <div><label for="cEsc">Escenario</label><select id="cEsc"><option value="">—</option>${ESCENARIOS.map(e => `<option ${c.escenario === e.n ? 'selected' : ''}>${esc(e.n)}</option>`).join('')}</select></div></div>
    <label>Cambios de la Temporada</label>
    <div class="fila">${[['t', 'Tierras'], ['r', 'Riqueza'], ['p', 'Reputación'], ['pv', 'PV']].map(([k, n]) => `<div><label class="small" for="cd-${k}">${n}</label><input id="cd-${k}" type="number" step="1" value="${Number(d[k]) || 0}"></div>`).join('')}</div>
    <div class="campo"><label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" id="cApl" style="width:auto;min-height:0" ${c.aplicado ? 'checked' : ''}> Aplicar estos cambios a la hoja de la banda</label><p class="small muted" style="margin:0">Se suma solo la diferencia con lo ya aplicado, así no se cuenta dos veces.</p></div>
    <div class="campo"><label for="cNot">Notas (batallas, heridas, destino…)</label><textarea id="cNot" maxlength="1500">${esc(c.notas || '')}</textarea></div>
    <div class="fila"><button class="btn" type="submit">Guardar</button><button class="btn sec" type="button" id="cCerrar">Cancelar</button></div></form>`;
  document.body.appendChild(v);
  const cerrar = () => { v.remove(); refrescar(); };
  v.querySelector('#cCerrar').onclick = cerrar;
  v.addEventListener('click', e => { if (e.target === v) cerrar(); });
  v.querySelector('#fCelda').onsubmit = async e => {
    e.preventDefault();
    const g = id => v.querySelector(id).value;
    const nd = { t: Number(g('#cd-t')) || 0, r: Number(g('#cd-r')) || 0, p: Number(g('#cd-p')) || 0, pv: Number(g('#cd-pv')) || 0 };
    const apl = v.querySelector('#cApl').checked;
    const nueva = { accion: g('#cAcc'), objetivo: g('#cObj'), resultado: g('#cRes'), escenario: g('#cEsc'), d: nd, notas: g('#cNot'), aplicado: apl || !!c.aplicado };
    const upd = { temporadas: { [t]: nueva } };
    if (apl) {
      const prev = c.aplicado ? (c.d || {}) : {};
      const dif = k => nd[k] - (Number(prev[k]) || 0);
      upd.tierras = Math.max(1, (Number(b.tierras) || 0) + dif('t'));
      upd.riqueza = Math.max(1, (Number(b.riqueza) || 0) + dif('r'));
      upd.reputacion = Math.max(1, (Number(b.reputacion) || 0) + dif('p'));
      upd.pv = (Number(b.pv) || 0) + dif('pv');
    }
    if (await guardar(() => ALM.guardar('bandas/' + uid, upd), 'Temporada anotada en la crónica.')) cerrar();
  };
}

/* ---------- DESAFÍOS ---------- */
function vDesafios() {
  const t = temporada(), mb = S.bandas[S.uid];
  if (!mb) return barra('Desafíos') + `<main><div class="pliego" style="max-width:640px"><h2>Desafíos de la Temporada ${t}</h2><p>Para lanzar un desafío primero necesitas una banda inscrita en la campaña.</p><button class="btn" data-ir="banda">Crear mi banda</button></div></main>`;
  const c = (mb.temporadas && mb.temporadas[t]) || {};
  const cerrada = revelada(t) && !S.admin;
  const sel = S.draft && S.draft._acc ? S.draft : { _acc: c.accion || '', _obj: c.objetivo || '' };
  S.draft = sel;
  const otros = bandasArr().filter(b => b.jugador !== S.uid);
  const cal = calc(mb), nF = feudosDe(S.uid).filter(f => f.id !== 'ciudadela').length;
  const puedeCiudadela = cal.pret && nF >= 2;
  const avisos = [];
  if (mb.estado === 'grave') avisos.push('Tu Señor está Gravemente Herido: su próxima acción debe ser Defensa (salvo Rasgos que lo permitan).');
  if (mb.obligaDefensa) avisos.push('Una ¡Revuelta! u otro efecto te obliga a declarar Defensa esta Temporada.');
  const prev = mb.temporadas && mb.temporadas[t - 1];
  if (prev && prev.accion === 'defensa') avisos.push('Defendiste la Temporada pasada: puedes proponer una Alianza a otro jugador para esta Temporada.');
  const hist = Array.from({ length: t - 1 }, (_, i) => i + 1).map(n => ({ n, c: mb.temporadas && mb.temporadas[n] })).filter(x => x.c && x.c.accion);
  return barra('Desafíos', `Temporada ${t}`) + `<main>
    <div class="cabecera"><div><h2 style="margin:0">Desafíos de la Temporada ${t}</h2><p class="muted" style="margin:0">Elige en secreto qué hará ${esc(mb.senor || 'tu Señor')} esta Temporada. Se revelará cuando el organizador lo indique.</p></div>
    <span class="sello ${cerrada ? 'ok' : ''}">${cerrada ? 'Acciones reveladas' : c.accion ? 'Acción sellada' : 'Pendiente'}</span></div>
    ${avisos.map(a => `<div class="aviso">${esc(a)}</div>`).join('')}
    ${cerrada ? `<section class="pliego"><p>Las acciones de esta Temporada ya están reveladas. La tuya: ${c.accion ? `<span class="acc ${esc(c.accion)}">${ACCIONES[c.accion].nombre}</span>${c.objetivo ? ` contra <b>${esc(nombreObjetivo(c.objetivo))}</b>` : ''}` : 'no declaraste acción (cuenta como Defensa).'}</p>${(() => { const ev = evento(mb, t); return ev ? `<p><span class="letra">${ev}</span><b>${esc(EVENTOS[ev].nombre)}</b>: ${esc(EVENTOS[ev].esc)}</p>` : ''; })()}<button class="btn sec" data-ir="campana">Ver todas las batallas</button></section>` : `
    <form id="fDesafio">
    <div class="opciones" role="radiogroup" aria-label="Acción de campaña">${['incursion', 'invasion', 'defensa'].map(k => `<label class="opcion"><input type="radio" name="acc" value="${k}" ${sel._acc === k ? 'checked' : ''}><div class="pliego">${I[k]}<h3>${ACCIONES[k].nombre}</h3><p class="fell muted" style="margin:-6px 0 6px">${ACCIONES[k].sub}</p><p class="small" style="margin:0">${ACCIONES[k].texto}</p></div></label>`).join('')}</div>
    <div class="grid g2" style="margin-top:18px">
    <section class="pliego"><div class="campo"><label for="dObj">Objetivo</label><select id="dObj" ${sel._acc === 'defensa' || !sel._acc ? 'disabled' : ''}><option value="">${sel._acc === 'defensa' ? 'No hace falta objetivo' : sel._acc === 'invasion' ? 'Elige un Feudo' : 'Elige un Señor rival'}</option>${sel._acc === 'invasion' ? feudosInvadibles(S.uid).map(fe => { const d = duenoDe(fe.id); return `<option value="feudo:${fe.id}" ${sel._obj === 'feudo:' + fe.id ? 'selected' : ''}>${esc(fe.nombre)} · ${d ? 'de ' + esc(nombreDe(d)) : 'bajo la Regencia'}</option>`; }).join('') + (puedeCiudadela ? `<option value="ciudadela" ${sel._obj === 'ciudadela' ? 'selected' : ''}>Ciudadela de Torrija (Asalto)${duenoDe('ciudadela') ? ' · de ' + esc(nombreDe(duenoDe('ciudadela'))) : ''}</option>` : '') : otros.map(o => `<option value="${esc(o.jugador)}" ${sel._obj === o.jugador ? 'selected' : ''}>${esc(nombreBanda(o))} · ${esc(alias(o.jugador))} (${esc((F(o.faccion) || {}).nombre || '')})</option>`).join('')}</select>
    ${sel._acc === 'invasion' ? `<p class="small muted" style="margin:6px 0 0">Puedes invadir los tres Feudos que lindan con tu tierra natal y los contiguos a tus Feudos. Si otros invaden el mismo Feudo, antes lucharéis entre vosotros (pugna de aspirantes).${puedeCiudadela ? '' : ' La Ciudadela solo se puede invadir siendo Pretendiente (Poder 16) con al menos 2 Feudos.'}</p>` : ''}
    </div>
    <button class="btn" type="submit" ${!sel._acc || (sel._acc !== 'defensa' && !sel._obj) ? 'disabled' : ''}>Sellar mi acción</button>
    ${c.accion ? `<p class="small muted" style="margin-top:8px">Ahora tienes sellada: ${ACCIONES[c.accion].nombre}. Puedes cambiarla hasta que se revelen las acciones.</p>` : ''}</section>
    <section class="pliego"><h3>Qué puede pasar</h3>${sel._acc ? (sel._acc === 'defensa' ? `<p>Resultado <span class="letra">A</span>: no atacas a nadie. ${esc(EVENTOS.A.esc)}</p><p class="small muted">Si alguien te ataca, lucharás en el escenario que salga de su acción.</p>` : sel._obj === 'ciudadela' ? `<p><span class="letra">X</span>${esc(EVENTOS.X.esc)}</p>` : sel._acc === 'invasion' && esFeudoObj(sel._obj) && !duenoDe(feudoIdDe(sel._obj)) ? `<p>El Feudo está bajo la Regencia: asaltarás a su guarnición, que lleva otro jugador, con resultado <span class="letra">C</span>${esc(EVENTOS.C.nombre)}: ${esc(EVENTOS.C.esc)}</p><p class="small muted">Si alguien más lo invade, antes jugaréis una pugna de aspirantes (<span class="letra">F</span>).</p>` : sel._acc === 'invasion' && !sel._obj ? '<p class="muted">Elige el Feudo que quieres invadir.</p>' : `<p class="small muted" style="margin:0 0 6px">${sel._acc === 'invasion' ? `Depende de lo que haga ${esc(nombreDe(duenoDe(feudoIdDe(sel._obj))))}, el dueño del Feudo. Si alguien más lo invade, antes jugaréis una pugna de aspirantes (F).` : 'Depende de lo que haga el Señor al que atacas.'}</p><table><thead><tr><th>Si ${sel._acc === 'invasion' ? 'el dueño' : 'tu objetivo'} elige</th><th>Evento</th></tr></thead><tbody>${['defensa', 'incursion', 'invasion'].map(o => { const L = TABLA_EVENTOS[sel._acc][o]; return `<tr><td>${ACCIONES[o].nombre}</td><td><span class="letra">${L}</span>${esc(EVENTOS[L].nombre)}<br><span class="small muted">${esc(EVENTOS[L].esc)}</span></td></tr>`; }).join('')}</tbody></table>`) : '<p class="muted">Elige una acción para ver los escenarios posibles.</p>'}</section></div></form>`}
    ${hist.length ? `<section class="pliego" style="margin-top:22px"><h3>Tus Temporadas anteriores</h3><ul class="limites">${hist.map(({ n, c }) => `<li><span>Temporada ${n}: <span class="acc ${esc(c.accion)}">${ACCIONES[c.accion].nombre}</span>${c.objetivo ? ` → ${esc(nombreObjetivo(c.objetivo))}` : ''}</span><span>${esc(c.resultado || '')}</span></li>`).join('')}</ul></section>` : ''}
  </main>`;
}

/* ---------- FACCIONES ---------- */
function vFacciones() {
  const sel = S.fSel;
  const chips = FACCIONES.map(f => `<button class="chip" data-faccion="${f.id}" aria-pressed="${sel === f.id}"><span class="dot" style="background:${f.color}"></span>${f.nombre}</button>`).join('') + `<button class="chip" data-faccion="comun" aria-pressed="${sel === 'comun'}">Motivaciones y Dones</button>`;
  let cuerpo;
  if (sel === 'comun') {
    cuerpo = `<div class="grid g2"><section class="pliego"><h3>Motivaciones</h3><p class="small muted">Si un Pretendiente tiene su valor de Motivación estrictamente mayor que los otros dos tras una batalla, gana +1 PV.</p><table class="stack"><thead><tr><th>1D6</th><th>Motivación</th><th>Qué desea</th></tr></thead><tbody>${MOTIVACIONES.map(m => `<tr><td>${m.d6}</td><td><b>${m.nombre}</b><br><span class="small muted">${m.valor}</span></td><td>${m.texto}</td></tr>`).join('')}</tbody></table></section>
    <section class="pliego"><h3>Dones del Señor</h3><p class="small muted">Cada Señor tira 1D6 al crearse. Sustituyen a las reglas especiales de la Era Vikinga.</p><table class="stack"><thead><tr><th>1D6</th><th>Don</th><th>Efecto</th></tr></thead><tbody>${DONES.map((d, i) => `<tr><td>${i + 1}</td><td><b>${d[0]}</b></td><td>${d[1]}</td></tr>`).join('')}</tbody></table></section>
    <section class="pliego"><h3>Escenarios de la campaña</h3><table class="stack"><thead><tr><th>Nº</th><th>Escenario</th><th>Tipo</th><th>Resumen</th></tr></thead><tbody>${ESCENARIOS.map((e, i) => `<tr><td>${i + 1}</td><td><b>${e.n}</b></td><td>${e.tipo}</td><td>${e.resumen}</td></tr>`).join('')}</tbody></table></section>
    <section class="pliego"><h3>Límites de reclutamiento de campaña</h3><ul class="limites"><li><span>Unidades de Levas (incluidos Descerebrados)</span><b>≤ Tierras</b></li><li><span>Unidades de Guerreros (Cazadores, Fanáticos, Equipos)</span><b>≤ Riqueza</b></li><li><span>Guardias y Criaturas, sumadas</span><b>≤ Reputación</b></li><li><span>Héroes adicionales</span><b>≤ mitad de Reputación</b></li><li><span>Monstruos y Máquinas, sumados</span><b>1 hasta ser Pretendiente</b></li></ul>
    <p class="small" style="margin-top:12px"><b>Poder</b> = Tierras + Riqueza + Reputación + unidades legales (sin contar al Señor). Con <b>Poder 16</b> eres Pretendiente al Trono. Bandas de inicio de 6 puntos (5 con Señor legendario), máximo 12.</p></section></div>`;
  } else {
    const f = F(sel), fe = FEU(f.feudo), mi = ['tierras', 'tierras', 'riqueza', 'riqueza', 'reputacion', 'reputacion'];
    cuerpo = `<section class="pliego facc-cab" style="--fc:${f.color}"><h2>${f.nombre}</h2><p class="fell">${f.lema}</p><p>${f.intro}</p>
      <dl class="kv"><dt>Tierra natal</dt><dd>${f.tierra}</dd><dt>Feudo vecino</dt><dd>${fe.nombre}</dd><dt>Lugarteniente</dt><dd><b>${f.lugarteniente[0]}</b>: ${f.lugarteniente[1]}</dd><dt>Escuelas de Magia</dt><dd>${f.magia}</dd><dt>Terreno Sagrado</dt><dd><b>${f.terreno[0]}</b>: ${f.terreno[1]}</dd></dl></section>
    <div class="grid g2" style="margin-top:18px">
    <section class="pliego"><h3>Reglas de facción</h3><ul>${f.reglas.map(r => `<li>${r}</li>`).join('')}</ul></section>
    <section class="pliego"><h3>Unidades legendarias</h3>${f.legendarias.map(l => `<p><b>${l.nombre}</b> <span class="sello">${l.precio || l.coste + (l.coste === 1 ? ' punto' : ' puntos')}</span><br>${l.texto}</p>`).join('')}<p class="small muted">Solo con el acuerdo de todos los jugadores.</p></section></div>
    <section class="pliego" style="margin-top:18px"><h3>Tropas disponibles</h3><div class="scroll"><table class="stack"><thead><tr><th>Tipo</th><th>Reclutamiento</th><th>Dados SAGA</th><th>Armadura</th><th>Agresividad</th><th>Notas</th></tr></thead><tbody>${f.tipos.map(k => { const u = U[k]; const nom = k === 'lugarteniente' ? `Lugarteniente (${f.lugarteniente[0]})` : u.nombre; return `<tr><td><b>${nom}</b></td><td>${f.id === 'nomuertos' && k === 'maquina' ? costeTxt(k).replace(' o 6 Levas', '') : costeTxt(k)}</td><td>${u.dados}</td><td>${u.arm}</td><td>${u.agr}</td><td class="small">${u.solo ? `Solo en ${u.solo}. ` : ''}${u.nota}</td></tr>`; }).join('')}</tbody></table></div><p class="small muted"><b>Reclutamiento</b> es lo que cuesta en puntos al crear la banda: ½ punto = 2 Guardias = 4 Guerreros = 6 Levas = 1 Criatura. <b>Dados SAGA</b> son los que genera cada unidad al empezar tu turno en la partida; no tienen relación con su coste. ${f.id === 'nomuertos' ? 'Los Descerebrados nunca se pueden retirar para reclutar otra unidad. ' : ''}Armadura y Agresividad: cuerpo a cuerpo (disparo). El equipo puede modificarlas; consulta el reglamento.</p></section>
    <section class="pliego" style="margin-top:18px"><h3>Rasgos de los Señores</h3><p class="small muted">Los dos Rasgos se tiran al azar, una sola vez: el primero con 1D6 entre los dos de tu Motivación (1-3 el primero, 4-6 el segundo); el segundo con 1D6 en esta tabla.</p><table class="stack"><thead><tr><th>1D6</th><th>Rasgo</th><th>Motivación</th><th>Efecto</th></tr></thead><tbody>${f.rasgos.map((r, i) => `<tr><td>${i + 1}</td><td><b>${r[0]}</b></td><td>${MOTIVACIONES.find(m => m.id === mi[i]).valor}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></section>
    <section class="pliego" style="margin-top:18px"><h3>Señores y Bandas legendarias</h3><div class="scroll"><table class="stack"><thead><tr><th>Leyenda</th><th>Tipo</th><th>Motivación</th><th>Rasgos</th><th>Notas de campaña</th></tr></thead><tbody>${f.leyendas.map(l => `<tr><td><b>${l[0]}</b></td><td>${l[1]}</td><td>${MOTIVACIONES.find(m => m.id === l[2]).nombre}</td><td>${l[3].join(', ')}</td><td class="small">${l[4]}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="pliego" style="margin-top:18px"><h3>Cómo entiende la facción cada Motivación</h3><ul class="limites">${MOTIVACIONES.map((m, i) => `<li><b>${m.nombre}</b><span>${f.motiv[i]}</span></li>`).join('')}</ul></section>`;
  }
  return barra('Facciones', 'las seis potencias') + `<main><h2>Facciones de la Edad de la Magia</h2><div class="chips" style="margin-bottom:20px" role="group" aria-label="Elegir facción">${chips}</div>${cuerpo}</main>`;
}

/* ---------- ESCENARIOS ---------- */
const COL = { def: '#2f5d8a', atk: '#8c2a1c', neu: '#9a6b12', refuerzo: '#4c6a2c' };
function plano(e) {
  const k = 10, X = v => v * k;
  const tx = (x, y, t, o = {}) => t ? `<text x="${X(x)}" y="${X(y)}" font-size="${o.fs || 26}" text-anchor="${o.a || 'middle'}" fill="${o.c || '#2b1d12'}" font-weight="${o.w || 600}" paint-order="stroke" stroke="#f4ead2" stroke-width="6" stroke-linejoin="round">${esc(t)}</text>` : '';
  const capas = { fondo: [], terreno: [], zonas: [], piezas: [], textos: [] };
  for (const p of e.plano) {
    switch (p.z) {
      case 'zona': capas.zonas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" fill="${COL[p.b]}" fill-opacity=".16" stroke="${COL[p.b]}" stroke-width="3" stroke-dasharray="14 8"/>`); capas.textos.push(tx(p.x + p.w / 2, p.y + (p.y > 40 ? p.h - 3 : 5), p.t, { c: COL[p.b] })); break;
      case 'circulo': { const c = COL[p.b] || '#6a5238'; const fill = p.b === 'linea' || p.b === 'refuerzo' ? 'none' : c; capas.zonas.push(`<circle cx="${X(p.x)}" cy="${X(p.y)}" r="${X(p.r)}" fill="${fill}" fill-opacity=".14" stroke="${c}" stroke-width="3" stroke-dasharray="10 7"/>`); capas.textos.push(tx(p.x, p.y + p.r + 5, p.t, { c, fs: 22 })); break; }
      case 'casa': capas.piezas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" fill="#8a5a33" stroke="#3a2616" stroke-width="3"/><path d="M${X(p.x)} ${X(p.y)}L${X(p.x + p.w / 2)} ${X(p.y + p.h / 2)}L${X(p.x + p.w)} ${X(p.y)}M${X(p.x)} ${X(p.y + p.h)}L${X(p.x + p.w / 2)} ${X(p.y + p.h / 2)}L${X(p.x + p.w)} ${X(p.y + p.h)}" stroke="#3a2616" stroke-width="2" fill="none"/>`); capas.textos.push(tx(p.x + p.w / 2, p.y + p.h + 4, p.t, { fs: 22 })); break;
      case 'marca': { const c = { colmenar: '#c8901e', unidad: COL.def, duelo: '#8c2a1c', senor: '#9a6b12' }[p.f] || '#6a5238'; capas.piezas.push(`<circle cx="${X(p.x)}" cy="${X(p.y)}" r="22" fill="${c}" stroke="#2b1d12" stroke-width="3"/>${p.f === 'colmenar' ? `<path d="M${X(p.x) - 10} ${X(p.y) - 4}h20M${X(p.x) - 12} ${X(p.y) + 4}h24" stroke="#2b1d12" stroke-width="3"/>` : p.f === 'duelo' ? `<path d="M${X(p.x) - 11} ${X(p.y) - 11}l22 22M${X(p.x) + 11} ${X(p.y) - 11}l-22 22" stroke="#f4ead2" stroke-width="4"/>` : ''}`); capas.textos.push(tx(p.x, p.y + 5.2, p.t, { fs: 21 })); break; }
      case 'menhir': capas.piezas.push(`<ellipse cx="${X(p.x)}" cy="${X(p.y)}" rx="20" ry="26" fill="#6d6a63" stroke="#2b1d12" stroke-width="3"/><circle cx="${X(p.x)}" cy="${X(p.y)}" r="${X(10)}" fill="none" stroke="#6d6a63" stroke-width="2" stroke-dasharray="4 6"/>`); capas.textos.push(tx(p.x, p.y + 5.5, p.t, { fs: 21 })); break;
      case 'camino': capas.terreno.push(`<path d="${p.d}" transform="scale(${k})" fill="none" stroke="#c9ad7a" stroke-width="9" stroke-linecap="butt"/><path d="${p.d}" transform="scale(${k})" fill="none" stroke="#a88b58" stroke-width=".3" stroke-dasharray="1.5 1.5"/>`); break;
      case 'rio': capas.terreno.push(`<path d="${p.d}" transform="scale(${k})" fill="none" stroke="#5d84a3" stroke-width="11"/><path d="${p.d}" transform="scale(${k})" fill="none" stroke="#86a9c4" stroke-width="4"/>`); capas.textos.push(tx(8, 41, 'Río intransitable', { a: 'start', fs: 22, c: '#2f5d8a' })); break;
      case 'muro': capas.piezas.push(`<path d="${p.d}" transform="scale(${k})" fill="none" stroke="#5b5148" stroke-width="2.2" stroke-linecap="square"/>`); capas.textos.push(tx(14, 24, 'Muralla', { fs: 22 })); break;
      case 'puerta': capas.piezas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" fill="#7a4a22" stroke="#2b1d12" stroke-width="3"/>`); capas.textos.push(tx(p.x + p.w / 2, p.y + p.h + 5, p.t, { fs: 22 })); break;
      case 'carro': capas.piezas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" rx="6" fill="#9a6b12" stroke="#2b1d12" stroke-width="3"/><circle cx="${X(p.x + 2.5)}" cy="${X(p.y + p.h)}" r="9" fill="#3a2616"/><circle cx="${X(p.x + p.w - 2.5)}" cy="${X(p.y + p.h)}" r="9" fill="#3a2616"/>`); capas.textos.push(tx(p.x + p.w / 2, p.y - 2, p.t, { fs: 22 })); break;
      case 'santuario': capas.piezas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" fill="#d8c79c" stroke="#2b1d12" stroke-width="3"/><path d="M${X(p.x + p.w / 2)} ${X(p.y + 2)}v${X(p.h - 4)}M${X(p.x + 2.5)} ${X(p.y + p.h / 2 - 1)}h${X(p.w - 5)}" stroke="#2b1d12" stroke-width="4"/>`); capas.textos.push(tx(p.x + p.w / 2, p.y + p.h + 5, p.t, { fs: 22 })); break;
      case 'colina': capas.terreno.push(`<ellipse cx="${X(p.x)}" cy="${X(p.y)}" rx="${X(p.rx)}" ry="${X(p.ry)}" fill="#b79d63" stroke="#7d6638" stroke-width="3"/><ellipse cx="${X(p.x)}" cy="${X(p.y)}" rx="${X(p.rx * .6)}" ry="${X(p.ry * .6)}" fill="none" stroke="#7d6638" stroke-width="2"/>`); break;
      case 'bosque': capas.terreno.push(`<circle cx="${X(p.x)}" cy="${X(p.y)}" r="${X(p.r)}" fill="#6f7a45" fill-opacity=".55" stroke="#4d5530" stroke-width="3"/>` + [[-.4, -.3], [.35, -.35], [0, .1], [-.35, .4], [.4, .35]].map(([a, b]) => `<circle cx="${X(p.x + a * p.r)}" cy="${X(p.y + b * p.r)}" r="${X(p.r * .22)}" fill="#4d5530"/>`).join('')); capas.textos.push(tx(p.x, p.y + p.r + 4, 'Bosque', { fs: 20, c: '#4d5530' })); break;
      case 'pantano': capas.terreno.push(`<ellipse cx="${X(p.x)}" cy="${X(p.y)}" rx="${X(p.rx)}" ry="${X(p.ry)}" fill="#7f9a8a" fill-opacity=".5" stroke="#4f6a5e" stroke-width="3"/><path d="M${X(p.x - p.rx * .5)} ${X(p.y)}h${X(p.rx * .4)}M${X(p.x + .1 * p.rx)} ${X(p.y + 2)}h${X(p.rx * .4)}" stroke="#4f6a5e" stroke-width="3"/>`); capas.textos.push(tx(p.x, p.y + p.ry + 4, 'Pantano', { fs: 20, c: '#4f6a5e' })); break;
      case 'puente': capas.piezas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" fill="#a87a45" stroke="#3a2616" stroke-width="3"/>` + [1, 2, 3, 4, 5].map(i => `<path d="M${X(p.x)} ${X(p.y + i * p.h / 6)}h${X(p.w)}" stroke="#3a2616" stroke-width="2"/>`).join('')); capas.textos.push(tx(p.x + p.w + 2, p.y + 3, p.t + ' (troll)', { a: 'start', fs: 22 })); break;
      case 'vado': capas.piezas.push([-4, 0, 4, -2, 2].map((a, i) => `<circle cx="${X(p.x + a)}" cy="${X(p.y + (i % 2 ? 3 : -2))}" r="14" fill="#9b9488" stroke="#2b1d12" stroke-width="2"/>`).join('')); capas.textos.push(tx(p.x, p.y - 6, p.t, { fs: 22 })); break;
      case 'coloso': capas.piezas.push(`<circle cx="${X(p.x)}" cy="${X(p.y)}" r="40" fill="#6d6a63" stroke="#2b1d12" stroke-width="4"/><text x="${X(p.x)}" y="${X(p.y) + 12}" font-size="34" text-anchor="middle" fill="#f4ead2" font-family="IM Fell English SC,serif">C</text>`); capas.textos.push(tx(p.x, p.y - 6, p.t, { fs: 22 })); break;
      case 'palenque': capas.zonas.push(`<rect x="${X(p.x)}" y="${X(p.y)}" width="${X(p.w)}" height="${X(p.h)}" fill="none" stroke="#3a2616" stroke-width="2" stroke-dasharray="4 10"/>` + [[p.x, p.y], [p.x + p.w, p.y], [p.x, p.y + p.h], [p.x + p.w, p.y + p.h]].map(([a, b]) => `<rect x="${X(a) - 8}" y="${X(b) - 8}" width="16" height="16" fill="#7a4a22" stroke="#2b1d12" stroke-width="2"/>`).join('')); capas.textos.push(tx(p.x + 1, p.y - 1.5, 'Estaca del palenque', { a: 'start', fs: 20 })); break;
      case 'marco': capas.fondo.push(`<path d="M0 0H1200V900H0Z M300 300V600H900V300Z" fill="#8a6a3a" fill-opacity=".12" fill-rule="evenodd"/><rect x="300" y="300" width="600" height="300" fill="none" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="6 6"/>`); capas.textos.push(tx(60, 38, 'Centro sin terreno', { fs: 20, c: '#6a5238' })); break;
      case 'niebla': capas.fondo.push(`<rect x="0" y="0" width="1200" height="900" fill="url(#niebla)"/>`); break;
      case 'lunas': capas.piezas.push(`<circle cx="${X(p.x) - 22}" cy="${X(p.y)}" r="40" fill="#e6dcc0" stroke="#9a6b12" stroke-width="3"/><circle cx="${X(p.x) + 30}" cy="${X(p.y) - 6}" r="30" fill="#c9b98f" stroke="#9a6b12" stroke-width="3"/>`); capas.textos.push(tx(p.x, p.y + 8, 'Las lunas se alinean: evento mágico cada turno', { fs: 22 })); break;
      case 'flecha': capas.piezas.push(`<line x1="${X(p.x1)}" y1="${X(p.y1)}" x2="${X(p.x2)}" y2="${X(p.y2)}" stroke="#2b1d12" stroke-width="4" marker-end="url(#punta)"/>`); capas.textos.push(tx((p.x1 + p.x2) / 2 + (p.y1 === p.y2 ? 0 : 2), (p.y1 + p.y2) / 2 + (p.y1 === p.y2 ? -2 : 1), p.t, { a: p.y1 === p.y2 ? 'middle' : 'start', fs: 22 })); break;
      case 'cota': capas.piezas.push(`<line x1="${X(p.x1)}" y1="${X(p.y1)}" x2="${X(p.x2)}" y2="${X(p.y2)}" stroke="#8c2a1c" stroke-width="3" marker-start="url(#tope)" marker-end="url(#tope)"/>`); capas.textos.push(tx((p.x1 + p.x2) / 2 + (p.x1 === p.x2 ? 1.5 : 0), (p.y1 + p.y2) / 2 + (p.x1 === p.x2 ? 1 : -1.5), p.t, { c: '#8c2a1c', fs: 24, a: p.x1 === p.x2 ? 'start' : 'middle' })); break;
      case 'texto': capas.textos.push(tx(p.x, p.y, p.t, { fs: 22 })); break;
    }
  }
  const rej = Array.from({ length: 11 }, (_, i) => `<path d="M${(i + 1) * 100} 0V900" />`).join('') + Array.from({ length: 8 }, (_, i) => `<path d="M0 ${(i + 1) * 100}H1200" />`).join('');
  return `<svg viewBox="-70 -80 1340 1060" role="img" aria-label="Plano de la mesa de 120 por 90 cm del escenario ${esc(e.n)}">
  <defs><marker id="punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2b1d12"/></marker>
  <marker id="tope" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M5 0V10" stroke="#8c2a1c" stroke-width="2"/></marker>
  <pattern id="niebla" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 30 Q30 10 60 30 T120 30" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="8"/></pattern></defs>
  <rect x="0" y="0" width="1200" height="900" fill="#e4d3a6" stroke="#3a2616" stroke-width="6"/>
  <g stroke="#3a2616" stroke-opacity=".09" stroke-width="2">${rej}</g>
  ${capas.fondo.join('')}${capas.terreno.join('')}${capas.zonas.join('')}${capas.piezas.join('')}${capas.textos.join('')}
  <text x="600" y="-44" font-size="26" text-anchor="middle" fill="#2f5d8a" font-weight="700">Borde del defensor</text>
  <text x="600" y="955" font-size="26" text-anchor="middle" fill="#8c2a1c" font-weight="700">Borde del atacante</text>
  <path d="M0 -18H1200" stroke="#6a5238" stroke-width="2" marker-start="url(#tope)" marker-end="url(#tope)"/><text x="1200" y="-26" font-size="22" text-anchor="end" fill="#6a5238">120 cm</text>
  <path d="M-22 0V900" stroke="#6a5238" stroke-width="2"/><text x="-34" y="450" font-size="22" text-anchor="middle" fill="#6a5238" transform="rotate(-90 -34 450)">90 cm</text>
  </svg>`;
}
function vEscenarios() {
  const i = Math.min(Math.max(S.escSel || 0, 0), ESCENARIOS.length - 1), e = ESCENARIOS[i];
  const grupos = [['B', 'Incursión', [0, 1, 2]], ['C', 'Invasión', [3, 4, 5]], ['D', 'Encuentro', [6, 7, 8]], ['E', 'Emboscada', [9]], ['F', 'Campo de batalla', [10, 11]], ['X', 'Especial', [12]]];
  const sec = (t, x) => `<div style="margin-bottom:14px"><h3 style="font-size:20px;margin-bottom:4px">${t}</h3><p style="margin:0">${esc(x)}</p></div>`;
  return barra('Escenarios', 'de la Lucha por Torrija') + `<main>
    <div class="cabecera"><div><h2 style="margin:0">Escenarios de la campaña</h2><p class="muted" style="margin:0">Trece escenarios de fantasía medieval. Elige uno para ver su plano de mesa y sus reglas.</p></div></div>
    <div class="esc-wrap">
    <nav class="pliego esc-lista" aria-label="Escenarios">${grupos.map(([L, n, ids]) => `<p class="small muted" style="margin:10px 0 6px"><span class="letra">${L}</span>${n}</p>${ids.map(j => `<button class="esc-btn" data-esc="${j}" aria-pressed="${j === i}"><b>${j + 1}.</b> ${esc(ESCENARIOS[j].n)}</button>`).join('')}`).join('')}</nav>
    <article class="pliego" id="detalleEsc">
      <p class="small muted" style="margin:0">Escenario ${i + 1} de ${ESCENARIOS.length}</p>
      <h2>${esc(e.n)}</h2>
      <p class="chips" style="margin-bottom:10px"><span class="sello">${esc(e.tipo)}</span><span class="sello oro">${e.turnos} turnos por jugador</span><span class="sello ok">Evento${e.ev.length > 1 ? 's' : ''} ${e.ev.join(' y ')}</span></p>
      <p class="fell" style="font-size:19px">${esc(e.resumen)}</p>
      <figure class="plano">${plano(e)}<figcaption class="small muted">Plano orientativo de la mesa de 120 × 90 cm. Distancias: MC 5 cm · C 10 cm · M 15 cm · L 30 cm. <span class="leyenda"><span style="--c:${COL.def}">Defensor</span><span style="--c:${COL.atk}">Atacante</span></span></figcaption></figure>
      <div class="grid g2" style="margin-top:12px">
        <div>${sec('Atacante y defensor', e.fuerzas)}${sec('Mesa y escenografía', e.mesa)}${sec('Despliegue', e.despliegue)}</div>
        <div>${sec('Objetivos y reglas especiales', e.objetivos)}${sec('Cómo se gana', e.victoria)}${sec('Retirada', e.retirada)}</div>
      </div>
      <details class="retirada-gen" style="border-top:1px solid var(--line);padding-top:10px;margin-top:6px"><summary><b>Control de objetivos: reglas para todos los escenarios</b></summary>
      <p class="small" style="margin:8px 0 4px"><b>Quién puede controlar:</b> unidades de 4 figuras o más, unidades de Criaturas de 2 figuras o más, Héroes, Monstruos y Máquinas de Guerra. Una unidad agotada no controla.</p>
      <p class="small" style="margin:0 0 4px"><b>Cuándo controlas:</b> si tienes a C del objetivo una unidad que pueda controlar y el rival no tiene ninguna.</p>
      <p class="small" style="margin:0"><b>Cuándo se puntúa:</b> salvo que el escenario diga otra cosa, el control se comprueba al final del turno del rival. Para puntuar tienes que seguir allí después de que el rival haya podido moverse, cargar o disparar contra ti. Llegar, puntuar y marcharse en tu propio turno no sirve, ni siquiera volando.</p></details>
      <details class="retirada-gen" style="border-top:1px solid var(--line);padding-top:10px;margin-top:6px"><summary><b>Retirada ordenada: reglas para todos los escenarios</b></summary>
      <p class="small" style="margin:8px 0 4px">Al final de uno de tus turnos, a partir del turno 3, puedes dar la partida por perdida si se cumple una de estas condiciones: tu Señor ha sido eliminado; te quedan sobre la mesa 2 unidades o menos, sin contar al Señor; vas 10 o más puntos de masacre por detrás; o se cumple la condición de retirada del escenario para tu papel.</p>
      <p class="small" style="margin:0 0 4px">La partida termina y gana el rival. Tú pierdes, pero tu Señor no tira en la columna de Banda perdedora (si fue eliminado, tira en la de Banda vencedora) y las unidades sufren una baja permanente por cada 6 figuras eliminadas, en lugar de 4. Héroes, Monstruos y Máquinas tiran con normalidad.</p>
      <p class="small" style="margin:0">Quien abandona sin cumplir ninguna condición pierde con todas las consecuencias y su rival gana +1 Reputación. Retirarse de una pugna deja al rival como aspirante; si se retira la guarnición de la Regencia, el Feudo queda conquistado.</p></details>
      <p class="small muted" style="margin:10px 0 0">Reglas comunes: terreno con el Método Universal de SAGA 2, cada jugador puede poner su Terreno Sagrado y los puntos de masacre son los de Choque de Señores (cada Criatura y cada Máquina valen 2 Guardias). El atacante es el agresor de la campaña y elige su borde largo; el defensor despliega en el opuesto. Con menos de 3 puntos de diferencia es empate.</p>
      <p class="chips" style="margin-top:14px">${i > 0 ? `<button class="btn sec mini" data-esc="${i - 1}">Anterior</button>` : ''}${i < ESCENARIOS.length - 1 ? `<button class="btn sec mini" data-esc="${i + 1}">Siguiente</button>` : ''}</p>
    </article></div></main>`;
}

/* ---------- BANDA ---------- */
function bandaNueva() { return { faccion: 'reinos', leyenda: '', senor: '', motivacion: 'tierras', rasgos: ['', ''], rasgoExtra: '', don: '', tierras: 2, riqueza: 2, reputacion: 2, pv: 0, estado: 'sano', obligaDefensa: false, estandarte: false, unidades: [{ t: 'senor', n: '', f: 1, eq: '' }, { t: 'guardias', n: '', f: 4, eq: '' }, { t: 'guerreros', n: '', f: 8, eq: '' }, { t: 'levas', n: '', f: 12, eq: '' }], notas: '' }; }
function vBanda() {
  const mb = S.bandas[S.uid];
  if (!S.sucio || !S.draft || !S.draft.unidades) S.draft = mb ? { ...bandaNueva(), ...clone(mb) } : (S.draft && S.draft.unidades ? S.draft : bandaNueva());
  const b = S.draft, f = F(b.faccion) || FACCIONES[0];
  b.rasgos = b.rasgos || ['', '']; b.unidades = b.unidades || [];
  const ley = b.leyenda ? f.leyendas.find(l => l[0] === b.leyenda) : null;
  if (ley) b.motivacion = ley[2];
  const fija = tirada(b);
  const mi = { tierras: [0, 1], riqueza: [2, 3], reputacion: [4, 5] }[b.motivacion] || [0, 1];
  const otras = bandasArr().filter(x => x.jugador !== S.uid);
  const opts = [...f.tipos.filter(k => !U[k].solo || U[k].solo === b.leyenda).map(k => [k, k === 'lugarteniente' ? `Lugarteniente (${f.lugarteniente[0]})` : U[k].nombre]), ...f.legendarias.map((l, i) => [`leg:${f.id}:${i}`, `${l.nombre} (legendaria)`]), ['otra', 'Otra unidad (manual)']];
  const sinPermiso = !S.uid;
  return barra(mb ? 'Mira tu banda' : 'Crea tu banda', 'lista de ejército y hoja de campaña') + `<main>
    <div class="cabecera"><div><h2 style="margin:0">${mb ? esc(b.senor || 'Tu banda') : 'Crea tu banda'}</h2><p class="muted" style="margin:0">${esc(ley ? ley[0] : f.nombre)} · tierra natal: ${esc(f.tierra)}</p></div>
    ${otras.length ? `<div style="min-width:240px"><label for="verOtra">Ver otra banda</label><select id="verOtra"><option value="">Elige una banda</option>${otras.map(o => `<option value="${esc(o.jugador)}">${esc(nombreBanda(o))} · ${esc(alias(o.jugador))}</option>`).join('')}</select></div>` : ''}</div>
    ${sinPermiso ? '<div class="aviso">Estás consultando sin registrarte: puedes probar la lista, pero no se guardará.</div>' : ''}
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:start">
    <section class="pliego"><h3>El Señor de la Guerra</h3>
      <div class="fila"><div><label for="bFac">Facción</label><select id="bFac" data-k="faccion" data-re="1" ${fija ? 'disabled' : ''}>${FACCIONES.map(x => `<option value="${x.id}" ${x.id === b.faccion ? 'selected' : ''}>${x.nombre}</option>`).join('')}</select></div>
      <div><label for="bLey">Leyenda</label><select id="bLey" data-k="leyenda" data-re="1" ${fija ? 'disabled' : ''}><option value="">Señor propio</option>${f.leyendas.map(l => `<option ${l[0] === b.leyenda ? 'selected' : ''}>${esc(l[0])}</option>`).join('')}</select></div></div>
      ${ley ? `<p class="small aviso">${esc(ley[1])}: Motivación y Rasgos fijos; el Don se tira. ${esc(ley[4])}</p>` : ''}
      <div class="campo"><label for="bSen">Nombre del Señor</label><input id="bSen" data-k="senor" maxlength="60" value="${esc(b.senor)}" placeholder="Un nombre digno de la Corona"></div>
      <div class="fila"><div><label for="bMot">Motivación</label><select id="bMot" data-k="motivacion" data-re="1" ${ley || fija ? 'disabled' : ''}>${MOTIVACIONES.map(m => `<option value="${m.id}" ${m.id === b.motivacion ? 'selected' : ''}>${m.nombre} (${m.valor})</option>`).join('')}</select></div>${ley || fija ? '' : '<button type="button" class="btn sec mini" data-tirar="mot" style="flex:0 0 auto">Tirar 1D6</button>'}</div>
      <div class="tirada" style="margin-top:14px"><h3 style="font-size:20px;margin-bottom:6px">Rasgos y Don</h3>
      ${fija ? `${detalleRasgos(b)}<p class="small muted" style="margin:6px 0 0">${esc(textoTirada(b))} No se pueden volver a tirar.</p>`
        : `<p class="small" style="margin:0 0 8px">Se tiran al azar una sola vez. ${ley ? 'Tu leyenda fija los dos Rasgos; se tira el Don con 1D6.' : 'Rasgo 1: 1D6 entre los dos de tu Motivación (1-3 el primero, 4-6 el segundo). Rasgo 2: 1D6 en la tabla de tu facción, repitiendo si sale el mismo. Don: 1D6.'}</p>
        <p class="small aviso">Al tirar se guarda al momento, y después ya no podrás cambiar facción, leyenda ni motivación.</p>
        <button type="button" class="btn" id="tirarRasgos" ${sinPermiso ? 'disabled' : ''}>Tirar Rasgos y Don</button>`}</div>
      <div class="campo" style="margin-top:10px"><label for="bExtra">Rasgos o Dones ganados después (Experiencia, Venganza de Sangre…)</label><input id="bExtra" data-k="rasgoExtra" maxlength="200" value="${esc(b.rasgoExtra)}"></div>
    </section>
    <section class="pliego"><h3>Hoja de control de campaña</h3>
      <div class="marcador">${[['tierras', 'Tierras'], ['riqueza', 'Riqueza'], ['reputacion', 'Reputación'], ['pv', 'PV de Campaña']].map(([k, n]) => `<div class="cifra"><small>${n}</small><input type="number" min="${k === 'pv' ? 0 : 1}" data-k="${k}" data-num="1" value="${Number(b[k]) || 0}" aria-label="${n}"></div>`).join('')}<div class="cifra"><small>Poder</small><b id="rPoder">0</b></div></div>
      <div id="resumen" style="margin-top:14px"></div>
      <div class="fila" style="margin-top:12px"><div><label for="bEst">Estado del Señor</label><select id="bEst" data-k="estado"><option value="sano" ${b.estado !== 'grave' ? 'selected' : ''}>Sano</option><option value="grave" ${b.estado === 'grave' ? 'selected' : ''}>Gravemente herido</option></select></div>
      <div><label style="display:flex;gap:8px;align-items:center;font-weight:400;min-height:44px"><input type="checkbox" data-k="obligaDefensa" data-chk="1" style="width:auto;min-height:0" ${b.obligaDefensa ? 'checked' : ''}> Obligado a defender</label>
      <label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" data-k="estandarte" data-chk="1" style="width:auto;min-height:0" ${b.estandarte ? 'checked' : ''}> Estandarte de Guerra</label></div></div>
      <p class="small" style="margin-top:10px"><b>Feudos:</b> ${feudosDe(S.uid).length ? feudosDe(S.uid).map(x => esc(x.nombre)).join(', ') : 'ninguno todavía (los asigna el organizador al anotar una conquista).'}</p>
    </section></div>
    <section class="pliego" style="margin-top:20px"><h3>Lista de ejército</h3>
      <div class="scroll"><table class="unid"><thead><tr><th>Tipo</th><th>Nombre o descripción</th><th class="r">Figuras</th><th>Equipo</th><th class="r">Puntos</th><th></th></tr></thead><tbody>
      ${b.unidades.map((u, i) => { const T = U[u.t]; return `<tr><td style="min-width:200px"><select data-u="${i}" data-uk="t" aria-label="Tipo">${opts.some(o => o[0] === u.t) ? '' : `<option value="${esc(u.t)}" selected>${esc(nombreTipo(u))} (no disponible en esta facción)</option>`}${opts.map(([k, n]) => `<option value="${k}" ${k === u.t ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>${u.t === 'otra' ? `<select data-u="${i}" data-uk="clase" aria-label="Cuenta como" style="margin-top:4px">${[['leva', 'Cuenta como Levas'], ['guerrero', 'como Guerreros'], ['guardia', 'como Guardias'], ['criatura', 'como Criaturas'], ['heroe', 'como Héroe'], ['monstruo', 'como Monstruo'], ['maquina', 'como Máquina']].map(([k, n]) => `<option value="${k}" ${u.clase === k ? 'selected' : ''}>${n}</option>`).join('')}</select>` : ''}</td>
        <td style="min-width:170px"><input data-u="${i}" data-uk="n" maxlength="60" value="${esc(u.n)}" placeholder="${esc(T ? T.nombre : nombreTipo(u))}" aria-label="Nombre"></td>
        <td class="r"><input class="num" type="number" min="0" max="24" data-u="${i}" data-uk="f" value="${Number(u.f) || 0}" aria-label="Figuras" style="width:76px"></td>
        <td style="min-width:150px"><input data-u="${i}" data-uk="eq" maxlength="60" value="${esc(u.eq)}" placeholder="Arco, montura, arma pesada…" aria-label="Equipo"></td>
        <td class="r">${u.t === 'otra' ? `<input class="num" type="number" min="0" step="0.25" data-u="${i}" data-uk="pts" value="${Number(u.pts) || 0}" style="width:70px" aria-label="Puntos">` : `<span data-pts="${i}">${num(pts(u))}</span>`}<br><span class="small" data-leg="${i}"></span></td>
        <td><button type="button" class="btn sec mini" data-quitar="${i}" aria-label="Quitar unidad">Quitar</button></td></tr>`; }).join('')}
      </tbody></table></div>
      <p class="small muted" style="margin:10px 0 0">Escribe las figuras que te quedan después de retirar. Ejemplo: 1 punto de Guerreros (8) del que retiras 4 para una Máquina de Guerra se apunta como 4 Guerreros (0,5) y 1 Máquina (0,5).</p>
      <p style="margin-top:12px"><button type="button" class="btn sec" id="anadir">Añadir unidad</button></p>
      <div class="campo"><label for="bNot">Notas de la banda</label><textarea id="bNot" data-k="notas" maxlength="2000">${esc(b.notas)}</textarea></div>
      <div class="fila"><button class="btn" id="guardarBanda" ${sinPermiso ? 'disabled' : ''}>${mb ? 'Guardar cambios' : 'Inscribir mi banda'}</button><button type="button" class="btn sec" id="imprimirMia">Imprimir o guardar en PDF</button><span class="small muted" id="estadoGuardar">${S.sucio ? 'Hay cambios sin guardar.' : mb ? 'Todo guardado.' : ''}</span></div>
    </section></main>`;
}
function pintarResumen() {
  const el = document.getElementById('resumen'); if (!el || !S.draft) return;
  const b = S.draft, c = calc(b);
  document.getElementById('rPoder').textContent = c.poder;
  b.unidades.forEach((u, i) => { const p = document.querySelector(`[data-pts="${i}"]`); if (p) p.textContent = num(pts(u)); const l = document.querySelector(`[data-leg="${i}"]`); if (l) l.innerHTML = clase(u) === 'senor' ? '' : legal(u) ? '' : '<span class="mal">No legal</span>'; });
  el.innerHTML = `<p style="margin:0 0 8px"><b>${num(c.total)}</b> puntos de lista <span class="muted">(inicio: ${c.inicio}, máximo 12)</span> ${c.total > 12 ? '<span class="mal">Supera 12</span>' : ''} ${c.pret ? '<span class="sello oro">Pretendiente al Trono</span>' : `<span class="small muted">· Pretendiente con Poder 16</span>`}</p>
  <ul class="limites">${c.lim.map(([n, v, m, por]) => `<li><span>${n} <span class="small muted">(máx. ${m}, ${por})</span></span><span class="${v > m ? 'mal' : 'bien'}">${v} / ${m}</span></li>`).join('')}</ul>
  ${c.lim.some(l => l[1] > l[2]) ? '<p class="small mal" style="margin:6px 0 0">Una lista que supera un límite manda a casa la unidad más pequeña del tipo sobrante hasta que vuelva a ser legal.</p>' : ''}`;
}
function fichaBanda(uid) {
  const b = S.bandas[uid]; if (!b) return '<p class="muted">Esta banda ya no existe.</p>';
  const f = F(b.faccion) || FACCIONES[0], c = calc(b);
  return `<div class="cabecera" style="margin-bottom:14px;border-left:8px solid ${f.color};padding-left:12px"><div><h2 style="margin:0">${esc(b.senor || 'Señor sin nombre')}</h2><p class="muted" style="margin:0">${esc(b.leyenda || f.nombre)} · <span class="dot" style="background:${esc(colorJ(uid))}"></span> ${esc(alias(uid))}</p></div>${c.pret ? '<span class="sello oro">Pretendiente al Trono</span>' : ''}</div>
    <div class="marcador">${[['Tierras', b.tierras], ['Riqueza', b.riqueza], ['Reputación', b.reputacion], ['Poder', c.poder], ['PV', b.pv]].map(([k, v]) => `<div class="cifra"><small>${k}</small><b>${Number(v) || 0}</b></div>`).join('')}</div>
    <dl class="kv" style="margin-top:14px"><dt>Facción</dt><dd>${esc(f.nombre)}</dd><dt>Motivación</dt><dd>${esc((MOTIVACIONES.find(m => m.id === b.motivacion) || {}).nombre || '')}</dd><dt>Estado</dt><dd>${b.estado === 'grave' ? 'Gravemente herido' : 'Sano'}</dd><dt>Feudos</dt><dd>${feudosDe(uid).map(x => esc(x.nombre)).join(', ') || 'Ninguno'}</dd>${b.rasgoExtra ? `<dt>Ganados después</dt><dd>${esc(b.rasgoExtra)}</dd>` : ''}</dl>
    <div class="small">${detalleRasgos(b)}${tirada(b) ? `<p class="muted" style="margin:4px 0 0">${esc(textoTirada(b))}</p>` : ''}</div>
    <h3 style="margin-top:18px">Lista de ejército · ${num(c.total)} puntos</h3><table class="stack"><thead><tr><th>Unidad</th><th>Tipo</th><th class="r">Figuras</th><th>Equipo</th><th class="r">Puntos</th></tr></thead><tbody>${(b.unidades || []).map(u => `<tr><td><b>${esc(u.n || nombreTipo(u))}</b>${legal(u) || clase(u) === 'senor' ? '' : ' <span class="mal small">No legal</span>'}</td><td>${esc(nombreTipo(u))}</td><td class="r">${Number(u.f) || 0}</td><td>${esc(u.eq)}</td><td class="r">${num(pts(u))}</td></tr>`).join('')}</tbody></table>${b.notas ? `<p style="margin-top:12px">${esc(b.notas)}</p>` : ''}`;
}
/* ---------- HOJA IMPRIMIBLE ---------- */
function hojaHTML(b, uid) {
  const f = F(b.faccion) || FACCIONES[0], c = calc(b);
  const ley = b.leyenda ? f.leyendas.find(l => l[0] === b.leyenda) : null;
  const cb = on => `<span class="h-cb${on ? ' on' : ''}"></span>`;
  const campo = (et, v) => `<div class="h-campo"><span class="h-et">${et}</span><span class="h-val">${esc(v || '')}</span></div>`;
  const mot = MOTIVACIONES.find(m => m.id === b.motivacion);
  const r = rasgosDe(b), don = donDe(b), td = b.tiradas || {};
  const misF = (S.estado.feudos || {}), mio = id => uid && misF[id] === uid;
  const us = (b.unidades || []);
  const filas = Math.max(14, us.length);
  const perfil = u => U[u.t] && !u.t.startsWith('leg:') ? U[u.t] : null;
  const nomRival = o => o === 'ciudadela' ? 'Ciudadela de Torrija' : o ? (nombreDe(o) || '') : '';
  const cambios = x => { const d = (x && x.d) || {}; return [['T', d.t], ['R', d.r], ['Rep', d.p], ['PV', d.pv]].filter(y => Number(y[1])).map(([k, v]) => `${v > 0 ? '+' : ''}${v} ${k}`).join(' ') + (x && x.notas ? (Object.values(d).some(Number) ? ' · ' : '') + x.notas : ''); };
  const nombre = b.senor || 'Banda sin nombre';
  return `<div class="hoja">
  <section class="h-pag">
  <h1>Hoja de control de la banda</h1>
  <p class="h-sub">La Lucha por el Reino Torrija · la lista es pública y solo se modifica en presencia de otro jugador</p>
  <div class="h-fila">${campo('Jugador', uid ? alias(uid) : S.usuario)}${campo('Facción o leyenda', ley ? `${f.nombre} · ${ley[0]}` : f.nombre)}</div>
  <div class="h-fila">${campo('Tierra natal', f.tierra)}${campo('Feudo vecino', (FEU(f.feudo) || {}).nombre)}</div>
  <h2>El Señor</h2>
  <div class="h-fila">${campo('Nombre del Señor', b.senor)}${campo('Motivación', mot ? `${mot.nombre} (${mot.valor})` : '')}</div>
  <div class="h-fila">${campo('Rasgo de motivación', r[0] ? `${r[0]}${td.rasgo1 ? ` (${td.rasgo1})` : ''}` : '')}${campo('Rasgo tirado (1D6)', r[1] ? `${r[1]}${td.rasgo2 ? ` (${td.rasgo2.join(', ')})` : ''}` : '')}</div>
  <div class="h-fila">${campo('Don del Señor', don ? `${don}${td.don ? ` (${td.don})` : ''}` : '')}${campo('Rasgos o dones ganados después', b.rasgoExtra)}</div>
  <p class="h-linea"><b>Estado del Señor:</b> ${cb(b.estado !== 'grave')} Sano ${cb(b.estado === 'grave')} Gravemente herido (próxima acción: Defensa) ${cb(false)} Muerto</p>
  <p class="h-linea">Agresividad perdida: <span class="h-hueco"></span></p>
  <h2>Hoja de campaña</h2>
  <div class="h-cifras">${[['Tierras', b.tierras], ['Riqueza', b.riqueza], ['Reputación', b.reputacion], ['Poder', c.poder, 'Tierras + Riqueza + Reputación + unidades'], ['PV', b.pv, 'de Campaña']].map(([k, v, n]) => `<div><span>${k}</span><small>${n || '&nbsp;'}</small><b>${Number(v) || 0}</b></div>`).join('')}</div>
  <p class="h-linea">${cb(c.pret)} Pretendiente al Trono (Poder 16 o más) &nbsp;&nbsp; ${cb(b.estandarte)} Estandarte de Guerra</p>
  <p class="h-linea">Alianza con: <span class="h-hueco largo"></span> &nbsp; Temporada: <span class="h-hueco corto"></span></p>
  <h2>Feudos controlados</h2>
  <div class="h-feudos">${[...FEUDOS, CIUDADELA].map(fe => `<span>${cb(mio(fe.id))} ${esc(fe.nombre)}</span>`).join('')}</div>
  <h2>Notas</h2>
  <div class="h-notas">${b.notas ? `<p>${esc(b.notas)}</p>` : ''}<div class="h-renglones"></div></div>
  </section>
  <section class="h-pag">
  <p class="h-cab2">Hoja de control de la banda · <b>${esc(nombre)}</b> · ${esc(ley ? ley[0] : f.nombre)}</p>
  <h2>Unidades <small>· ${num(c.total)} puntos de lista</small></h2>
  <table class="h-tabla"><thead><tr><th class="n"></th><th>Tipo de unidad</th><th class="c">Figuras</th><th>Equipo</th><th class="c">Armadura</th><th class="c">Agresividad</th><th class="c">Puntos</th></tr></thead><tbody>
  ${Array.from({ length: filas }, (_, i) => { const u = us[i]; if (!u) return `<tr><td class="n">${i + 1}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`; const p = perfil(u); const nom = u.n ? `${u.n} · ${nombreTipo(u)}` : nombreTipo(u); return `<tr><td class="n">${i + 1}</td><td>${esc(nom)}${legal(u) || clase(u) === 'senor' ? '' : ' <i>(no legal)</i>'}</td><td class="c">${Number(u.f) || 0}</td><td>${esc(u.eq)}</td><td class="c">${p ? p.arm : ''}</td><td class="c">${p ? p.agr : ''}</td><td class="c">${num(pts(u))}</td></tr>`; }).join('')}
  </tbody></table>
  <h2>Las seis Temporadas</h2>
  <table class="h-tabla"><thead><tr><th class="n">T.</th><th>Acción</th><th>Rival</th><th>Escenario</th><th>Resultado</th><th>Cambios (botín, heridas, reclutas)</th></tr></thead><tbody>
  ${Array.from({ length: NT }, (_, i) => { const x = (b.temporadas || {})[i + 1] || {}; return `<tr class="alta"><td class="n">${i + 1}</td><td class="h-acc">${cb(x.accion === 'incursion')} Inc<br>${cb(x.accion === 'invasion')} Inv<br>${cb(x.accion === 'defensa')} Def</td><td>${esc(nomRival(x.objetivo))}</td><td>${esc(x.escenario || '')}</td><td>${esc(x.resultado || '')}</td><td>${esc(cambios(x))}</td></tr>`; }).join('')}
  </tbody></table>
  <p class="h-pie">Impresa el ${new Date().toLocaleDateString('es-ES')} desde la web de la campaña.</p>
  </section>
  </div>`;
}
function imprimirHoja(b, uid) {
  if (!b) return;
  let h = document.getElementById('hoja-impresion');
  if (!h) { h = document.createElement('div'); h.id = 'hoja-impresion'; document.body.appendChild(h); }
  h.innerHTML = hojaHTML(b, uid);
  const t = document.title; document.title = 'Hoja de banda - ' + (b.senor || 'Reino Torrija');
  const fin = () => { document.title = t; window.removeEventListener('afterprint', fin); };
  window.addEventListener('afterprint', fin);
  setTimeout(() => { try { window.print(); } catch (e) { toast('Tu navegador no deja imprimir desde aquí.'); } }, 50);
  if (uid === S.uid && S.sucio) toast('Se imprime lo que ves, aunque aún no lo hayas guardado.');
}
function abrirVelo(html, ancho) {
  const v = document.createElement('div'); v.className = 'velo';
  v.innerHTML = `<div class="pliego${ancho ? ' ancho' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  const cerrar = () => { v.remove(); document.removeEventListener('keydown', tecla); refrescar(); };
  const tecla = e => { if (e.key === 'Escape') cerrar(); };
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-cerrar]')) cerrar(); });
  document.addEventListener('keydown', tecla);
  document.body.appendChild(v);
  const f = v.querySelector('button'); if (f) f.focus();
  return { v, cerrar };
}
function abrirBanda(uid) {
  const b = S.bandas[uid];
  const { v, cerrar } = abrirVelo(`<p class="chips" style="justify-content:flex-end;margin:0">${b ? `<button class="btn sec mini" data-imprimir="${esc(uid)}">Imprimir o guardar en PDF</button>` : ''}<button class="btn sec mini" data-cerrar="1">Cerrar</button></p>${fichaBanda(uid)}
    ${S.admin && b && tirada(b) ? '<p style="margin-top:16px;border-top:1px solid var(--line);padding-top:12px"><button class="btn sec mini" id="anularTirada">Anular su tirada de Rasgos y Don</button> <span class="small muted">Solo el organizador. El jugador podrá volver a tirar.</span></p>' : ''}`, true);
  const ip = v.querySelector('[data-imprimir]'); if (ip) ip.onclick = () => imprimirHoja(S.bandas[uid], uid);
  const an = v.querySelector('#anularTirada');
  if (an) an.onclick = async () => { an.disabled = true; if (await guardar(() => ALM.guardar('bandas/' + uid, { tiradas: null, rasgos: ['', ''], don: '' }), 'Tirada anulada.')) cerrar(); else an.disabled = false; };
}
function confirmarTirada() {
  const b = S.draft; if (!b || tirada(b)) return;
  const { v, cerrar } = abrirVelo(`<h3>¿Tirar ahora los Rasgos y el Don?</h3><p>La tirada se guarda al momento y no se puede repetir. Después ya no podrás cambiar la facción, la leyenda ni la motivación.</p>
    <p class="small muted">Facción: ${esc((F(b.faccion) || {}).nombre || '')}${b.leyenda ? ' · ' + esc(b.leyenda) : ''} · Motivación: ${esc((MOTIVACIONES.find(m => m.id === b.motivacion) || {}).nombre || '')}</p>
    <p class="chips"><button class="btn" id="siTirar">Tirar los dados</button><button class="btn sec" data-cerrar="1">Todavía no</button></p>`);
  v.querySelector('#siTirar').onclick = async e => {
    e.target.disabled = true;
    const r = tirar(b);
    const ok = await guardar(() => ALM.guardar('bandas/' + S.uid, { faccion: b.faccion, leyenda: b.leyenda || '', motivacion: b.motivacion, ...r }), 'Dados tirados y guardados.');
    if (ok) Object.assign(S.draft, r);
    cerrar(); refrescarBanda();
  };
}
function setK(o, k, v) { const p = k.split('.'); if (p.length === 2) { o[p[0]] = o[p[0]] || []; o[p[0]][Number(p[1])] = v; } else o[k] = v; }

/* ---------- eventos ---------- */
app.addEventListener('click', async e => {
  const t = e.target.closest('button,[data-sel]'); if (!t) return;
  if (t.dataset.modo) { S.modoForm = t.dataset.modo; S.error = ''; if (!t.dataset.ir) return mostrar(); }
  if (t.dataset.ir) { e.preventDefault(); return t.dataset.ir === 'atras' ? atras() : ir(t.dataset.ir); }
  if (t.dataset.esc != null) { S.escSel = Number(t.dataset.esc); if (ruta() === 'escenarios') { refrescar(); const d = document.getElementById('detalleEsc'); if (d && window.innerWidth < 900) d.scrollIntoView({ behavior: 'smooth' }); return; } return ir('escenarios'); }
  if (t.id === 'invitado') { S.invitado = true; return ir('inicio'); }
  if (t.id === 'salir') { await ALM.salir(); S.invitado = false; toast('Has cerrado la sesión.'); return ir('bienvenida'); }
  if (t.dataset.sel) { S.sel = t.dataset.sel; pintarFicha(); return; }
  if (t.dataset.faccion) { S.fSel = t.dataset.faccion; return ruta() === 'facciones' ? refrescar() : ir('facciones'); }
  if (t.id === 'fronteras') { S.verFronteras = !S.verFronteras; document.querySelector('.mapa').classList.toggle('ver', S.verFronteras); t.setAttribute('aria-pressed', S.verFronteras); return; }
  if (t.id === 'editarPerfil') { S.editarPerfil = true; return mostrar(); }
  if (t.dataset.celda) { const [u, n] = t.dataset.celda.split('|'); return abrirCelda(u, Number(n)); }
  if (t.dataset.ver) return abrirBanda(t.dataset.ver);
  if (t.id === 'tirarRasgos') return confirmarTirada();
  if (t.id === 'imprimirMia') return imprimirHoja(S.draft, S.uid);
  if (t.id === 'aLimpiar') { t.disabled = true; const ls = bandasArr().filter(b => !tirada(b) && ((b.rasgos || []).some(Boolean) || b.don)); let n = 0; for (const b of ls) { try { await ALM.guardar('bandas/' + b.jugador, { rasgos: ['', ''], don: '' }); n++; } catch (e) { } } toast(`Borrados en ${n} de ${ls.length} bandas.`); return refrescar(); }
  if (t.dataset.tirar) {
    const b = S.draft, f = F(b.faccion), r = d6(); S.sucio = true;
    if (t.dataset.tirar === 'mot') { b.motivacion = r <= 2 ? 'tierras' : r <= 4 ? 'riqueza' : 'reputacion'; b.rasgos = ['', b.rasgos[1] || '']; }
    if (t.dataset.tirar === 'r2' && false) { let x = f.rasgos[r - 1][0], n = 0; while (x === b.rasgos[0] && n++ < 20) x = f.rasgos[d6() - 1][0]; b.rasgos[1] = x; }
    if (t.dataset.tirar === 'don' && false) b.don = DONES[r - 1][0];
    toast(`Has sacado un ${r}.`); return refrescarBanda();
  }
  if (t.id === 'anadir') { S.draft.unidades.push({ t: 'guerreros', n: '', f: 8, eq: '' }); S.sucio = true; return refrescarBanda(); }
  if (t.dataset.quitar) { S.draft.unidades.splice(Number(t.dataset.quitar), 1); S.sucio = true; return refrescarBanda(); }
  if (t.id === 'guardarBanda') {
    const b = clone(S.draft); delete b.temporadas; delete b.jugador; if (!tirada(b)) { b.rasgos = ['', '']; b.don = ''; delete b.tiradas; } b.actualizado = new Date().toISOString();
    if (!b.senor) { toast('Pon nombre a tu Señor antes de inscribir la banda.'); return; }
    const existe = !!S.bandas[S.uid];
    const ok = await guardar(() => existe ? ALM.guardar('bandas/' + S.uid, b) : ALM.guardar('bandas/' + S.uid, { ...b, temporadas: {} }), existe ? 'Banda guardada.' : 'Tu banda ya está inscrita en la campaña.');
    if (ok) { S.sucio = false; const st = document.getElementById('estadoGuardar'); if (st) st.textContent = 'Todo guardado.'; }
    return;
  }
  if (t.id === 'aGuardar') {
    const nt = Number(document.getElementById('aTemp').value), rev = document.getElementById('aRev').value === '1';
    const feudos = {}; document.querySelectorAll('[data-feudo]').forEach(s => { if (s.value) feudos[s.dataset.feudo] = s.value; });
    const nombres = {}; Object.values(feudos).forEach(u => { nombres[u] = { alias: alias(u), color: colorJ(u), senor: nombreDe(u) }; });
    const est = { temporada: nt, revelada: { ...(S.estado.revelada || {}), [temporada()]: rev }, feudos, nombres };
    return guardar(() => ALM.reemplazar('campana/estado', est), 'Cambios del organizador guardados.');
  }
});
app.addEventListener('mouseover', e => { const z = e.target.closest('[data-sel]'); if (z && z.dataset.sel !== S.sel && window.matchMedia('(hover:hover)').matches) { S.sel = z.dataset.sel; pintarFicha(); } });
app.addEventListener('focusin', e => { const z = e.target.closest('[data-sel]'); if (z) { S.sel = z.dataset.sel; pintarFicha(); } });
app.addEventListener('keydown', e => { const z = e.target.closest('[data-sel]'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); S.sel = z.dataset.sel; pintarFicha(); } });
function refrescarBanda() { const y = window.scrollY; app.innerHTML = vBanda(); pintarResumen(); const fc = S.draft && (F(S.draft.faccion) || {}).color; if (fc) document.body.style.setProperty('--marco', fc); window.scrollTo(0, y); }
app.addEventListener('input', e => {
  const el = e.target;
  if (ruta() === 'banda' && S.draft && !S.otra) {
    if (el.dataset.u != null) { const u = S.draft.unidades[Number(el.dataset.u)]; const k = el.dataset.uk; u[k] = (k === 'f' || k === 'pts') ? Number(el.value) : el.value; S.sucio = true; if (k === 't' || k === 'clase') { if (k === 't') { const T = U[u.t]; const l = u.t.startsWith('leg:') ? legDe(u.t) : null; u.f = T ? (T.fig || T.porPunto) : l ? l.fig : u.f; } return refrescarBanda(); } }
    else if (el.dataset.k) { setK(S.draft, el.dataset.k, el.dataset.num ? Number(el.value) : el.dataset.chk ? el.checked : el.value); S.sucio = true; if (el.dataset.k === 'faccion') { S.draft.leyenda = ''; S.draft.rasgos = ['', '']; } if (el.dataset.k === 'leyenda' && !el.value) S.draft.rasgos = ['', '']; if (el.dataset.k === 'motivacion') S.draft.rasgos[0] = ''; if (el.dataset.re) return refrescarBanda(); }
    const st = document.getElementById('estadoGuardar'); if (st) st.textContent = 'Hay cambios sin guardar.';
    pintarResumen();
  }
});
app.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'verOtra' && el.value) { const u = el.value; el.value = ''; return abrirBanda(u); }
  if (el.name === 'acc') { const o = (S.draft && S.draft._obj) || ''; S.draft = { _acc: el.value, _obj: el.value === 'defensa' ? '' : (el.value === 'invasion') === esFeudoObj(o) ? o : '' }; S.sucio = true; const y = window.scrollY; app.innerHTML = vDesafios(); window.scrollTo(0, y); return; }
  if (el.id === 'dObj') { S.draft._obj = el.value; S.sucio = true; const y = window.scrollY; app.innerHTML = vDesafios(); window.scrollTo(0, y); return; }
  if (el.id === 'aTemp') return;
});
app.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id === 'fEntrar' || e.target.id === 'fCrear') {
    const u = document.getElementById('aUsu').value.trim(), p = document.getElementById('aPass').value;
    const boton = e.target.querySelector('button[type=submit]'); S.error = '';
    if (!/^[A-Za-z0-9._-]{3,20}$/.test(u)) { S.error = ERR['auth/invalid-email']; return mostrar(); }
    boton.disabled = true;
    try {
      if (e.target.id === 'fCrear') {
        if (p !== document.getElementById('aPass2').value) { S.error = 'Las dos contraseñas no coinciden.'; boton.disabled = false; return mostrar(); }
        const color = (document.querySelector('[name=rColor]:checked') || {}).value || COLORES[0];
        S.pendiente = { alias: u, color };
        await ALM.registrar(u, p);
      } else await ALM.entrar(u, p);
      S.invitado = false; ir('inicio');
    } catch (err) { S.error = ERR[err && err.code] || 'No se pudo completar. Inténtalo de nuevo.'; S.pendiente = null; mostrar(); }
  }
  if (e.target.id === 'perfil') {
    const c = (document.querySelector('[name=rColor]:checked') || {}).value || COLORES[0];
    if (await guardar(() => ALM.guardar('jugadores/' + S.uid, { alias: alias(S.uid) === 'Jugador sin nombre' ? S.usuario : alias(S.uid), color: c }), 'Color guardado.')) { S.editarPerfil = false; ir('inicio'); }
  }
  if (e.target.id === 'fDesafio') {
    const t = temporada(), d = S.draft; if (!d || !d._acc) return;
    const reg = { accion: d._acc, objetivo: d._acc === 'defensa' ? '' : d._obj, sellada: new Date().toISOString() };
    if (await guardar(() => ALM.guardar('bandas/' + S.uid, { temporadas: { [t]: reg } }), `Acción sellada para la Temporada ${t}.`)) { S.sucio = false; S.draft = null; refrescar(); }
  }
});

/* ---------- arranque ---------- */
mostrar();
{
  let subs = [];
  const parar = () => { subs.forEach(f => { try { f && f(); } catch (e) { } }); subs = []; };
  const reloj = setTimeout(() => { if (!S.listo) { S.listo = true; refrescar(); } }, 10000);
  ALM.doc('campana/estado', d => { S.estado = { temporada: 1, revelada: {}, feudos: {}, nombres: {}, ...(d || {}) }; refrescar(); }, () => { });
  ALM.onAuth(async u => {
    parar(); S.jugadores = {}; S.bandas = {};
    S.uid = u ? u.uid : null; S.usuario = u ? u.usuario : ''; S.admin = !!u && u.usuario === ALM.organizador;
    if (u && S.pendiente) { const p = S.pendiente; S.pendiente = null; try { await ALM.guardar('jugadores/' + u.uid, { alias: p.alias, color: p.color, alta: new Date().toISOString() }); toast(`Bienvenido al reino, ${p.alias}.`); } catch (e) { } }
    subs.push(ALM.col('jugadores', o => { S.jugadores = o; refrescar(); }, () => { }));
    subs.push(ALM.col('bandas', o => { S.bandas = o; refrescar(); }, () => { }));
    S.listo = true; clearTimeout(reloj);
    if (!u && PRIVADAS.includes(ruta())) refrescar(); else refrescar();
  });
}
}
