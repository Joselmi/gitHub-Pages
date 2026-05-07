## Requirements — Custom Player Sprite

### Requirement: Sprite estilo Pokémon chibi con apariencia real del usuario
El sprite del personaje en `world-map.js` SHALL usar proporciones Pokémon GBA clásico: cabeza grande, cuerpo compacto. Dimensiones: **16×18 px** (12 rows torso/cabeza + 6 rows piernas), escalado ×2 en pantalla (32×36 CSS px).

Paleta:
- Cabello: `#1a1010` (negro oscuro)
- Piel: `#c89060` (moreno cálido)
- Ojos: `#2a1a0a` (café oscuro)
- Chamarra: `#3f6fd1` (azul Pokémon-style)
- Chamarra sombra/zipper: `#294b91`
- Playera raya clara: `#f0f0f0`
- Playera raya oscura: `#9c9c9c`
- Pantalones: `#6b4a2bFF` (café)
- Pantalones sombra: `#4a321d`
- Zapatos: `#050505` (negro)

#### Scenario: Proporciones Pokémon chibi
- **WHEN** se renderiza el sprite idle
- **THEN** la cabeza ocupa ~8 rows de 12 (proporción grande característica del estilo chibi GBA), el cuerpo es compacto

#### Scenario: Sprite visible tras viewport scaling
- **WHEN** el canvas está escalado al viewport en 1920×1080
- **THEN** el sprite mide al menos 64×72 px CSS (32×36 × factor ≈2.25)

#### Scenario: Cabello negro sin gorra
- **WHEN** se renderiza el frame idle
- **THEN** las primeras 2 rows del sprite son cabello negro (`#1a1010`), sin pixels de color rojo

#### Scenario: Pantalones cafés visibles
- **WHEN** se renderiza cualquier frame
- **THEN** la sección de piernas usa color café (`#6b4a2b`), no azul marino

### Requirement: Tres frames de animación de caminata Pokémon-style
El sprite SHALL tener tres frames: idle (piernas simétricas), step-L (pierna izquierda adelante/abajo), step-R (pierna derecha adelante/abajo). Los step frames alternan una pierna visiblemente más baja que la otra.

#### Scenario: Alternancia de frames al caminar
- **WHEN** el jugador mantiene presionada una tecla de flecha
- **THEN** el frame alterna entre step-L y step-R cada paso (150 ms)

#### Scenario: Frame idle al detenerse
- **WHEN** el jugador suelta todas las teclas de flecha
- **THEN** el sprite muestra el frame idle (walkFrame = 0)

### Requirement: Sprite no interrumpido por errores de tile drawing
Si `drawBuilding` falla, el sprite SHALL seguir renderizándose en el mismo frame.

#### Scenario: Error en drawBuilding no cancela el sprite
- **WHEN** `drawBuilding` lanza una excepción
- **THEN** el error es capturado (try/catch), el game loop continúa y `drawSprite` se ejecuta en el mismo frame
