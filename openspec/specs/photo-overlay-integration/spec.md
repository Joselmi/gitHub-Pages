## ADDED Requirements

### Requirement: Foto real del usuario en el overlay de select-player
El overlay de select-player SHALL mostrar la foto real del usuario (`assets/photo.png`) en lugar del placeholder emoji. La foto debe existir en `assets/photo.png` (copia de `mi-foto.png`).

#### Scenario: Foto cargada correctamente
- **WHEN** el usuario abre `index.html` por primera vez
- **THEN** el overlay muestra la foto del usuario en el slot de imagen (no el emoji placeholder)

#### Scenario: Foto no encontrada (fallback)
- **WHEN** `assets/photo.png` no existe
- **THEN** el overlay muestra el placeholder emoji (comportamiento existente, sin error)

### Requirement: Transición de foto pixelada a sprite PNG
Al hacer click en PRESS START, la foto SHALL pixelarse progresivamente (bloques 32→16→8→4→1) y luego transicionar al sprite PNG del personaje (`assets/sprite.png`).

#### Scenario: Animación de pixelado completa
- **WHEN** el usuario hace click en "PRESS START"
- **THEN** la foto se pixela en 6 pasos (blockSize: 32, 24, 16, 8, 4, 1) con 220 ms entre pasos, luego aparece `assets/sprite.png` con fade-in

#### Scenario: Sprite PNG coincide con el sprite del mapa
- **WHEN** `assets/sprite.png` se muestra en el overlay
- **THEN** el sprite tiene la misma apariencia que el personaje que aparece en `world-map.js` (mismos colores, misma paleta)
