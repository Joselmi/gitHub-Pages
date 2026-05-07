## Context

El canvas de `world-map.js` (640×480) se renderiza a tamaño nativo sin escalar, quedando pequeño en monitores modernos. El sprite del personaje (32×48 px CSS) es imperceptible. Además el sprite usa los píxeles hardcodeados del personaje Red de FireRed; el usuario tiene su propia foto (`mi-foto.png`) con cabello negro, chamarra azul marino y piel cálida morena que debe reflejarse en el juego.

## Goals / Non-Goals

**Goals:**
- Canvas llena el viewport (preservando 4:3, pixel-perfect)
- Sprite rediseñado con apariencia real del usuario (3 frames, sin gorra)
- Foto real activa en el overlay de select-player con transición a sprite PNG
- `drawBuilding` no detiene el game loop si falla

**Non-Goals:**
- Animaciones complejas (lip sync, parpadeo)
- Generación algorítmica del sprite desde la foto en runtime
- Soporte multi-resolución del mapa (sigue siendo 20×15 tiles)

## Decisions

### Escalado CSS con `min()` en lugar de JS resize
El canvas mantiene sus dimensiones internas (640×480, lógica de juego intacta). Solo cambia su tamaño CSS con:
```css
--scale: min(calc(100vw / 640), calc(100vh / 480));
width:  calc(640px * var(--scale));
height: calc(480px * var(--scale));
```
Alternativa descartada: `transform: scale()` desde JS (requiere recalcular coordenadas de click; innecesario porque el juego usa teclado).

### Sprite pixel art manual en lugar de downscale de foto
A 16×24 px, una foto comprimida pierde toda legibilidad. El pixel art manual garantiza que sea reconocible: cabello, ojos, chamarra y piel son identificables incluso a escala mínima. Los colores se derivan de `mi-foto.png`:
- Cabello: `#1a1010` (negro oscuro)
- Piel: `#c89060` (moreno cálido)
- Chamarra: `#1a3a7a` (azul marino)
- Ojos: `#2a1a0a` (café oscuro)
- Playera rayas: `#dddddd` / `#888888`

### `assets/photo.png` como copia de `mi-foto.png`
`select-player.js` busca `assets/photo.png`. Copiar el archivo (no renombrar) preserva el original en el root. El overlay activa automáticamente la pixelación + transición al sprite.

### `assets/sprite.png` generado desde el pixel array
El pixel art del sprite en `world-map.js` es la fuente de verdad. `assets/sprite.png` es una exportación visual del mismo sprite para mostrarlo en el overlay. Puede generarse offline o con un `<canvas>` auxiliar, pero el archivo PNG se incluye directamente en el repo.

### `try/catch` en `drawBuilding` (no en `drawFrame`)
Aislar el error en la función más pequeña: si `ctx.ellipse` falla en algún browser, el building específico no se dibuja pero el game loop continúa. Alternativa: usar `ctx.arc` en lugar de `ctx.ellipse` para el shadow — más compatible, misma apariencia visual.

## Risks / Trade-offs

- [Sprite manual puede no parecerse perfectamente al usuario] → Mitigation: usar los colores exactos de la foto y características reconocibles (cabello oscuro, sin gorra)
- [CSS `min()` no soportado en IE11] → Mitigation: el sitio ya usa ES6 e IE11 está fuera de soporte
- [Photo.png en `/assets` no versionado en git si está en .gitignore] → Mitigation: verificar .gitignore no excluye assets/
