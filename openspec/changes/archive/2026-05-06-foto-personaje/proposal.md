## Why

El mapa FireRed se ve como "pantalla verde" porque el canvas de 640×480 no escala al viewport y el sprite del personaje es demasiado pequeño para verse. Además, el personaje usa los colores genéricos de Red (gorra roja, chamarra azul claro) en lugar de la apariencia real del usuario.

## What Changes

- Escalar el canvas al viewport con CSS (`min()` preservando aspect ratio 4:3)
- Reemplazar el pixel art hardcodeado de Red por un sprite con la apariencia real del usuario (cabello negro, chamarra azul marino, piel cálida, sin gorra)
- Copiar `mi-foto.png` a `assets/photo.png` para activar la foto en el overlay de select-player
- Crear `assets/sprite.png` como imagen PNG del sprite rediseñado (para el overlay)
- Agregar `try/catch` alrededor de `drawBuilding` en `world-map.js` para que errores ahí no detengan el render del sprite

## Capabilities

### New Capabilities

- `viewport-scaling`: El canvas del mapa escala para llenar el viewport del navegador manteniendo relación de aspecto 4:3, con pixel rendering nítido
- `custom-sprite`: Sprite del personaje en el mapa rediseñado con la apariencia real del usuario (3 frames de animación: idle, step-L, step-R), colores extraídos de mi-foto.png
- `photo-overlay-integration`: El overlay de select-player muestra la foto real (mi-foto.png) con animación de pixelado que transiciona al sprite del mapa

### Modified Capabilities

<!-- No requirement changes to existing specs -->

## Impact

- `css/world-map.css`: Reglas de tamaño del canvas
- `js/world-map.js`: Pixel arrays de sprite (TOP, BOTTOM_IDLE, BOTTOM_STEP_L, BOTTOM_STEP_R), `drawBuilding` con try/catch
- `assets/photo.png`: Nuevo archivo (copia de mi-foto.png)
- `assets/sprite.png`: Nuevo archivo (imagen PNG del sprite rediseñado)
