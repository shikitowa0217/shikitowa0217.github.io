{
  const $ = (id) => document.getElementById(id);
  const all = (q, root = document) => [...root.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const t = (key) => SITE.text[key][lang];
  const link = (url, label, cls) => `<a class="btn ${cls}" href="${esc(url)}">${esc(label)}</a>`;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  const views = ["home", "projects", "tools", "contact"];
  let lang = store.get("lang") === "en" ? "en" : "mn";
  let sound = store.get("sound") === "on";
  let view = "home";
  let project = SITE.projects[0].id;
  let tool = SITE.tools[0].items[0];

  /* ---------- Sound: two small synthesised effects, off by default ---------- */
  let audio;
  function play(...notes) {
    if (!sound) return;
    audio ??= new AudioContext();
    notes.forEach((hz, i) => {
      const at = audio.currentTime + i * 0.06, osc = audio.createOscillator(), vol = audio.createGain();
      osc.type = "sine";
      osc.frequency.value = hz;
      vol.gain.setValueAtTime(0.09, at);
      vol.gain.exponentialRampToValueAtTime(0.001, at + 0.28);
      osc.connect(vol).connect(audio.destination);
      osc.start(at);
      osc.stop(at + 0.3);
    });
  }
  const sfx = { move: () => play(1760, 2637), open: () => play(440, 1319, 2637), back: () => play(1319, 440) };

  /* ---------- Drawing ---------- */
  const terminal = (p) => `<pre>${p.commands.map((c) => `<span>$</span> ${esc(c)}`).join("\n")}</pre>`;

  function drawMenu() {
    $("menu").innerHTML = views.slice(1).map((v) => `<a class="item ${v}" href="#${v}">
      <b>${esc(t(v + ".title"))}</b><small>${esc(t(v + ".sub"))}</small></a>`).join("");
  }

  function drawHand() {
    $("hand").innerHTML = SITE.projects.map((p) => `<button type="button" class="card" data-id="${esc(p.id)}">
      <span class="art">${p.card ? `<img src="${esc(p.card)}" alt="">` : "<i>$_</i>"}</span><b>${esc(p.short)}</b></button>`).join("");
  }

  function drawDetail() {
    const p = SITE.projects.find((x) => x.id === project);
    const at = SITE.projects.indexOf(p);
    all(".card").forEach((c, i) => {
      c.setAttribute("aria-pressed", i === at);
      c.style.setProperty("--d", i - at); // distance from the chosen card turns it in 3D
      c.style.setProperty("--far", Math.abs(i - at));
    });
    $("detail").innerHTML = `<div class="shot">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" width="1200" height="679">` : terminal(p)}</div>
      <div><h2>${esc(p.name)}</h2><p>${esc(p.text[lang])}</p>
      <ul class="tags">${p.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="acts">${p.live ? link(p.live, t("live"), "main") : ""}${p.code ? link(p.code, t("code"), "") : ""}</p></div>`;
  }

  function drawTools() {
    $("stack").innerHTML = SITE.tools.map((g) => `<div role="group" aria-label="${esc(g.name[lang])}"><h2>${esc(g.name[lang])}</h2>
      ${g.items.map((i) => `<button type="button" class="skill" data-tool="${esc(i)}">${esc(i)}</button>`).join("")}</div>`).join("");
    drawUsed();
  }

  function drawUsed() {
    for (const b of all(".skill")) b.setAttribute("aria-pressed", b.dataset.tool === tool);
    const hits = SITE.projects.filter((p) => p.tags.includes(tool));
    $("used").innerHTML = `<h2>${esc(tool)}</h2><p>${esc(t("tools.used"))}</p>
      ${hits.map((p) => `<a class="row" href="#${esc(p.id)}">${p.card ? `<img src="${esc(p.card)}" alt="">` : "<i>$_</i>"}<b>${esc(p.short)}</b></a>`).join("")}`;
  }

  function drawContact() {
    const about = SITE.about.sample ? "" : `<h2>${esc(t("about.title"))}</h2>${SITE.about.text[lang].map((p) => `<p>${esc(p)}</p>`).join("")}`;
    $("card").innerHTML = `${about}<h1 tabindex="-1">${esc(t("contact.title"))}</h1><p>${esc(t("contact.text"))}</p>
      <p class="acts">${[{ label: "GitHub", url: SITE.github }, ...SITE.links].map((l, i) => link(l.url, l.label, i ? "" : "main")).join("")}</p>`;
  }

  function label() {
    $("where").textContent = view === "home" ? "" : t(view + ".title");
    document.title = view === "home" ? "Shiki portfolio" : `${t(view + ".title")} | Shiki portfolio`;
  }

  function drawAll() {
    document.documentElement.lang = lang;
    for (const el of all("[data-t]")) el.textContent = t(el.dataset.t);
    for (const el of all("[data-alt]")) el.alt = t(el.dataset.alt);
    for (const el of all("[data-label]")) el.setAttribute("aria-label", t(el.dataset.label));
    const next = lang === "mn" ? "en" : "mn";
    $("lang").textContent = next.toUpperCase();
    $("lang").setAttribute("aria-label", next === "en" ? "Switch to English" : "Монгол хэл рүү шилжих");
    $("sound").setAttribute("aria-label", t("sound"));
    $("sound").setAttribute("aria-pressed", sound);
    drawMenu(); drawHand(); drawDetail(); drawTools(); drawContact(); label();
  }

  /* ---------- Moving between screens: the address hash is the state ---------- */
  function route() {
    const hash = location.hash.slice(1);
    if (SITE.projects.some((p) => p.id === hash)) return ["projects", hash];
    return [views.includes(hash) ? hash : "home", project];
  }

  let timer;
  function show(first) {
    const [next, id] = route();
    if (id !== project) { project = id; drawDetail(); }
    if (next === view && !first) { clearTimeout(timer); document.body.classList.remove("moving"); return; }
    const swap = () => {
      const from = view;
      view = next;
      document.body.dataset.view = view;
      for (const v of views) $(v).hidden = v !== view;
      label();
      scrollTo(0, 0);
      if (first) return;
      const target = view === "home" ? document.querySelector(`.item.${from}`) : $(view).querySelector("h1");
      target?.focus({ preventScroll: true });
    };
    clearTimeout(timer);
    document.body.dataset.to = next; // scene.js starts moving before the content changes
    if (first || calm.matches) return swap();
    (next === "home" ? sfx.back : sfx.open)();
    document.body.classList.remove("moving");
    void document.body.offsetWidth; // restart the animation
    document.body.classList.add("moving");
    timer = setTimeout(() => { swap(); timer = setTimeout(() => document.body.classList.remove("moving"), 420); }, 260);
  }

  function pick(id) {
    if (id === project) return;
    project = id;
    history.replaceState(null, "", `#${id}`);
    sfx.move();
    drawDetail();
  }

  addEventListener("hashchange", () => show());
  $("hand").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) pick(c.dataset.id); });
  $("stack").addEventListener("click", (e) => {
    const b = e.target.closest(".skill");
    if (!b) return;
    tool = b.dataset.tool;
    sfx.move();
    drawUsed();
    // On narrow screens the result sits below the list. Key presses (detail 0) leave the page where it is.
    if (e.detail && innerWidth <= 860) $("used").scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "nearest" });
  });
  $("lang").addEventListener("click", () => { lang = lang === "mn" ? "en" : "mn"; store.set("lang", lang); drawAll(); });
  $("sound").addEventListener("click", () => {
    sound = !sound;
    store.set("sound", sound ? "on" : "off");
    $("sound").setAttribute("aria-pressed", sound);
    sfx.open();
  });

  // The pointer tilts the project picture and the cards (see --mx and --my in style.css).
  if (!calm.matches && matchMedia("(pointer: fine)").matches) {
    addEventListener("pointermove", (e) => {
      document.body.style.setProperty("--mx", (e.clientX / innerWidth) * 2 - 1);
      document.body.style.setProperty("--my", (e.clientY / innerHeight) * 2 - 1);
    }, { passive: true });
  }

  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape" && view !== "home") { location.hash = "home"; return; }
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const items = { home: all(".item"), projects: all(".card"), tools: all(".skill") }[view];
    if (!step || !items) return;
    // On the project screen, up and down still scroll the page.
    if (view === "projects" && /Up|Down/.test(e.key)) return;
    e.preventDefault();
    let at = items.indexOf(document.activeElement);
    if (at < 0 && view !== "home") at = items.findIndex((i) => i.getAttribute("aria-pressed") === "true");
    const to = items[at < 0 ? (step > 0 ? 0 : items.length - 1) : (at + step + items.length) % items.length];
    to.focus();
    if (view === "home") sfx.move(); else to.click();
  });

  drawAll();
  show(true);
}
