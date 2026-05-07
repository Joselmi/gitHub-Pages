## Context

The current content pages already have themed room interiors: textures, perspective floors, panels, and ambient lighting. The remaining visual gap is recognizability. A dark metal room can suggest Rocket League, but it does not immediately read as Rocket League unless the background includes familiar props such as a car, ball, or goal.

The project is a static GitHub Pages site using vanilla HTML, CSS, and JavaScript. Existing backgrounds are implemented mostly with CSS, inline SVG data URIs, gradients, and lightweight animation. The user prefers high visual quality over forcing all props into CSS if that would make them look crude or pixelated.

## Goals / Non-Goals

**Goals:**

- Add recognizable game-inspired props to Rocket League, Halo, Rainbow Six Siege, and COD Zombies pages.
- Preserve the existing room-interior structure and use props as an additional background layer.
- Keep content panels readable by placing props behind or around panels with controlled opacity, blur, lighting, and z-index.
- Use the best asset format for each prop: SVG/CSS for crisp simple shapes, optimized transparent PNG/WebP or generated raster art for complex shapes.
- Keep the site static and GitHub Pages friendly.

**Non-Goals:**

- No gameplay, interaction, or new page routing.
- No external runtime libraries.
- No dependency on hotlinked third-party image URLs.
- No exact copyrighted asset extraction from game files.
- No change to CV content.

## Decisions

### D1: Add a prop layer behind content panels

Each game page should keep its existing room elements and add a decorative prop layer between the room background and the `.content-panel`.

```text
body background / room texture
  room props layer
    Octane / ball / goal
    Cortana / helmet
    drone / hammer / breach
    zombie hand / mystery box or ray gun
  content panel
```

Rationale: This preserves the current work and makes theme recognition stronger without rebuilding each page.

### D2: Choose asset format by visual fidelity

Simple geometric props can be CSS or inline SVG. Complex recognizable silhouettes should use optimized transparent raster assets when CSS would look childish or inaccurate.

Recommended split:

| Page | CSS/SVG candidates | Raster candidates |
|------|--------------------|------------------|
| Rocket League | goal frame, ball rings, neon trails | Octane-inspired car |
| Halo | holo frame, scan lines, helmet visor glow | Cortana-inspired hologram, Noble 6-inspired helmet |
| Rainbow Six Siege | breach cracks, dust, hammer silhouette | Twitch drone-inspired device |
| COD Zombies | ground cracks, smoke, mystery-box glow | zombie hand, ray-gun-inspired prop |

Rationale: CSS-only is maintainable but weak for complex recognizable objects. Raster assets are acceptable when optimized and local.

### D3: Use inspired/stylized props, not exact ripped assets

Props should be recognizable by shape, color, and framing, but should be original/stylized art created for this portfolio. File names and CSS classes can describe them as `*-inspired` rather than presenting them as official game assets.

Rationale: This avoids depending on proprietary game files and gives the site a coherent visual style.

### D4: Keep animation subtle and non-blocking

Animations should reinforce the theme without distracting from the CV content:

- Halo: Cortana-style hologram flicker and scan-line opacity.
- COD Zombies: mystery-box/ray-gun glow or fog pulse.
- Rainbow Six Siege: breach dust drift or drone LED blink.
- Rocket League: neon goal pulse or ball glow.

Rationale: These animations give life to the backgrounds, but the content remains the primary surface.

## Risks / Trade-offs

**[Raster assets look blurry or pixelated]** -> Use high-resolution transparent PNG/WebP, display them smaller than source size, and avoid scaling images above their natural dimensions.

**[Props reduce readability]** -> Keep props behind panels, cap opacity, add dark overlays where necessary, and verify desktop/mobile screenshots.

**[Too many assets increase page weight]** -> Prefer WebP where practical, keep decorative assets compressed, and limit each page to the props that actually improve recognition.

**[CSS/SVG props look too simple]** -> Use CSS/SVG only for silhouettes and geometric support elements; use raster art for complex recognizability.

**[Official-looking game art creates rights ambiguity]** -> Use original generated/stylized assets and avoid extracted official textures or logos.
