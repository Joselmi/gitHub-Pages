(() => {
  // ── Tile constants (tasks 4.1–4.2) ──
  const GRASS=0, WALL=1, PATH=2, WATER=3, FLOWER=4;
  const DOOR_CV=5, DOOR_RL=6, DOOR_HALO=7, DOOR_R6=8, DOOR_COD=9;

  const WALKABLE = new Set([GRASS, PATH, FLOWER]);
  const DOOR_SET = new Set([DOOR_CV, DOOR_RL, DOOR_HALO, DOOR_R6, DOOR_COD]);

  const DOOR_URLS = {
    [DOOR_CV]:   'cv.html',
    [DOOR_RL]:   'rocket-league.html',
    [DOOR_HALO]: 'halo.html',
    [DOOR_R6]:   'rainbow-six.html',
    [DOOR_COD]:  'cod.html',
  };

  // ── Dimensions (task 4.3) ──
  const TS = 32;         // tile size in pixels
  const COLS = 20, ROWS = 15;
  const CANVAS_W = 640, CANVAS_H = 480;
  const SCALE = 2;       // sprite pixel scale (16×24 → 32×48)
  const FIRST_DELAY = 200, STEP_MS = 150;

  // ── Map layout 20×15 (task 4.5) ──
  // G=GRASS, WL=WALL(tree), PT=PATH, WA=WATER, F=FLOWER
  // DC=DOOR_CV, DR=DOOR_RL, DH=DOOR_HALO, DR6=DOOR_R6, DCO=DOOR_COD
  const [G, WL, PT, WA, F] = [GRASS, WALL, PATH, WATER, FLOWER];
  const [DC, DR, DH, DR6, DCO] = [DOOR_CV, DOOR_RL, DOOR_HALO, DOOR_R6, DOOR_COD];

  const MAP = [
    // row  0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19
    /*  0 */[WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL],
    /*  1 */[WL,WL,WL,G ,G ,WL,G ,WL,G ,G ,G ,WL,G ,WL,G ,G ,WL,G ,WL,WL],
    /*  2 */[WL,WL,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,WL],
    /*  3 */[WL,G ,WL,WL,WL,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,WL,WL,WL,G ,WL],
    /*  4 */[WL,G ,WL,WL,WL,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,WL,WL,WL,G ,WL],
    /*  5 */[WL,G ,G ,DC,G ,G ,F ,G ,G ,G ,G ,G ,G ,F ,G ,G ,DR,G ,G ,WL],
    /*  6 */[WL,G ,G ,PT,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,G ,PT,G ,G ,WL],
    /*  7 */[WL,G ,G ,PT,PT,PT,PT,PT,PT,PT,PT,PT,PT,PT,PT,PT,PT,G ,G ,WL],
    /*  8 */[WL,G ,WL,G ,G ,G ,G ,WA,WA,WA,G ,G ,G ,G ,G ,G ,G ,WL,G ,WL],
    /*  9 */[WL,G ,G ,G ,G ,F ,G ,WA,WA,WA,G ,G ,F ,G ,G ,G ,G ,G ,G ,WL],
    /* 10 */[WL,G ,WL,WL,WL,G ,G ,G ,WL,WL,WL,G ,G ,G ,G ,WL,WL,WL,G ,WL],
    /* 11 */[WL,G ,WL,WL,WL,G ,G ,G ,WL,WL,WL,G ,G ,G ,G ,WL,WL,WL,G ,WL],
    /* 12 */[WL,G ,G ,DH,G ,G ,G ,G ,G ,DR6,G ,G ,G ,G ,G ,G ,DCO,G ,G ,WL],
    /* 13 */[WL,WL,G ,G ,F ,G ,G ,WL,G ,G ,WL,G ,G ,F ,G ,G ,G ,G ,WL,WL],
    /* 14 */[WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL,WL],
  ];

  // ── Buildings (task 4.4) ──
  // col/row = top-left tile of the 3×2 footprint
  const BUILDINGS = [
    { name:'CV',  col:2,  row:3,  roofColor:'#7744bb', label1:'PROFILE',      label2:'Library'      },
    { name:'RL',  col:15, row:3,  roofColor:'#116699', label1:'SKILLS',       label2:'Rocket League' },
    { name:'HA',  col:2,  row:10, roofColor:'#226622', label1:'EXPERIENCE',   label2:'Halo'          },
    { name:'R6',  col:8,  row:10, roofColor:'#aa5500', label1:'EDUCATION',    label2:'Rainbow Six'   },
    { name:'COD', col:15, row:10, roofColor:'#882222', label1:'ACHIEVEMENTS', label2:'COD Zombies'   },
  ];

  // Pre-compute set of building tiles so we draw grass base under them (not trees)
  const buildingCells = new Set();
  BUILDINGS.forEach(b => {
    for (let r = b.row; r < b.row + 2; r++)
      for (let c = b.col; c < b.col + 3; c++)
        buildingCells.add(r * COLS + c);
  });

  // ── Sprite pixel data — based on mi-foto.png appearance ──
  const _ = 0x00000000;
  const HR = 0x1a1010FF; // hair (very dark near-black)
  const S  = 0xc89060FF; // skin (warm morena)
  const E  = 0x2a1a0aFF; // eyes (dark brown)
  const J  = 0x3f6fd1FF; // jacket (Pokémon-style bright blue)
  const JD = 0x294b91FF; // jacket shadow/zipper
  const RS = 0xf0f0f0FF; // shirt stripe light
  const RD = 0x9c9c9cFF; // shirt stripe dark
  const PN = 0x6b4a2bFF; // brown pants
  const PD = 0x4a321dFF; // pants shadow
  const SH = 0x050505FF; // shoes (near-black)

  // TOP: 12 rows × 16 cols — Pokémon chibi (big head, compact torso)
  const TOP = [
    _,_,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,_,_,_,_,
    _,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,_,_,_,
    _,HR,HR,HR,S,S,S,S,S,S,S,HR,HR,HR,_,_,
    _,HR,HR,S,S,S,S,S,S,S,S,S,HR,HR,_,_,
    _,HR,S,S,E,E,S,S,S,S,E,E,S,HR,HR,_,
    _,HR,S,S,S,S,S,S,S,S,S,S,S,HR,HR,_,
    _,_,HR,S,S,S,E,E,E,S,S,S,HR,HR,_,_,
    _,_,_,HR,S,S,S,S,S,S,S,HR,HR,_,_,_,
    _,_,J,J,J,RS,RD,S,S,RS,RD,J,J,_,_,_,
    _,J,J,J,J,J,JD,JD,JD,J,J,J,J,J,_,_,
    _,J,J,J,J,J,JD,JD,JD,J,J,J,J,J,_,_,
    _,J,J,J,J,J,JD,JD,JD,J,J,J,J,J,_,_,
  ];

  // BOTTOM frames: 6 rows × 16 cols — brown pants + black shoes
  const BOTTOM_IDLE = [
    _,_,_,PN,PN,PN,_,_,_,_,PN,PN,PN,_,_,_,
    _,_,_,PN,PN,PN,_,_,_,_,PN,PN,PN,_,_,_,
    _,_,_,PD,PD,PD,_,_,_,PD,PD,PD,_,_,_,_,
    _,_,SH,SH,SH,SH,_,_,_,SH,SH,SH,SH,_,_,_,
    _,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,
    _,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,
  ];

  const BOTTOM_STEP_L = [
    _,_,_,PN,PN,PN,_,_,_,_,_,_,_,_,_,_,
    _,_,_,PN,PN,PN,_,_,_,_,PN,PN,PN,_,_,_,
    _,_,_,PN,PN,PN,_,_,_,_,PD,PD,PD,_,_,_,
    _,_,_,PD,PD,PD,_,_,_,SH,SH,SH,SH,_,_,_,
    _,_,SH,SH,SH,SH,_,_,_,_,_,_,_,_,_,_,
    _,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,
  ];

  const BOTTOM_STEP_R = [
    _,_,_,_,_,_,_,_,_,_,PN,PN,PN,_,_,_,
    _,_,_,PN,PN,PN,_,_,_,_,PN,PN,PN,_,_,_,
    _,_,_,PD,PD,PD,_,_,_,_,PN,PN,PN,_,_,_,
    _,_,SH,SH,SH,SH,_,_,_,_,PD,PD,PD,_,_,_,
    _,_,_,_,_,_,_,_,_,SH,SH,SH,SH,_,_,_,
    _,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,
  ];

  const FRAMES = [
    [...TOP, ...BOTTOM_IDLE],
    [...TOP, ...BOTTOM_STEP_L],
    [...TOP, ...BOTTOM_STEP_R],
  ];

  // ── Canvas setup (task 3.1) ──
  const canvas = document.getElementById('map-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // ── Player state (task 7.1) ──
  let playerCol = 9, playerRow = 7; // start at horizontal road center
  let pixelX = playerCol * TS;
  let pixelY = playerRow * TS;
  let facingLeft = false, walkFrame = 0;
  let isAnimating = false, moveReady = false, keyDownAt = 0;

  // ── Key tracking (task 7.2) ──
  const keysHeld = {};
  document.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    if (!keysHeld[e.key]) {
      keysHeld[e.key] = true;
      moveReady = false;
      keyDownAt = performance.now();
    }
  });
  document.addEventListener('keyup', e => {
    delete keysHeld[e.key];
    if (!keysHeld.ArrowLeft && !keysHeld.ArrowRight &&
        !keysHeld.ArrowUp   && !keysHeld.ArrowDown) {
      moveReady = false;
      keyDownAt = 0;
    }
  });

  // ── Tile draw helpers (tasks 5.1–5.8) ──

  function drawGrass(x, y, col, row) {
    ctx.fillStyle = '#78c840';
    ctx.fillRect(x, y, TS, TS);
    // Deterministic variation pixels
    ctx.fillStyle = '#5aa030';
    const seed = col * 7 + row * 13;
    const pts = [
      [(seed * 3)  % 30, (seed * 5)  % 30],
      [(seed * 11) % 30, (seed * 7  + 4) % 30],
      [(seed * 17 + 2) % 30, (seed * 13 + 8) % 30],
      [(seed * 23 + 6) % 30, (seed * 19 + 3) % 30],
    ];
    pts.forEach(([ox, oy]) => ctx.fillRect(x + ox, y + oy, 2, 1));
  }

  function drawPath(x, y) {
    ctx.fillStyle = '#c8a870';
    ctx.fillRect(x, y, TS, TS);
    ctx.fillStyle = '#a88050';
    ctx.fillRect(x,        y,        TS, 1);
    ctx.fillRect(x,        y + TS-1, TS, 1);
    ctx.fillRect(x,        y,        1,  TS);
    ctx.fillRect(x + TS-1, y,        1,  TS);
  }

  function drawWater(x, y, ts) {
    ctx.fillStyle = '#3878d0';
    ctx.fillRect(x, y, TS, TS);
    // Animated shimmer lines
    const offset = Math.floor(ts / 80) % TS;
    ctx.fillStyle = '#6aaaf0';
    for (const ly of [y + 10, y + 22]) {
      const startX = x + (TS - offset) % TS;
      const rem = TS - (startX - x);
      ctx.fillRect(startX, ly, rem, 2);
      if (rem < TS) ctx.fillRect(x, ly, TS - rem, 2);
    }
    // Dark outline
    ctx.fillStyle = '#2060b0';
    ctx.fillRect(x,        y,        TS, 1);
    ctx.fillRect(x,        y + TS-1, TS, 1);
    ctx.fillRect(x,        y,        1,  TS);
    ctx.fillRect(x + TS-1, y,        1,  TS);
  }

  function drawFlower(x, y, col, row) {
    drawGrass(x, y, col, row);
    // Three small red flowers with yellow centers
    ctx.fillStyle = '#FF3333';
    ctx.fillRect(x + 6,  y + 8,  4, 4);
    ctx.fillRect(x + 16, y + 14, 4, 4);
    ctx.fillRect(x + 22, y + 6,  4, 4);
    ctx.fillStyle = '#FFEE44';
    ctx.fillRect(x + 7,  y + 9,  2, 2);
    ctx.fillRect(x + 17, y + 15, 2, 2);
    ctx.fillRect(x + 23, y + 7,  2, 2);
  }

  function drawTree(x, y, col, row) {
    drawGrass(x, y, col, row);
    // Trunk
    ctx.fillStyle = '#6b3a1a';
    ctx.fillRect(x + 13, y + 22, 6, 10);
    // Lower canopy / shadow
    ctx.fillStyle = '#2a6a10';
    ctx.beginPath();
    ctx.arc(x + 16, y + 18, 13, 0, Math.PI * 2);
    ctx.fill();
    // Upper canopy
    ctx.fillStyle = '#4a9a20';
    ctx.beginPath();
    ctx.arc(x + 14, y + 14, 11, 0, Math.PI * 2);
    ctx.fill();
    // Highlight
    ctx.fillStyle = '#6abe30';
    ctx.beginPath();
    ctx.arc(x + 12, y + 11, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawDoor(x, y) {
    drawPath(x, y);
    // Door frame (dark wood)
    ctx.fillStyle = '#4a2808';
    ctx.fillRect(x + 7, y, 18, 32);
    // Door panels
    ctx.fillStyle = '#6b3a1a';
    ctx.fillRect(x + 8, y + 1, 16, 30);
    // Upper panels
    ctx.fillStyle = '#8b5a2a';
    ctx.fillRect(x + 9,  y + 2,  6, 9);
    ctx.fillRect(x + 17, y + 2,  6, 9);
    // Lower panels
    ctx.fillRect(x + 9,  y + 13, 6, 9);
    ctx.fillRect(x + 17, y + 13, 6, 9);
    // Doorknob
    ctx.fillStyle = '#d0a840';
    ctx.fillRect(x + 15, y + 12, 3, 3);
  }

  function drawTile(col, row, tileType, ts) {
    const x = col * TS, y = row * TS;
    switch (tileType) {
      case GRASS:    drawGrass(x, y, col, row);   break;
      case WALL:     drawTree(x, y, col, row);    break;
      case PATH:     drawPath(x, y);              break;
      case WATER:    drawWater(x, y, ts);         break;
      case FLOWER:   drawFlower(x, y, col, row);  break;
      case DOOR_CV:
      case DOOR_RL:
      case DOOR_HALO:
      case DOOR_R6:
      case DOOR_COD: drawDoor(x, y);              break;
      default:       drawGrass(x, y, col, row);
    }
  }

  // ── Building draw (task 5.8) ──
  function shadeHex(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const clamp = v => Math.min(255, Math.max(0, v));
    return `rgb(${clamp((n >> 16) + amt)},${clamp(((n >> 8) & 0xff) + amt)},${clamp((n & 0xff) + amt)})`;
  }

  function drawBuilding(b) {
    try {
    const bx = b.col * TS;
    const by = b.row * TS;
    const bw = 3 * TS; // 96px
    const bh = 2 * TS; // 64px

    // Cream wall
    ctx.fillStyle = '#e8d8a0';
    ctx.fillRect(bx, by, bw, bh);

    // Subtle brick-row lines
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    for (let ry = by + 8; ry < by + bh; ry += 8)
      ctx.fillRect(bx, ry, bw, 1);

    // Triangle roof
    ctx.fillStyle = b.roofColor;
    ctx.beginPath();
    ctx.moveTo(bx - 4,       by);
    ctx.lineTo(bx + bw / 2,  by - 20);
    ctx.lineTo(bx + bw + 4,  by);
    ctx.closePath();
    ctx.fill();

    // Roof ridge
    ctx.fillStyle = shadeHex(b.roofColor, -40);
    ctx.beginPath();
    ctx.moveTo(bx + bw / 2 - 8, by - 14);
    ctx.lineTo(bx + bw / 2,     by - 20);
    ctx.lineTo(bx + bw / 2 + 8, by - 14);
    ctx.closePath();
    ctx.fill();

    // Windows
    ctx.fillStyle = '#c8e8ff';
    ctx.fillRect(bx + 10, by + 8, 20, 16);
    ctx.fillRect(bx + 66, by + 8, 20, 16);
    // Window cross
    ctx.fillStyle = '#90b8d8';
    ctx.fillRect(bx + 19, by + 8, 2, 16); // vertical bar L
    ctx.fillRect(bx + 10, by + 15, 20, 2); // horizontal bar L
    ctx.fillRect(bx + 75, by + 8, 2, 16); // vertical bar R
    ctx.fillRect(bx + 66, by + 15, 20, 2); // horizontal bar R
    // Window frame
    ctx.strokeStyle = '#a09060';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 10, by + 8, 20, 16);
    ctx.strokeRect(bx + 66, by + 8, 20, 16);

    // Building outline
    ctx.strokeStyle = '#806040';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);

    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(bx + bw / 2, by + bh + 4, bw / 2, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sign board (inset into building bottom)
    const signY = by + bh - 22;
    ctx.fillStyle = '#7a5010';
    ctx.fillRect(bx + 1, signY, bw - 2, 20);
    ctx.fillStyle = '#f0e8b0';
    ctx.fillRect(bx + 3, signY + 2, bw - 6, 16);
    ctx.fillStyle = '#223388';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label1, bx + bw / 2, signY + 7);
    ctx.fillStyle = '#664400';
    ctx.font = '4px "Press Start 2P", monospace';
    ctx.fillText(b.label2, bx + bw / 2, signY + 15);
    } catch(e) {}
  }

  // ── Sprite draw (tasks 6.3–6.4) ──
  function drawShadow() {
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(
      pixelX + TS / 2,
      pixelY + TS,
      10, 4, 0, 0, Math.PI * 2
    );
    ctx.fill();
  }

  function drawSprite(frameIdx, fl) {
    const frame = FRAMES[frameIdx];
    const spriteW = 16 * SCALE; // 32
    const spriteH = 18 * SCALE; // 36
    // Center horizontally in tile; feet at bottom of tile
    const sx = Math.round(pixelX + (TS - spriteW) / 2);
    const sy = Math.round(pixelY + TS - spriteH + 8);

    ctx.save();
    if (fl) {
      ctx.translate(sx + spriteW, 0);
      ctx.scale(-1, 1);
      ctx.translate(-sx, 0);
    }
    for (let i = 0; i < frame.length; i++) {
      const color = frame[i];
      if ((color & 0xFF) === 0) continue; // transparent
      const fc = i % 16;
      const fr = Math.floor(i / 16);
      ctx.fillStyle =
        `rgb(${(color >>> 24) & 0xFF},${(color >>> 16) & 0xFF},${(color >>> 8) & 0xFF})`;
      ctx.fillRect(sx + fc * SCALE, sy + fr * SCALE, SCALE, SCALE);
    }
    ctx.restore();
  }

  // ── Movement (tasks 7.3–7.4) ──
  function tryMove(now) {
    if (isAnimating) return;

    let dx = 0, dy = 0;
    if      (keysHeld.ArrowLeft)  dx = -1;
    else if (keysHeld.ArrowRight) dx =  1;
    else if (keysHeld.ArrowUp)    dy = -1;
    else if (keysHeld.ArrowDown)  dy =  1;

    if (dx === 0 && dy === 0) {
      walkFrame = 0;
      moveReady = false;
      keyDownAt = 0;
      return;
    }

    // First-press delay, then repeat delay
    if (!moveReady) {
      if (now - keyDownAt < FIRST_DELAY) return;
      moveReady = true;
    } else {
      if (now - keyDownAt < STEP_MS) return;
    }
    keyDownAt = now;

    if (dx === -1) facingLeft = true;
    if (dx ===  1) facingLeft = false;

    const tc = playerCol + dx;
    const tr = playerRow + dy;

    // Bounds check
    if (tc < 0 || tc >= COLS || tr < 0 || tr >= ROWS) return;

    const tile = MAP[tr][tc];

    if (DOOR_SET.has(tile)) {
      enterBuilding(tile);
      return;
    }
    if (!WALKABLE.has(tile)) return;

    // Start step animation
    walkFrame = (walkFrame === 1) ? 2 : 1;
    const fromX = pixelX, fromY = pixelY;
    playerCol = tc;
    playerRow = tr;
    animateStep(fromX, fromY, tc * TS, tr * TS);
  }

  function animateStep(fromX, fromY, toX, toY) {
    isAnimating = true;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / STEP_MS);
      pixelX = fromX + (toX - fromX) * t;
      pixelY = fromY + (toY - fromY) * t;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        pixelX = toX;
        pixelY = toY;
        isAnimating = false;
      }
    }
    requestAnimationFrame(step);
  }

  // ── Game loop (tasks 7.5–7.6) ──
  function drawFrame(ts) {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // Draw all tiles (draw grass under building footprints, skip WALL there)
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (buildingCells.has(row * COLS + col)) {
          drawGrass(col * TS, row * TS, col, row);
        } else {
          drawTile(col, row, MAP[row][col], ts);
        }
      }
    }

    // Draw buildings on top
    BUILDINGS.forEach(b => drawBuilding(b));

    // Shadow + sprite on top of everything
    drawShadow();
    drawSprite(walkFrame, facingLeft);
  }

  function gameLoop(timestamp) {
    tryMove(timestamp);
    drawFrame(timestamp);
    requestAnimationFrame(gameLoop);
  }

  // ── Navigation (task 7.7) ──
  function enterBuilding(doorConst) {
    navigateTo(DOOR_URLS[doorConst]);
  }

  // ── Init: start drawing immediately; overlay covers via z-index 500 ──
  requestAnimationFrame(gameLoop);
})();