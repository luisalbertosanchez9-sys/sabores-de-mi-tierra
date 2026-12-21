// Datos compartidos entre la tienda en línea (index.html) y la administración de ventas (admin.html).

// ===== CAMBIA AQUÍ LOS DATOS DE TU NEGOCIO =====
window.NEGOCIO = {
  nombre: 'Sabores de mi Tierra',
  eslogan: 'Lo mejor de los emprendimientos de nuestra tierra.',
  ubicacion: 'Granada, Antioquia',
  // Número de WhatsApp con indicativo de país y sin espacios ni '+', ej. '573001234567'.
  // Mientras esté vacío, la tienda avisa que falta configurarlo.
  whatsapp: '573117564615',
  instagram: 'https://www.instagram.com/_saboresdemitierra.18_',   // ej. 'https://instagram.com/tu_usuario'
  tiktok: '',      // ej. 'https://tiktok.com/@tu_usuario'
  horario: 'Tienda 100% virtual · Pedidos por WhatsApp · Envíos a domicilio según destino',
  domicilio: null, // costo del envío en pesos; 0 = gratis; null = depende del destino (se confirma por WhatsApp)
  // Dirección pública de la tienda (se usa al compartir productos y en Google).
  url: 'https://luisalbertosanchez9-sys.github.io/sabores-de-mi-tierra/',
  // Datos para que el cliente pague. Déjalos vacíos ('') si no quieres mostrarlos.
  breb: '',        // llave Bre-B, ej. '@saboresdemitierra' o un número de celular
  nequi: '3117564615',       // número de Nequi, ej. '3117564615'
  bancolombia: '02476029522', // cuenta Bancolombia, ej. 'Ahorros 123-456789-01'
  nequiTitular: 'Laura Idarraga',          // a nombre de quién está el Nequi
  bancolombiaTipo: 'Ahorros',              // Ahorros o Corriente
  bancolombiaTitular: 'Katerine Idarraga', // a nombre de quién está la cuenta Bancolombia
  titular: ''      // (opcional) titular común de todas las cuentas
};

// Historia corta de cada emprendimiento (sección "Nuestros emprendimientos").
// El nombre debe ser igual al que aparece en los productos.
window.EMPRENDIMIENTOS = {
  'Canaway': { texto: 'Café especial tipo exportación de la Finca La Esmeralda, vereda El Edén, Granada (Antioquia). También hacen chips crujientes y vino artesanal.', instagram: 'https://instagram.com/productos.canaway' },
  'Amusic': { texto: 'Productores del café especial Arraiga, de proceso lavado.' },
  'Paneleros de Granada': { texto: 'Panela tradicional de Granada, hecha con jugo de caña.' },
  'Dulce Bendición JYC': { texto: 'Chocolates rellenos de fruta: uchuva y piña, en chocolate blanco o negro.' },
  'Blanquiados del Campo': { texto: 'Blanqueados, el dulce tradicional del campo.' },
  'Manjares de Granada': { texto: 'Galletas artesanales hechas en Granada.' },
  'Mieles de la Monarquía': { texto: 'Miel de abeja, polen, propóleo y bálsamo labial de la vereda Concordia, El Peñol (Antioquia).' },
  'Zacatín': { texto: 'Hidromiel, aperitivo artesanal de miel y fruta.' },
  'Tejipaz': { texto: 'Panela agroecológica y orgánica de Granada, y fruta deshidratada Aromáticas del Campo, elaborada a partir de fruta fresca, sin saborizantes ni preservativos.' },
  'Robmary & Co': { texto: 'Productos integrales elaborados artesanalmente, como la granola en barra de maní y ajonjolí.' }
};

// Versión del catálogo. Súbela (v4, v5…) cada vez que cambies la lista de abajo,
// para que la tienda y la administración dejen de usar la lista vieja guardada en el navegador.
window.VERSION_CATALOGO = 'v24';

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
 ['Fruta deshidratada x 40 g','Fruta deshidratada',12000,null,'Disfruta fruta deshidratada elaborada a partir de fruta fresca, sin saborizantes ni preservativos. 100% fruta y libre de gluten.','Tejipaz','img/productos/fruta-deshidratada-40.jpg','por 40 g'],
 ['Fruta deshidratada x 120 g','Fruta deshidratada',24000,null,'Disfruta fruta deshidratada elaborada a partir de fruta fresca, sin saborizantes ni preservativos. 100% fruta y libre de gluten.','Tejipaz','img/productos/fruta-deshidratada.jpg','por 120 g'],
 ['Fruta deshidratada x 240 g','Fruta deshidratada',42000,null,'Disfruta fruta deshidratada elaborada a partir de fruta fresca, sin saborizantes ni preservativos. 100% fruta y libre de gluten.','Tejipaz','img/productos/fruta-deshidratada-240.jpg','por 240 g'],
 ['Fruta deshidratada x 480 g','Fruta deshidratada',70000,null,'Disfruta fruta deshidratada elaborada a partir de fruta fresca, sin saborizantes ni preservativos. 100% fruta y libre de gluten.','Tejipaz','img/productos/fruta-deshidratada.jpg','por 480 g'],
 // ----- Galletas y granola -----
 ['Galletas multicereal de café x 5','Galletas y granola',14000,null,'Disfruta galletas artesanales multicereal con café.','Manjares de Granada','img/productos/galletas-manjares.jpg','por 5 unidades'],
 ['Barra de granola de maní y ajonjolí x 90 g','Galletas y granola',8000,null,'Disfruta un turrón de maní y ajonjolí elaborado artesanalmente.','Robmary & Co','img/productos/barra-granola.jpg','por 90 g'],
 // ----- Panela -----
 ['Panela en bloques pequeños (960 g)','Panela',7000,null,'Disfruta nuestra panela tradicional de Granada en bloques pequeños, ideales para porciones. Ingredientes: jugo de caña deshidratado.','Paneleros de Granada','img/productos/panela-granada.jpg','por paquete (960 g)'],
 ['Panela en bloque x 2 (960 g)','Panela',5500,null,'Disfruta nuestra panela tradicional de Granada. Ingredientes: jugo de caña deshidratado.','Paneleros de Granada','img/productos/panela-bloque-x2.jpg','por 2 unidades (960 g)'],
 ['Panela pulverizada agroecológica x 500 g','Panela',8000,null,'Disfruta panela pulverizada agroecológica de Granada y otros municipios de Antioquia, fácil de disolver en tus bebidas.','Tejipaz','img/productos/panela-pulverizada-500.jpg','por 500 g'],
 ['Panela pulverizada orgánica x 900 g','Panela',10000,null,'Disfruta panela pulverizada orgánica de Granada, Antioquia, fácil de disolver en tus bebidas.','Tejipaz','img/productos/panela-pulverizada-900.jpg','por 900 g'],
 // ----- Huevos -----
 ['Huevos de campo x 30','Huevos',17000,null,'Disfruta huevos frescos de campo, en bandeja de 30.','','img/productos/huevos.jpg','por 30 unidades'],
 // ----- Especias -----
 ['Cúrcuma x 90 g','Especias',12000,null,'Disfruta cúrcuma natural para tus comidas.','','','por 90 g'],
 // ----- Chips -----
 ['Chips de plátano verde x 100 g','Chips y pasabocas',6000,null,'Disfruta chips de plátano verde, crujientes y naturales.','Canaway','img/productos/chips.jpg','por 100 g'],
 ['Chips de plátano maduro x 100 g','Chips y pasabocas',6000,null,'Disfruta chips de plátano maduro, crujientes y naturales.','Canaway','img/productos/chips.jpg','por 100 g'],
 ['Chips de yuca x 100 g','Chips y pasabocas',6000,null,'Disfruta chips de yuca, crujientes y naturales.','Canaway','img/productos/chips.jpg','por 100 g'],
 // ----- Vinos -----
 ['Vino Canaway grande','Vinos',40000,null,'Disfruta el vino artesanal Canaway.','Canaway','img/productos/vino-canaway-grande.jpg','por botella'],
 ['Vino Canaway pequeño','Vinos',20000,null,'Disfruta el vino artesanal Canaway.','Canaway','img/productos/vino-canaway.jpg','por botella'],
 ['Hidromiel Zacatín x 750 ml','Vinos',45000,null,'Disfruta un aperitivo artesanal de miel y fruta.','Zacatín','img/productos/hidromiel-zacatin.jpg','por 750 ml'],
 // ----- Miel y colmena -----
 ['Miel x 280 g','Miel y colmena',20000,null,'Disfruta miel de abejas Apis mellifera, natural, de Granada, Antioquia.','Mieles de la Monarquía','img/productos/miel-280.jpg','por 280 g'],
 ['Miel x 500 g','Miel y colmena',34000,null,'Disfruta miel de abejas Apis mellifera, natural, en frasco de vidrio.','Mieles de la Monarquía','img/productos/miel-500.jpg','por 500 g'],
 ['Miel de angelita x 10 ml (gotero)','Miel y colmena',12000,null,'Disfruta miel de abeja angelita (Tetragonisca angustula), en práctico gotero.','','img/productos/miel-angelita.jpg','por 10 ml'],
 ['Polen x 250 g','Miel y colmena',25000,null,'Disfruta polen de abejas, en práctico envase dosificador.','Mieles de la Monarquía','img/productos/polen.jpg','por 250 g'],
 ['Propóleo x 25 ml','Miel y colmena',20000,null,'Disfruta propóleo de abejas, en frasco gotero.','Mieles de la Monarquía','img/productos/propoleo.jpg','por 25 ml'],
 ['Bálsamo labial x 5 g','Miel y colmena',12000,null,'Cuida tus labios con este bálsamo de la colmena. Solo para uso externo.','Mieles de la Monarquía','img/productos/balsamo-labial.jpg','por 5 g'],
 // Agregado después: va al final para no cambiar los enlaces de los productos que ya existen
 ['Panela pulverizada x 960 g','Panela',10000,null,'Disfruta nuestra panela pulverizada, fácil de disolver en tus bebidas.','','img/productos/panela-pulverizada.jpg','por 960 g']
];
