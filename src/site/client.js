// Browser entry: expose handlers used by inline onclick="" attributes, then attach widgets
// (icons, charts, 3D point cloud) to the pre-rendered page.
import './point-cloud.js';
import * as app from './app.js';

Object.assign(window, app);
app.state.currentPage = document.body.dataset.page || 'home';

// Close the capabilities dropdown on an outside click.
document.addEventListener('mousedown', (e) => {
  const dropdown = document.getElementById('capDropdownContainer');
  if (app.state.capDropdownOpen && dropdown && !dropdown.contains(e.target)) {
    app.state.capDropdownOpen = false;
    app.renderApp();
  }
});

// lucide and Chart.js load as deferred classic scripts, which run before this module.
app.hydrate(document.getElementById('app'));
