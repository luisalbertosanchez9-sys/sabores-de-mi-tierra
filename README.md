# Sabores de mi Tierra

Punto de venta y tienda en línea para productos de emprendimientos locales: café, cacao, vino, granola, panela, chips de plátano y yuca, fruta deshidratada, cúrcuma, galletas y más.

Cada producto guarda el **emprendimiento** que lo produce, y la pestaña Ventas muestra cuánto se vendió de cada uno.

## Qué hace

- **Vender**: catálogo por categorías con buscador, cuenta abierta, cobro en Efectivo (con cálculo de cambio), Nequi, Daviplata o Tarjeta.
- **Ventas**: resumen del día (total vendido, número de ventas, ticket promedio), lo más vendido, totales por forma de pago y anulación de ventas.
- **Productos**: agregar, editar y eliminar productos, precios e inventario (el inventario se descuenta al vender).

Por ahora los datos se guardan en el navegador (`localStorage`).

## Tienda para clientes (`tienda.html`)

Página para compartir en Instagram, TikTok o el estado de WhatsApp, con ideas tomadas de apps conocidas:

- **Portada tipo enlace en bio** (como Linktree o Beacons): logo, nombre, ubicación, eslogan, íconos de redes y tres botones grandes: Chat de WhatsApp, Catálogo y ¡Haz tu pedido!
- **Catálogo tipo Rappi**: productos por categoría con descripción, botón `+` para agregar y una barra flotante "Ver pedido" con el total.
- **Pedido por WhatsApp** (como WhatsApp Business): el cliente pone nombre, domicilio o recoger, dirección y forma de pago, y la página arma el mensaje con el pedido y abre WhatsApp listo para enviar.

### Configurar el negocio

Edita `js/datos.js`, objeto `NEGOCIO`: número de WhatsApp (con 57 al inicio, sin espacios), Instagram, TikTok, ubicación, eslogan, horario y costo del domicilio. Los íconos de redes solo aparecen si tienen enlace.

## Estructura

```
index.html        Punto de venta (uso interno)
tienda.html       Tienda para clientes
css/styles.css    Estilos del punto de venta
css/tienda.css    Estilos de la tienda
js/datos.js       Datos del negocio y catálogo de ejemplo (compartido)
js/app.js         Lógica del punto de venta
js/tienda.js      Lógica de la tienda y del pedido por WhatsApp
```

## Cómo abrirlo

Abre `index.html` en el navegador, o en VS Code usa la extensión *Live Server* (clic derecho en `index.html` → *Open with Live Server*).
