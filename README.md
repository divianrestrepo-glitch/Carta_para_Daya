# Un mensaje para ti

Minijuego web original de fin de año. Versión 0.14.

## Probar
El juego está en `index.html`. No necesita instalar dependencias ni ejecutar un servidor: descarga el repositorio completo y abre el archivo en el navegador. La ilustración de portada está en assets/daya-divian-v05.webp.

- PC: flechas o WASD para moverse; E, espacio o Enter para interactuar.
- Celular: cruceta táctil y botón LEER; también se puede tocar el campo para caminar.
- Los carteles se abren automáticamente al acercarse por primera vez.

## Editar
Al comienzo del script dentro de `index.html`, el objeto `CONTENT` contiene seis mensajes de carteles, el diálogo del picnic, los párrafos de la carta y la firma. Los textos siguen siendo provisionales. La ropa y apariencia de Divian también son de prueba en el objeto `host`.

## Compartir
Antes de enviar el enlace, sustituir el contenido provisional, revisar la experiencia y publicar la rama main mediante un servicio de hosting estático, por ejemplo GitHub Pages. El repositorio está conectado a Netlify. Aunque el repositorio sea privado, el sitio publicado puede ser accesible mediante su enlace; no almacenar contenido confidencial en archivos públicos del sitio.

## Vestidor (v0.14)
El modelo de referencia se conserva en `assets/avatar-base.webp` (832 × 1248, transparencia original). `assets/wardrobe.js` define las ocho categorías. El catálogo incluye 50 peinados, 20 accesorios de cabello, 16 collares, 10 camisas, 11 partes de abajo, 10 medias y 6 pares de zapatos (123 opciones). Solo falta completar los vestidos. Las capas de zapatos se dibujan sobre las medias y debajo de las prendas inferiores. Cada prenda se superpone sobre el modelo mediante un archivo transparente del mismo tamaño y alineación. Los vestidos son incompatibles con camisas y partes inferiores. La selección se conserva al volver a la portada durante la misma sesión; el sprite del recorrido sigue provisional mientras se completan las prendas.

## Paisaje (v0.7)
La pradera usa bancos densos de flores, césped variado, árboles de flor rosados y lavanda, mariposas y pétalos. La decoración está precalculada en el lienzo del mapa para reducir el trabajo de dibujo por cuadro. Sendero, carteles, controles y escena del picnic conservan su funcionamiento.
