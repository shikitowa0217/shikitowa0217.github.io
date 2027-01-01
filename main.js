const $ = (id) => document.getElementById(id);
const all = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v) => Math.min(1, Math.max(0, v));
const root = document.documentElement;
let lang = "mn", house = null, last = 0;
const t = (k) => SITE.text[k][lang];

// The opening plays once per visit.
let fresh = !calm.matches;
try { if (sessionStorage.getItem("opened")) fresh = false; sessionStorage.setItem("opened", "1"); } catch {}
if (fresh) root.style.setProperty("--t", "1.25s");
else document.querySelector(".open").remove();

const words = (s) => s.split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");

const show = (p) => p.house
  ? `<div class="stagebox"><img src="${esc(p.image)}" alt=""></div>`
  : `<div class="frame">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">` : `<pre data-text="${esc(p.commands.join("\n"))}"></pre>`}</div>`;

function draw() {
  root.lang = lang;
  // Put the house back before its panel is redrawn.
  if (house) $("world").append(house);
  for (const e of all("[data-t]")) e.textContent = t(e.dataset.t);
  $("title").innerHTML = words(t("title"));
  $("title").setAttribute("aria-label", t("title"));
  $("projects").innerHTML = SITE.projects.map((p) => `<div class="slot"><article style="--c:${esc(p.color)};--k:${esc(p.ink)}">
    <h2>${esc(p.name.replace(/-/g, "\u2011"))}</h2>${p.house ? show(p) : ""}
    <div class="text"><p>${esc(p.text[lang])}</p><p class="tags">${p.tags.map(esc).join(", ")}</p>
    <p class="acts">${p.live ? `<a class="btn" href="${esc(p.live)}">${esc(t("live"))}</a>` : ""}<a class="btn ${p.live ? "alt" : ""}" href="${esc(p.code)}">${esc(t("code"))}</a></p></div>
    ${p.house ? "" : show(p)}</article></div>`).join("");
  const colors = SITE.projects.map((p) => p.color);
  const items = SITE.tools.flatMap((g) => g.items);
  const half = Math.ceil(items.length / 2);
  $("rows").innerHTML = [items.slice(0, half), items.slice(half)].map((r) => {
    const once = r.map((x, i) => `<span style="--h:${["#5c93ff", colors[1], colors[2], "#f7a8bd"][i % 4]}">${esc(x)}</span>`).join("");
    return `<div class="row">${once}<div aria-hidden="true" style="display:flex">${once}</div></div>`;
  }).join("");
  $("links").innerHTML = [{ label: "GitHub", url: SITE.github }, ...SITE.links].map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("");
  const about = !SITE.about.sample;
  $("about").hidden = document.querySelector('header [href="#about"]').hidden = !about;
  if (about) $("bio").innerHTML = [].concat(SITE.about.text[lang]).map((x) => `<p>${esc(x)}</p>`).join("");
  const next = lang === "mn" ? "en" : "mn";
  $("lang").textContent = next.toUpperCase();
  $("lang").lang = next;
  $("lang").setAttribute("aria-label", next === "en" ? "Switch to English" : "Монгол хэл рүү шилжих");
  scroll();
}

// Everything that follows the scroll position.
function scroll() {
  const vh = innerHeight, small = innerWidth <= 820;
  for (const slot of all(".slot")) {
    const box = slot.getBoundingClientRect();
    if (box.bottom < -vh || box.top > vh * 2) continue;
    slot.style.setProperty("--in", calm.matches || small ? 1 : clamp(1 - box.top / (vh * 0.85)).toFixed(3));
    const run = small ? clamp((vh * 0.5 - box.top) / box.height) : clamp((-box.top + vh * 0.12) / (box.height - vh * 0.9));
    const img = slot.querySelector(".frame img");
    if (img && img.complete) img.style.transform = `translateY(${-run * Math.max(0, img.offsetHeight - img.parentElement.clientHeight * 0.94)}px)`;
    const pre = slot.querySelector("pre");
    if (pre) {
      const full = pre.dataset.text;
      const on = calm.matches ? 1 : clamp((vh * 0.55 - box.top) / (vh * (small ? 0.5 : 0.75)));
      const part = full.slice(0, Math.round(full.length * on));
      pre.innerHTML = part ? part.split("\n").map((l) => `<i>$</i> ${esc(l)}`).join("\n") : "<i>$</i> ";
    }
  }
  all(".row").forEach((row, i) => {
    const box = $("rows").getBoundingClientRect();
    const run = calm.matches ? 0 : clamp((vh - box.top) / (vh + box.height));
    const travel = Math.min(row.offsetWidth / 2, innerWidth * 0.9);
    row.style.transform = `translateX(${-(i ? 1 - run : run) * travel}px)`;
  });
  // The header takes the ink of whatever is under it, and steps aside on the way down.
  const bar = document.querySelector("header");
  const under = all("article, footer").filter((e) => { const b = e.getBoundingClientRect(); return b.top < 44 && b.bottom > 44; }).pop();
  bar.style.color = under ? getComputedStyle(under).color : "";
  if (Math.abs(scrollY - last) > 6) { bar.classList.toggle("away", scrollY > last && scrollY > 120); last = scrollY; }
  // One live house, shown in whichever place is on screen.
  if (house) {
    const box = document.querySelector(".stagebox");
    const r = box?.getBoundingClientRect();
    const home = r && r.top < vh && r.bottom > 0 ? box : $("world");
    if (house.parentElement !== home) home.append(house);
  }
}

let queued = false;
const later = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scroll(); }); } };
addEventListener("scroll", later, { passive: true });
addEventListener("resize", later);
addEventListener("load", later);
if (matchMedia("(pointer: fine)").matches && !calm.matches) {
  addEventListener("pointermove", (e) => {
    root.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    root.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  }, { passive: true });
}
$("lang").addEventListener("click", () => { lang = lang === "mn" ? "en" : "mn"; root.style.setProperty("--t", "0s"); draw(); });
draw();

// The picture of the island stays if WebGL is missing.
function startHouse() {
  const box = document.createElement("div");
  box.style.cssText = "position:absolute;inset:0";
  try {
    $("world").append(box);
    OfficeHouse.mount(box);
    house = box;
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
    scroll();
  } catch (error) { console.info("3D is off:", error.message); box.remove(); }
}

addEventListener("load", () => { if (window.OfficeHouse) startHouse(); });
