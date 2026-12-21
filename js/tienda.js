// Tienda para clientes: portada, catálogo con carrito y pedido que se envía por WhatsApp.
{
const N=window.NEGOCIO;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cop=n=>'$'+Math.round(n).toLocaleString('es-CO');
const COLS=['#6b3a1f','#3f6b2a','#c98a2b','#9c2a1c','#8a5a2b','#5e7d3a'];
const PAGOS=['Nequi','Daviplata','Transferencia bancaria','Contra entrega'];

// Productos: si el punto de venta ya los editó en este navegador, se usan esos; si no, el catálogo de ejemplo.
let prods;
const V=window.VERSION_CATALOGO||'v2';
try{prods=JSON.parse(localStorage.getItem('sabores-'+V))?.prods}catch(e){}
if(!prods)prods=window.SEED.map((p,i)=>({id:'p'+i,n:p[0],c:p[1],p:p[2],s:p[3],d:p[4]||'',e:p[5]||'',i:p[6]||'',u:p[7]||''}));
const foto=p=>p.i||(window.SEED.find(s=>s[0]===p.n)||[])[6]||'';
const uni=p=>p.u||(window.SEED.find(s=>s[0]===p.n)||[])[7]||'';
const desc=p=>p.d||(window.SEED.find(s=>s[0]===p.n)||[])[4]||'';
const cats=[...new Set(prods.map(p=>p.c))];
const col=c=>COLS[cats.indexOf(c)%COLS.length];

let cart={};
try{cart=JSON.parse(localStorage.getItem('sabores-carrito-'+V))||{}}catch(e){}
for(const id in cart)if(!prods.some(p=>p.id===id))delete cart[id];
const guardar=()=>{try{localStorage.setItem('sabores-carrito-'+V,JSON.stringify(cart))}catch(e){}};
const cant=id=>cart[id]||0;
const libre=p=>p.s==null?Infinity:p.s-cant(p.id);
const subtotal=()=>Object.entries(cart).reduce((a,[id,q])=>a+(prods.find(p=>p.id===id)?.p||0)*q,0);
const unidades=()=>Object.values(cart).reduce((a,q)=>a+q,0);
const envio=()=>N.domicilio||0;
const contador=()=>{const u=unidades();$('#cCnt').textContent=u;$('#cCnt').hidden=!u};
let cat='Todas';
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2200)};
const wa=txt=>'https://wa.me/'+N.whatsapp+(txt?'?text='+encodeURIComponent(txt):'');

// ---------- Portada ----------
document.title=N.nombre+' · Pide aquí';
$('#nombre').textContent=N.nombre;$('#ubicacion').textContent=N.ubicacion;$('#eslogan').textContent=N.eslogan;$('#horario').textContent=N.horario||'';
const ICON={
 tiktok:'<path fill="currentColor" d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2-2.8V9.1a6.2 6.2 0 1 0 5.3 6.2V8.6a7.8 7.8 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7Z"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>',
 whatsapp:$('#btnChat svg').innerHTML};
const redes=[['tiktok',N.tiktok,'TikTok'],['instagram',N.instagram,'Instagram'],['whatsapp',N.whatsapp&&wa(),'WhatsApp']].filter(r=>r[1]);
$('#redes').innerHTML=redes.map(([k,u,t])=>`<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${t}"><svg viewBox="0 0 24 24">${ICON[k]}</svg></a>`).join('');
$('#btnChat').href=N.whatsapp?wa('Hola, '+N.nombre+'. Quisiera hacer una consulta.'):'#';
// ¡Haz tu pedido!: si ya hay productos en el carrito, va directo al carrito; si no, al catálogo.
$('#btnPedido').addEventListener('click',e=>{if(unidades()){e.preventDefault();location.hash='pedido'}});
$('#btnChat').addEventListener('click',e=>{if(!N.whatsapp){e.preventDefault();toast('Falta configurar el número de WhatsApp')}});

// ---------- Catálogo ----------
function controles(p){if(!p.p)return '';const q=cant(p.id);
 if(!q)return `<button class="mas" data-a="${p.id}" aria-label="Agregar ${esc(p.n)}" ${libre(p)<=0?'disabled':''}>+</button>`;
 return `<div class="qty"><button data-d="${p.id}" aria-label="Quitar uno">−</button><b>${q}</b><button data-a="${p.id}" aria-label="Agregar uno" ${libre(p)<=0?'disabled':''}>+</button></div>`}
function renderCatalogo(){
 $('#cats').innerHTML=['Todas',...cats].map(c=>`<button class="chip${c===cat?' on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
 const q=$('#q').value.trim().toLowerCase();
 const grupos=(cat==='Todas'?cats:[cat]).map(c=>[c,prods.filter(p=>p.c===c&&p.n.toLowerCase().includes(q))]).filter(g=>g[1].length);
 $('#lista').innerHTML=grupos.length?grupos.map(([c,ps])=>`<h3 class="cat">${esc(c)}</h3>`+ps.map(p=>`<div class="item${p.s!=null&&p.s<=0?' agot':''}"><div><b>${esc(p.n)}</b>${p.e&&p.e!=='Por asignar'?`<small class="emp">${esc(p.e)}</small>`:''}<p>${esc(desc(p))}</p><span class="p">${p.p?cop(p.p):'Precio por confirmar'}</span>${uni(p)?`<small class="u">${esc(uni(p))}</small>`:''}${p.s!=null&&p.s<=0?' · Agotado':''}</div>${foto(p)?`<div class="foto img"><img src="${esc(foto(p))}" alt="${esc(p.n)}" loading="lazy">${controles(p)}</div>`:`<div class="foto" style="background:${col(p.c)}">${esc(p.n.trim()[0]||'?')}${controles(p)}</div>`}</div>`).join('')).join(''):'<p class="vacio">No encontramos ese producto.</p>';
 contador();const u=unidades();$('#flotante').hidden=!u;$('#fCant').textContent=u;$('#fTot').textContent=cop(subtotal())}
function cambiar(id,d){const p=prods.find(x=>x.id===id);if(!p||(d>0&&!p.p))return;if(d>0&&libre(p)<=0){toast('No hay más unidades de '+p.n);return}
 cart[id]=cant(id)+d;if(cart[id]<=0)delete cart[id];guardar();renderCatalogo();renderPedido();if(d>0)toast('Agregado al carrito: '+p.n)}
$('#q').addEventListener('input',renderCatalogo);
$('#cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){cat=b.dataset.c;renderCatalogo()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-d]');if(!b)return;b.dataset.a?cambiar(b.dataset.a,1):cambiar(b.dataset.d,-1)});

// ---------- Pedido ----------
$('#pagos').innerHTML=PAGOS.map((m,i)=>`<label><input type="radio" name="pago" value="${m}" ${i?'':'checked'}><span>${m}</span></label>`).join('');
function renderPedido(){const ids=Object.keys(cart);
 $('#items').innerHTML=ids.length?ids.map(id=>{const p=prods.find(x=>x.id===id);return `<div class="linea"><div><b>${esc(p.n)}</b><br><small>${cop(p.p)} c/u</small></div><div class="qty"><button data-d="${id}" aria-label="Quitar uno">−</button><b>${cart[id]}</b><button data-a="${id}" aria-label="Agregar uno">+</button></div><span class="t">${cop(p.p*cart[id])}</span></div>`}).join(''):'<p class="vacio">Tu carrito está vacío. <a href="#catalogo">Ve al catálogo</a> y escoge lo que quieras.</p>';
 const s=subtotal();
 $('#resumen').innerHTML=`<div><span>Subtotal</span><span>${cop(s)}</span></div><div><span>Envío</span><span>${N.domicilio?cop(N.domicilio):'Gratis'}</span></div><div class="tot"><span>Total</span><span>${cop(s+envio())}</span></div>`;
 $('#enviar').disabled=!ids.length;
 $('#aviso').textContent=N.whatsapp?'Se abrirá WhatsApp con tu pedido listo para enviar.':'Aviso: el negocio aún no ha configurado su número de WhatsApp.'}
$('#fp').addEventListener('submit',e=>{e.preventDefault();
 if(!unidades())return;
 if(!N.whatsapp){toast('Falta configurar el número de WhatsApp');return}
 const lineas=Object.entries(cart).map(([id,q])=>{const p=prods.find(x=>x.id===id);return `• ${q} × ${p.n} = ${cop(p.p*q)}`});
 const pago=document.querySelector('input[name=pago]:checked').value;
 const nota=$('#cnota').value.trim();
 const msg=[`Hola, ${N.nombre}. Quiero hacer esta compra:`,'',...lineas,'',
  `Subtotal: ${cop(subtotal())}`,`Envío: ${N.domicilio?cop(N.domicilio):'Gratis'}`,`*Total: ${cop(subtotal()+envio())}*`,'',
  `Nombre: ${$('#cn').value.trim()}`,`Enviar a: ${$('#cd').value.trim()}, ${$('#cc').value.trim()}`,`Pago: ${pago}`,nota?`Notas: ${nota}`:null].filter(x=>x!==null).join('\n');
 window.open(wa(msg),'_blank');
 cart={};guardar();$('#fp').reset();renderCatalogo();renderPedido();toast('¡Gracias! Termina de enviar tu compra en WhatsApp')});

// ---------- Navegación ----------
const ruta=()=>{const h=location.hash.slice(1);const v=['inicio','catalogo','pedido'].includes(h)?h:'inicio';
 document.querySelectorAll('.vista').forEach(s=>s.classList.toggle('on',s.id===v));scrollTo(0,0);
 $('#carrito').hidden=v==='pedido';contador();
 if(v==='catalogo')renderCatalogo();if(v==='pedido')renderPedido()};
addEventListener('hashchange',ruta);
ruta();
}
