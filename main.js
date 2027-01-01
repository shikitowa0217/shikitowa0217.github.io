{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const t = (key) => SITE.text[key][lang];
  const link = (url, label, cls = "") => `<a class="${cls}" href="${esc(url)}">${esc(label)}</a>`;

  let lang = "mn";
  try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}

  const project = (p) => `<article>
    ${p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" width="1200" height="679" loading="lazy">`
      : `<pre>${p.commands.map((c) => `<span>$</span> ${esc(c)}`).join("\n")}</pre>`}
    <div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.text[lang])}</p>
      <p class="tags">${p.tags.map(esc).join(", ")}</p>
      <p class="acts">${p.live ? link(p.live, t("live"), "btn") : ""}${p.code ? link(p.code, t("code"), "btn alt") : ""}</p>
    </div>
  </article>`;

  function render() {
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll("[data-t]")) el.textContent = t(el.dataset.t);
    for (const el of document.querySelectorAll("[data-alt]")) el.alt = t(el.dataset.alt);
    for (const el of document.querySelectorAll("[data-github]")) el.href = SITE.github;
    $("list").innerHTML = SITE.projects.map(project).join("");
    $("stack").innerHTML = SITE.tools
      .map((g) => `<div><dt>${esc(g.name[lang])}</dt>${g.items.map((i) => `<dd>${esc(i)}</dd>`).join("")}</div>`).join("");
    // The About section stays hidden until the text in content.js is real.
    for (const el of document.querySelectorAll('#about, nav a[href="#about"]')) el.hidden = SITE.about.sample;
    $("bio").innerHTML = SITE.about.text[lang].map((p) => `<p>${esc(p)}</p>`).join("");
    $("links").innerHTML = [{ label: "GitHub", url: SITE.github }, ...SITE.links].map((l) => link(l.url, l.label, "btn")).join("");
    const b = $("lang"), next = lang === "mn" ? "en" : "mn";
    b.textContent = next.toUpperCase();
    b.lang = next;
    b.setAttribute("aria-label", next === "en" ? "Switch to English" : "Монгол хэл рүү шилжих");
  }

  $("lang").addEventListener("click", () => {
    lang = lang === "mn" ? "en" : "mn";
    try { localStorage.setItem("lang", lang); } catch {}
    render();
  });
  render();
}
