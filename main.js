{
  const $ = (id) => document.getElementById(id);
  const all = (q) => [...document.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 820px)");

  let lang = "mn";
  try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}

  const t = (key) => SITE.text[key][lang];
  const link = (url, label, cls = "") => `<a class="btn ${cls}" href="${esc(url)}">${esc(label)}</a>`;

  const picture = (p) => p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">`
    : `<pre>${p.commands.map((c) => `<i>$</i> ${esc(c)}`).join("\n")}</pre>`;

  const panel = (p) => `<div class="slot"><article class="${p.cutout ? "cutout" : ""}" style="--c:${esc(p.color)};--k:${esc(p.ink)}">
    <div>
      <h2>${esc(p.name)}</h2>
      <p>${esc(p.text[lang])}</p>
      <p class="tags">${p.tags.map(esc).join(", ")}</p>
      <p class="acts">${p.live ? link(p.live, t("live")) : ""}${p.code ? link(p.code, t("code"), p.live ? "alt" : "") : ""}</p>
    </div>
    <div class="pic">${picture(p)}</div>
  </article></div>`;

  function draw() {
    document.documentElement.lang = lang;
    for (const el of all("[data-t]")) el.textContent = t(el.dataset.t);
    $("projects").innerHTML = SITE.projects.map(panel).join("");
    $("list").innerHTML = SITE.tools.flatMap((g) => g.items).map((x) => `<span>${esc(x)}</span>`).join(", ");
    $("links").innerHTML = [{ label: "GitHub", url: SITE.github }, ...SITE.links].map((l, i) => link(l.url, l.label, i ? "alt" : "")).join("");
    // The About section stays hidden until the text in content.js is real.
    for (const el of all('#about, a[href="#about"]')) el.hidden = SITE.about.sample;
    $("bio").innerHTML = SITE.about.text[lang].map((p) => `<p>${esc(p)}</p>`).join("");
    const next = lang === "mn" ? "en" : "mn";
    $("lang").textContent = next.toUpperCase();
    $("lang").lang = next;
    $("lang").setAttribute("aria-label", next === "en" ? "Switch to English" : "Монгол хэл рүү шилжих");
    stack();
  }

  // As the next panel slides over, the one below shrinks and dims a little.
  const TOP = 16;
  function stack() {
    const slots = all(".slot");
    const off = calm.matches || narrow.matches || innerHeight <= 640;
    const boxes = slots.map((s) => s.getBoundingClientRect());
    slots.forEach((slot, i) => {
      const under = off || !boxes[i + 1] ? 0 : Math.min(1, Math.max(0, 1 - (boxes[i + 1].top - TOP) / boxes[i].height));
      const card = slot.firstElementChild;
      card.style.transform = under ? `scale(${1 - under * 0.06})` : "";
      card.style.filter = under ? `brightness(${1 - under * 0.45})` : "";
      slot.style.setProperty("--p", off ? 0 : Math.max(-1, Math.min(1, (TOP - boxes[i].top) / innerHeight)));
    });
  }

  let queued = false;
  const later = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; stack(); });
  };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);

  $("lang").addEventListener("click", () => {
    lang = lang === "mn" ? "en" : "mn";
    try { localStorage.setItem("lang", lang); } catch {}
    draw();
  });
  draw();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
