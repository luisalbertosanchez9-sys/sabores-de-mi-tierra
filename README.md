# Sabores de mi Tierra

Tienda 100% virtual, con carrito de compras, y administración de ventas para productos de emprendimientos locales: café, cacao, vino, granola, panela, chips de plátano y yuca, fruta deshidratada, cúrcuma, galletas y más.

Cada producto guarda el **emprendimiento** que lo produce, y la pestaña Ventas muestra cuánto se vendió de cada uno.

## Administración (`admin.html`)

- **Vender**: catálogo por categorías con buscador, cuenta abierta, cobro en Efectivo (con cálculo de cambio), Nequi, Daviplata o Tarjeta.
- **Ventas**: resumen del día (total vendido, número de ventas, ticket promedio), lo más vendido, totales por forma de pago y anulación de ventas.
- **Productos**: agregar, editar y eliminar productos, precios e inventario (el inventario se descuenta al vender).

Por ahora los datos se guardan en el navegador (`localStorage`).

## Tienda en línea (`index.html`, página principal)

Página para compartir en Instagram, TikTok o el estado de WhatsApp, con ideas tomadas de apps conocidas:

- **Portada tipo enlace en bio** (como Linktree o Beacons): logo, nombre, ubicación, eslogan, íconos de redes y tres botones grandes: Chat de WhatsApp, Catálogo y ¡Haz tu pedido!
- **Catálogo tipo Rappi**: productos por categoría con descripción, botón `+` para agregar y una barra flotante "Ver pedido" con el total.
- **Carrito de compras**: ícono con contador siempre visible, sumar y quitar cantidades, subtotal, envío y total. Se conserva al recargar la página.
- **Finalizar compra por WhatsApp** (como WhatsApp Business): el cliente pone nombre, ciudad, dirección y forma de pago (Nequi, Daviplata, transferencia o contra entrega), y la página arma el mensaje con la compra y abre WhatsApp listo para enviar.

### Configurar el negocio

Edita `js/datos.js`, objeto `NEGOCIO`: número de WhatsApp (con 57 al inicio, sin espacios), Instagram, TikTok, ubicación, eslogan, horario y costo del envío. Los íconos de redes solo aparecen si tienen enlace.

## Estructura

```
index.html        Tienda en línea con carrito (página principal)
admin.html        Administración: registrar ventas, productos e inventario
css/styles.css    Estilos del punto de venta
css/tienda.css    Estilos de la tienda
js/datos.js       Datos del negocio y catálogo de ejemplo (compartido)
js/app.js         Lógica del punto de venta
js/tienda.js      Lógica de la tienda y del pedido por WhatsApp
```

## Cómo abrirlo

Abre `index.html` en el navegador, o en VS Code usa la extensión *Live Server* (clic derecho en `index.html` → *Open with Live Server*).
