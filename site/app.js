const API_URL = "./site/api/index.json";
const PER_PAGE = 24;
const ORIENTATION_LABEL = { landscape: "أفقية", square: "مربعة", portrait: "عمودية" };

const state = { items: [], query: "", orientation: "", onlyCaption: false, shown: PER_PAGE, targetId: null };

const els = {
  grid: document.getElementById("grid"),
  search: document.getElementById("search"),
  random: document.getElementById("random-btn"),
  chips: [...document.querySelectorAll(".chip")],
  onlyCaption: document.getElementById("only-caption"),
  stats: document.getElementById("stats"),
  empty: document.getElementById("empty"),
  loadMore: document.getElementById("load-more"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
function toast(message, kind = "ok") {
  els.toast.textContent = message;
  els.toast.className = `toast ${kind}`;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.hidden = true; }, 3200);
}

function fmt(n) { return new Intl.NumberFormat("en-US").format(n); }
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function filteredItems() {
  const q = state.query.trim().toLowerCase();
  return state.items.filter((it) => {
    if (state.orientation && it.orientation !== state.orientation) return false;
    if (state.onlyCaption && !it.has_caption) return false;
    if (!q) return true;
    return it.id.toLowerCase().includes(q) || String(it.status_id).includes(q) || (it.caption || "").toLowerCase().includes(q);
  });
}

function itemHtml(it) {
  const dims = it.width && it.height ? `${it.width}×${it.height}` : "—";
  const target = state.targetId === it.id ? " is-target" : "";
  const caption = it.caption
    ? `<p class="caption">${esc(it.caption)}${it.caption.length >= 220 ? "…" : ""}</p>`
    : `<p class="no-caption">لا يوجد نص منشور لهذه الصورة — الفكرة تُستخرج من الصورة.</p>`;
  return `
    <article class="item${target}" id="item-${esc(it.id)}" data-id="${esc(it.id)}">
      <div class="preview">
        <img src="${esc(it.image_url)}" alt="الصورة ${esc(it.id)}" loading="lazy" decoding="async" />
      </div>
      <div class="meta">
        <div class="meta-top">
          <span class="item-index">#${String(it.index).padStart(3, "0")}</span>
          <span class="item-id">${esc(it.id)}</span>
          <span class="item-dims">${esc(dims)}</span>
          <span class="tag">${ORIENTATION_LABEL[it.orientation] || "—"}</span>
        </div>
        ${caption}
        <div class="actions">
          <a class="btn primary sm" href="${esc(it.image_url)}" download="${esc(it.image_file)}">تنزيل الصورة</a>
          <button type="button" class="btn outline sm" data-copy="${esc(it.id)}">نسخ البرمبت</button>
          <a class="btn quiet sm" href="${esc(it.item_url)}" target="_blank" rel="noopener">API</a>
          <a class="btn quiet sm" href="${esc(it.prompt_url)}" target="_blank" rel="noopener">البرمبت</a>
        </div>
      </div>
    </article>`;
}

function render() {
  const list = filteredItems();
  const visible = list.slice(0, state.shown);
  els.grid.innerHTML = visible.map(itemHtml).join("");
  els.empty.hidden = list.length !== 0;
  els.loadMore.hidden = list.length <= state.shown;
  els.loadMore.textContent = `عرض المزيد (${fmt(Math.max(0, list.length - state.shown))} متبقية)`;
  els.stats.textContent = `المعروض: ${fmt(visible.length)} من ${fmt(list.length)} صورة مطابقة — إجمالي الفهرس: ${fmt(state.items.length)} صورة`;
}

function renderAll() {
  state.shown = PER_PAGE;
  render();
}

async function copyPrompt(id, btn) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  const original = btn.textContent;
  btn.disabled = true;
  btn.textContent = "جارٍ الجلب…";
  try {
    const res = await fetch(item.prompt_url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.textContent = "تم النسخ";
    toast(`نُسخ البرمبت الكامل للصورة ${id} (${text.length} حرفاً).`, "ok");
    setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 1800);
  } catch (err) {
    btn.textContent = original;
    btn.disabled = false;
    toast(`تعذّر جلب البرمبت: ${err.message}. افتح رابط «البرمبت».`, "err");
  }
}

function pickRandom() {
  if (!state.items.length) return;
  const it = state.items[Math.floor(Math.random() * state.items.length)];
  state.query = it.id;
  state.orientation = "";
  state.onlyCaption = false;
  state.targetId = it.id;
  state.shown = PER_PAGE;
  els.search.value = it.id;
  els.onlyCaption.checked = false;
  els.chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.orientation === "" ? "true" : "false"));
  render();
  const el = document.getElementById(`item-${it.id}`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  toast(`صورة عشوائية: ${it.id}`, "ok");
}

async function init() {
  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.items = Array.isArray(data.items) ? data.items : [];
    const s = data.stats || {};
    const o = s.orientation || {};
    els.stats.textContent =
      `${fmt(state.items.length)} صورة · ${fmt(s.with_caption ?? 0)} لها نص منشور · ` +
      `${fmt(o.landscape ?? 0)} أفقية · ${fmt(o.square ?? 0)} مربعة · ${fmt(o.portrait ?? 0)} عمودية`;

    const params = new URLSearchParams(location.search);
    const deepId = params.get("id");
    if (deepId) {
      state.query = deepId;
      state.targetId = deepId;
      els.search.value = deepId;
    }
    render();
  } catch (err) {
    els.stats.textContent = "تعذّر تحميل الفهرس.";
    els.empty.hidden = false;
    els.empty.textContent = `تعذّر تحميل ${API_URL}: ${err.message}`;
  }
}

els.search.addEventListener("input", (e) => {
  state.query = e.target.value;
  state.targetId = null;
  renderAll();
});
els.chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.orientation = chip.dataset.orientation || "";
    els.chips.forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
    renderAll();
  });
});
els.onlyCaption.addEventListener("change", (e) => { state.onlyCaption = e.target.checked; renderAll(); });
els.loadMore.addEventListener("click", () => { state.shown += PER_PAGE; render(); });
els.random.addEventListener("click", pickRandom);
els.grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-copy]");
  if (btn) copyPrompt(btn.dataset.copy, btn);
});

init();
