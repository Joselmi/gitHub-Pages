## Purpose

Define how the map canvas scales to different viewport sizes while preserving crisp pixel-art rendering.

## Requirements

### Requirement: Canvas escala al viewport manteniendo aspect ratio
El canvas del mapa SHALL ajustar su tamano CSS para llenar el viewport disponible, preservando la relacion de aspecto 7:5 del viewport interno `1120x800`, sin modificar las dimensiones internas del canvas ni la logica del juego.

#### Scenario: Viewport mas ancho que alto
- **WHEN** el viewport es mas ancho que la relacion 7:5
- **THEN** el canvas se escala hasta que su altura llene el viewport disponible, manteniendo 7:5

#### Scenario: Viewport exactamente 1120x800
- **WHEN** el viewport mide exactamente 1120x800 px
- **THEN** el canvas se muestra sin escalar (factor 1.0)

#### Scenario: Viewport mas pequeno que el canvas
- **WHEN** el viewport mide menos de 1120px de ancho o menos de 800px de alto
- **THEN** el canvas se escala hacia abajo sin overflow horizontal

### Requirement: Renderizado pixel-perfect tras el escalado
El canvas escalado SHALL usar `image-rendering: pixelated` y `image-rendering: crisp-edges` para que tiles y sprite se vean con bordes nitidos.

#### Scenario: Canvas escalado
- **WHEN** el canvas se muestra con un factor de escala distinto a 1
- **THEN** los pixeles se mantienen nitidos sin suavizado bilinear perceptible
