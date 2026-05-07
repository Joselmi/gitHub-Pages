(() => {
  const SESSION_KEY = 'jl_player_selected';
  const PIXELATE_STEPS = [1, 4, 8, 16, 24, 32];
  const STEP_INTERVAL = 220;

  function hasPhoto() {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = 'assets/photo.png';
    });
  }

  function drawPixelated(canvas, img, blockSize) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.imageSmoothingEnabled = false;

    if (blockSize <= 1) {
      ctx.drawImage(img, 0, 0, w, h);
      return;
    }

    const smallW = Math.max(1, Math.floor(w / blockSize));
    const smallH = Math.max(1, Math.floor(h / blockSize));

    const offscreen = document.createElement('canvas');
    offscreen.width = smallW;
    offscreen.height = smallH;
    const octx = offscreen.getContext('2d');
    octx.imageSmoothingEnabled = false;
    octx.drawImage(img, 0, 0, smallW, smallH);

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(offscreen, 0, 0, smallW, smallH, 0, 0, w, h);
  }

  function runPixelation(canvas, img, onDone) {
    let stepIndex = 0;
    function next() {
      const block = PIXELATE_STEPS[stepIndex];
      drawPixelated(canvas, img, block);
      stepIndex++;
      if (stepIndex < PIXELATE_STEPS.length) {
        setTimeout(next, STEP_INTERVAL);
      } else {
        setTimeout(onDone, STEP_INTERVAL);
      }
    }
    next();
  }

  function showSprite(canvas) {
    canvas.style.opacity = '0';
    canvas.style.transition = 'opacity 0.4s';

    const spriteImg = document.getElementById('sp-sprite-img');
    spriteImg.style.display = 'block';
    spriteImg.style.opacity = '0';
    spriteImg.style.transition = 'opacity 0.4s';

    setTimeout(() => {
      spriteImg.style.opacity = '1';
    }, 50);
  }

  function dismissOverlay() {
    const overlay = document.getElementById('select-player-overlay');
    overlay.style.transition = 'opacity 0.5s';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      sessionStorage.setItem(SESSION_KEY, '1');
    }, 500);
  }

  function fillStatBars() {
    document.querySelectorAll('#select-player-overlay .stat-track').forEach(track => {
      const fill = parseInt(track.dataset.fill || '0', 10);
      const total = 10;
      track.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const block = document.createElement('span');
        block.className = 'stat-block' + (i < fill ? ' filled' : '');
        track.appendChild(block);
      }
    });
  }

  async function init() {
    const overlay = document.getElementById('select-player-overlay');
    if (!overlay) return;
    fillStatBars();

    if (sessionStorage.getItem(SESSION_KEY)) {
      overlay.remove();
      return;
    }

    const canvas = document.getElementById('sp-canvas');
    const placeholder = document.getElementById('sp-placeholder');
    const selectBtn = document.getElementById('sp-select-btn');

    const photoExists = await hasPhoto();

    if (photoExists) {
      const img = new Image();
      img.src = 'assets/photo.png';
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        selectBtn.addEventListener('click', () => {
          selectBtn.disabled = true;
          selectBtn.textContent = '· LOADING ·';
          runPixelation(canvas, img, () => {
            showSprite(canvas);
            setTimeout(dismissOverlay, 800);
          });
        });
      };
    } else {
      canvas.style.display = 'none';
      placeholder.style.display = 'flex';

      selectBtn.addEventListener('click', () => {
        selectBtn.disabled = true;
        selectBtn.textContent = '· LOADING ·';
        setTimeout(dismissOverlay, 600);
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !selectBtn.disabled) {
        e.preventDefault();
        selectBtn.click();
      }
    }, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();