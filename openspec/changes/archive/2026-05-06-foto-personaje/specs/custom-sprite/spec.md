## ADDED Requirements

### Requirement: Sprite con apariencia real del usuario
El sprite del personaje en `world-map.js` SHALL usar los colores y características físicas del usuario extraídas de `mi-foto.png`: cabello negro oscuro, piel morena cálida, chamarra azul marino, sin gorra.

Paleta concreta:
- Cabello: `#1a1010` (negro oscuro)
- Piel: `#c89060` (moreno cálido)
- Ojos/contorno: `#2a1a0a` (café oscuro)
- Chamarra: `#1a3a7a` (azul marino)
- Chamarra accent: `#102860` (azul marino oscuro)
- Playera raya clara: `#dddddd`
- Playera raya oscura: `#888888`
- Zapatos: `#1a1a2a` (negro azulado)

#### Scenario: Sprite visible tras viewport scaling
- **WHEN** el canvas está escalado al viewport
- **THEN** el sprite ocupa al menos 64×96 px CSS en un monitor 1920×1080

#### Scenario: Cabello negro sin gorra
- **WHEN** se renderiza el frame idle
- **THEN** la fila superior del sprite muestra píxeles de cabello negro (`#1a1010`), sin ningún pixel de color rojo (sin gorra)

### Requirement: Tres frames de animación de caminata
El sprite SHALL tener tres frames: idle (piernas simétricas), step-L (pierna izquierda adelantada), step-R (pierna derecha adelantada). Los frames se alternan mientras el jugador camina.

#### Scenario: Alternancia de frames al caminar
- **WHEN** el jugador mantiene presionada una tecla de flecha
- **THEN** el frame alterna entre step-L y step-R cada paso (150 ms)

#### Scenario: Frame idle al detenerse
- **WHEN** el jugador suelta todas las teclas de flecha
- **THEN** el sprite muestra el frame idle (walkFrame = 0)

### Requirement: Sprite no se ve interrumpido por errores de tile drawing
Si `drawBuilding` falla (excepción en `ctx.ellipse` u otro método), el sprite SHALL seguir renderizándose en el mismo frame.

#### Scenario: Error en drawBuilding no cancela el sprite
- **WHEN** `drawBuilding` lanza una excepción
- **THEN** el error es capturado (try/catch), el game loop continúa y `drawSprite` se ejecuta en el mismo frame
