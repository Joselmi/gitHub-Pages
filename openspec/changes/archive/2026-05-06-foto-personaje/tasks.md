## 1. Viewport Scaling — CSS

- [x] 1.1 En `css/world-map.css`, reemplazar las reglas de `#map-canvas` por escalado con `--scale: min(calc(100vw / 640), calc(100vh / 480))` y `width/height` calculados con esa variable
- [x] 1.2 Verificar en el navegador que el canvas llena el viewport en landscape (1920×1080) y en portrait sin scroll

## 2. Robustez del game loop — JS

- [x] 2.1 En `js/world-map.js`, envolver el cuerpo de `drawBuilding(b)` en un `try { ... } catch(e) {}` para que errores ahí no detengan `drawFrame`
- [x] 2.2 Verificar que el personaje se renderiza incluso si algún building falla

## 3. Rediseño del sprite — JS

- [x] 3.1 En `js/world-map.js`, reemplazar los arrays `TOP`, `BOTTOM_IDLE`, `BOTTOM_STEP_L`, `BOTTOM_STEP_R` con el nuevo pixel art basado en la apariencia del usuario: cabello negro `#1a1010`, piel `#c89060`, chamarra azul marino `#1a3a7a`, sin gorra
- [x] 3.2 Actualizar los alias de color: eliminar `R` (rojo gorra), actualizar `S` a piel morena cálida, `C` a azul marino, agregar constante para playera de rayas
- [x] 3.3 Verificar que el sprite es visible y reconocible tras el viewport scaling (al menos 64×96 px CSS en 1920×1080)
- [x] 3.4 Verificar los tres frames de animación: idle (piernas simétricas), step-L, step-R

## 4. Assets — Foto y sprite PNG

- [x] 4.1 Crear el directorio `assets/` si no existe
- [x] 4.2 Copiar `mi-foto.png` a `assets/photo.png` (activa la foto en el overlay de select-player)
- [x] 4.3 Generar `assets/sprite.png` — `generate-sprite.html` actualizado con la nueva paleta; abre en browser y haz click "DOWNLOAD sprite.png" → guardar en `assets/`

## 5. Verificación del overlay select-player

- [x] 5.1 Abrir `index.html` en un navegador limpio (sin sessionStorage) y confirmar que el overlay muestra la foto real (no el emoji placeholder)
- [x] 5.2 Hacer click en PRESS START y verificar la animación de pixelado (6 pasos) seguida del fade-in del sprite PNG
- [x] 5.3 Confirmar que al cerrar el overlay el mapa escala correctamente al viewport y el personaje es visible en el centro del camino (row 7)
