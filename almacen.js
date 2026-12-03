/* Almacén de datos y cuentas.
   Con Firebase configurado (config.js) usa Firebase Authentication (usuario + contraseña) y Firestore.
   Sin configurar funciona en "modo demostración": todo se guarda solo en este navegador. */
window.ALM = (function () {
  const CFG = window.CONFIG || {};
  const DOMINIO = 'jugadores.reinotorrija.app';
  const normal = u => String(u || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9._-]/g, '');
  const correo = u => normal(u) + '@' + DOMINIO;
  const usuarioDe = email => String(email || '').split('@')[0];
  const fbListo = !!(window.firebase && CFG.firebase && CFG.firebase.apiKey);

  if (fbListo) {
    firebase.initializeApp(CFG.firebase);
    const auth = firebase.auth(), fs = firebase.firestore();
    return {
      modo: 'firebase', normal, organizador: normal(CFG.organizador),
      onAuth: cb => auth.onAuthStateChanged(u => cb(u ? { uid: u.uid, usuario: usuarioDe(u.email) } : null)),
      registrar: (u, p) => auth.createUserWithEmailAndPassword(correo(u), p).then(c => c.user.uid),
      entrar: (u, p) => auth.signInWithEmailAndPassword(correo(u), p),
      salir: () => auth.signOut(),
      col: (nombre, cb, err) => fs.collection(nombre).onSnapshot(s => { const o = {}; s.forEach(d => { o[d.id] = d.data(); }); cb(o); }, err),
      doc: (ruta, cb, err) => fs.doc(ruta).onSnapshot(d => cb(d.exists ? d.data() : null), err),
      guardar: (ruta, datos) => fs.doc(ruta).set(datos, { merge: true }),
      reemplazar: (ruta, datos) => fs.doc(ruta).set(datos)
    };
  }

  /* ---- modo demostración (localStorage) ---- */
  const CLAVE = 'torrija-demo';
  let mem = { cuentas: {}, docs: {}, sesion: null };
  try { mem = Object.assign(mem, JSON.parse(localStorage.getItem(CLAVE) || '{}')); } catch (e) { }
  const persistir = () => { try { localStorage.setItem(CLAVE, JSON.stringify(mem)); } catch (e) { } };
  const oyentes = new Set(), oyAuth = new Set();
  const avisar = () => setTimeout(() => oyentes.forEach(f => f()), 0);
  const copia = o => JSON.parse(JSON.stringify(o));
  const fusion = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) fusion(a[k], v); else a[k] = copia(v); } return a; };
  const yo = () => mem.sesion && mem.cuentas[mem.sesion] ? { uid: mem.cuentas[mem.sesion].uid, usuario: mem.sesion } : null;
  const avisarAuth = () => setTimeout(() => oyAuth.forEach(f => f(yo())), 0);
  const fallo = code => Promise.reject({ code });
  return {
    modo: 'demo', normal, organizador: normal(CFG.organizador || 'alexandros'),
    onAuth: cb => { oyAuth.add(cb); setTimeout(() => cb(yo()), 0); return () => oyAuth.delete(cb); },
    registrar: (u, p) => { const n = normal(u); if (mem.cuentas[n]) return fallo('auth/email-already-in-use'); if (String(p).length < 6) return fallo('auth/weak-password'); mem.cuentas[n] = { p, uid: 'u_' + n }; mem.sesion = n; persistir(); avisarAuth(); return Promise.resolve('u_' + n); },
    entrar: (u, p) => { const n = normal(u); if (!mem.cuentas[n] || mem.cuentas[n].p !== p) return fallo('auth/invalid-credential'); mem.sesion = n; persistir(); avisarAuth(); return Promise.resolve(); },
    salir: () => { mem.sesion = null; persistir(); avisarAuth(); return Promise.resolve(); },
    col: (nombre, cb) => { const f = () => { if (!yo()) return; const o = {}; Object.keys(mem.docs).forEach(k => { const p = k.split('/'); if (p.length === 2 && p[0] === nombre) o[p[1]] = copia(mem.docs[k]); }); cb(o); }; oyentes.add(f); setTimeout(f, 0); return () => oyentes.delete(f); },
    doc: (ruta, cb) => { const f = () => cb(mem.docs[ruta] ? copia(mem.docs[ruta]) : null); oyentes.add(f); setTimeout(f, 0); return () => oyentes.delete(f); },
    guardar: (ruta, datos) => { if (!yo()) return fallo('permission-denied'); mem.docs[ruta] = fusion(mem.docs[ruta] || {}, datos); persistir(); avisar(); return Promise.resolve(); },
    reemplazar: (ruta, datos) => { if (!yo()) return fallo('permission-denied'); mem.docs[ruta] = copia(datos); persistir(); avisar(); return Promise.resolve(); }
  };
})();
