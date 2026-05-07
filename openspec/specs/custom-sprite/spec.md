## Purpose

Define the custom player sprite identity, palette, animation frames, and resilience expectations for rendering on the world map and related generated assets.

## Requirements

### Requirement: Sprite estilo Pokemon chibi con apariencia real del usuario
El sprite del personaje en `world-map.js` SHALL usar proporciones Pokemon GBA/chibi: cabeza grande, cuerpo compacto, cabello negro visible, chamarra azul y pantalones cafes. El sprite se define en arreglos JS de pixeles y se escala en canvas con `imageSmoothingEnabled = false`.

Paleta:
- Cabello: `#1a1010` (negro oscuro)
- Piel: `#c89060` (moreno calido)
- Ojos: `#2a1a0a` (cafe oscuro)
- Chamarra: `#3f6fd1` (azul)
- Chamarra sombra/zipper: `#294b91`
- Playera raya clara: `#f0f0f0`
- Playera raya oscura: `#9c9c9c`
- Pantalones: `#6b4a2b` (cafe)
- Pantalones sombra: `#4a321d`
- Zapatos: `#050505` (negro)

#### Scenario: Proporciones Pokemon chibi
- **WHEN** se renderiza el sprite idle
- **THEN** la cabeza ocupa una proporcion dominante del sprite y el cuerpo permanece compacto

#### Scenario: Cabello negro sin gorra
- **WHEN** se renderiza el frame idle
- **THEN** las primeras filas visibles del sprite son cabello negro (`#1a1010`), sin pixels de gorra roja

#### Scenario: Pantalones cafes visibles
- **WHEN** se renderiza cualquier frame
- **THEN** la seccion de piernas usa color cafe (`#6b4a2b`) y sombra cafe (`#4a321d`)

### Requirement: Tres frames de animacion de caminata Pokemon-style
El sprite SHALL tener tres frames: idle, step-L y step-R. Los step frames alternan una pierna visiblemente mas baja que la otra.

#### Scenario: Alternancia de frames al caminar
- **WHEN** el jugador mantiene presionada una tecla de flecha y el movimiento procede a otro tile
- **THEN** el frame alterna entre step-L y step-R cada paso

#### Scenario: Frame idle al detenerse
- **WHEN** el jugador suelta todas las teclas de flecha
- **THEN** el sprite muestra el frame idle (`walkFrame = 0`)

### Requirement: Sprite no interrumpido por errores de tile drawing
El render loop SHALL keep the sprite drawing path isolated from optional decorative rendering failures so the player remains visible whenever possible.

#### Scenario: Decoracion falla sin ocultar sprite
- **WHEN** una decoracion opcional no puede dibujarse
- **THEN** el loop de renderizado continua y el sprite sigue dibujandose en el frame
