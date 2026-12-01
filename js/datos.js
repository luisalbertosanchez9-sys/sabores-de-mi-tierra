// Datos compartidos entre el punto de venta (index.html) y la tienda de clientes (tienda.html).

// ===== CAMBIA AQUÍ LOS DATOS DE TU NEGOCIO =====
window.NEGOCIO = {
  nombre: 'Sabores de mi Tierra',
  eslogan: 'Comida típica hecha en casa, como la de la abuela.',
  ubicacion: 'Colombia',
  // Número de WhatsApp con indicativo de país y sin espacios ni '+', ej. '573001234567'.
  // Mientras esté vacío, la tienda avisa que falta configurarlo.
  whatsapp: '',
  instagram: '',   // ej. 'https://instagram.com/tu_usuario'
  tiktok: '',      // ej. 'https://tiktok.com/@tu_usuario'
  horario: 'Lunes a sábado, 7:00 a. m. a 8:00 p. m.',
  domicilio: 4000  // costo del domicilio en pesos (0 si es gratis)
};

// Catálogo de ejemplo: [nombre, categoría, precio, inventario (null = sin límite), descripción]
window.SEED = [
 ['Arepa de choclo con queso','Comidas',7000,40,'Arepa dulce de maíz tierno con queso doble crema.'],
 ['Empanada de pipián','Comidas',2500,80,'Crocante, rellena de papa y maní. Con ají.'],
 ['Tamal tolimense','Comidas',12000,25,'Envuelto en hoja de plátano, con cerdo, pollo y huevo.'],
 ['Bandeja paisa','Comidas',28000,15,'Frijoles, arroz, carne molida, chicharrón, huevo, maduro y arepa.'],
 ['Ajiaco santafereño','Comidas',22000,15,'Con pollo, mazorca, crema, alcaparras y aguacate.'],
 ['Lechona (porción)','Comidas',16000,20,'Porción con arepa y insulso.'],
 ['Buñuelo','Panadería',2000,60,'Recién hecho, dorado y esponjoso.'],
 ['Pandebono','Panadería',2500,60,'Pandebono de horno, calientico.'],
 ['Almojábana','Panadería',2500,50,'Suave, de cuajada.'],
 ['Oblea con arequipe','Postres',5000,30,'Con arequipe y queso rallado.'],
 ['Arroz con leche','Postres',6000,20,'Cremoso, con canela y uvas pasas.'],
 ['Cocadas','Postres',3000,40,'Cocada de panela.'],
 ['Aguapanela con queso','Bebidas',4000,null,'Calientica, con queso para derretir.'],
 ['Tinto','Bebidas',2000,null,'Café colombiano.'],
 ['Lulada','Bebidas',7000,30,'Lulo, limón y hielo picado.'],
 ['Avena helada','Bebidas',4500,30,'Avena casera con canela.']
];
