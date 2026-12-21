// Datos compartidos entre la tienda en línea (index.html) y la administración de ventas (admin.html).

// ===== CAMBIA AQUÍ LOS DATOS DE TU NEGOCIO =====
window.NEGOCIO = {
  nombre: 'Sabores de mi Tierra',
  eslogan: 'Lo mejor de los emprendimientos de nuestra tierra.',
  ubicacion: 'Granada, Antioquia',
  // Número de WhatsApp con indicativo de país y sin espacios ni '+', ej. '573001234567'.
  // Mientras esté vacío, la tienda avisa que falta configurarlo.
  whatsapp: '573117564615',
  instagram: '',   // ej. 'https://instagram.com/tu_usuario'
  tiktok: '',      // ej. 'https://tiktok.com/@tu_usuario'
  horario: 'Tienda 100% virtual · Pedidos por WhatsApp · Envíos a domicilio',
  domicilio: 4000  // costo del envío en pesos (0 si es gratis)
};

// Versión del catálogo. Súbela (v4, v5…) cada vez que cambies la lista de abajo,
// para que la tienda y la administración dejen de usar la lista vieja guardada en el navegador.
window.VERSION_CATALOGO = 'v11';

// Catálogo real (documento "emprendimiento actualizado" + fotos del 21 de diciembre).
// Formato: [nombre, categoría, precio, inventario (null = sin límite), descripción, emprendimiento, foto]
// La foto es opcional: ruta dentro de la carpeta img/.
// Precio 0 = "Precio por confirmar": se muestra en la tienda pero no se puede agregar al carrito.
window.SEED = [
 // ----- Café -----
 ['Café Canaway lavado 250 g','Café',32000,null,'Café especial tipo exportación, proceso lavado. En grano o molido. Finca La Esmeralda, vereda El Edén, Granada.','Canaway','img/productos/canaway-lavado-250.jpg'],
 ['Café Canaway lavado 500 g','Café',46000,null,'Café especial tipo exportación, proceso lavado. En grano o molido. Finca La Esmeralda, vereda El Edén, Granada.','Canaway','img/productos/canaway-lavado-500.jpg'],
 ['Café Canaway honey 250 g','Café',32000,null,'Café especial tipo exportación, proceso honey. En grano o molido. Finca La Esmeralda, vereda El Edén, Granada.','Canaway','img/productos/canaway-honey-250.jpg'],
 ['Café Canaway honey 500 g','Café',60000,null,'Café especial tipo exportación, proceso honey. En grano o molido. Finca La Esmeralda, vereda El Edén, Granada.','Canaway','img/productos/canaway-honey-500.jpg'],
 ['Café Arraiga lavado 125 g','Café',20000,null,'Café especial, proceso lavado.','Amusic','img/productos/arraiga.jpg'],
 ['Café Arraiga lavado 250 g','Café',32000,null,'Café especial, proceso lavado.','Amusic','img/productos/arraiga.jpg'],
 ['Café Arraiga lavado 500 g','Café',60000,null,'Café especial, proceso lavado.','Amusic','img/productos/arraiga.jpg'],
 // ----- Chocolates y dulces -----
 ['Chocolates rellenos de uchuva o piña','Chocolates y dulces',10000,null,'Chocolate blanco o negro. Indica sabor y chocolate en las notas del pedido.','Dulce Bendición JYC','img/productos/chocolates-rellenos.jpg'],
 ['Chocolate bola 100% cacao','Chocolates y dulces',10000,null,'Natural, para chocolate caliente. Cacao puro.','','img/productos/chocolate-bola-natural.jpg'],
 ['Chocolate bola con clavos y canela','Chocolates y dulces',10000,null,'Para chocolate caliente, con clavos y canela.','','img/productos/chocolate-bola-clavos-canela.jpg'],
 ['Blanqueado individual','Chocolates y dulces',4000,null,'Dulce tradicional.','Blanquiados del Campo','img/productos/blanqueados.jpg'],
 ['Blanqueado en caja','Chocolates y dulces',5000,null,'Dulce tradicional en caja.','Blanquiados del Campo','img/productos/blanqueados-caja.jpg'],
 // ----- Fruta deshidratada -----
 ['Fruta deshidratada 40 g','Fruta deshidratada',12000,null,'','',''],
 ['Fruta deshidratada 120 g','Fruta deshidratada',24000,null,'','',''],
 ['Fruta deshidratada 240 g','Fruta deshidratada',42000,null,'','',''],
 ['Fruta deshidratada 480 g','Fruta deshidratada',70000,null,'','',''],
 // ----- Galletas y granola -----
 ['Galletas multicereal de café x 5','Galletas y granola',14000,null,'Galletas artesanales.','Manjares de Granada','img/productos/galletas-manjares.jpg'],
 ['Barra de granola 90 g','Galletas y granola',8000,null,'Turrón de maní y ajonjolí, elaborado artesanalmente.','Robmary & Co','img/productos/barra-granola.jpg'],
 // ----- Panela -----
 ['Panela en pares pequeños 2 libras (960 g)','Panela',7000,null,'Panelas pequeñas, ideales para porciones. Panela tradicional de Granada, ingredientes: jugo de caña deshidratado.','Paneleros de Granada','img/productos/panela-granada.jpg'],
 ['Panela en par grande 2 libras (960 g)','Panela',5500,null,'Par de panelas grandes. Panela tradicional de Granada, ingredientes: jugo de caña deshidratado.','Paneleros de Granada',''],
 ['Panela pulverizada 500 g','Panela',8000,null,'Panela en polvo.','','img/productos/panela-pulverizada.jpg'],
 ['Panela pulverizada 900 g','Panela',10000,null,'Panela en polvo.','','img/productos/panela-pulverizada.jpg'],
 // ----- Huevos -----
 ['Huevos de campo x 30','Huevos',17000,null,'Canasta de 30 huevos frescos de campo.','',''],
 // ----- Especias -----
 ['Cúrcuma 90 g','Especias',12000,null,'','',''],
 // ----- Chips -----
 ['Chips de plátano verde 100 g','Chips y pasabocas',6000,null,'Crujientes y naturales.','Canaway','img/productos/chips.jpg'],
 ['Chips de plátano maduro 100 g','Chips y pasabocas',6000,null,'Crujientes y naturales.','Canaway','img/productos/chips.jpg'],
 ['Chips de yuca 100 g','Chips y pasabocas',6000,null,'Crujientes y naturales.','Canaway','img/productos/chips.jpg'],
 // ----- Vinos -----
 ['Vino Canaway grande','Vinos',40000,null,'','Canaway',''],
 ['Vino Canaway pequeño','Vinos',20000,null,'','Canaway',''],
 ['Vino hidromiel 750 ml','Vinos',45000,null,'Vino de miel.','',''],
 // ----- Miel y colmena -----
 ['Miel 280 g','Miel y colmena',20000,null,'','',''],
 ['Miel 500 g','Miel y colmena',34000,null,'','',''],
 ['Miel de angelita (gotero)','Miel y colmena',12000,null,'Miel de abeja angelita.','',''],
 ['Polen 250 g','Miel y colmena',25000,null,'','',''],
 ['Propóleo 25 ml','Miel y colmena',20000,null,'','',''],
 ['Bálsamo labial','Miel y colmena',12000,null,'','','']
];
