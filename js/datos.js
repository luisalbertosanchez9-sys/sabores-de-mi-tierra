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

// Catálogo de ejemplo con productos de emprendimientos locales.
// Precios y emprendimientos son de ejemplo: cámbialos en la pestaña Productos de admin.html.
// Formato: [nombre, categoría, precio, inventario (null = sin límite), descripción, emprendimiento]
window.SEED = [
 ['Café molido 250 g','Café y cacao',18000,20,'Café de origen, tostión media.','Por asignar'],
 ['Café en grano 500 g','Café y cacao',32000,15,'Grano entero para moler en casa.','Por asignar'],
 ['Cacao en polvo 250 g','Café y cacao',15000,20,'Cacao puro, sin azúcar.','Por asignar'],
 ['Chocolate de mesa 500 g','Café y cacao',14000,25,'Para chocolate caliente, con o sin azúcar.','Por asignar'],
 ['Nibs de cacao 150 g','Café y cacao',12000,15,'Trocitos de cacao tostado para granola o yogur.','Por asignar'],
 ['Vino de frutas 750 ml','Vinos',35000,12,'Vino artesanal de frutas.','Por asignar'],
 ['Vino de mora 750 ml','Vinos',38000,10,'Vino artesanal de mora.','Por asignar'],
 ['Granola tradicional 500 g','Granola',16000,20,'Avena, miel, nueces y frutos secos.','Por asignar'],
 ['Granola sin azúcar 500 g','Granola',18000,15,'Endulzada con fruta.','Por asignar'],
 ['Panela pulverizada 500 g','Panela',6000,30,'Panela orgánica en polvo.','Por asignar'],
 ['Panela en bloque 1 kg','Panela',5000,30,'Panela tradicional.','Por asignar'],
 ['Chips de plátano 150 g','Chips y pasabocas',6000,40,'Plátano verde crocante con sal.','Por asignar'],
 ['Chips de yuca 150 g','Chips y pasabocas',6000,40,'Yuca crocante con sal.','Por asignar'],
 ['Mango deshidratado 100 g','Fruta deshidratada',9000,25,'Sin azúcar añadida.','Por asignar'],
 ['Mix de frutas deshidratadas 100 g','Fruta deshidratada',10000,25,'Piña, mango, banano y uchuva.','Por asignar'],
 ['Cúrcuma en polvo 100 g','Especias',8000,25,'Cúrcuma pura molida.','Por asignar'],
 ['Galletas de avena x 12','Galletas',9000,20,'Horneadas artesanalmente.','Por asignar'],
 ['Galletas de cacao x 12','Galletas',10000,20,'Con cacao y panela.','Por asignar']
];
