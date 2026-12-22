// Sabores de mi Tierra - lógica del punto de venta.
// Los datos (productos, ventas y pedidos) viven en la nube (Firebase, ver js/nube-admin.js).
// Además se guarda una copia en este navegador (localStorage 'sabores-' + VERSION_CATALOGO) para abrir rápido.

// Etiquetas para las tablas apiladas en móvil
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cop=n=>'$'+Math.round(n).toLocaleString('es-CO');
const num=v=>Number(String(v).replace(/[^\d]/g,''))||0;
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const PAGOS=['Efectivo','Nequi','Bancolombia','Daviplata','Tarjeta'];
const COLS=['#6b3a1f','#3f6b2a','#c98a2b','#9c2a1c','#8a5a2b','#5e7d3a'];

// El catálogo de ejemplo (SEED) vive en js/datos.js, compartido con la tienda.
const SEED=window.SEED;

let st;
const V=window.VERSION_CATALOGO||'v2';
// Las ventas registradas con el catálogo anterior se conservan al cambiar de versión.
const ventasViejas=()=>{const n=parseInt(V.slice(1));for(let k=n-1;k>=2;k--){try{const o=JSON.parse(localStorage.getItem('sabores-v'+k));if(o)return o.ventas||[]}catch(e){}}return[]};
const load=()=>{try{st=JSON.parse(localStorage.getItem('sabores-'+V))}catch(e){}
 if(!st)st={prods:SEED.map((p,i)=>({id:'p'+i,n:p[0],c:p[1],p:p[2],s:p[3],d:p[4]||'',e:p[5]||'',i:p[6]||''})),ventas:ventasViejas(),nid:SEED.length}};
const guardarLocal=()=>{try{localStorage.setItem('sabores-'+V,JSON.stringify(st))}catch(e){}};
const save=()=>{guardarLocal();window.NubeAdmin?.guardarCatalogo(st.prods,st.nid)};
load();

let cart={},cat='Todas',pago='Efectivo',pedidos=[];
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2200)};
const cats=()=>[...new Set(st.prods.map(p=>p.c))];
const col=c=>COLS[cats().indexOf(c)%COLS.length];
const pic=(p)=>{if(p.i)return `<img class="pimg" src="${esc(p.i)}" alt="">`;const c=col(p.c),ch=esc(p.n.trim()[0]||'?');
 return `<svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><ellipse cx="80" cy="60" rx="52" ry="7" fill="currentColor" opacity=".08"/><ellipse cx="80" cy="44" rx="50" ry="16" fill="${c}" opacity=".25"/><ellipse cx="80" cy="38" rx="44" ry="20" fill="${c}"/><ellipse cx="72" cy="30" rx="20" ry="6" fill="#fff" opacity=".28"/><text x="80" y="46" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="24" fill="#fff">${ch}</text></svg>`};
const enCart=id=>cart[id]||0;
const disp=p=>p.s==null?Infinity:p.s-enCart(p.id);

// ---------- Vender ----------
function renderCats(){$('#cats').innerHTML=['Todas',...cats()].map(c=>`<button class="chip${c===cat?' on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
 $('#catlist').innerHTML=cats().map(c=>`<option value="${esc(c)}">`).join('');
 $('#emplist').innerHTML=[...new Set(st.prods.map(p=>p.e).filter(Boolean))].map(c=>`<option value="${esc(c)}">`).join('')}
function renderGrid(){const q=$('#q').value.trim().toLowerCase();
 const ps=st.prods.filter(p=>(cat==='Todas'||p.c===cat)&&p.n.toLowerCase().includes(q));
 $('#grid').innerHTML=ps.length?ps.map(p=>`<button class="prod" data-id="${p.id}" ${disp(p)<=0?'disabled':''}>${enCart(p.id)?`<span class="badge">${enCart(p.id)}</span>`:''}${pic(p)}<b>${esc(p.n)}</b>${p.e?`<span class="s">${esc(p.e)}</span>`:''}<span class="p">${cop(p.p)}</span><span class="s">${p.s==null?'Sin control de inventario':disp(p)<=0?'Agotado':'Quedan '+disp(p)}</span></button>`).join(''):'<p class="empty">No hay productos con ese nombre.</p>'}
function total(){return Object.entries(cart).reduce((a,[id,q])=>{const p=st.prods.find(x=>x.id===id);return a+(p?p.p*q:0)},0)}
function renderCart(){const ids=Object.keys(cart);
 $('#lines').innerHTML=ids.length?ids.map(id=>{const p=st.prods.find(x=>x.id===id);return `<div class="line"><div class="n">${esc(p.n)}<span>${cop(p.p)} c/u</span></div><div class="qty"><button data-d="${id}" aria-label="Quitar uno">−</button><b>${cart[id]}</b><button data-a="${id}" aria-label="Agregar uno" ${disp(p)<=0?'disabled':''}>+</button></div><div class="t">${cop(p.p*cart[id])}</div></div>`}).join(''):'<p class="empty">Toca un producto para agregarlo.</p>';
 const t=total();$('#total').textContent=cop(t);$('#cobrar').disabled=!t;
 $('#pay').innerHTML=PAGOS.map(m=>`<button data-m="${m}" class="${m===pago?'on':''}">${m}</button>`).join('');
 $('#recibeL').style.display=pago==='Efectivo'?'':'none';
 const r=num($('#recibe').value);
 $('#cambio').textContent=pago==='Efectivo'&&r?(r>=t?'Cambio: '+cop(r-t):'Faltan '+cop(t-r)):'';
 $('#cambio').style.color=r&&r<t?'var(--rojo)':''}
function renderVender(){renderCats();renderGrid();renderCart()}
function add(id,d){const p=st.prods.find(x=>x.id===id);if(!p)return;if(d>0&&disp(p)<=0)return;
 cart[id]=enCart(id)+d;if(cart[id]<=0)delete cart[id];renderGrid();renderCart()}

// ---------- Ventas ----------
function ventasDia(){const d=$('#dia').value;return st.ventas.filter(v=>v.f.slice(0,10)===d)}
function renderVentas(){const vs=ventasDia();const tot=vs.reduce((a,v)=>a+v.t,0);const uds=vs.reduce((a,v)=>a+v.items.reduce((b,i)=>b+i.q,0),0);
 $('#kpis').innerHTML=[['Vendido',cop(tot)],['Ventas',vs.length],['Ticket promedio',cop(vs.length?tot/vs.length:0)],['Productos vendidos',uds]].map(k=>`<div class="kpi"><span>${k[0]}</span><strong>${k[1]}</strong></div>`).join('');
 $('#tv').innerHTML=vs.length?vs.slice().reverse().map(v=>`<tr><td>${v.f.slice(11,16)}</td><td>${esc(v.cl||'—')}</td><td>${v.items.map(i=>i.q+'× '+esc(i.n)).join(', ')}</td><td>${esc(v.m)}</td><td class="r"><b>${cop(v.t)}</b></td><td><button class="mini" data-anular="${v.id}">Anular</button></td></tr>`).join(''):'<tr><td colspan="6" class="empty">Aún no hay ventas este día.</td></tr>';
 const agg={};vs.forEach(v=>v.items.forEach(i=>{agg[i.n]=(agg[i.n]||0)+i.q}));
 const top=Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,6);const mx=top[0]?top[0][1]:1;
 $('#top').innerHTML=top.length?top.map(([n,q])=>`<div class="bar"><span>${esc(n)}</span><i style="width:${q/mx*100}%"></i><b>${q}</b></div>`).join(''):'<p class="empty">Sin datos todavía.</p>';
 const pe={};vs.forEach(v=>v.items.forEach(i=>{const k=i.e||'Sin emprendimiento';pe[k]=(pe[k]||0)+i.p*i.q}));const me=Math.max(1,...Object.values(pe));
 $('#poremp').innerHTML=Object.keys(pe).length?Object.entries(pe).sort((a,b)=>b[1]-a[1]).map(([k,t])=>`<div class="bar"><span>${esc(k)}</span><i style="width:${t/me*100}%;background:var(--rojo)"></i><b>${cop(t)}</b></div>`).join(''):'<p class="empty">Sin datos todavía.</p>';
 const pp={};vs.forEach(v=>{pp[v.m]=(pp[v.m]||0)+v.t});const mp=Math.max(1,...Object.values(pp));
 $('#porpago').innerHTML=Object.keys(pp).length?PAGOS.filter(m=>pp[m]).map(m=>`<div class="bar"><span>${m}</span><i style="width:${pp[m]/mp*100}%;background:var(--azul)"></i><b>${cop(pp[m])}</b></div>`).join(''):'<p class="empty">Sin datos todavía.</p>'}

// ---------- Productos ----------
function renderProds(){$('#tp').innerHTML=st.prods.map(p=>`<tr><td><input data-f="n" data-id="${p.id}" value="${esc(p.n)}" aria-label="Nombre"></td><td><input data-f="c" data-id="${p.id}" value="${esc(p.c)}" list="catlist" aria-label="Categoría"></td><td><input data-f="e" data-id="${p.id}" value="${esc(p.e||'')}" list="emplist" aria-label="Emprendimiento"></td><td class="r"><input data-f="p" data-id="${p.id}" value="${p.p}" inputmode="numeric" aria-label="Precio" style="text-align:right"></td><td class="r"><input data-f="s" data-id="${p.id}" value="${p.s==null?'':p.s}" placeholder="Sin límite" inputmode="numeric" aria-label="Inventario" style="text-align:right"></td><td><button class="mini" data-del="${p.id}">Eliminar</button></td></tr>`).join('');renderCats()}

// ---------- Pedidos de la tienda virtual ----------
function renderPedidos(){const n=pedidos.length;const b=document.querySelector('nav [data-v=pedidos]');if(b)b.textContent='Pedidos'+(n?' ('+n+')':'');
 if(!$('#pedidos').classList.contains('on'))return;
 $('#lp').innerHTML=n?pedidos.map(o=>{let its=[];try{its=JSON.parse(o.items)}catch(e){}const d=new Date(o.f);const fh=isNaN(d)?'':d.toLocaleString('es-CO',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
  return `<article class="pedido"><div class="ph"><b>${esc(o.cliente||'Cliente')}</b><span>${esc(fh)}</span></div><ul>${its.map(i=>`<li>${i.q}× ${esc(i.n)} <span>${cop(i.p*i.q)}</span></li>`).join('')}</ul><p class="pd">${esc([o.dir,o.ciudad].filter(Boolean).join(', '))}${o.nota?'<br>Nota: '+esc(o.nota):''}</p><div class="pt"><span>Pago: ${esc(o.pago)}</span><b>${cop(o.total)}</b></div><div class="pa"><button class="btn" data-vender="${o.id}">Registrar venta</button><button class="ghost" data-descartar="${o.id}">Descartar</button></div></article>`}).join(''):'<p class="empty">No hay pedidos nuevos de la tienda virtual. Cuando un cliente envíe su pedido por WhatsApp, también aparecerá aquí.</p>'}

// ---------- Navegación ----------
function show(v){document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v));
 document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id===v));
 if(v==='vender')renderVender();if(v==='ventas')renderVentas();if(v==='productos')renderProds();if(v==='pedidos')renderPedidos()}

document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b){location.hash=b.dataset.v}});
const route=()=>{const h=location.hash.slice(1);show(['vender','pedidos','ventas','productos'].includes(h)?h:'vender')};
addEventListener('hashchange',route);

// ---------- Eventos ----------
$('#q').addEventListener('input',renderGrid);
$('#cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){cat=b.dataset.c;renderCats();renderGrid()}});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.prod');if(b&&!b.disabled)add(b.dataset.id,1)});
$('#lines').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)add(b.dataset.a,1);if(b.dataset.d)add(b.dataset.d,-1)});
$('#pay').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pago=b.dataset.m;renderCart()}});
$('#recibe').addEventListener('input',renderCart);
$('#vaciar').addEventListener('click',()=>{cart={};$('#recibe').value='';renderVender()});
$('#cobrar').addEventListener('click',()=>{const t=total();if(!t)return;
 const r=num($('#recibe').value);if(pago==='Efectivo'&&r&&r<t){toast('El efectivo recibido no alcanza');return}
 const items=Object.entries(cart).map(([id,q])=>{const p=st.prods.find(x=>x.id===id);if(p.s!=null)p.s-=q;return{id,n:p.n,p:p.p,q,e:p.e||''}});
 const d=new Date();const f=hoy()+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
 const venta={id:'v'+Date.now(),f,cl:$('#cliente').value.trim(),m:pago,t,items};st.ventas.push(venta);save();window.NubeAdmin?.guardarVenta(venta);
 toast('Venta registrada: '+cop(t)+(pago==='Efectivo'&&r?' · cambio '+cop(r-t):''));
 cart={};$('#cliente').value='';$('#recibe').value='';renderVender()});
$('#dia').value=hoy();$('#dia').addEventListener('change',renderVentas);
$('#tv').addEventListener('click',e=>{const b=e.target.closest('[data-anular]');if(!b)return;
 if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='¿Seguro?';return}
 const v=st.ventas.find(x=>x.id===b.dataset.anular);v.items.forEach(i=>{const p=st.prods.find(x=>x.id===i.id);if(p&&p.s!=null)p.s+=i.q});
 st.ventas=st.ventas.filter(x=>x!==v);save();window.NubeAdmin?.borrarVenta(v.id);renderVentas();toast('Venta anulada')});
$('#pf').addEventListener('submit',e=>{e.preventDefault();const n=$('#pn').value.trim(),c=$('#pc').value.trim(),p=num($('#pp').value),s=$('#ps').value.trim(),em=$('#pe').value.trim();
 if(!n||!c||!p){toast('Completa nombre, categoría y precio');return}
 st.prods.push({id:'p'+(st.nid++),n,c,p,s:s===''?null:num(s),e:em,d:''});save();e.target.reset();renderProds();toast('Producto agregado')});
$('#tp').addEventListener('change',e=>{const i=e.target.closest('input');if(!i)return;const p=st.prods.find(x=>x.id===i.dataset.id);const f=i.dataset.f;
 if(f==='e')p.e=i.value.trim();else if(f==='n'||f==='c'){if(i.value.trim())p[f]=i.value.trim()}else if(f==='p'){if(num(i.value))p.p=num(i.value)}else p.s=i.value.trim()===''?null:num(i.value);
 save();renderProds()});
$('#tp').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;
 if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='¿Seguro?';return}
 st.prods=st.prods.filter(p=>p.id!==b.dataset.del);delete cart[b.dataset.del];save();renderProds()});
$('#lp').addEventListener('click',e=>{const b=e.target.closest('[data-vender],[data-descartar]');if(!b)return;
 const o=pedidos.find(x=>x.id===(b.dataset.vender||b.dataset.descartar));if(!o)return;
 if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent=b.dataset.vender?'¿Confirmar venta?':'¿Seguro?';return}
 if(b.dataset.descartar){window.NubeAdmin?.cerrarPedido(o.id,'descartado');toast('Pedido descartado');return}
 let its=[];try{its=JSON.parse(o.items)}catch(e){}
 const items=its.map(i=>{const p=st.prods.find(x=>x.id===i.id);if(p&&p.s!=null)p.s=Math.max(0,p.s-i.q);return{id:i.id,n:i.n,p:i.p,q:i.q,e:i.e||''}});
 const d=new Date();const f=hoy()+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
 const m=['Nequi','Bancolombia','Efectivo','Daviplata','Tarjeta'].includes(o.pago)?o.pago:'Nequi';
 const venta={id:'v'+Date.now(),f,cl:(o.cliente||'Tienda virtual')+' (web)',m,t:items.reduce((a,i)=>a+i.p*i.q,0),items};
 st.ventas.push(venta);save();window.NubeAdmin?.guardarVenta(venta);window.NubeAdmin?.cerrarPedido(o.id,'vendido');toast('Venta registrada: '+cop(venta.t))});

// Conexión con la nube (js/nube-admin.js)
window.POS={
 estado:()=>st,
 catalogo:(prods,nid)=>{st.prods=prods;st.nid=Math.max(nid||0,st.nid||0);guardarLocal();const v=document.querySelector('.view.on')?.id;if(v==='vender')renderVender();if(v==='productos')renderProds()},
 ventas:vs=>{st.ventas=vs;guardarLocal();if($('#ventas').classList.contains('on'))renderVentas()},
 pedidos:ps=>{pedidos=ps;renderPedidos()}};
route();
}
