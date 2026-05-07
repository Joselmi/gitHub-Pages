## ADDED Requirements

### Requirement: Canvas escala al viewport manteniendo aspect ratio
El canvas del mapa SHALL ajustar su tamaño CSS para llenar el viewport disponible, preservando la relación de aspecto 4:3 (640:480), sin modificar las dimensiones internas del canvas ni la lógica del juego.

#### Scenario: Viewport más ancho que alto (landscape)
- **WHEN** el viewport mide más de 640px de ancho y 480px de alto
- **THEN** el canvas se escala hasta que su altura llene el viewport o su ancho llene el viewport (lo que ocurra primero), manteniendo 4:3

#### Scenario: Viewport exactamente 640×480
- **WHEN** el viewport mide exactamente 640×480 px
- **THEN** el canvas se muestra sin escalar (factor 1.0)

#### Scenario: Viewport más pequeño que el canvas
- **WHEN** el viewport mide menos de 640px de ancho o menos de 480px de alto
- **THEN** el canvas se escala hacia abajo (sin overflow ni scroll horizontal)

### Requirement: Renderizado pixel-perfect tras el escalado
El canvas escalado SHALL usar `image-rendering: pixelated` para que los tiles y el sprite se vean con bordes nítidos (sin blurring por interpolación bilinear).

#### Scenario: Canvas escalado al doble
- **WHEN** el canvas se muestra al doble de su resolución interna
- **THEN** cada pixel del canvas ocupa exactamente 2×2 píxeles CSS sin suavizado
