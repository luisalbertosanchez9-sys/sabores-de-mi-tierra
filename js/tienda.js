// Tienda para clientes: portada, catálogo con carrito y pedido que se envía por WhatsApp.
{
const N=window.NEGOCIO;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cop=n=>'$'+Math.round(n).toLocaleString('es-CO');
const COLS=['#6b3a1f','#3f6b2a','#c98a2b','#9c2a1c','#8a5a2b','#5e7d3a'];
const PAGOS=['Nequi','Bancolombia'];
const EMP=window.EMPRENDIMIENTOS||{};

// Productos: el catálogo que publica el administrador en la nube (Firebase).
// Mientras llega se muestra la última copia guardada en este celular, o el catálogo de js/datos.js.
let prods;
const V=window.VERSION_CATALOGO||'v2';
try{prods=JSON.parse(localStorage.getItem('sabores-nube'))?.prods}catch(e){}
if(!prods)try{prods=JSON.parse(localStorage.getItem('sabores-'+V))?.prods}catch(e){}
if(!prods)prods=window.SEED.map((p,i)=>({id:'p'+i,n:p[0],c:p[1],p:p[2],s:p[3],d:p[4]||'',e:p[5]||'',i:p[6]||'',u:p[7]||''}));
const foto=p=>p.i||(window.SEED.find(s=>s[0]===p.n)||[])[6]||'';
const uni=p=>p.u||(window.SEED.find(s=>s[0]===p.n)||[])[7]||'';
const desc=p=>p.d||(window.SEED.find(s=>s[0]===p.n)||[])[4]||'';
let cats=[...new Set(prods.map(p=>p.c))];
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
const envioTxt=()=>N.domicilio==null?'Según destino':N.domicilio?cop(N.domicilio):'Gratis';
const totalTxt=()=>N.domicilio==null?'Total sin envío':'Total';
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
 const grupos=(cat==='Todas'?cats:[cat]).map(c=>[c,prods.filter(p=>p.c===c&&(p.n+' '+(p.e||'')).toLowerCase().includes(q))]).filter(g=>g[1].length);
 $('#lista').innerHTML=grupos.length?grupos.map(([c,ps])=>`<h3 class="cat">${esc(c)}</h3>`+ps.map(p=>`<div class="item${p.s!=null&&p.s<=0?' agot':''}"><div class="info" data-f="${p.id}" role="button" tabindex="0" aria-label="Ver ${esc(p.n)}"><b>${esc(p.n)}</b>${p.e&&p.e!=='Por asignar'?`<small class="emp">${esc(p.e)}</small>`:''}<p>${esc(desc(p))}</p><span class="p">${p.p?cop(p.p):'Precio por confirmar'}</span>${uni(p)?`<small class="u">${esc(uni(p))}</small>`:''}${p.s!=null&&p.s<=0?' · Agotado':''}</div>${foto(p)?`<div class="foto img"><img src="${esc(foto(p))}" alt="${esc(p.n)}" loading="lazy" data-f="${p.id}">${controles(p)}</div>`:`<div class="foto" style="background:${col(p.c)}" data-f="${p.id}">${esc(p.n.trim()[0]||'?')}${controles(p)}</div>`}</div>`).join('')).join(''):'<p class="vacio">No encontramos ese producto.</p>';
 contador();const u=unidades();$('#flotante').hidden=!u;$('#fCant').textContent=u;$('#fTot').textContent=cop(subtotal())}
function cambiar(id,d){const p=prods.find(x=>x.id===id);if(!p||(d>0&&!p.p))return;if(d>0&&libre(p)<=0){toast('No hay más unidades de '+p.n);return}
 cart[id]=cant(id)+d;if(cart[id]<=0)delete cart[id];guardar();renderCatalogo();renderPedido();if($('#ficha').open)renderFicha(id);if(d>0)toast('Agregado al carrito: '+p.n)}
$('#q').addEventListener('input',renderCatalogo);
$('#cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){cat=b.dataset.c;renderCatalogo()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-d]');if(!b)return;b.dataset.a?cambiar(b.dataset.a,1):cambiar(b.dataset.d,-1)});

// ---------- Pedido ----------
$('#pagos').innerHTML=PAGOS.map((m,i)=>`<label><input type="radio" name="pago" value="${m}" ${i?'':'checked'}><span>${m}</span></label>`).join('');
function renderPedido(){const ids=Object.keys(cart);renderPago();
 $('#items').innerHTML=ids.length?ids.map(id=>{const p=prods.find(x=>x.id===id);return `<div class="linea"><div><b>${esc(p.n)}</b><br><small>${cop(p.p)} c/u</small></div><div class="qty"><button data-d="${id}" aria-label="Quitar uno">−</button><b>${cart[id]}</b><button data-a="${id}" aria-label="Agregar uno">+</button></div><span class="t">${cop(p.p*cart[id])}</span></div>`}).join(''):'<p class="vacio">Tu carrito está vacío. <a href="#catalogo">Ve al catálogo</a> y escoge lo que quieras.</p>';
 const s=subtotal();
 $('#resumen').innerHTML=`<div><span>Subtotal</span><span>${cop(s)}</span></div><div><span>Envío</span><span>${envioTxt()}</span></div><div class="tot"><span>${totalTxt()}</span><span>${cop(s+envio())}</span></div>${N.domicilio==null?'<small class="envnota">El valor del domicilio depende de tu dirección. Te lo confirmamos por WhatsApp.</small>':''}`;
 $('#enviar').disabled=!ids.length;
 $('#aviso').textContent=N.whatsapp?'Se abrirá WhatsApp con tu pedido listo para enviar.':'Aviso: el negocio aún no ha configurado su número de WhatsApp.'}
$('#fp').addEventListener('submit',e=>{e.preventDefault();
 if(!unidades())return;
 if(!N.whatsapp){toast('Falta configurar el número de WhatsApp');return}
 const lineas=Object.entries(cart).map(([id,q])=>{const p=prods.find(x=>x.id===id);return `• ${q} × ${p.n} = ${cop(p.p*q)}`});
 const pago=document.querySelector('input[name=pago]:checked').value;
 const digital=pago!=='Contra entrega'&&cuentas().length;
 const nota=$('#cnota').value.trim();
 const msg=[`Hola, ${N.nombre}. Quiero hacer esta compra:`,'',...lineas,'',
  `Subtotal: ${cop(subtotal())}`,`Envío: ${N.domicilio==null?'por confirmar según el destino':envioTxt()}`,`*${totalTxt()}: ${cop(subtotal()+envio())}*`,'',
  `Nombre: ${$('#cn').value.trim()}`,`Enviar a: ${$('#cd').value.trim()}, ${$('#cc').value.trim()}`,`Pago: ${pago}`,digital?'Te envío el comprobante de pago por aquí.':null,nota?`Notas: ${nota}`:null].filter(x=>x!==null).join('\n');
 window.nubePedido?.({f:new Date().toISOString(),cliente:$('#cn').value.trim(),dir:$('#cd').value.trim(),ciudad:$('#cc').value.trim(),pago,nota,total:subtotal(),
  items:Object.entries(cart).map(([id,q])=>{const p=prods.find(x=>x.id===id);return{id,n:p.n,p:p.p,q,e:p.e||''}})});
 window.open(wa(msg),'_blank');
 cart={};guardar();$('#fp').reset();renderCatalogo();renderPedido();toast('¡Gracias! Termina de enviar tu compra en WhatsApp')});

// ---------- Ficha de producto (foto grande, descripción y compartir) ----------
const enlace=p=>(N.url||location.href.split('#')[0])+'#producto-'+p.id;
function renderFicha(id){const p=prods.find(x=>x.id===id);if(!p)return;const q=cant(id);
 const img=foto(p)?`<img class="fimg" src="${esc(foto(p))}" alt="${esc(p.n)}">`:`<div class="fimg letra" style="background:${col(p.c)}">${esc(p.n.trim()[0]||'?')}</div>`;
 const comprar=!p.p?'<p class="pconf">Precio por confirmar. Escríbenos por WhatsApp.</p>':libre(p)<=0&&!q?'<p class="pconf">Agotado</p>':
  q?`<div class="fqty"><div class="qty"><button data-d="${p.id}" aria-label="Quitar uno">−</button><b>${q}</b><button data-a="${p.id}" aria-label="Agregar uno" ${libre(p)<=0?'disabled':''}>+</button></div><a class="fver" href="#pedido">Ver carrito</a></div>`:
  `<button class="fadd" data-a="${p.id}">Agregar al carrito</button>`;
 $('#fCont').innerHTML=`${img}<div class="fbody"><small class="fcat">${esc(p.c)}</small><h2 id="fNom">${esc(p.n)}</h2>${p.e&&p.e!=='Por asignar'?`<a class="femp" href="#emprendimientos">${esc(p.e)}</a>`:''}<p class="fdesc">${esc(desc(p))}</p><div class="fprecio">${p.p?cop(p.p):''}${uni(p)?`<small>${esc(uni(p))}</small>`:''}</div>${comprar}<button class="fshare" data-share="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1Z"/></svg>Compartir producto</button></div>`}
function abrirFicha(id,desdeEnlace){renderFicha(id);const d=$('#ficha');if(!d.open)d.showModal();d.scrollTop=0;if(desdeEnlace)history.replaceState(null,'','#catalogo')}
$('#fCerrar').addEventListener('click',()=>$('#ficha').close());
$('#ficha').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close();if(e.target.closest('.fver,.femp'))e.currentTarget.close()});
document.addEventListener('click',e=>{if(e.target.closest('[data-a],[data-d],a'))return;const f=e.target.closest('[data-f]');if(f)abrirFicha(f.dataset.f)});
document.addEventListener('keydown',e=>{const f=e.target.closest?.('.info[data-f]');if(f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();abrirFicha(f.dataset.f)}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;const p=prods.find(x=>x.id===b.dataset.share);if(!p)return;
 const url=enlace(p),txt=`${p.n}${p.p?' · '+cop(p.p):''} en ${N.nombre}`;
 if(navigator.share){try{await navigator.share({title:p.n,text:txt,url});return}catch(err){if(err.name==='AbortError')return}}
 window.open('https://wa.me/?text='+encodeURIComponent(txt+'\n'+url),'_blank')});

// ---------- Datos de pago (Bre-B, Nequi, Daviplata) ----------
const cuentas=()=>[['Llave Bre-B',N.breb,''],['Nequi',N.nequi,N.nequiTitular],['Bancolombia',N.bancolombia,N.bancolombiaTitular,N.bancolombiaTipo]].filter(c=>c[1]);
function renderPago(){const box=$('#pagoInfo');const sel=document.querySelector('input[name=pago]:checked')?.value;
 let cs=cuentas();if(sel==='Nequi')cs=cs.filter(c=>c[0]!=='Bancolombia');if(sel==='Bancolombia')cs=cs.filter(c=>c[0]!=='Nequi');
 if(!sel||sel==='Contra entrega'||!cs.length){box.hidden=true;return}
 box.hidden=false;box.innerHTML=`<b>Datos para tu pago</b>${cs.map(([k,v,t,tipo])=>`<div class="cta"><span>${k}${tipo?' ('+esc(tipo.toLowerCase())+')':''}: <strong>${esc(v)}</strong>${t?`<small class="tit">A nombre de ${esc(t)}</small>`:''}</span><button type="button" class="copiar" data-copiar="${esc(v)}">Copiar</button></div>`).join('')}${N.titular?`<small>A nombre de ${esc(N.titular)}</small>`:''}<small>Paga el total y envía el comprobante por WhatsApp junto con tu pedido.</small>`}
$('#pagos').addEventListener('change',renderPago);
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copiar]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copiar);toast('Copiado: '+b.dataset.copiar)}catch(err){toast(b.dataset.copiar)}});

// ---------- Nuestros emprendimientos ----------
function renderEmps(){const nombres=[...new Set(prods.map(p=>p.e).filter(e=>e&&e!=='Por asignar'))];
 $('#emps').innerHTML=nombres.map(n=>{const ps=prods.filter(p=>p.e===n),info=EMP[n]||{};const porCat=[...new Set(ps.map(p=>p.c))].map(c=>ps.filter(p=>p.c===c).map(foto).find(Boolean)).filter(Boolean);const fs=[...new Set([...porCat,...ps.map(foto).filter(Boolean)])].slice(0,4);
  return `<article class="emp-card">${fs.length?`<div class="emp-fotos">${fs.map(f=>`<img src="${esc(f)}" alt="" loading="lazy">`).join('')}</div>`:''}<div class="emp-body"><h3>${esc(n)}</h3>${info.texto?`<p>${esc(info.texto)}</p>`:''}<p class="emp-prods">${ps.length} producto${ps.length>1?'s':''}: ${ps.map(p=>esc(p.n)).join(' · ')}</p><div class="emp-acc"><button class="emp-ver" data-emp="${esc(n)}">Ver sus productos</button>${info.instagram?`<a href="${esc(info.instagram)}" target="_blank" rel="noopener">Instagram</a>`:''}</div></div></article>`}).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-emp]');if(!b)return;cat='Todas';$('#q').value=b.dataset.emp;location.hash='catalogo'});

// ---------- Datos de productos para Google y asistentes de IA ----------
try{const base=N.url||location.href.split('#')[0];const ld={'@context':'https://schema.org','@type':'ItemList',name:'Productos de '+N.nombre,itemListElement:prods.filter(p=>p.p).map((p,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Product',name:p.n,description:desc(p),category:p.c,...(foto(p)?{image:base+foto(p)}:{}),...(p.e&&p.e!=='Por asignar'?{brand:{'@type':'Brand',name:p.e}}:{}),offers:{'@type':'Offer',price:p.p,priceCurrency:'COP',availability:'https://schema.org/'+(p.s!=null&&p.s<=0?'OutOfStock':'InStock'),url:base+'#producto-'+p.id}}}))};
 const sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc)}catch(e){}

// ---------- Instalar como app ----------
let instalarEv;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instalarEv=e;$('#instalar').hidden=false});
$('#instalar').addEventListener('click',async()=>{if(!instalarEv)return;instalarEv.prompt();await instalarEv.userChoice;instalarEv=null;$('#instalar').hidden=true});

// ---------- Video de Granada (portada) ----------
{const v=$('#heroVideo'),b=$('#sonido');if(v&&b){
 b.addEventListener('click',()=>{v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play().catch(()=>{})}b.textContent=v.muted?'🔇 Activar sonido':'🔊 Silenciar';b.setAttribute('aria-pressed',String(!v.muted));b.setAttribute('aria-label',v.muted?'Activar sonido del video':'Silenciar el video')});
 addEventListener('hashchange',()=>{if(location.hash.slice(1)&&location.hash!=='#inicio'){if(!v.muted){v.muted=true;b.textContent='🔇 Activar sonido';b.setAttribute('aria-pressed','false')}v.pause()}else v.play().catch(()=>{})});}}

// ---------- Navegación ----------
const ruta=()=>{let h=location.hash.slice(1);const prod=h.startsWith('producto-')&&prods.find(p=>p.id===h.slice(9));if(prod)h='catalogo';const v=['inicio','catalogo','pedido','emprendimientos'].includes(h)?h:'inicio';
 document.querySelectorAll('.vista').forEach(s=>s.classList.toggle('on',s.id===v));scrollTo(0,0);
 $('#carrito').hidden=v==='pedido';contador();
 if(v==='catalogo')renderCatalogo();if(v==='pedido')renderPedido();if(v==='emprendimientos')renderEmps();
 if(prod)abrirFicha(prod.id,true)};
addEventListener('hashchange',ruta);
ruta();

// ---------- Catálogo en la nube: precios, productos e inventario al día ----------
window.nubeCatalogo?.().then(n=>{if(!n)return;
 const nuevo=JSON.stringify(n.prods);if(nuevo===JSON.stringify(prods))return;
 try{localStorage.setItem('sabores-nube',JSON.stringify(n))}catch(e){}
 prods=n.prods;cats=[...new Set(prods.map(p=>p.c))];if(cat!=='Todas'&&!cats.includes(cat))cat='Todas';
 for(const id in cart){const p=prods.find(x=>x.id===id);if(!p||!p.p)delete cart[id];else if(p.s!=null&&cart[id]>p.s){cart[id]=Math.max(0,p.s);if(!cart[id])delete cart[id]}}
 guardar();contador();const v=document.querySelector('.vista.on')?.id;
 if(v==='catalogo')renderCatalogo();if(v==='pedido')renderPedido();if(v==='emprendimientos')renderEmps();if($('#ficha').open){const id=$('#fCont [data-share]')?.dataset.share;if(id)renderFicha(id)}});
}
