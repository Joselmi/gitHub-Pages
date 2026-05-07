(() => {
  // ════════════════════════════════════════════
  // Tile constants — Pallet-Town style
  // ════════════════════════════════════════════
  const GRASS=0, TREE=1, PATH=2, WATER=3, FLOWER=4, FENCE=5, SAND=6, BUSH=7;
  const SIGN_CV=10, SIGN_RL=11, SIGN_HALO=12, SIGN_R6=13, SIGN_COD=14;
  const DOOR_CV=20, DOOR_RL=21, DOOR_HALO=22, DOOR_R6=23, DOOR_COD=24;
  const BUILDING_BLOCK = 30;  // non-walkable wall of building (drawn as part of building)

  const WALKABLE = new Set([GRASS, PATH, FLOWER, SAND]);
  const SIGN_SET = new Set([SIGN_CV, SIGN_RL, SIGN_HALO, SIGN_R6, SIGN_COD]);
  const DOOR_SET = new Set([DOOR_CV, DOOR_RL, DOOR_HALO, DOOR_R6, DOOR_COD]);

  const DOOR_URLS = {
    [DOOR_CV]:   'cv.html',
    [DOOR_RL]:   'rocket-league.html',
    [DOOR_HALO]: 'halo.html',
    [DOOR_R6]:   'rainbow-six.html',
    [DOOR_COD]:  'cod.html',
  };

  const SIGN_TEXT = {
    [SIGN_CV]:   { title: 'PROFILE',      body: 'CV / Library — Mi camino acad\u00e9mico\ny experiencia profesional.\n\n\u25B6 Cam\u00ednate hasta la puerta para entrar.' },
    [SIGN_RL]:   { title: 'SKILLS',       body: 'Rocket League Workshop — Mis\nhabilidades t\u00e9cnicas: SQL, Python,\nMath, Power BI, Ingl\u00e9s.' },
    [SIGN_HALO]: { title: 'EXPERIENCE',   body: 'UNSC Bunker — Misiones completadas\ny experiencia laboral en datos\ny actuar\u00eda.' },
    [SIGN_R6]:   { title: 'EDUCATION',    body: 'Ops Room — ITAM, 8\u00b0 semestre.\nActuar\u00eda & Ciencia de Datos.\nGuild: ITAM \u00b7 CDMX.' },
    [SIGN_COD]:  { title: 'ACHIEVEMENTS', body: 'Catacumbas — Logros, certificaciones\ny easter eggs desbloqueados.' },
  };

  // ════════════════════════════════════════════
  // Dimensions — bigger map + camera
  // ════════════════════════════════════════════
  const TS = 32;          // tile size in pixels
  const COLS = 40, ROWS = 30;
  const VIEW_W = 1120, VIEW_H = 800;   // viewport (camera window) in px
  const VIEW_COLS = VIEW_W / TS;       // 25
  const VIEW_ROWS = VIEW_H / TS;       // ~18.75
  const SCALE = 2;
  const FIRST_DELAY = 180, STEP_MS = 140;

  // ════════════════════════════════════════════
  // Buildings (3 wide × 2 tall footprint)
  // ════════════════════════════════════════════
  const BUILDINGS = [
    { name:'CV',  col:3,  row:6,   roofColor:'#8b3a3a', wallColor:'#e8d8a0', door:DOOR_CV,   sign:SIGN_CV   },
    { name:'RL',  col:28, row:6,   roofColor:'#1f6cb0', wallColor:'#e8d8a0', door:DOOR_RL,   sign:SIGN_RL   },
    { name:'HA',  col:3,  row:18,  roofColor:'#3a7a3a', wallColor:'#e8d8a0', door:DOOR_HALO, sign:SIGN_HALO },
    { name:'R6',  col:16, row:18,  roofColor:'#c87020', wallColor:'#e8d8a0', door:DOOR_R6,   sign:SIGN_R6   },
    { name:'COD', col:28, row:18,  roofColor:'#7a2020', wallColor:'#e8d8a0', door:DOOR_COD,  sign:SIGN_COD  },
  ];

  // ════════════════════════════════════════════
  // Build map procedurally
  // ════════════════════════════════════════════
  function buildMap() {
    const m = Array.from({length: ROWS}, () => new Array(COLS).fill(GRASS));

    // Tree border (solid wall of trees around the map)
    for (let c = 0; c < COLS; c++) { m[0][c] = TREE; m[1][c] = TREE; m[ROWS-1][c] = TREE; m[ROWS-2][c] = TREE; }
    for (let r = 0; r < ROWS; r++) { m[r][0] = TREE; m[r][1] = TREE; m[r][COLS-1] = TREE; m[r][COLS-2] = TREE; }

    // Random scattered trees (deterministic)
    const seed = (n) => Math.sin(n * 12.9898) * 43758.5453 % 1;
    for (let r = 3; r < ROWS - 3; r++) {
      for (let c = 3; c < COLS - 3; c++) {
        const v = Math.abs(seed(r * 31 + c * 7));
        if (v < 0.06) m[r][c] = TREE;
        else if (v < 0.10) m[r][c] = BUSH;
      }
    }

    // Horizontal main path running across the map
    const pathRow = 14;
    for (let c = 2; c < COLS - 2; c++) m[pathRow][c] = PATH;
    for (let c = 2; c < COLS - 2; c++) m[pathRow + 1][c] = PATH;

    // Vertical paths up and down to building rows
    [6, 19, 31].forEach(c => {
      for (let r = 8; r < pathRow; r++) m[r][c] = PATH;
      for (let r = pathRow + 2; r < 22; r++) m[r][c] = PATH;
    });

    // Lake / pond — moved away from path
    for (let r = 8; r <= 12; r++) {
      for (let c = 23; c <= 28; c++) {
        const dx = c - 25.5, dy = r - 10;
        if (dx*dx*0.7 + dy*dy*1.3 < 6.0) m[r][c] = WATER;
      }
    }
    // Sand around water
    for (let r = 7; r <= 13; r++) {
      for (let c = 22; c <= 29; c++) {
        if (m[r][c] === GRASS) {
          const dx = c - 25.5, dy = r - 10;
          if (dx*dx*0.7 + dy*dy*1.3 < 9.0) m[r][c] = SAND;
        }
      }
    }

    // Fences around grass plots (Pallet Town style)
    // North plot fence
    for (let c = 10; c <= 16; c++) { if (m[12][c] === GRASS) m[12][c] = FENCE; }
    for (let c = 22; c <= 28; c++) { if (m[16][c] === GRASS) m[16][c] = FENCE; }
    // West/east small enclosures
    for (let r = 22; r <= 25; r++) { if (m[r][10] === GRASS) m[r][10] = FENCE; }
    for (let r = 22; r <= 25; r++) { if (m[r][29] === GRASS) m[r][29] = FENCE; }
    for (let c = 11; c <= 14; c++) { if (m[25][c] === GRASS) m[25][c] = FENCE; }
    for (let c = 25; c <= 28; c++) { if (m[25][c] === GRASS) m[25][c] = FENCE; }

    // Flower patches
    const flowerSpots = [
      [4,4],[4,5],[5,4],
      [4,34],[5,34],[4,35],
      [25,5],[26,5],[25,6],
      [26,34],[26,35],[25,34],
      [16,12],[16,13],[17,12],
      [16,27],[16,28],[17,27],
    ];
    flowerSpots.forEach(([r,c]) => { if (m[r][c] === GRASS) m[r][c] = FLOWER; });

    // Place buildings — clear footprint, mark as BUILDING_BLOCK; door tile + sign tile
    BUILDINGS.forEach(b => {
      // Clear 3-wide × 2-tall footprint
      for (let dr = 0; dr < 2; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          m[b.row + dr][b.col + dc] = BUILDING_BLOCK;
        }
      }
      // Door tile (front-center, just below the building)
      const doorCol = b.col + 1;
      const doorRow = b.row + 2;
      m[doorRow][doorCol] = b.door;
      // Sign tile (one tile to the right of the door, on grass)
      const signCol = b.col + 3;
      const signRow = b.row + 2;
      m[signRow][signCol] = b.sign;
      // Clear cardinal neighbors of the sign so player can always approach
      const signNbrs = [[signRow-1, signCol], [signRow+1, signCol], [signRow, signCol-1], [signRow, signCol+1]];
      signNbrs.forEach(([r, c]) => {
        if (r < 2 || r >= ROWS - 2 || c < 2 || c >= COLS - 2) return;
        const t = m[r][c];
        if (t === TREE || t === BUSH) m[r][c] = GRASS;
      });
      // Path tiles in front of door so player can approach
      for (let dr = 1; dr <= 2; dr++) {
        const r = b.row + 2 + dr;
        if (r < ROWS - 2 && (m[r][doorCol] === GRASS || m[r][doorCol] === BUSH || m[r][doorCol] === TREE)) m[r][doorCol] = PATH;
      }
    });

    // Block tiles under background pokémon (so player can't walk through them)
    // Coordinates must match POKEMON_DECOR below
    const pokemonBlocks = [
      [4, 14], [4, 15], [4, 16],   // Mewtwo
      [23, 22], [23, 23], [23, 24], // Tyranitar
      [11, 33], [11, 34], [11, 35], // Salamence
    ];
    pokemonBlocks.forEach(([r, c]) => {
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && m[r][c] === GRASS) m[r][c] = BUSH;
    });

    // Trim the dead-end vertical path next to the lake
    // The lake sits roughly at cols 23-28, rows 8-12. The c=19 path runs col 19 from r=8..13.
    // To make it feel intentional, end it nicely with a flower bed instead of nothing.
    if (m[8][19] === PATH) m[8][19] = FLOWER;
    if (m[9][19] === PATH) m[9][19] = FLOWER;

    return m;
  }

  const MAP = buildMap();
  const buildingCells = new Set();
  BUILDINGS.forEach(b => {
    for (let r = b.row; r < b.row + 2; r++)
      for (let c = b.col; c < b.col + 3; c++)
        buildingCells.add(r * COLS + c);
  });

  // ════════════════════════════════════════════
  // Sprite (player) — kept from previous version
  // ════════════════════════════════════════════
  const _ = 0x00000000;
  const HR = 0x1a1010FF;
  const SK = 0xc89060FF;
  const EY = 0x2a1a0aFF;
  const JK = 0x3f6fd1FF;
  const JD = 0x294b91FF;
  const RS = 0xf0f0f0FF;
  const RD = 0x9c9c9cFF;
  const PN = 0x6b4a2bFF;
  const PD = 0x4a321dFF;
  const SH = 0x050505FF;

  const TOP = [
    _,_,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,_,_,_,_,
    _,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,HR,_,_,_,
    _,HR,HR,HR,SK,SK,SK,SK,SK,SK,SK,HR,HR,HR,_,_,
    _,HR,HR,SK,SK,SK,SK,SK,SK,SK,SK,SK,HR,HR,_,_,
    _,HR,SK,SK,EY,EY,SK,SK,SK,SK,EY,EY,SK,HR,HR,_,
    _,HR,SK,SK,SK,SK,SK,SK,SK,SK,SK,SK,SK,HR,HR,_,
    _,_,HR,SK,SK,SK,EY,EY,EY,SK,SK,SK,HR,HR,_,_,
    _,_,_,HR,SK,SK,SK,SK,SK,SK,SK,HR,HR,_,_,_,
    _,_,JK,JK,JK,RS,RD,SK,SK,RS,RD,JK,JK,_,_,_,
    _,JK,JK,JK,JK,JK,JD,JD,JD,JK,JK,JK,JK,JK,_,_,
    _,JK,JK,JK,JK,JK,JD,JD,JD,JK,JK,JK,JK,JK,_,_,
    _,JK,JK,JK,JK,JK,JD,JD,JD,JK,JK,JK,JK,JK,_,_,
  ];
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

  // ════════════════════════════════════════════
  // Canvas + state
  // ════════════════════════════════════════════
  const canvas = document.getElementById('map-canvas');
  canvas.width = VIEW_W;
  canvas.height = VIEW_H;
  const ctx = canvas.getContext('2d');

  // Fullscreen toggle (button + F key)
  const fsBtn = document.getElementById('fullscreen-btn');
  const mapScreen = document.getElementById('map-screen');
  function toggleFullscreen() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } else {
      const req = mapScreen.requestFullscreen || mapScreen.webkitRequestFullscreen;
      if (req) req.call(mapScreen);
    }
  }
  if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('keydown', e => {
    if ((e.key === 'f' || e.key === 'F') && !dialogOpen) toggleFullscreen();
  });
  ctx.imageSmoothingEnabled = false;

  // ── Pre-render tiles into offscreen canvases for crisp pixel art ──
  function makeTile(drawFn) {
    const tc = document.createElement('canvas');
    tc.width = 16; tc.height = 16;
    const tx = tc.getContext('2d');
    drawFn(tx);
    return tc;
  }

  // Pixel-art helper: paint rect at 1px = 1 pixel-art-pixel (16x16 grid)
  function px(tx, x, y, w, h, color) { tx.fillStyle = color; tx.fillRect(x, y, w, h); }

  // ── Tile renderers (16x16 pixel art, Tiny-Town inspired, FireRed palette) ──
  function tileGrass(tx, variant=0) {
    px(tx, 0,0,16,16,'#5cae3a'); // base bright grass
    // darker speckles
    px(tx, 2, 4, 1, 1, '#4a9a2c');
    px(tx, 6, 2, 1, 1, '#4a9a2c');
    px(tx, 11, 5, 1, 1, '#4a9a2c');
    px(tx, 4, 10, 1, 1, '#4a9a2c');
    px(tx, 13, 11, 1, 1, '#4a9a2c');
    px(tx, 9, 13, 1, 1, '#4a9a2c');
    // lighter highlights
    px(tx, 7, 7, 1, 1, '#7ed450');
    px(tx, 14, 3, 1, 1, '#7ed450');
    if (variant === 1) {
      // Small grass tufts (3 px clusters)
      px(tx, 3, 12, 1, 1, '#3a7a20');
      px(tx, 4, 11, 2, 1, '#5cae3a');
      px(tx, 12, 6, 1, 1, '#3a7a20');
      px(tx, 11, 5, 2, 1, '#5cae3a');
    }
  }

  function tilePath(tx) {
    px(tx, 0,0,16,16,'#d8b878'); // sandy path
    // edge highlights
    px(tx, 0, 0, 16, 1, '#e8c890');
    px(tx, 0, 0, 1, 16, '#e8c890');
    // shadow edges
    px(tx, 0, 15, 16, 1, '#a88848');
    px(tx, 15, 0, 1, 16, '#a88848');
    // small pebbles
    px(tx, 4, 5, 1, 1, '#a88848');
    px(tx, 11, 9, 1, 1, '#a88848');
    px(tx, 7, 12, 1, 1, '#e8c890');
    px(tx, 13, 3, 1, 1, '#e8c890');
  }

  function tileSand(tx) {
    px(tx, 0,0,16,16,'#e8d090');
    px(tx, 5, 6, 1, 1, '#c8a868');
    px(tx, 11, 10, 1, 1, '#c8a868');
    px(tx, 3, 12, 1, 1, '#f8e8b0');
    px(tx, 13, 4, 1, 1, '#f8e8b0');
  }

  function tileWater(tx, frame=0) {
    px(tx, 0,0,16,16,'#3878d0');
    // base shimmer
    const lines = frame === 0
      ? [[2, 4, 6], [10, 9, 5]]
      : frame === 1
        ? [[5, 3, 8], [12, 11, 4]]
        : [[8, 5, 5], [3, 12, 7]];
    lines.forEach(([x, y, w]) => px(tx, x, y, w, 1, '#88c8f8'));
    // highlight dots
    px(tx, frame*3+1, 2, 1, 1, '#bce4ff');
    px(tx, 14-frame, 14, 1, 1, '#bce4ff');
    // dark base shadow
    px(tx, 0, 15, 16, 1, '#1850a8');
  }

  // Tree (32×32 — 2 tile-tall, top half drawn on the row ABOVE the tree tile to give depth)
  function tileTree(tx) {
    // Background grass
    tileGrass(tx, 0);
    // Trunk
    px(tx, 6, 11, 4, 4, '#5a3a1a');
    px(tx, 6, 14, 4, 1, '#3a2210');
    // Canopy lower (dark green)
    px(tx, 3, 4, 10, 8, '#266a1a');
    px(tx, 2, 5, 12, 6, '#266a1a');
    px(tx, 4, 3, 8, 1, '#266a1a');
    // mid green
    px(tx, 4, 5, 8, 6, '#3a8a26');
    px(tx, 3, 6, 10, 4, '#3a8a26');
    // Highlights
    px(tx, 5, 6, 4, 2, '#5cae3a');
    px(tx, 6, 5, 2, 1, '#7ec85a');
    // Tiny dark dots for texture
    px(tx, 9, 8, 1, 1, '#1a4a10');
    px(tx, 5, 9, 1, 1, '#1a4a10');
  }

  function tileBush(tx) {
    tileGrass(tx, 0);
    // Bush body
    px(tx, 3, 8, 10, 6, '#266a1a');
    px(tx, 4, 7, 8, 1, '#266a1a');
    px(tx, 4, 14, 8, 1, '#1a4a10');
    px(tx, 4, 8, 8, 4, '#3a8a26');
    px(tx, 5, 9, 2, 1, '#5cae3a');
    px(tx, 9, 9, 2, 1, '#5cae3a');
  }

  function tileFlower(tx, frame=0) {
    tileGrass(tx, 0);
    // Three flowers — gentle bob via per-frame y offset
    const f = frame % 2;
    // flower 1 (red)
    px(tx, 3, 4 + f, 2, 2, '#e83020');
    px(tx, 3, 5 + f, 1, 1, '#fff050');
    // flower 2 (yellow)
    px(tx, 9, 9 - f, 2, 2, '#f8d020');
    px(tx, 9, 10 - f, 1, 1, '#ffffff');
    // flower 3 (white)
    px(tx, 12, 4 + f, 2, 2, '#f8f8f8');
    px(tx, 12, 5 + f, 1, 1, '#f8d020');
    // small stems
    px(tx, 3, 6 + f, 1, 1, '#3a7a20');
    px(tx, 9, 11 - f, 1, 1, '#3a7a20');
    px(tx, 12, 6 + f, 1, 1, '#3a7a20');
  }

  // Sign — wooden post with board
  function tileSign(tx) {
    tileGrass(tx, 0);
    // Post
    px(tx, 7, 9, 2, 6, '#5a3a1a');
    // Board
    px(tx, 2, 3, 12, 7, '#8b5a2a');
    px(tx, 3, 4, 10, 5, '#a8743a');
    // Edge dark
    px(tx, 2, 9, 12, 1, '#5a3a1a');
    px(tx, 2, 3, 1, 7, '#5a3a1a');
    px(tx, 13, 3, 1, 7, '#5a3a1a');
    // Text lines suggestion
    px(tx, 4, 5, 8, 1, '#3a2210');
    px(tx, 4, 7, 6, 1, '#3a2210');
    // Nails
    px(tx, 3, 4, 1, 1, '#dcdcdc');
    px(tx, 12, 4, 1, 1, '#dcdcdc');
  }

  // Door — front step (just a stone slab on grass; building canvas already has the door visual)
  function tileDoor(tx) {
    tileGrass(tx, 0);
    // Stone welcome mat
    px(tx, 3, 6, 10, 6, '#a8a8a8');
    px(tx, 3, 6, 10, 1, '#888888');
    px(tx, 3, 11, 10, 1, '#686868');
    px(tx, 3, 6, 1, 6, '#888888');
    px(tx, 12, 6, 1, 6, '#686868');
    // tiny crack
    px(tx, 7, 8, 2, 1, '#686868');
  }

  // White picket fence
  function tileFence(tx) {
    tileGrass(tx, 0);
    // Horizontal rail
    px(tx, 0, 8, 16, 2, '#f8f8f8');
    px(tx, 0, 10, 16, 1, '#a8a8a8');
    // Posts with pointed tops
    for (const x of [1, 6, 11]) {
      px(tx, x, 4, 2, 10, '#f8f8f8');
      px(tx, x, 4, 1, 10, '#a8a8a8');
      px(tx, x, 3, 2, 1, '#f8f8f8');
    }
  }

  // Pre-render tile cache
  const TILES = {
    grass:   [makeTile(t => tileGrass(t, 0)), makeTile(t => tileGrass(t, 1))],
    path:    makeTile(tilePath),
    sand:    makeTile(tileSand),
    water:   [makeTile(t => tileWater(t, 0)), makeTile(t => tileWater(t, 1)), makeTile(t => tileWater(t, 2))],
    tree:    makeTile(tileTree),
    bush:    makeTile(tileBush),
    flower:  [makeTile(t => tileFlower(t, 0)), makeTile(t => tileFlower(t, 1))],
    sign:    makeTile(tileSign),
    door:    makeTile(tileDoor),
    fence:   makeTile(tileFence),
  };

  // ════════════════════════════════════════════
  // Building rendering — each building has a unique silhouette and details
  // ════════════════════════════════════════════
  // Per-building style overrides keyed by name
  const BUILDING_STYLES = {
    CV:  { roof:'gabled-tall',  chimney:true,  smoke:true,  windows:'tall-2',     porch:false, antenna:false, awning:false, bannerColor:'#8b3a3a' },
    RL:  { roof:'flat-modern',  chimney:false, smoke:false, windows:'wide-strip', porch:false, antenna:true,  awning:'#1f6cb0', bannerColor:'#1f6cb0' },
    HA:  { roof:'gabled-low',   chimney:false, smoke:false, windows:'round-2',    porch:true,  antenna:false, awning:false, bannerColor:'#3a7a3a' },
    R6:  { roof:'mansard',      chimney:true,  smoke:false, windows:'square-3',   porch:false, antenna:false, awning:false, bannerColor:'#c87020' },
    COD: { roof:'pagoda',       chimney:false, smoke:false, windows:'tall-2',     porch:false, antenna:true,  awning:false, bannerColor:'#7a2020' },
  };

  function makeBuilding(b) {
    const style = BUILDING_STYLES[b.name] || BUILDING_STYLES.CV;
    const bc = document.createElement('canvas');
    bc.width = 96; bc.height = 96;
    const bx = bc.getContext('2d');
    bx.imageSmoothingEnabled = false;

    // === Walls ===
    bx.fillStyle = b.wallColor;
    bx.fillRect(0, 32, 96, 64);
    bx.fillStyle = '#806040';
    bx.fillRect(0, 95, 96, 1);
    bx.fillRect(0, 32, 1, 64);
    bx.fillRect(95, 32, 1, 64);
    // Wall texture — bricks for R6, planks for HA, plain for others
    if (b.name === 'R6') {
      bx.fillStyle = 'rgba(80,40,20,0.18)';
      for (let y = 36; y < 92; y += 6) {
        const off = ((y / 6) | 0) % 2 === 0 ? 0 : 6;
        for (let x = 2 + off; x < 94; x += 12) bx.fillRect(x, y, 10, 1);
        bx.fillRect(0, y, 96, 1);
      }
    } else if (b.name === 'HA') {
      bx.fillStyle = 'rgba(0,0,0,0.10)';
      for (let y = 38; y < 96; y += 5) bx.fillRect(2, y, 92, 1);
    } else {
      bx.fillStyle = 'rgba(0,0,0,0.06)';
      for (let y = 38; y < 96; y += 6) bx.fillRect(2, y, 92, 1);
    }

    // === Windows (varies by style) ===
    const drawTallWindow = (wx, wy) => {
      bx.fillStyle = '#3a4a6a'; bx.fillRect(wx, wy, 14, 22);
      bx.fillStyle = '#a8d0f0'; bx.fillRect(wx+2, wy+2, 10, 18);
      bx.fillStyle = '#80b0d8';
      bx.fillRect(wx+2, wy+10, 10, 1);
      bx.fillRect(wx+6, wy+2, 1, 18);
      bx.fillStyle = '#806040'; bx.fillRect(wx-1, wy+22, 16, 2);
    };
    const drawSquareWindow = (wx, wy) => {
      bx.fillStyle = '#3a4a6a'; bx.fillRect(wx, wy, 14, 14);
      bx.fillStyle = '#a8d0f0'; bx.fillRect(wx+2, wy+2, 10, 10);
      bx.fillStyle = '#80b0d8';
      bx.fillRect(wx+2, wy+7, 10, 1);
      bx.fillRect(wx+6, wy+2, 1, 10);
      bx.fillStyle = '#806040'; bx.fillRect(wx-1, wy+14, 16, 2);
    };
    const drawRoundWindow = (wx, wy) => {
      bx.fillStyle = '#3a4a6a'; bx.fillRect(wx+1, wy, 12, 14); bx.fillRect(wx, wy+1, 14, 12);
      bx.fillStyle = '#a8d0f0'; bx.fillRect(wx+3, wy+2, 8, 10); bx.fillRect(wx+2, wy+3, 10, 8);
      bx.fillStyle = '#80b0d8'; bx.fillRect(wx+3, wy+7, 8, 1);
      bx.fillStyle = '#806040'; bx.fillRect(wx-1, wy+14, 16, 2);
    };
    const drawStrip = (wx, wy, w) => {
      bx.fillStyle = '#3a4a6a'; bx.fillRect(wx, wy, w, 12);
      bx.fillStyle = '#a8d0f0'; bx.fillRect(wx+2, wy+2, w-4, 8);
      bx.fillStyle = '#80b0d8';
      for (let i = wx + 8; i < wx + w - 4; i += 8) bx.fillRect(i, wy+2, 1, 8);
      bx.fillStyle = '#806040'; bx.fillRect(wx-1, wy+12, w+2, 2);
    };
    if (style.windows === 'tall-2') {
      drawTallWindow(10, 42); drawTallWindow(72, 42);
    } else if (style.windows === 'square-3') {
      drawSquareWindow(6, 50); drawSquareWindow(72, 50);
      drawSquareWindow(6, 70); drawSquareWindow(72, 70);
    } else if (style.windows === 'round-2') {
      drawRoundWindow(10, 48); drawRoundWindow(72, 48);
    } else if (style.windows === 'wide-strip') {
      drawStrip(8, 46, 80);
      drawStrip(8, 64, 32);
      drawStrip(56, 64, 32);
    }

    // === Door ===
    bx.fillStyle = '#3a2210'; bx.fillRect(40, 70, 16, 26);
    bx.fillStyle = '#5a3a1a'; bx.fillRect(41, 71, 14, 24);
    bx.fillStyle = '#8b5a2a';
    bx.fillRect(43, 73, 4, 8); bx.fillRect(49, 73, 4, 8);
    bx.fillRect(43, 84, 4, 8); bx.fillRect(49, 84, 4, 8);
    bx.fillStyle = '#f8d030'; bx.fillRect(51, 80, 2, 2);

    // === Awning over door (RL only) ===
    if (style.awning) {
      bx.fillStyle = style.awning;
      bx.fillRect(36, 66, 24, 4);
      bx.fillStyle = shade(style.awning, -28);
      bx.fillRect(36, 70, 24, 1);
      // stripes
      bx.fillStyle = '#f8f8f8';
      for (let x = 38; x < 60; x += 6) bx.fillRect(x, 66, 3, 4);
    }

    // === Porch (HA only) — wooden steps + railing posts ===
    if (style.porch) {
      bx.fillStyle = '#5a3a1a'; bx.fillRect(34, 92, 28, 4);
      bx.fillStyle = '#8b5a2a'; bx.fillRect(34, 92, 28, 1);
      // posts
      bx.fillStyle = '#f8f8f8';
      bx.fillRect(34, 80, 2, 12);
      bx.fillRect(60, 80, 2, 12);
      // beam
      bx.fillRect(32, 78, 32, 2);
      // shadow under porch
      bx.fillStyle = 'rgba(0,0,0,0.18)';
      bx.fillRect(34, 95, 28, 1);
    }

    // === Roof variants ===
    drawRoof(bx, b, style);

    // === Chimney (CV, R6) — drawn on top of roof ===
    if (style.chimney) {
      const chimX = b.name === 'CV' ? 14 : 70;
      const chimY = b.name === 'CV' ? 4  : 6;
      bx.fillStyle = '#8a4a2a';
      bx.fillRect(chimX, chimY, 8, 14);
      bx.fillStyle = '#5a2e18';
      bx.fillRect(chimX, chimY, 8, 1);
      bx.fillRect(chimX, chimY + 13, 8, 1);
      bx.fillRect(chimX, chimY, 1, 14);
      bx.fillRect(chimX + 7, chimY, 1, 14);
      // brick texture
      bx.fillStyle = 'rgba(0,0,0,0.25)';
      bx.fillRect(chimX + 1, chimY + 4, 6, 1);
      bx.fillRect(chimX + 1, chimY + 9, 6, 1);
      // cap
      bx.fillStyle = '#3a2010';
      bx.fillRect(chimX - 1, chimY - 2, 10, 2);
    }

    // === Antenna (RL, COD) ===
    if (style.antenna) {
      const ax = b.name === 'RL' ? 78 : 48;
      bx.fillStyle = '#202020';
      bx.fillRect(ax, 2, 1, 14);       // pole
      bx.fillRect(ax - 4, 4, 9, 1);    // crossbar 1
      bx.fillRect(ax - 3, 8, 7, 1);    // crossbar 2
      bx.fillStyle = '#e84020';
      bx.fillRect(ax, 1, 1, 1);        // red tip
    }

    return bc;
  }

  function drawRoof(bx, b, style) {
    const roof = b.roofColor;
    const dark = shade(roof, -32);
    const mid  = shade(roof, -18);

    if (style.roof === 'gabled-tall') {
      // Steep stepped gable
      bx.fillStyle = roof;
      bx.fillRect(-4, 28, 104, 6);
      bx.fillRect(-2, 22, 100, 6);
      bx.fillRect(2,  16, 92, 6);
      bx.fillRect(8,  10, 80, 6);
      bx.fillRect(16,  4, 64, 6);
      bx.fillStyle = dark;
      bx.fillRect(16, 2, 64, 2);
      bx.fillStyle = mid;
      for (const y of [12, 18, 24, 30]) for (let x = 0; x < 96; x += 6) bx.fillRect(x, y, 3, 1);
      // gable end shadow
      bx.fillStyle = 'rgba(0,0,0,0.18)';
      bx.fillRect(-4, 33, 104, 1);
    } else if (style.roof === 'gabled-low') {
      bx.fillStyle = roof;
      bx.fillRect(-6, 28, 108, 6);
      bx.fillRect(-2, 22, 100, 6);
      bx.fillRect(6,  16, 84, 6);
      bx.fillStyle = dark;
      bx.fillRect(6, 14, 84, 2);
      bx.fillStyle = mid;
      for (const y of [18, 24, 30]) for (let x = 0; x < 96; x += 6) bx.fillRect(x, y, 3, 1);
      // dormer window in middle of roof
      bx.fillStyle = '#3a4a6a';
      bx.fillRect(40, 18, 16, 10);
      bx.fillStyle = '#a8d0f0';
      bx.fillRect(42, 20, 12, 6);
      bx.fillStyle = roof;
      bx.fillRect(38, 14, 20, 4);
      bx.fillStyle = dark;
      bx.fillRect(38, 13, 20, 1);
      bx.fillStyle = 'rgba(0,0,0,0.18)';
      bx.fillRect(-6, 33, 108, 1);
    } else if (style.roof === 'flat-modern') {
      // Flat roof with parapet — modern blocky building
      bx.fillStyle = roof;
      bx.fillRect(-2, 26, 100, 8);
      bx.fillStyle = dark;
      bx.fillRect(-2, 26, 100, 2);
      bx.fillRect(-2, 32, 100, 2);
      // parapet caps along top
      bx.fillStyle = mid;
      for (let x = 0; x < 96; x += 8) bx.fillRect(x, 24, 6, 2);
      // logo strip
      bx.fillStyle = '#f8f8f8';
      bx.fillRect(20, 28, 56, 3);
      bx.fillStyle = roof;
      bx.fillRect(24, 29, 4, 1); bx.fillRect(34, 29, 4, 1);
      bx.fillRect(44, 29, 4, 1); bx.fillRect(54, 29, 4, 1);
      bx.fillRect(64, 29, 4, 1);
    } else if (style.roof === 'mansard') {
      // Mansard — steep lower section + flat top
      bx.fillStyle = roof;
      bx.fillRect(-4, 26, 104, 8);
      bx.fillRect(-2, 18, 100, 8);
      bx.fillStyle = dark;
      bx.fillRect(-2, 16, 100, 2);
      bx.fillRect(2, 10, 92, 6);
      bx.fillStyle = mid;
      // tile pattern (scallops)
      for (let x = 2; x < 94; x += 6) {
        bx.fillRect(x, 22, 4, 1);
        bx.fillRect(x + 3, 28, 4, 1);
      }
      // dormer
      bx.fillStyle = '#3a4a6a';
      bx.fillRect(42, 20, 12, 8);
      bx.fillStyle = '#a8d0f0';
      bx.fillRect(44, 22, 8, 4);
      bx.fillStyle = 'rgba(0,0,0,0.18)';
      bx.fillRect(-4, 33, 104, 1);
    } else if (style.roof === 'pagoda') {
      // Layered pagoda-like roof with upturned eaves
      bx.fillStyle = roof;
      bx.fillRect(-6, 28, 108, 6);
      bx.fillRect(-3, 18, 102, 6);
      bx.fillRect(2,  10, 92, 4);
      bx.fillStyle = dark;
      bx.fillRect(-6, 26, 108, 2);
      bx.fillRect(-3, 16, 102, 2);
      bx.fillRect(2,   8, 92, 2);
      // upturned eaves (corners)
      bx.fillStyle = roof;
      bx.fillRect(-8, 30, 4, 4);
      bx.fillRect(100, 30, 4, 4);
      bx.fillRect(-5, 20, 4, 4);
      bx.fillRect(97, 20, 4, 4);
      // gold finial
      bx.fillStyle = '#f8d030';
      bx.fillRect(47, 4, 2, 6);
      bx.fillRect(46, 6, 4, 1);
      bx.fillStyle = 'rgba(0,0,0,0.18)';
      bx.fillRect(-6, 33, 108, 1);
    }
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const clamp = v => Math.min(255, Math.max(0, v));
    const r = clamp((n >> 16) + amt);
    const g = clamp(((n >> 8) & 0xff) + amt);
    const b = clamp((n & 0xff) + amt);
    return `rgb(${r},${g},${b})`;
  }

  const BUILDING_CANVASES = BUILDINGS.map(b => ({ b, canvas: makeBuilding(b) }));

  // ════════════════════════════════════════════
  // Background Pokémon — pre-rendered chibi sprites
  // ════════════════════════════════════════════
  function makePokemonCanvas(w, h, drawFn) {
    const pc = document.createElement('canvas');
    pc.width = w; pc.height = h;
    const px2 = pc.getContext('2d');
    px2.imageSmoothingEnabled = false;
    drawFn(px2);
    return pc;
  }
  function pset(g, x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }

  // Pixel-art helper with outline support
  function pxOutline(g, x, y, w, h, fill, outline) {
    g.fillStyle = outline;
    g.fillRect(x - 1, y - 1, w + 2, h + 2);
    g.fillStyle = fill;
    g.fillRect(x, y, w, h);
  }

  // ──────────────────────────────────────────
  // MEWTWO — Gen-1 style chibi (32×40)
  // Big head, small body, curled tail, lavender
  // ──────────────────────────────────────────
  const MEWTWO_CANVAS = makePokemonCanvas(32, 40, (g) => {
    const OUT  = '#3a2a4a';
    const BODY = '#c0b0d8';
    const SHAD = '#9080b0';
    const LITE = '#e8dcf0';
    const EYE  = '#5020a0';
    // Head (big, oval)
    // outline pass
    g.fillStyle = OUT;
    g.fillRect(8, 2, 16, 1);
    g.fillRect(6, 3, 20, 1);
    g.fillRect(5, 4, 22, 1);
    g.fillRect(4, 5, 24, 1);
    g.fillRect(4, 6, 24, 11);
    g.fillRect(5, 17, 22, 1);
    g.fillRect(6, 18, 20, 1);
    g.fillRect(8, 19, 16, 1);
    // fill
    g.fillStyle = BODY;
    g.fillRect(8, 3, 16, 1);
    g.fillRect(6, 4, 20, 1);
    g.fillRect(5, 5, 22, 12);
    g.fillRect(6, 17, 20, 1);
    g.fillRect(8, 18, 16, 1);
    // shading bottom of head
    g.fillStyle = SHAD;
    g.fillRect(7, 14, 18, 3);
    // light highlight top
    g.fillStyle = LITE;
    g.fillRect(10, 6, 12, 2);
    // Head-cone (back)
    g.fillStyle = OUT;
    g.fillRect(13, 0, 7, 3);
    g.fillStyle = BODY;
    g.fillRect(14, 1, 5, 2);
    // Eyes
    g.fillStyle = OUT;
    g.fillRect(10, 10, 4, 3);
    g.fillRect(18, 10, 4, 3);
    g.fillStyle = EYE;
    g.fillRect(11, 11, 2, 1);
    g.fillRect(19, 11, 2, 1);
    // Tube neck (curls back)
    g.fillStyle = OUT;
    g.fillRect(20, 18, 6, 6);
    g.fillRect(22, 16, 5, 4);
    g.fillStyle = SHAD;
    g.fillRect(21, 18, 4, 5);
    // Body (small)
    g.fillStyle = OUT;
    g.fillRect(10, 19, 12, 1);
    g.fillRect(9, 20, 14, 11);
    g.fillRect(10, 31, 12, 1);
    g.fillStyle = BODY;
    g.fillRect(10, 20, 12, 11);
    g.fillStyle = LITE;
    g.fillRect(13, 22, 6, 6);
    // Arms
    g.fillStyle = OUT;
    g.fillRect(6, 22, 4, 4);
    g.fillRect(22, 22, 4, 4);
    g.fillStyle = BODY;
    g.fillRect(7, 22, 2, 3);
    g.fillRect(23, 22, 2, 3);
    // Legs (short)
    g.fillStyle = OUT;
    g.fillRect(10, 32, 4, 4);
    g.fillRect(18, 32, 4, 4);
    g.fillStyle = BODY;
    g.fillRect(11, 32, 2, 3);
    g.fillRect(19, 32, 2, 3);
    // Feet
    g.fillStyle = OUT;
    g.fillRect(8, 36, 8, 2);
    g.fillRect(16, 36, 8, 2);
    // Tail curling up to right
    g.fillStyle = OUT;
    g.fillRect(24, 26, 5, 1);
    g.fillRect(27, 22, 1, 5);
    g.fillRect(26, 21, 2, 1);
    g.fillStyle = SHAD;
    g.fillRect(25, 26, 2, 1);
  });

  // ──────────────────────────────────────────
  // TYRANITAR — Gen-1 style chibi (40×40)
  // Beefy green kaiju, blue belly diamond
  // ──────────────────────────────────────────
  const TYRANITAR_CANVAS = makePokemonCanvas(40, 40, (g) => {
    const OUT  = '#1a2a14';
    const BODY = '#6a9c4a';
    const SHAD = '#3e6a2c';
    const BELLY= '#3a78c8';
    const SPIKE= '#c8d090';
    const EYE  = '#e84020';
    // Body (rounded rect)
    g.fillStyle = OUT;
    g.fillRect(8, 4, 24, 1);
    g.fillRect(6, 5, 28, 1);
    g.fillRect(5, 6, 30, 26);
    g.fillRect(6, 32, 28, 1);
    g.fillRect(8, 33, 24, 1);
    g.fillStyle = BODY;
    g.fillRect(8, 5, 24, 1);
    g.fillRect(6, 6, 28, 26);
    g.fillRect(8, 32, 24, 1);
    // Belly diamond
    g.fillStyle = OUT;
    g.fillRect(14, 14, 12, 14);
    g.fillStyle = BELLY;
    g.fillRect(15, 15, 10, 12);
    g.fillStyle = '#80b0e8';
    g.fillRect(16, 16, 4, 4);
    // belly plate lines
    g.fillStyle = OUT;
    g.fillRect(15, 19, 10, 1);
    g.fillRect(15, 23, 10, 1);
    // Eyes
    g.fillStyle = OUT;
    g.fillRect(10, 9, 4, 3);
    g.fillRect(26, 9, 4, 3);
    g.fillStyle = EYE;
    g.fillRect(11, 10, 2, 1);
    g.fillRect(27, 10, 2, 1);
    // Mouth
    g.fillStyle = OUT;
    g.fillRect(15, 12, 10, 2);
    g.fillStyle = '#ffffff';
    g.fillRect(17, 13, 2, 1);
    g.fillRect(21, 13, 2, 1);
    // Spikes on back
    g.fillStyle = OUT;
    g.fillRect(11, 1, 3, 4); g.fillRect(18, 0, 3, 5); g.fillRect(25, 1, 3, 4);
    g.fillStyle = SPIKE;
    g.fillRect(12, 2, 1, 2); g.fillRect(19, 1, 1, 3); g.fillRect(26, 2, 1, 2);
    // Side spikes
    g.fillStyle = OUT;
    g.fillRect(2, 14, 4, 3); g.fillRect(34, 14, 4, 3);
    g.fillStyle = SPIKE;
    g.fillRect(3, 15, 2, 1); g.fillRect(35, 15, 2, 1);
    // Arms (small)
    g.fillStyle = OUT;
    g.fillRect(3, 20, 4, 5); g.fillRect(33, 20, 4, 5);
    g.fillStyle = BODY;
    g.fillRect(4, 21, 2, 3); g.fillRect(34, 21, 2, 3);
    // Tail
    g.fillStyle = OUT;
    g.fillRect(28, 30, 9, 4);
    g.fillStyle = BODY;
    g.fillRect(29, 31, 8, 2);
    // Feet
    g.fillStyle = OUT;
    g.fillRect(8, 34, 9, 4); g.fillRect(23, 34, 9, 4);
    g.fillStyle = SHAD;
    g.fillRect(9, 35, 7, 2); g.fillRect(24, 35, 7, 2);
    // claws
    g.fillStyle = SPIKE;
    g.fillRect(9, 37, 1, 1); g.fillRect(12, 37, 1, 1); g.fillRect(15, 37, 1, 1);
    g.fillRect(24, 37, 1, 1); g.fillRect(27, 37, 1, 1); g.fillRect(30, 37, 1, 1);
  });

  // ──────────────────────────────────────────
  // SALAMENCE — Gen-1 style chibi (44×36)
  // Blue dragon, red wings spread
  // ──────────────────────────────────────────
  const SALAMENCE_CANVAS = makePokemonCanvas(44, 36, (g) => {
    const OUT  = '#0e1a3a';
    const BODY = '#4880d8';
    const SHAD = '#2a5ab0';
    const LITE = '#a0c0f0';
    const WING = '#d83020';
    const WINGD= '#8a1a10';
    const EYE  = '#f8d020';
    // Wings (behind body) — outlined diamond shapes
    g.fillStyle = OUT;
    // left wing
    g.fillRect(2, 4, 16, 1);
    g.fillRect(1, 5, 18, 14);
    g.fillRect(2, 19, 16, 1);
    // right wing
    g.fillRect(26, 4, 16, 1);
    g.fillRect(25, 5, 18, 14);
    g.fillRect(26, 19, 16, 1);
    g.fillStyle = WING;
    g.fillRect(2, 5, 16, 14);
    g.fillRect(26, 5, 16, 14);
    g.fillStyle = WINGD;
    g.fillRect(2, 13, 16, 1);
    g.fillRect(26, 13, 16, 1);
    g.fillRect(9, 5, 1, 14);
    g.fillRect(33, 5, 1, 14);
    g.fillStyle = '#f06050';
    g.fillRect(4, 7, 2, 4);
    g.fillRect(28, 7, 2, 4);
    // Body
    g.fillStyle = OUT;
    g.fillRect(14, 12, 16, 1);
    g.fillRect(13, 13, 18, 12);
    g.fillRect(14, 25, 16, 1);
    g.fillStyle = BODY;
    g.fillRect(14, 13, 16, 12);
    g.fillStyle = LITE;
    g.fillRect(17, 17, 10, 5);
    // Head (right side, large)
    g.fillStyle = OUT;
    g.fillRect(28, 10, 12, 1);
    g.fillRect(27, 11, 14, 12);
    g.fillRect(28, 23, 12, 1);
    g.fillStyle = BODY;
    g.fillRect(28, 11, 13, 12);
    // Snout
    g.fillStyle = OUT;
    g.fillRect(38, 14, 4, 6);
    g.fillStyle = BODY;
    g.fillRect(38, 15, 3, 4);
    g.fillStyle = OUT;
    g.fillRect(38, 17, 3, 1);
    // Horns
    g.fillStyle = OUT;
    g.fillRect(30, 7, 2, 4); g.fillRect(35, 7, 2, 4);
    g.fillStyle = SHAD;
    g.fillRect(30, 8, 1, 3); g.fillRect(35, 8, 1, 3);
    // Eye
    g.fillStyle = OUT;
    g.fillRect(33, 14, 4, 3);
    g.fillStyle = EYE;
    g.fillRect(34, 15, 2, 1);
    // Legs
    g.fillStyle = OUT;
    g.fillRect(15, 26, 5, 6); g.fillRect(24, 26, 5, 6);
    g.fillStyle = BODY;
    g.fillRect(16, 26, 3, 4); g.fillRect(25, 26, 3, 4);
    // Feet/claws
    g.fillStyle = OUT;
    g.fillRect(13, 30, 9, 3); g.fillRect(22, 30, 9, 3);
    // Tail (left, fin)
    g.fillStyle = OUT;
    g.fillRect(8, 22, 6, 3);
    g.fillRect(4, 24, 6, 4);
    g.fillStyle = BODY;
    g.fillRect(9, 23, 4, 1);
    g.fillRect(5, 25, 4, 2);
  });

  // Place Pokémon at fixed pixel coords (in world coords)
  const POKEMON_DECOR = [
    { canvas: MEWTWO_CANVAS,    col: 14, row: 4,  w: 32, h: 40 },  // top-mid grass
    { canvas: TYRANITAR_CANVAS, col: 22, row: 23, w: 40, h: 40 },  // bottom-mid grass
    { canvas: SALAMENCE_CANVAS, col: 33, row: 11, w: 44, h: 36 },  // right side
  ];

  // ════════════════════════════════════════════
  // Player + camera state
  // ════════════════════════════════════════════
  let playerCol = 19, playerRow = 14;
  let pixelX = playerCol * TS;
  let pixelY = playerRow * TS;
  let facingLeft = false, walkFrame = 0;
  let isAnimating = false, moveReady = false, keyDownAt = 0;
  let camX = 0, camY = 0;

  // Dialog state
  let dialogOpen = false;
  let dialogTitle = '', dialogBody = '';

  function updateCamera() {
    const targetX = pixelX + TS / 2 - VIEW_W / 2;
    const targetY = pixelY + TS / 2 - VIEW_H / 2;
    const maxX = COLS * TS - VIEW_W;
    const maxY = ROWS * TS - VIEW_H;
    camX = Math.max(0, Math.min(maxX, targetX));
    camY = Math.max(0, Math.min(maxY, targetY));
  }

  // ════════════════════════════════════════════
  // Input
  // ════════════════════════════════════════════
  const keysHeld = {};
  document.addEventListener('keydown', e => {
    // Dialog handling
    if (dialogOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        closeDialog();
      }
      return;
    }
    if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) {
      e.preventDefault();
      if (!keysHeld[e.key]) {
        keysHeld[e.key] = true;
        moveReady = false;
        keyDownAt = performance.now();
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      // Try to interact with sign in front
      tryInteract();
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

  // ════════════════════════════════════════════
  // Dialog box
  // ════════════════════════════════════════════
  function openDialog(title, body) {
    dialogOpen = true;
    dialogTitle = title;
    dialogBody = body;
  }
  function closeDialog() {
    dialogOpen = false;
    dialogTitle = '';
    dialogBody = '';
  }

  function tryInteract() {
    // Look at all 4 cardinal neighbors for a sign tile
    const neighbors = [
      [playerRow - 1, playerCol],
      [playerRow + 1, playerCol],
      [playerRow,     playerCol - 1],
      [playerRow,     playerCol + 1],
    ];
    for (const [r, c] of neighbors) {
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
      const t = MAP[r][c];
      if (SIGN_SET.has(t)) {
        const txt = SIGN_TEXT[t];
        openDialog(txt.title, txt.body);
        return;
      }
    }
  }

  // ════════════════════════════════════════════
  // Movement
  // ════════════════════════════════════════════
  function tryMove(now) {
    if (isAnimating || dialogOpen) return;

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
    if (tc < 0 || tc >= COLS || tr < 0 || tr >= ROWS) return;

    const tile = MAP[tr][tc];
    if (DOOR_SET.has(tile)) {
      enterBuilding(tile);
      return;
    }
    // Signs are not walkable, but show prompt? Just block.
    if (SIGN_SET.has(tile)) {
      // Auto-show dialog when bumping
      const txt = SIGN_TEXT[tile];
      openDialog(txt.title, txt.body);
      return;
    }
    if (!WALKABLE.has(tile)) return;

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
      if (t < 1) requestAnimationFrame(step);
      else { pixelX = toX; pixelY = toY; isAnimating = false; }
    }
    requestAnimationFrame(step);
  }

  function enterBuilding(doorConst) {
    if (window.navigateTo) navigateTo(DOOR_URLS[doorConst]);
    else window.location.href = DOOR_URLS[doorConst];
  }

  // ════════════════════════════════════════════
  // Drawing
  // ════════════════════════════════════════════
  function drawTileAt(tile, sx, sy, frame) {
    if (tile === GRASS) {
      ctx.drawImage(TILES.grass[0], sx, sy, TS, TS);
    } else if (tile === PATH) {
      ctx.drawImage(TILES.path, sx, sy, TS, TS);
    } else if (tile === SAND) {
      ctx.drawImage(TILES.sand, sx, sy, TS, TS);
    } else if (tile === WATER) {
      ctx.drawImage(TILES.water[frame.water], sx, sy, TS, TS);
    } else if (tile === TREE) {
      ctx.drawImage(TILES.grass[0], sx, sy, TS, TS);
      ctx.drawImage(TILES.tree, sx, sy, TS, TS);
    } else if (tile === BUSH) {
      ctx.drawImage(TILES.bush, sx, sy, TS, TS);
    } else if (tile === FLOWER) {
      ctx.drawImage(TILES.flower[frame.flower], sx, sy, TS, TS);
    } else if (SIGN_SET.has(tile)) {
      ctx.drawImage(TILES.sign, sx, sy, TS, TS);
    } else if (DOOR_SET.has(tile)) {
      ctx.drawImage(TILES.door, sx, sy, TS, TS);
    } else if (tile === FENCE) {
      ctx.drawImage(TILES.fence, sx, sy, TS, TS);
    } else if (tile === BUILDING_BLOCK) {
      // Drawn as part of building canvas; just put grass underneath
      ctx.drawImage(TILES.grass[0], sx, sy, TS, TS);
    }
  }

  function drawShadow(sx, sy) {
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(sx + TS / 2, sy + TS - 2, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawSprite(sx, sy, frameIdx, fl) {
    const frame = FRAMES[frameIdx];
    const spriteW = 16 * SCALE;
    const spriteH = 18 * SCALE;
    const dx = Math.round(sx + (TS - spriteW) / 2);
    const dy = Math.round(sy + TS - spriteH + 8);

    ctx.save();
    if (fl) {
      ctx.translate(dx + spriteW, 0);
      ctx.scale(-1, 1);
      ctx.translate(-dx, 0);
    }
    for (let i = 0; i < frame.length; i++) {
      const color = frame[i];
      if ((color & 0xFF) === 0) continue;
      const fc = i % 16;
      const fr = Math.floor(i / 16);
      ctx.fillStyle = `rgb(${(color >>> 24) & 0xFF},${(color >>> 16) & 0xFF},${(color >>> 8) & 0xFF})`;
      ctx.fillRect(dx + fc * SCALE, dy + fr * SCALE, SCALE, SCALE);
    }
    ctx.restore();
  }

  function drawDialog() {
    if (!dialogOpen) return;
    const padX = 24;
    const boxH = 130;
    const boxY = VIEW_H - boxH - 16;
    // Outer dark frame
    ctx.fillStyle = '#000000';
    ctx.fillRect(padX - 4, boxY - 4, VIEW_W - (padX - 4) * 2, boxH + 8);
    // Inner box
    ctx.fillStyle = '#f8f8f8';
    ctx.fillRect(padX, boxY, VIEW_W - padX * 2, boxH);
    // Border accent
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(padX + 4, boxY + 4, VIEW_W - (padX + 4) * 2, boxH - 8);
    ctx.fillStyle = '#f8f8f8';
    ctx.fillRect(padX + 6, boxY + 6, VIEW_W - (padX + 6) * 2, boxH - 12);
    // Title
    ctx.fillStyle = '#202020';
    ctx.font = '14px "Press Start 2P", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('— ' + dialogTitle + ' —', padX + 18, boxY + 18);
    // Body (multi-line)
    ctx.fillStyle = '#3a3a3a';
    ctx.font = '10px "Press Start 2P", monospace';
    const lines = dialogBody.split('\n');
    lines.forEach((line, i) => {
      ctx.fillText(line, padX + 18, boxY + 50 + i * 16);
    });
    // Press-enter prompt
    ctx.fillStyle = '#888888';
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('▼ ENTER', VIEW_W - padX - 20, boxY + boxH - 18);
  }

  function drawFrame(ts) {
    // Animation frames (slow)
    const waterFrame = Math.floor(ts / 280) % 3;
    const flowerFrame = Math.floor(ts / 480) % 2;
    const animFrame = { water: waterFrame, flower: flowerFrame };

    updateCamera();

    // Sky / out-of-bounds bg
    ctx.fillStyle = '#1a2e0a';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    // Draw visible tiles only
    const startCol = Math.max(0, Math.floor(camX / TS));
    const endCol   = Math.min(COLS, Math.ceil((camX + VIEW_W) / TS));
    const startRow = Math.max(0, Math.floor(camY / TS));
    const endRow   = Math.min(ROWS, Math.ceil((camY + VIEW_H) / TS));

    // Pass 1: ground tiles (everything except trees & buildings)
    for (let r = startRow; r < endRow; r++) {
      for (let c = startCol; c < endCol; c++) {
        const tile = MAP[r][c];
        const sx = c * TS - camX;
        const sy = r * TS - camY;
        if (tile === TREE) {
          // draw grass underneath now; tree top later
          ctx.drawImage(TILES.grass[0], sx, sy, TS, TS);
        } else if (tile === BUILDING_BLOCK) {
          ctx.drawImage(TILES.grass[0], sx, sy, TS, TS);
        } else {
          drawTileAt(tile, sx, sy, animFrame);
        }
      }
    }

    // Pass 2: buildings (drawn as 96×96 sprites; roof overhangs upward)
    BUILDING_CANVASES.forEach(({ b, canvas: bc }) => {
      const bsx = b.col * TS - camX;
      const bsy = (b.row - 1) * TS - camY;  // roof overhangs 1 tile up
      // Skip if fully outside viewport
      if (bsx + 96 < 0 || bsx > VIEW_W || bsy + 96 < 0 || bsy > VIEW_H) return;
      ctx.drawImage(bc, bsx, bsy);
      // Animated smoke from chimney (CV building)
      const style = BUILDING_STYLES[b.name];
      if (style && style.smoke) {
        const chimX = bsx + 18; // matches chimney top center for CV
        const chimY = bsy + 2;
        for (let i = 0; i < 4; i++) {
          const t = (ts / 90 + i * 24) % 96;
          const py = chimY - t;
          const sway = Math.sin((ts / 320) + i * 1.2) * 4;
          const px = chimX + sway;
          const r = 3 + i * 0.8 + (t / 18);
          const alpha = Math.max(0, 0.55 - t / 130);
          ctx.fillStyle = `rgba(220,220,220,${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(180,180,180,${(alpha * 0.6).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px - 1, py - 1, r * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    // Pass 3: trees (drawn last so they overlap above sprite naturally if same row)
    for (let r = startRow; r < endRow; r++) {
      for (let c = startCol; c < endCol; c++) {
        if (MAP[r][c] === TREE) {
          const sx = c * TS - camX;
          const sy = r * TS - camY;
          ctx.drawImage(TILES.tree, sx, sy, TS, TS);
        }
      }
    }

    // Pass 3.5: background pokémon decorations
    POKEMON_DECOR.forEach(p => {
      const psx = p.col * TS - camX;
      const psy = p.row * TS - camY - (p.h - TS); // anchor by feet at (col,row)
      if (psx + p.w < 0 || psx > VIEW_W || psy + p.h < 0 || psy > VIEW_H) return;
      // soft shadow ellipse on the ground
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.beginPath();
      ctx.ellipse(psx + p.w / 2, psy + p.h - 2, p.w * 0.35, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(p.canvas, Math.round(psx), Math.round(psy));
    });

    // Player
    const psx = pixelX - camX;
    const psy = pixelY - camY;
    drawShadow(psx, psy);
    drawSprite(psx, psy, walkFrame, facingLeft);

    // Dialog on top
    drawDialog();
  }

  function gameLoop(timestamp) {
    tryMove(timestamp);
    drawFrame(timestamp);
    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
})();
