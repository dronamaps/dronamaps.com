(() => {
  let pointData;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const roadX = (y) => 5.1 * Math.sin(y * 0.088) + 2.3 * Math.cos(y * 0.18);
  const roadHeight = (y) => 3.3 + 0.028 * y + 0.7 * Math.sin(y * 0.073);
  const riverY = (x) => 8.5 + 0.2 * x + 2.8 * Math.sin(x * 0.12);

  // An original mountain pass, sampled directly into a colored point cloud.
  function createLandscape() {
    const points = [];
    let seed = 17837;
    const random = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const peak = (x, y, cx, cy, dx, dy) =>
      Math.exp(-(((x - cx) / dx) ** 2 + ((y - cy) / dy) ** 2));
    const add = (x, y, z, r, g, b, opacity) => points.push(x, y, z - 7.5, r, g, b, opacity);

    for (let row = -49; row < 49; row += 0.33) {
      for (let column = -46; column < 46; column += 0.33) {
        const x = column + (random() - 0.5) * 0.39;
        const y = row + (random() - 0.5) * 0.39;
        const rim = Math.hypot(x / 47, y / 50) + 0.045 * Math.sin(x * 0.24 + y * 0.15);
        const edge = clamp((1.03 - rim) / 0.22, 0, 1);
        if (edge === 0 || random() > 0.2 + edge * 0.8) continue;

        const ridge = 20 * peak(x, y, -23, 8, 16, 25)
          + 11 * peak(x, y, -14, -25, 15, 16)
          + 21 * peak(x, y, 24, -10, 14, 21)
          + 14 * peak(x, y, 17, 29, 17, 15);
        const texture = Math.sin(x * 0.55 + y * 0.21) * Math.sin(y * 0.43 - x * 0.11);
        const strata = Math.sin(x * 0.33 - y * 0.1 + Math.sin(y * 0.19)) * 1.25;
        const roadDistance = Math.abs(x - roadX(y));
        const valley = clamp((roadDistance - 1.6) / 10, 0, 1);
        const channel = clamp((Math.abs(y - riverY(x)) - 1.1) / 5.2, 0, 1);
        const slope = roadHeight(y) - 0.2 + valley * (ridge + strata + texture * 1.5);
        const z = -0.4 + (slope + 0.4) * channel ** 0.72;
        const elevation = clamp(z / 22, 0, 1);
        const contour = (1 - Math.abs(Math.sin(z * 1.68))) ** 7;
        const shade = 0.72 + random() * 0.28 + texture * 0.15;
        const water = channel < 0.19;
        add(x, y, z, (0.15 + elevation * 0.28 + contour * 0.13) * shade,
          (0.41 + elevation * 0.39 + contour * 0.13 + (water ? 0.14 : 0)) * shade,
          (0.72 + elevation * 0.24 + contour * 0.1) * shade, edge * (0.46 + random() * 0.49));
      }
    }

    // Sample the deck, lane markings, and the piers where the road spans the river.
    for (let y = -47; y < 47; y += 0.16) {
      const opacity = clamp((47 - Math.abs(y)) / 7, 0, 1);
      for (let lane = -1.65; lane <= 1.7; lane += 0.15) {
        const shoulder = Math.abs(lane) > 1.49;
        const marking = Math.abs(lane) < 0.12 && (y + 47) % 3.2 < 1.8;
        const z = roadHeight(y) + 0.04 + (shoulder ? 0.23 : 0);
        if (shoulder || marking) {
          add(roadX(y) + lane, y, z, 1, 0.73, 0.39, opacity);
        } else {
          add(roadX(y) + lane, y, z, 0.47, 0.43, 0.38, opacity * 0.62);
        }
      }
    }
    for (const y of [5, 9, 13]) {
      for (const side of [-1, 1]) {
        for (let z = 0; z < roadHeight(y); z += 0.17) {
          for (let angle = 0; angle < Math.PI * 2; angle += 0.55) {
            add(roadX(y) + side * 0.85 + Math.cos(angle) * 0.25,
              y + Math.sin(angle) * 0.25, z, 0.49, 0.64, 0.76, 0.83);
          }
        }
      }
    }
    return new Float32Array(points);
  }

  const vertexSource = `
    attribute vec3 position;
    attribute vec4 color;
    uniform vec2 orbit;
    uniform vec2 scale;
    uniform vec2 center;
    uniform vec2 cursor;
    uniform float cursorStrength;
    uniform float sweep;
    uniform float dotSize;
    varying mediump vec4 tint;

    void main() {
      float yaw = orbit.x;
      float pitch = orbit.y;
      float x = position.x * cos(yaw) - position.y * sin(yaw);
      float y = position.x * sin(yaw) + position.y * cos(yaw);
      float height = y * sin(pitch) + position.z * cos(pitch);
      float depth = y * cos(pitch) - position.z * sin(pitch);
      float perspective = 1.0 + depth / 156.0;
      vec2 screen = vec2(x, height) * scale + center * perspective;
      gl_Position = vec4(screen, depth / 100.0, perspective);
      float hover = (1.0 - smoothstep(0.0, 12.0, length((screen / perspective - cursor) / scale))) * cursorStrength;
      float scan = (1.0 - smoothstep(0.3, 4.0, abs(position.y - sweep))) * 0.54;
      float glow = max(hover, scan);
      gl_PointSize = dotSize * (0.92 + glow * 0.5) / perspective;
      tint = vec4(mix(color.rgb, vec3(0.61, 0.91, 1.0), glow * 0.42), color.a * (0.91 + glow * 0.32));
    }
  `;

  const fragmentSource = `
    precision mediump float;
    varying mediump vec4 tint;

    void main() {
      float distanceFromCenter = length(gl_PointCoord - 0.5);
      if (distanceFromCenter > 0.5) discard;
      gl_FragColor = vec4(tint.rgb, tint.a * (1.0 - smoothstep(0.23, 0.50, distanceFromCenter)));
    }
  `;

  function createRenderer(gl, points) {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const message = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(message);
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    ['position', 'color'].forEach((name, index) => {
      const attribute = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(attribute);
      gl.vertexAttribPointer(attribute, index === 0 ? 3 : 4, gl.FLOAT, false, 28, index * 12);
    });

    const orbit = gl.getUniformLocation(program, 'orbit');
    const scale = gl.getUniformLocation(program, 'scale');
    const center = gl.getUniformLocation(program, 'center');
    const cursor = gl.getUniformLocation(program, 'cursor');
    const cursorStrength = gl.getUniformLocation(program, 'cursorStrength');
    const sweep = gl.getUniformLocation(program, 'sweep');
    const dotSize = gl.getUniformLocation(program, 'dotSize');
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    return {
      draw(yaw, pitch, width, height, pixelRatio, compact, pointer, scanLine) {
        const fit = compact ? Math.min(width / 46, height / 41) : Math.min(width / 71, height / 49);
        gl.viewport(0, 0, width, height);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(orbit, yaw, pitch);
        gl.uniform2f(scale, fit / width, fit / height);
        gl.uniform2f(center, compact ? 0.025 : 0.37, compact ? 0.02 : -0.04);
        gl.uniform2f(cursor, pointer.x, pointer.y);
        gl.uniform1f(cursorStrength, pointer.strength);
        gl.uniform1f(sweep, scanLine);
        gl.uniform1f(dotSize, (compact ? 1.68 : 2.1) * pixelRatio);
        gl.drawArrays(gl.POINTS, 0, points.length / 7);
      },
      dispose() {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      },
    };
  }

  let motionPaused = false;

  window.mountPointCloud = (viewer) => {
    if (!viewer) return;
    const canvas = viewer.querySelector('canvas');
    const status = viewer.querySelector('.cloud-status');
    const controls = viewer.querySelector('.cloud-controls');
    const motionButton = viewer.querySelector('[data-cloud-motion]');
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) {
      status.textContent = 'This browser could not start the 3D viewer.';
      status.hidden = false;
      return;
    }

    const lifetime = new AbortController();
    const options = { signal: lifetime.signal };
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 800px)');
    const initialYaw = -0.63;
    const initialPitch = 0.62;
    let yaw = initialYaw;
    let pitch = initialPitch;
    let targetYaw = yaw;
    let targetPitch = pitch;
    let frame = 0;
    let renderer;
    let touch;
    let onScreen = true;
    let sceneTime = 0;
    let previousFrameTime;
    const pointer = { x: 0, y: 0, strength: 0 };

    function requestDraw() {
      if (renderer && onScreen && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }

    function draw(time) {
      frame = 0;
      if (!renderer || !onScreen || document.hidden) return;
      const pixelRatio = Math.min(devicePixelRatio || 1, compact.matches ? 1.65 : 1.8);
      const width = Math.max(1, Math.round(canvas.clientWidth * pixelRatio));
      const height = Math.max(1, Math.round(canvas.clientHeight * pixelRatio));
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;

      const ambientMotion = !motionPaused && !reducedMotion.matches;
      if (ambientMotion && previousFrameTime !== undefined) sceneTime += Math.min(time - previousFrameTime, 40) / 1000;
      previousFrameTime = ambientMotion ? time : undefined;
      const moving = !reducedMotion.matches && (Math.abs(targetYaw - yaw) + Math.abs(targetPitch - pitch) > 0.001);
      yaw = moving ? yaw + (targetYaw - yaw) * 0.16 : targetYaw;
      pitch = moving ? pitch + (targetPitch - pitch) * 0.16 : targetPitch;
      const drift = ambientMotion ? Math.sin(sceneTime * 0.52) * 0.077 : 0;
      const scanLine = ambientMotion ? -64 + (sceneTime * 18 + 37) % 142 : -100;
      renderer.draw(yaw + drift, pitch, width, height, pixelRatio, compact.matches, pointer, scanLine);
      if (moving || ambientMotion) requestDraw();
    }

    const resize = new ResizeObserver(requestDraw);
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      previousFrameTime = undefined;
      requestDraw();
    });
    visibility.observe(canvas);
    reducedMotion.addEventListener('change', () => {
      pointer.strength = 0;
      requestDraw();
    }, options);
    compact.addEventListener('change', requestDraw, options);
    document.addEventListener('visibilitychange', () => {
      previousFrameTime = undefined;
      requestDraw();
    }, options);

    function updateMotionButton() {
      motionButton.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
    }
    updateMotionButton();
    motionButton.addEventListener('click', () => {
      motionPaused = !motionPaused;
      updateMotionButton();
      requestDraw();
    }, options);

    function orbit(yaw, pitch) {
      targetYaw = yaw;
      targetPitch = clamp(pitch, 0.27, 1.25);
      requestDraw();
    }

    canvas.addEventListener('pointermove', (event) => {
      const bounds = canvas.getBoundingClientRect();
      if (event.pointerType === 'touch') {
        if (touch?.id !== event.pointerId) return;
        orbit(targetYaw + (event.clientX - touch.x) / bounds.width * 3,
          targetPitch - (event.clientY - touch.y) / bounds.height);
        touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
      } else if (!reducedMotion.matches) {
        pointer.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        pointer.y = 1 - (event.clientY - bounds.top) / bounds.height * 2;
        pointer.strength = 1;
        orbit(initialYaw + pointer.x * 0.62, initialPitch + pointer.y * 0.32);
      }
    }, options);
    canvas.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch' && !reducedMotion.matches) {
        pointer.strength = 0;
        orbit(initialYaw, initialPitch);
      }
    }, options);
    canvas.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'touch' || !event.isPrimary || !renderer) return;
      touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    }, options);
    canvas.addEventListener('lostpointercapture', (event) => {
      if (touch?.id === event.pointerId) touch = undefined;
    }, options);
    canvas.addEventListener('keydown', (event) => {
      const directions = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] };
      const direction = directions[event.key];
      if (Array.isArray(direction)) {
        event.preventDefault();
        orbit(targetYaw + direction[0], targetPitch + direction[1]);
      } else if (event.key === 'Home') {
        event.preventDefault();
        orbit(initialYaw, initialPitch);
      }
    }, options);

    function setup() {
      try {
        if (lifetime.signal.aborted || gl.isContextLost()) return;
        pointData ??= createLandscape();
        renderer = createRenderer(gl, pointData);
        canvas.tabIndex = 0;
        status.hidden = true;
        controls.hidden = false;
        requestDraw();
      } catch (error) {
        console.error('Point-cloud viewer initialization failed:', error);
        status.textContent = 'The 3D point cloud is temporarily unavailable.';
        status.hidden = false;
      }
    }

    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      renderer = undefined;
      canvas.removeAttribute('tabindex');
      controls.hidden = true;
      status.textContent = 'Restoring the 3D viewer…';
      status.hidden = false;
    }, options);
    canvas.addEventListener('webglcontextrestored', setup, options);
    setup();

    return () => {
      lifetime.abort();
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      renderer?.dispose();
    };
  };
})();
