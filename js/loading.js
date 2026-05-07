const LOADING_DURATION = 1500;

function createLoadingScreen() {
  const div = document.createElement('div');
  div.id = 'loading-screen';
  div.innerHTML = `
    <div class="loading-inner">
      <span class="loading-sprite">👾</span>
      <div class="loading-text">NOW LOADING</div>
      <div class="loading-bar-track">
        <div class="loading-bar-fill"></div>
      </div>
      <div class="loading-sub">PLEASE WAIT...</div>
    </div>
  `;
  return div;
}

function navigateTo(url) {
  const screen = createLoadingScreen();
  document.body.appendChild(screen);

  setTimeout(() => {
    screen.classList.add('fade-out');
    setTimeout(() => { window.location.href = url; }, 200);
  }, LOADING_DURATION);
}

document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;

    e.preventDefault();
    navigateTo(href);
  });
});

window.navigateTo = navigateTo;
