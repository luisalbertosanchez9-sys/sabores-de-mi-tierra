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
window.VERSION_CATALOGO = 'v12';

// Catálogo real (documento "emprendimiento actualizado" + fotos del 21 de diciembre).
// Formato: [nombre, categoría, precio, inventario (null = sin límite), descripción, emprendimiento, foto, unidad]
// La unidad se muestra debajo del precio, por ejemplo 'por 2 unidades (960 g)'.
// La foto es opcional: ruta dentro de la carpeta img/.
// Precio 0 = "Precio por confirmar": se muestra en la tienda pero no se puede agregar al carrito.
window.SEED = [
 // ----- Café -----
 ['Café Canaway lavado x 250 g','Café',32000,null,'Disfruta nuestro café Canaway de proceso lavado. Café especial tipo exportación de la Finca La Esmeralda, vereda El Edén, Granada. En grano o molido.','Canaway','img/productos/canaway-lavado-250.jpg','por 250 g'],
 ['Café Canaway lavado x 500 g','Café',46000,null,'Disfruta nuestro café Canaway de proceso lavado. Café especial tipo exportación de la Finca La Esmeralda, vereda El Edén, Granada. En grano o molido.','Canaway','img/productos/canaway-lavado-500.jpg','por 500 g'],
 ['Café Canaway honey x 250 g','Café',32000,null,'Disfruta nuestro café Canaway de proceso honey. Café especial tipo exportación de la Finca La Esmeralda, vereda El Edén, Granada. En grano o molido.','Canaway','img/productos/canaway-honey-250.jpg','por 250 g'],
 ['Café Canaway honey x 500 g','Café',60000,null,'Disfruta nuestro café Canaway de proceso honey. Café especial tipo exportación de la Finca La Esmeralda, vereda El Edén, Granada. En grano o molido.','Canaway','img/productos/canaway-honey-500.jpg','por 500 g'],
 ['Café Arraiga lavado x 125 g','Café',20000,null,'Disfruta el café especial Arraiga, de proceso lavado.','Amusic','img/productos/arraiga.jpg','por 125 g'],
 ['Café Arraiga lavado x 250 g','Café',32000,null,'Disfruta el café especial Arraiga, de proceso lavado.','Amusic','img/productos/arraiga.jpg','por 250 g'],
 ['Café Arraiga lavado x 500 g','Café',60000,null,'Disfruta el café especial Arraiga, de proceso lavado.','Amusic','img/productos/arraiga.jpg','por 500 g'],
 // ----- Chocolates y dulces -----
 ['Chocolates rellenos de uchuva o piña','Chocolates y dulces',10000,null,'Disfruta chocolates rellenos de uchuva o piña, en chocolate blanco o negro. Indica sabor y chocolate en las notas del pedido.','Dulce Bendición JYC','img/productos/chocolates-rellenos.jpg','por cajita'],
 ['Chocolate en bola 100% cacao','Chocolates y dulces',10000,null,'Disfruta un chocolate caliente natural, hecho con cacao puro.','','img/productos/chocolate-bola-natural.jpg','por paquete'],
 ['Chocolate en bola con clavos y canela','Chocolates y dulces',10000,null,'Disfruta un chocolate caliente con el sabor de los clavos y la canela.','','img/productos/chocolate-bola-clavos-canela.jpg','por paquete'],
 ['Blanqueado individual','Chocolates y dulces',4000,null,'Disfruta nuestro dulce tradicional del campo.','Blanquiados del Campo','img/productos/blanqueados.jpg','por 1 unidad'],
 ['Blanqueados en caja','Chocolates y dulces',5000,null,'Disfruta nuestro dulce tradicional del campo, en caja.','Blanquiados del Campo','img/productos/blanqueados-caja.jpg','por caja'],
 // ----- Fruta deshidratada -----
 ['Fruta deshidratada x 40 g','Fruta deshidratada',12000,null,'Disfruta fruta deshidratada, un pasabocas natural.','','','por 40 g'],
 ['Fruta deshidratada x 120 g','Fruta deshidratada',24000,null,'Disfruta fruta deshidratada, un pasabocas natural.','','','por 120 g'],
 ['Fruta deshidratada x 240 g','Fruta deshidratada',42000,null,'Disfruta fruta deshidratada, un pasabocas natural.','','','por 240 g'],
 ['Fruta deshidratada x 480 g','Fruta deshidratada',70000,null,'Disfruta fruta deshidratada, un pasabocas natural.','','','por 480 g'],
 // ----- Galletas y granola -----
 ['Galletas multicereal de café x 5','Galletas y granola',14000,null,'Disfruta galletas artesanales multicereal con café.','Manjares de Granada','img/productos/galletas-manjares.jpg','por 5 unidades'],
 ['Barra de granola de maní y ajonjolí x 90 g','Galletas y granola',8000,null,'Disfruta un turrón de maní y ajonjolí elaborado artesanalmente.','Robmary & Co','img/productos/barra-granola.jpg','por 90 g'],
 // ----- Panela -----
 ['Panela en bloques pequeños (960 g)','Panela',7000,null,'Disfruta nuestra panela tradicional de Granada en bloques pequeños, ideales para porciones. Ingredientes: jugo de caña deshidratado.','Paneleros de Granada','img/productos/panela-granada.jpg','por paquete (960 g)'],
 ['Panela en bloque x 2 (960 g)','Panela',5500,null,'Disfruta nuestra panela tradicional de Granada. Ingredientes: jugo de caña deshidratado.','Paneleros de Granada','','por 2 unidades (960 g)'],
 ['Panela pulverizada x 500 g','Panela',8000,null,'Disfruta nuestra panela pulverizada, fácil de disolver en tus bebidas.','','img/productos/panela-pulverizada.jpg','por 500 g'],
 ['Panela pulverizada x 900 g','Panela',10000,null,'Disfruta nuestra panela pulverizada, fácil de disolver en tus bebidas.','','img/productos/panela-pulverizada.jpg','por 900 g'],
 // ----- Huevos -----
 ['Huevos de campo x 30','Huevos',17000,null,'Disfruta huevos frescos de campo.','','','por 30 unidades'],
 // ----- Especias -----
 ['Cúrcuma x 90 g','Especias',12000,null,'Disfruta cúrcuma natural para tus comidas.','','','por 90 g'],
 // ----- Chips -----
 ['Chips de plátano verde x 100 g','Chips y pasabocas',6000,null,'Disfruta chips de plátano verde, crujientes y naturales.','Canaway','img/productos/chips.jpg','por 100 g'],
 ['Chips de plátano maduro x 100 g','Chips y pasabocas',6000,null,'Disfruta chips de plátano maduro, crujientes y naturales.','Canaway','img/productos/chips.jpg','por 100 g'],
 ['Chips de yuca x 100 g','Chips y pasabocas',6000,null,'Disfruta chips de yuca, crujientes y naturales.','Canaway','img/productos/chips.jpg','por 100 g'],
 // ----- Vinos -----
 ['Vino Canaway grande','Vinos',40000,null,'Disfruta el vino artesanal Canaway.','Canaway','','por botella'],
 ['Vino Canaway pequeño','Vinos',20000,null,'Disfruta el vino artesanal Canaway.','Canaway','','por botella'],
 ['Vino hidromiel x 750 ml','Vinos',45000,null,'Disfruta un vino artesanal de miel.','','','por 750 ml'],
 // ----- Miel y colmena -----
 ['Miel x 280 g','Miel y colmena',20000,null,'Disfruta miel de abejas natural.','','','por 280 g'],
 ['Miel x 500 g','Miel y colmena',34000,null,'Disfruta miel de abejas natural.','','','por 500 g'],
 ['Miel de angelita (gotero)','Miel y colmena',12000,null,'Disfruta miel de abeja angelita, en práctico gotero.','','','por 1 gotero'],
 ['Polen x 250 g','Miel y colmena',25000,null,'Disfruta polen de abejas.','','','por 250 g'],
 ['Propóleo x 25 ml','Miel y colmena',20000,null,'Disfruta propóleo de abejas.','','','por 25 ml'],
 ['Bálsamo labial','Miel y colmena',12000,null,'Cuida tus labios con este bálsamo.','','','por 1 unidad']
];
