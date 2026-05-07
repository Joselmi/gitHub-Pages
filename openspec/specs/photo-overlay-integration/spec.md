## Purpose

Define how the Select Player overlay integrates the user's real photo and transitions from photo canvas to the generated sprite PNG.

## Requirements

### Requirement: Foto real del usuario en el overlay de select-player
El overlay de select-player SHALL mostrar la foto real del usuario desde `assets/photo.png` cuando el asset existe, con fallback a placeholder si falta.

#### Scenario: Foto cargada correctamente
- **WHEN** el usuario abre `index.html` por primera vez y `assets/photo.png` existe
- **THEN** el overlay dibuja la foto del usuario en el canvas del slot de imagen

#### Scenario: Foto no encontrada (fallback)
- **WHEN** `assets/photo.png` no existe
- **THEN** el overlay muestra el placeholder emoji y el flujo de seleccion sigue funcionando

### Requirement: Transicion de foto pixelada a sprite PNG
Al hacer click en PRESS START, la foto SHALL pixelarse progresivamente usando la secuencia implementada de bloques `[1, 4, 8, 16, 24, 32]` y luego transicionar al sprite PNG del personaje (`assets/sprite.png`).

#### Scenario: Animacion de pixelado completa
- **WHEN** el usuario hace click en "PRESS START"
- **THEN** la foto se redibuja en seis pasos con 220 ms entre pasos, luego aparece `assets/sprite.png` con fade-in

#### Scenario: Sprite PNG coincide con el personaje actual
- **WHEN** `assets/sprite.png` se muestra en el overlay
- **THEN** el sprite representa la misma identidad visual que el personaje actual del mapa, usando cabello oscuro, chamarra azul y pantalones cafes
