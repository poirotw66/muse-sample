const start = 9537;
const countEl = document.getElementById("inboxCount");
const barEl = document.getElementById("barFill");
const noteEl = document.getElementById("counterNote");

const notes = [
  "刪掉 773 封 GitHub CI 失敗通知。",
  "清掉 2,975 封促銷信，只留 Kaggle 免費課那封。",
  "清掉 5,370 封更新通知，只留 10 封重要的。",
  "再清 LinkedIn 267 封、星展 119 封，收件匣最後剩約 800 多封。"
];

function animateTo(target) {
  const from = parseInt(countEl.textContent.replace(/,/g, ""), 10) || start;
  const t0 = performance.now();
  const dur = 700;
  function tick(t) {
    const p = Math.min(1, (t - t0) / dur);
    const v = Math.round(from + (target - from) * p);
    countEl.textContent = v.toLocaleString("en-US");
    barEl.style.width = Math.max(4, (v / start) * 100) + "%";
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.querySelectorAll(".steps button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const s = btn.dataset.step;
    if (s === "reset") {
      animateTo(start);
      noteEl.textContent = "還沒開始清。";
      return;
    }
    if (Number(s) < 3) animateTo(1203);
    else animateTo(817);
    noteEl.textContent = notes[Number(s)];
  });
});

/* Kinetic scroll passage: scroll drives the machine */
const machine = document.getElementById("machine");
const machineCount = document.getElementById("machineCount");
const machineBar = document.getElementById("machineBar");
const machineNote = document.getElementById("machineNote");
const machineAvatar = document.getElementById("machineAvatar");
const gears = document.querySelectorAll(".gear");
const heroAvatar = document.getElementById("heroAvatar");

function onScroll() {
  const y = window.scrollY || 0;
  // hero avatar tilts a little as you scroll away
  if (heroAvatar) heroAvatar.style.transform = "rotate(" + Math.min(8, y / 120) + "deg)";
  if (!machine) return;
  const r = machine.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  // progress 0..1 as the machine travels through the viewport
  const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
  const count = Math.round(9537 - (9537 - 1203) * p);
  machineCount.textContent = count.toLocaleString("en-US");
  machineBar.style.width = Math.max(4, (count / 9537) * 100) + "%";
  gears.forEach((g, i) => {
    const dir = i % 2 === 0 ? 1 : -1;
    g.style.transform = "rotate(" + dir * p * 540 + "deg)";
  });
  if (machineAvatar) {
    machineAvatar.style.transform = "translateY(" + Math.sin(p * Math.PI * 3) * -12 + "px) rotate(" + (p * 12 - 6) + "deg)";
  }
  machineNote.textContent =
    p <= 0.02 ? "捲動，開始清理。" :
    p < 0.5 ? "正在清理促銷信、更新通知…" :
    p < 0.95 ? "快清完了，只留重要的 11 封。" :
    "清完了：9,537 → 1,203。";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = "none"; io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".work, .stat, .how-list li").forEach((el) => {
  el.style.opacity = 0;
  el.style.transform = "translateY(18px)";
  el.style.transition = "opacity .6s, transform .6s";
  io.observe(el);
});
