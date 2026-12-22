// Administración conectada a la nube (Firebase): inicio de sesión, catálogo, ventas y pedidos.
// Todo lo que se cambia aquí se ve al instante en la tienda y en cualquier otro celular o computador.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, doc, getDoc, setDoc, deleteDoc, updateDoc, collection, query, where, onSnapshot, writeBatch, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const app = initializeApp(window.FIREBASE_CONFIG);
const auth = getAuth(app);
// La copia local permite seguir vendiendo aunque se vaya el internet; se sincroniza al volver.
let db;
try { db = initializeFirestore(app, { localCache: persistentLocalCache() }) } catch (e) { db = initializeFirestore(app, {}) }

const $ = s => document.querySelector(s);
const catDoc = doc(db, 'tienda', 'catalogo');
const aviso = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(aviso.h); aviso.h = setTimeout(() => t.classList.remove('show'), 3000) };
const fallo = e => { console.error(e); aviso('No se pudo guardar en la nube. Revisa el internet.') };
let quitar = [];

window.NubeAdmin = {
  guardarCatalogo: (prods, nid) => setDoc(catDoc, { json: JSON.stringify(prods), nid, actualizado: serverTimestamp() }).catch(fallo),
  guardarVenta: v => setDoc(doc(db, 'ventas', v.id), v).catch(fallo),
  borrarVenta: id => deleteDoc(doc(db, 'ventas', id)).catch(fallo),
  cerrarPedido: (id, estado) => updateDoc(doc(db, 'pedidos', id), { estado }).catch(fallo)
};

// La primera vez sube a la nube los productos y las ventas que ya estaban en este computador.
async function migrar() {
  const snap = await getDoc(catDoc);
  if (snap.exists()) return;
  const st = window.POS.estado();
  const lote = writeBatch(db);
  lote.set(catDoc, { json: JSON.stringify(st.prods), nid: st.nid, actualizado: serverTimestamp() });
  st.ventas.slice(-450).forEach(v => lote.set(doc(db, 'ventas', v.id), v));
  await lote.commit();
  aviso('Catálogo y ventas subidos a la nube');
}

function escuchar() {
  quitar.forEach(f => f()); quitar = [];
  quitar.push(onSnapshot(catDoc, s => {
    if (!s.exists() || s.metadata.hasPendingWrites) return;
    try { const prods = JSON.parse(s.data().json); if (Array.isArray(prods)) window.POS.catalogo(prods, s.data().nid) } catch (e) {}
  }));
  quitar.push(onSnapshot(collection(db, 'ventas'), s => {
    window.POS.ventas(s.docs.map(d => d.data()).sort((a, b) => a.f < b.f ? -1 : a.f > b.f ? 1 : 0));
  }));
  quitar.push(onSnapshot(query(collection(db, 'pedidos'), where('estado', '==', 'nuevo')), s => {
    const ps = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => a.f < b.f ? 1 : -1);
    const antes = escuchar.n ?? ps.length; escuchar.n = ps.length;
    if (ps.length > antes) { aviso('¡Llegó un pedido nuevo de la tienda virtual!'); try { navigator.vibrate?.(200) } catch (e) {} }
    window.POS.pedidos(ps);
  }));
}

onAuthStateChanged(auth, async user => {
  document.body.classList.toggle('sin-sesion', !user);
  $('#quien').textContent = user ? user.email : '';
  if (!user) { quitar.forEach(f => f()); quitar = []; return }
  try { await migrar() } catch (e) { console.error(e); aviso('No se pudo conectar con la nube: ' + (e.code || e.message)) }
  escuchar();
});

$('#flogin').addEventListener('submit', async e => {
  e.preventDefault();
  const b = $('#lbtn'), err = $('#lerr'); err.textContent = ''; b.disabled = true; b.textContent = 'Entrando…';
  try { await signInWithEmailAndPassword(auth, $('#lmail').value.trim(), $('#lpass').value); $('#lpass').value = '' }
  catch (x) {
    err.textContent = ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email'].includes(x.code) ? 'Correo o contraseña incorrectos.'
      : x.code === 'auth/too-many-requests' ? 'Demasiados intentos. Espera unos minutos.' : 'No se pudo entrar. Revisa el internet.';
  }
  b.disabled = false; b.textContent = 'Entrar';
});
$('#lolvido').addEventListener('click', async () => {
  const m = $('#lmail').value.trim(); if (!m) { $('#lerr').textContent = 'Escribe primero tu correo.'; return }
  try { await sendPasswordResetEmail(auth, m) } catch (e) {}
  $('#lerr').textContent = 'Si el correo es de un administrador, te llegará un enlace para cambiar la contraseña.';
});
$('#salir').addEventListener('click', () => signOut(auth));
