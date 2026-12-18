// ---------- neon tarmoq foni ----------
const cv = document.getElementById("net"), cx = cv.getContext("2d");
let W, H, pts = [], mouse = { x: -999, y: -999 };
function resize() {
  W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
  cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
  const n = Math.min(110, Math.floor(innerWidth * innerHeight / 14000));
  pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .35 * devicePixelRatio, vy: (Math.random() - .5) * .35 * devicePixelRatio }));
}
function draw() {
  cx.clearRect(0, 0, W, H);
  const R = 140 * devicePixelRatio;
  for (const p of pts) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
    if (dm < R * 1.4) { p.x += (p.x - mouse.x) / dm * .6; p.y += (p.y - mouse.y) / dm * .6; }
    cx.fillStyle = "rgba(56,189,248,.75)";
    cx.beginPath(); cx.arc(p.x, p.y, 1.4 * devicePixelRatio, 0, 7); cx.fill();
  }
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < R) { cx.strokeStyle = `rgba(56,189,248,${(1 - d / R) * .22})`; cx.lineWidth = devicePixelRatio * .8;
      cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
  }
  requestAnimationFrame(draw);
}
addEventListener("resize", resize); resize(); draw();

// ---------- sichqoncha nuri ----------
const glow = document.getElementById("glow");
addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio;
});

// ---------- yozilayotgan matn ----------
const roles = ["Telegram bot dasturchisi", "Frontend developer", "Photoshop dizayner", "Mobilograf", "Word & Excel ustasi", "AI integratsiya muhandisi", "Backend & DevOps"];
const typed = document.getElementById("typed");
let ri = 0, ci = 0, del = false;
(function type() {
  const w = roles[ri];
  typed.textContent = w.slice(0, ci += del ? -1 : 1);
  let t = del ? 35 : 75;
  if (!del && ci === w.length) { del = true; t = 1800; }
  else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 300; }
  setTimeout(type, t);
})();

// ---------- terminal animatsiyasi ----------
const lines = [
  ['<span class="p">$</span> ssh mrdev@prod', 40],
  ['<span class="m">Connected · Ubuntu 24.04 · uptime 64 days</span>', 0],
  ['<span class="p">$</span> systemctl status bots --short', 40],
  ['<span class="ok">●</span> prosaver   <span class="ok">active</span>  <span class="m">media downloader</span>', 0],
  ['<span class="ok">●</span> kinotop    <span class="ok">active</span>  <span class="m">AI movie finder</span>', 0],
  ['<span class="ok">●</span> biletbot   <span class="ok">active</span>  <span class="m">ticket alerts</span>', 0],
  ['<span class="ok">●</span> answerbot  <span class="ok">active</span>  <span class="m">support hub</span>', 0],
  ['<span class="ok">●</span> +6 more    <span class="ok">active</span>', 0],
  ['<span class="p">$</span> python deploy.py --zero-downtime', 40],
  ['<span class="k">→</span> tests passed <span class="ok">✓</span>  backup saved <span class="ok">✓</span>', 0],
  ['<span class="k">→</span> restart & health-check <span class="ok">✓</span>', 0],
  ['<span class="ok">Deployed in 4.2s 🚀</span>', 0],
];
const term = document.getElementById("term");
async function runTerm() {
  term.innerHTML = "";
  for (const [html, speed] of lines) {
    const row = document.createElement("div"); term.appendChild(row);
    if (speed) {
      const tmp = document.createElement("div"); tmp.innerHTML = html;
      const prompt = tmp.querySelector(".p").outerHTML, text = tmp.textContent.slice(1);
      for (let i = 0; i <= text.length; i++) { row.innerHTML = prompt + text.slice(0, i); await sleep(speed); }
      await sleep(250);
    } else { row.innerHTML = html; await sleep(140); }
  }
  await sleep(4000); runTerm();
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
runTerm();

// ---------- texnologiyalar lentasi ----------
const tech = ["Python", "aiogram", "HTML5", "CSS3", "JavaScript", "Photoshop", "Mobilografiya", "Docker", "Linux", "ffmpeg",
  "Gemini AI", "Three.js", "Responsive UI", "SQLite", "Node.js", "Git", "Video montaj", "UI/UX", "Word", "Excel", "Buxgalteriya"];
document.getElementById("track").innerHTML = [...tech, ...tech].map(t => `<span>${t}</span>`).join("");

// ---------- paydo bo'lish, sanagichlar, progress ----------
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add("in"); io.unobserve(el);
  el.querySelectorAll?.("[data-count]").forEach(countUp);
  el.querySelectorAll?.(".bar").forEach(b => b.querySelector("i").style.setProperty("--w", b.dataset.v + "%"));
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
function countUp(el) {
  const end = +el.dataset.count, t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(f); })(t0);
}

// ---------- 3D egilish va chegara nuri ----------
document.querySelectorAll(".tilt").forEach(el => {
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 8}deg) translateY(-4px)`;
  });
  el.addEventListener("mouseleave", () => el.style.transform = "");
});
document.querySelectorAll(".glass").forEach(el => el.addEventListener("mousemove", e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px");
}));

// ---------- magnit tugmalar ----------
document.querySelectorAll(".magnetic").forEach(b => {
  b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  b.addEventListener("mouseleave", () => b.style.transform = "");
});

// ---------- loyiha filtri ----------
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("button"); if (!btn) return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("on", b === btn));
  const f = btn.dataset.f;
  document.querySelectorAll("#projectGrid .card").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
});

// ---------- navigatsiya ----------
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40));
document.getElementById("burger").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- galereya ----------
const gGrid = document.getElementById("gallery-grid"), items = window.GALLERY || [];
if (items.length) {
  gGrid.innerHTML = items.map((g, i) => {
    const src = "gallery/" + g.file, vid = g.type === "video";
    const media = vid ? `<video src="${src}"${g.poster ? ` poster="gallery/${g.poster}"` : ""} muted loop playsinline preload="none"></video>` : `<img src="${src}" alt="${g.title}" loading="lazy">`;
    return `<div class="g-item reveal in${g.wide ? " wide" : ""}" data-cat="${g.type}" data-i="${i}"><span class="kind">${vid ? "🎬 Video" : "🎨 Dizayn"}</span>${media}<div class="cap">${g.title}</div></div>`;
  }).join("");
  gGrid.querySelectorAll("video").forEach(v => {
    v.parentElement.addEventListener("mouseenter", () => v.play()); v.parentElement.addEventListener("mouseleave", () => v.pause());
  });
} else {
  const soon = [["🎨", "Photoshop dizayn", "Logotip, banner, SMM postlar"], ["🎬", "Mobilografiya", "Reels va reklama roliklari"],
    ["🖼️", "Retush & kollaj", "Foto ishlov berish"], ["📱", "Mahsulot videolari", "Telefonda professional suratga olish"],
    ["✨", "Brend dizayn", "Identitet va uslub"], ["🎞️", "Montaj", "Ritm, rang va effektlar"]];
  gGrid.innerHTML = soon.map(([ic, t, s]) => `<div class="g-item g-soon"><div><div class="big">${ic}</div><b>${t}</b><span>${s}</span><br><span class="mono" style="color:var(--c1)">tez orada</span></div></div>`).join("");
}
const lb = document.getElementById("lightbox"), lbBody = lb.querySelector(".lb-body");
gGrid.addEventListener("click", e => {
  const it = e.target.closest(".g-item[data-i]"); if (!it) return;
  const g = items[+it.dataset.i], src = "gallery/" + g.file;
  lbBody.innerHTML = g.type === "video" ? `<video src="${src}" controls autoplay playsinline></video>` : `<img src="${src}" alt="${g.title}">`;
  lb.classList.add("open");
});
lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "BUTTON") { lb.classList.remove("open"); lbBody.innerHTML = ""; } });
addEventListener("keydown", e => { if (e.key === "Escape") { lb.classList.remove("open"); lbBody.innerHTML = ""; } });
document.getElementById("gfilters").addEventListener("click", e => {
  const btn = e.target.closest("button"); if (!btn) return;
  document.querySelectorAll("#gfilters button").forEach(b => b.classList.toggle("on", b === btn));
  gGrid.querySelectorAll(".g-item[data-cat]").forEach(c => c.classList.toggle("hide", btn.dataset.f !== "all" && c.dataset.cat !== btn.dataset.f));
});
// ishi yo'q yo'nalishning filtri ko'rinmaydi (masalan, Photoshop ishlari hali qo'shilmagan)
document.querySelectorAll("#gfilters button[data-f]").forEach(b => {
  if (b.dataset.f !== "all" && items.length && !items.some(g => g.type === b.dataset.f)) b.style.display = "none";
});
