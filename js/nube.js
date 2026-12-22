// Base de datos en la nube (Firebase / Firestore) de Sabores de mi Tierra.
// Esta configuración es pública por diseño: va dentro de la página. La seguridad la dan las reglas de Firestore
// (los clientes solo pueden leer el catálogo y dejar pedidos; todo lo demás exige iniciar sesión como administrador).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBHoae-uSUJyWoHvONhTpyCKdUKOx-zqz4",
  authDomain: "sabores-de-mi-tierra-db4b3.firebaseapp.com",
  projectId: "sabores-de-mi-tierra-db4b3",
  storageBucket: "sabores-de-mi-tierra-db4b3.firebasestorage.app",
  messagingSenderId: "399189301695",
  appId: "1:399189301695:web:a17a1cb763f8eddbcf690a"
};

// Para la tienda usamos la API web de Firestore directamente: es liviana y no necesita cargar librerías.
{
const C = window.FIREBASE_CONFIG;
const BASE = `https://firestore.googleapis.com/v1/projects/${C.projectId}/databases/(default)/documents`;

// Trae el catálogo publicado por el administrador. Devuelve {prods, nid} o null si no hay o no hay conexión.
window.nubeCatalogo = async (ms = 4000) => {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(`${BASE}/tienda/catalogo?key=${C.apiKey}`, { signal: ctl.signal, cache: 'no-store' });
    if (!r.ok) return null;
    const f = (await r.json()).fields || {};
    const prods = JSON.parse(f.json?.stringValue || 'null');
    return Array.isArray(prods) && prods.length ? { prods, nid: Number(f.nid?.integerValue || prods.length) } : null;
  } catch (e) { return null } finally { clearTimeout(t) }
};

// Guarda el pedido de un cliente para que aparezca en la pestaña Pedidos del administrador.
window.nubePedido = (p) => {
  const s = v => ({ stringValue: String(v ?? '').slice(0, 300) });
  const body = { fields: {
    f: s(p.f), cliente: s(p.cliente), dir: s(p.dir), ciudad: s(p.ciudad), pago: s(p.pago), nota: s(p.nota),
    items: { stringValue: JSON.stringify(p.items).slice(0, 8000) },
    total: { integerValue: String(Math.max(0, Math.round(p.total || 0))) },
    estado: s('nuevo')
  } };
  try { fetch(`${BASE}/pedidos?key=${C.apiKey}`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {}) } catch (e) {}
};
}
