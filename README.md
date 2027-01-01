# Un mensaje para ti

Minijuego web original de fin de año. Versión 0.26.

## Probar
El juego está en `index.html`. No necesita instalar dependencias ni ejecutar un servidor: descarga el repositorio completo y abre el archivo en el navegador. La ilustración de portada está en assets/daya-divian-v05.webp.

- PC: flechas o WASD para moverse; E, espacio o Enter para interactuar.
- Celular: cruceta táctil y botón LEER; también se puede tocar el campo para caminar.
- Los carteles se abren automáticamente al acercarse por primera vez.

## Editar
Al comienzo del script dentro de `index.html`, el objeto `CONTENT` contiene seis mensajes de carteles, el diálogo del picnic, los párrafos de la carta y la firma. Los seis mensajes, la bienvenida y la carta final contienen los textos de Divian. El sprite de Divian en el picnic está dibujado a partir de su retrato de portada: cabello ondulado, piel morena, blusa de volantes, chaleco oscuro, collar y falda larga. Se conserva en `assets/adventure/divian-picnic.png`, con pose sentada compacta y las proporciones de la misma base chibi de Daya.

## Mensaje después del vestidor (v0.21)
Al iniciar aventura se prepara el personaje y aparece una ventana de chat retro con tres mensajes de Divian (`CONTENT.intro`). «Ir a buscar mi carta» inicia el recorrido sin alterar el atuendo; «Volver al vestidor» permite editar la selección guardada.

## Carteles del sendero (v0.22)
Los seis carteles contienen mensajes personales de Divian (`CONTENT.signs`). Al acercarse se abre una ventana de chat retro con la misma paleta y decoración pixel art que la bienvenida. «Seguir caminando» cierra el mensaje; se conserva el contador, la relectura y la interacción original del picnic.

## Encuentro del picnic (v0.23)
Al encontrarse con Divian se abre un diálogo tipo novela visual sobre la pradera atenuada, con un retrato transparente de medio cuerpo basado en Divian, personaje derecho de la portada, sonriendo y sonrojada (`assets/adventure/divian-dialog.webp`). Los tres mensajes del encuentro y el acceso a la carta conservan su funcionamiento. Los seis carteles mantienen el estilo chat y sus textos.

## Carta y picnic nocturno (v0.26)
La carta se abre como una ventana retro de la misma familia visual que el chat, con texto desplazable y botón fijo para volver al picnic. Tras cerrarla, el final muestra cielo estrellado, luna, montañas lejanas, el mismo picnic bajo luz azul-violeta y luciérnagas con destellos animados. El botón «Volver a leer la carta» aparece en el HUD de la escena final y permanece oculto durante el recorrido. No cambia el texto aprobado ni el mapa diurno.

## Compartir
Antes de enviar el enlace, revisar la experiencia y publicar la rama main mediante un servicio de hosting estático, por ejemplo GitHub Pages. El repositorio está conectado a Netlify. Aunque el repositorio sea privado, el sitio publicado puede ser accesible mediante su enlace; no almacenar contenido confidencial en archivos públicos del sitio.

## Vestidor (v0.17)
El modelo de referencia se conserva en `assets/avatar-base.webp` (832 × 1248, transparencia original). `assets/wardrobe.js` define las ocho categorías. El catálogo incluye 50 peinados, 20 accesorios de cabello, 16 collares, 10 camisas, 11 partes de abajo, 10 medias, 6 pares de zapatos y 7 bolsas (130 opciones). Las capas de zapatos se dibujan sobre las medias y debajo de las prendas inferiores. Cada prenda se superpone sobre el modelo mediante un archivo transparente del mismo tamaño y alineación. Las bolsas son independientes y se superponen sobre la ropa. La selección de prendas, la posición de accesorios y el nombre se guardan automáticamente en el almacenamiento local del navegador y se restauran al recargar. «Quitar todo» limpia la ropa guardada. El sprite de Daya se compone automáticamente con las 130 opciones del vestidor, conservando peinados, ropa, accesorios y bolsas en cuatro direcciones con tres fotogramas de marcha. Los atlas originales están en assets/adventure/; se precargan y se componen una vez al iniciar el recorrido. Las vistas laterales y traseras son adaptaciones pixel art de las prendas, no fotografías de esas vistas.

## Paisaje (v0.7)
La pradera usa bancos densos de flores, césped variado, árboles de flor rosados y lavanda, mariposas y pétalos. La decoración está precalculada en el lienzo del mapa para reducir el trabajo de dibujo por cuadro. Sendero, carteles y controles conservan su funcionamiento.

## Picnic (v0.20)
El claro del picnic tiene árboles de cerezo, margaritas y lavanda, una manta de cuadros lavanda y crema, una cesta de mimbre, limonada rosada, croissants, fresas y dos tazas. El dibujo original de la manta y los objetos se conserva en `assets/adventure/picnic-setup.png` (164 × 114 px, RGBA); se puede regenerar con `python tools/generate_picnic.py`. El claro se pinta una sola vez y el diálogo, la carta y la interacción se mantienen.

Para regenerar los atlas después de editar prendas: con Python (Pillow y NumPy) y Node instalados, ejecutar `python tools/generate_adventure_sprites.py` desde el repositorio. El sitio sigue funcionando sin instalar dependencias.

