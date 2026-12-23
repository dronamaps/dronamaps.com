// Browser entry: expose handlers used by inline onclick="" attributes, then attach widgets
// (icons, charts, 3D world, page motion) to the pre-rendered page.
import * as app from './app.js';
import { animateSections } from './motion.js';

Object.assign(window, app);
app.state.currentPage = document.body.dataset.page || 'home';

// The 3D world is a separate bundle, fetched after the page is readable. Data-saver keeps the still backdrop.
const root = document.getElementById('app');
if (navigator.connection?.saveData) root.querySelector('.world-root')?.classList.add('no-3d');
else import('./world/mount.js').then(({ mountWorld }) => {
  window.mountWorld = mountWorld;
  mountWorld(root);
}).catch((error) => {
  console.error('3D world unavailable:', error);
  root.querySelector('.world-root')?.classList.add('no-3d');
});

// Close the capabilities dropdown on an outside click. This re-renders the page, so it must run
// after the click has been delivered (on mousedown the clicked element would be replaced first).
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('capDropdownContainer');
  if (app.state.capDropdownOpen && dropdown && !dropdown.contains(e.target)) {
    app.state.capDropdownOpen = false;
    app.renderApp();
  }
});

// lucide and Chart.js load as deferred classic scripts, which run before this module.
app.hydrate(root);
animateSections(root);
