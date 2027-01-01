// The 3D layer: an extruded logo that breaks apart between screens, and blades drifting around it.
// Without WebGL, or if the device is too slow, the flat logo in index.html stays in use.
{
  const T = THREE;
  const body = document.body;
  const canvas = document.getElementById("scene");
  const slot = document.querySelector(".logo"); // the 3D logo sits exactly where the flat one is
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const DEPTH = 10; // camera distance
  const LOGO_H = 1065;

  // Where the logo goes on each screen. burst: 0 is whole, 1 is broken apart.
  const poses = {
    home: { burst: 0, x: 0, y: 0, z: 0, turn: 0, size: 1 },
    projects: { burst: 1, x: 0, y: 0, z: -3, turn: 0.35, size: 1.3 },
    tools: { burst: 0.72, x: 0, y: 0, z: -3, turn: -0.5, size: 1.3 },
    contact: { burst: 0, x: 0, y: 0, z: -5, turn: 0, size: 1.55 },
  };

  function start() {
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.toneMapping = T.NeutralToneMapping;
    const scene = new T.Scene();
    scene.fog = new T.Fog(0x0b0b0d, 9, 24);
    const camera = new T.PerspectiveCamera(35, 1, 0.1, 60);
    camera.position.z = DEPTH;

    /* Reflections: a black room with a few bright panels, one of them red */
    const room = new T.Scene();
    room.background = new T.Color(0x08080a);
    const box = new T.BoxGeometry();
    for (const [x, y, z, w, h, d, hex, power] of [
      [0, 9, 4, 14, 0.2, 5, 0xffffff, 9], [-9, 1, 5, 0.2, 9, 3, 0xffffff, 7], [9, 3, 3, 0.2, 7, 2, 0xffffff, 6],
      [0, 0, 11, 9, 7, 0.2, 0xffffff, 2.2], [7, -7, -2, 6, 0.2, 6, 0xc8102e, 8], [-6, -7, -6, 5, 0.2, 5, 0xc8102e, 6],
    ]) {
      const panel = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(power) }));
      panel.position.set(x, y, z);
      panel.scale.set(w, h, d);
      room.add(panel);
    }
    const pmrem = new T.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(room, 0.02).texture;
    pmrem.dispose();

    const key = new T.DirectionalLight(0xffffff, 1.6);
    key.position.set(-3, 5, 8);
    const ember = new T.PointLight(0xff1f45, 90, 16, 1.8);
    scene.add(new T.AmbientLight(0xffffff, 0.35), key, ember);

    /* Logo: each stroke is its own solid piece */
    const face = new T.MeshStandardMaterial({ color: 0xffffff, metalness: 0.25, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.42 });
    const edge = new T.MeshStandardMaterial({ color: 0xb9b9c4, metalness: 1, roughness: 0.2 });
    const svg = new T.SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${LOGO_PATH}"/></svg>`);
    const logo = new T.Group();
    const pieces = [];
    for (const shape of svg.paths.flatMap((p) => T.SVGLoader.createShapes(p))) {
      let geo = new T.ExtrudeGeometry(shape, { depth: 115, curveSegments: 5, bevelThickness: 14, bevelSize: 5, bevelOffset: -5, bevelSegments: 2 });
      geo = T.toCreasedNormals(geo, 0.6);
      geo.translate(-651, -532.5, -57);
      geo.computeBoundingBox();
      const mid = geo.boundingBox.getCenter(new T.Vector3());
      geo.translate(-mid.x, -mid.y, -mid.z);
      const mesh = new T.Mesh(geo, [face, edge]);
      const i = pieces.length;
      const angle = Math.atan2(mid.y, mid.x) + Math.sin(i * 7.3) * 0.5;
      pieces.push({
        mesh, home: mid,
        out: new T.Vector3(Math.cos(angle) * (420 + 260 * Math.abs(Math.sin(i * 3.1))), Math.sin(angle) * (330 + 200 * Math.abs(Math.cos(i * 5.7))), 520 * Math.sin(i * 2.4)),
        spin: new T.Vector3(Math.sin(i * 1.7) * 2, Math.cos(i * 2.9) * 2.4, Math.sin(i * 4.1) * 1.4),
      });
      logo.add(mesh);
    }
    const rig = new T.Group(); // rig turns and moves, logo flips the SVG's downward y axis
    logo.rotation.x = Math.PI;
    rig.add(logo);
    scene.add(rig);

    /* Blades drifting around the logo */
    const COUNT = 190;
    const blades = new T.InstancedMesh(new T.OctahedronGeometry(1), new T.MeshStandardMaterial({ metalness: 1, roughness: 0.24 }), COUNT);
    const field = [];
    const random = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < COUNT; i++) {
      field.push({ a: random(i) * Math.PI * 2, r: 1 + random(i + 500) * 1.5, z: 3 - random(i + 900) * 15, len: 0.16 + random(i + 300) ** 3 * 1.1, pace: 0.03 + random(i + 700) * 0.06, roll: random(i + 100) * 6 });
      blades.setColorAt(i, new T.Color(i % 9 ? 0xd4d4de : 0xe0173a));
    }
    blades.frustumCulled = false;
    scene.add(blades);

    /* Sizes */
    let worldH = 1, unit = 1, aspect = 1;
    let ratio = Math.min(devicePixelRatio || 1, innerWidth < 800 ? 1.75 : 2);
    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = aspect = w / h;
      camera.updateProjectionMatrix();
      worldH = 2 * DEPTH * Math.tan((camera.fov * Math.PI) / 360);
    }

    /* Motion */
    const now = { ...poses.home, px: 0, py: 0, kick: 0 };
    const mouse = { x: 0, y: 0 };
    const place = new T.Object3D();
    let spin = 0, spinTo = 0, time = 0, view;

    function goal() {
      const pose = { ...(poses[view] ?? poses.home) };
      const rect = slot.getBoundingClientRect();
      if (view === "home" && rect.height) {
        unit = (rect.height / canvas.clientHeight) * worldH / LOGO_H;
        pose.x = ((rect.left + rect.width / 2) / canvas.clientWidth - 0.5) * worldH * aspect;
        pose.y = (0.5 - (rect.top + rect.height / 2) / canvas.clientHeight) * worldH;
      } else if (view !== "home") {
        unit = Math.min(worldH, worldH * aspect * 0.8) / LOGO_H;
      }
      pose.size *= unit;
      return pose;
    }

    function step(dt) {
      const next = body.dataset.to || body.dataset.view;
      if (next !== view) {
        if (view) now.kick = 1;
        view = next;
      }
      const to = goal();
      const ease = (rate) => (calm.matches ? 1 : 1 - Math.exp(-dt * rate));
      for (const k of ["burst", "x", "y", "z", "turn", "size"]) now[k] += (to[k] - now[k]) * ease(k === "burst" ? 4.2 : 5);
      now.px += (mouse.x - now.px) * ease(5);
      now.py += (mouse.y - now.py) * ease(5);
      now.kick = calm.matches ? 0 : now.kick * Math.exp(-dt * 3.4);
      spin += (spinTo - spin) * ease(3.2);
      if (!calm.matches) time += dt;

      const swing = calm.matches ? 0.28 : Math.sin(time * 0.7) * 0.4;
      rig.position.set(now.x, now.y, now.z + now.kick * 3.2);
      rig.rotation.set(now.py * 0.28 + Math.sin(time * 0.5) * 0.05, swing + now.px * 0.55 + now.turn + spin, 0);
      rig.scale.setScalar(now.size);
      const apart = now.burst + now.kick * 0.35;
      pieces.forEach((p, i) => {
        const float = apart * Math.sin(time * 0.6 + i) * 0.12;
        p.mesh.position.copy(p.home).addScaledVector(p.out, apart + float * 0.3);
        p.mesh.rotation.set(p.spin.x * (apart * 0.5 + float), p.spin.y * (apart * 0.5 + float), p.spin.z * apart * 0.4);
      });

      const wide = Math.min(1, Math.max(0.42, aspect / 1.6));
      field.forEach((b, i) => {
        const a = b.a + time * b.pace;
        const r = b.r * (3.1 + now.kick * 1.6);
        const x = Math.cos(a) * r * 1.35 * wide, y = Math.sin(a) * r;
        // Shrink the blades that pass behind the text in the middle column.
        const clear = y > 0 ? 1 : Math.min(1, Math.max(0.12, Math.abs(x) / (3.4 * wide)) ** 2);
        place.position.set(x, y, b.z + now.kick * 4);
        place.rotation.set(0, 0, a - Math.PI / 2);
        place.rotateY(b.roll + time * b.pace * 9);
        place.scale.set((0.035 + b.len * 0.05) * clear, b.len * (1 + now.kick * 1.8) * clear, 0.02);
        place.updateMatrix();
        blades.setMatrixAt(i, place.matrix);
      });
      blades.instanceMatrix.needsUpdate = true;

      ember.position.set(now.x + Math.sin(time * 0.9) * 3.4 + now.px * 2, now.y - 1.2 + Math.cos(time * 0.7) * 1.2, now.z - 1.6);
      camera.position.set(now.px * 0.7, -now.py * 0.45, DEPTH);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }

    /* Loop, with a check that lowers the resolution on slow devices and then gives up */
    let last = 0, slow = 0, seen = 0, raf = 0;
    function stop() {
      cancelAnimationFrame(raf);
      body.classList.remove("gl");
      renderer.dispose();
      canvas.remove();
    }
    function frame(ms) {
      raf = requestAnimationFrame(frame);
      const gap = ms - last;
      last = ms;
      step(Math.min(gap / 1000, 0.05));
      if (gap > 400) return; // first frame, or back from another tab
      seen++;
      if (gap > 30) slow++;
      if (seen < 90) return;
      if (slow > 45) {
        if (ratio > 1) { ratio = Math.max(1, ratio * 0.7); resize(); }
        else if (slow > 80 && gap > 90) stop();
      }
      seen = slow = 0;
    }

    resize();
    step(0);
    Object.assign(now, goal()); // begin in place, over the flat logo
    step(0);
    body.classList.add("gl");
    canvas.addEventListener("webglcontextlost", stop);
    if (calm.matches) {
      const draw = () => { resize(); step(0); };
      new MutationObserver(draw).observe(body, { attributes: true, attributeFilter: ["data-view"] });
      addEventListener("resize", draw);
      addEventListener("scroll", draw, { passive: true });
      return;
    }
    now.kick = 1; // opening move
    spin = -Math.PI * 2;
    addEventListener("resize", resize);
    addEventListener("pointermove", (e) => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.y = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
    slot.addEventListener("click", () => { spinTo += Math.PI * 2; now.kick = 0.8; });
    raf = requestAnimationFrame(frame);
  }

  try { start(); } catch (error) { console.info("3D is off:", error.message); canvas.remove(); body.classList.remove("gl"); }
}
