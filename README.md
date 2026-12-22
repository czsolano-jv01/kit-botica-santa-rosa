# Pide tu Kit Verano Protegido

Página estática de ejemplo para la Botica Santa Rosa. Abre `index.html` en un navegador. Mantén los tres archivos web en la misma carpeta.

## Cambiar precios y contenido

Abre `script.js` y edita el objeto `CONFIG` al inicio.

- `kitPrice` y `separatePrice` son los precios en soles.
- `contents` contiene la lista de productos.
- `surcoShipping` es el envío a Santiago de Surco y `surcoFreeFrom` es el subtotal mínimo para envío gratis.
- `otherShipping` es el envío a Barranco, Chorrillos y San Borja.
- `whatsapp` es el número de destino con código de país, sin el signo +.

Usa punto decimal, por ejemplo `79.90`. Guarda el archivo y recarga la página. El precio, el ahorro y el total se calculan automáticamente.

La página no guarda datos ni requiere servidor. El botón abre WhatsApp con el pedido preparado para que el cliente lo envíe.
