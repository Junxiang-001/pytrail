/* 实战项目视图（project.js）
 *
 * 平台讲思路，学员在本地跑实现：浏览器版解释器装不了 pandas，
 * 所以这里只给讲解、完整代码、数据集下载和「每步该看到什么」。
 *
 * 数据来自 data-project.js 的 PROJECT 常量。
 * 进度存 localStorage，记录浏览位置、已完成步骤和已领奖励。
 */
(function () {
  if (typeof document === "undefined") { module.exports = {}; return; }

  const STORE_KEY = "wb-project-progress";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, ch =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  /* 数据集按声明的 cols 和 rows 生成 CSV 供下载。
   * 真实数据在 data-project.js 的 sample 里（如果 agent 提供了）；没有就只给表头。 */
  function csvFor(ds) {
    const rows = Array.isArray(ds.sample) && ds.sample.length ? ds.sample : [];
    const head = (ds.cols || []).join(",");
    const body = rows.map(r => (Array.isArray(r) ? r : (ds.cols || []).map(c => r[c]))
      .map(v => {
        const s = String(v == null ? "" : v);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(",")).join("\n");
    return head + (body ? "\n" + body : "");
  }

  function download(name, content, mime) {
    const blob = new Blob([content], { type: mime + ";charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch { return {}; }
  }
  function save(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch { /* 隐私模式 */ }
  }

  function init() {
    const root = document.getElementById("projectApp");
    if (!root) return;
    const P = typeof PROJECT !== "undefined" ? PROJECT : null;
    if (!P || !Array.isArray(P.steps) || !P.steps.length) {
      root.innerHTML = `<p class="pj-empty">项目数据还没加载。检查 data-project.js 有没有引入。</p>`;
      return;
    }

    let progress = load();
    progress[P.id] ??= { done: [], step: 0, notes: {} };
    const st = progress[P.id];

    // 完成数量和浏览位置相互独立。全部完成后，数量已经超出步骤下标范围。
    const validStep = i => Number.isInteger(i) && i >= 0 && i < P.steps.length;
    let cur = validStep(st.step) ? st.step : 0;
    // 旧版只保存勾选记录，已完成的步骤视为已领过奖励。
    st.rewarded ??= st.done.slice();
    st.rubric ??= {};

    function render() {
      const step = P.steps[cur];
      const doneCount = st.done.length;
      const rubricDone = (P.rubric || []).filter(item => st.rubric[item.id]).length;
      const pct = Math.round(doneCount / P.steps.length * 100);

      root.innerHTML = `
        <header class="pj-head">
          <div>
            <h2 class="view-title">${esc(P.title)}</h2>
            <p class="view-desc">${esc(P.subtitle || "")}</p>
          </div>
          <div class="pj-meta">
            <span class="pj-chip">约 ${esc(P.minutes || 90)} 分钟</span>
            <span class="pj-chip">${P.steps.length} 步</span>
            ${(P.env || []).map(e => `<span class="pj-chip is-env">${esc(e)}</span>`).join("")}
          </div>
        </header>

        <div class="pj-progress">
          <div class="pj-bar"><i style="width:${pct}%"></i></div>
          <span class="pj-pct">${doneCount} / ${P.steps.length} 步已完成</span>
        </div>

        <section class="pj-why">
          <div class="pj-card">
            <h3>为什么做这个</h3>
            <p>${esc(P.scene || "")}</p>
          </div>
          <div class="pj-card">
            <h3>做完你手里有什么</h3>
            <p>${esc(P.outcome || "")}</p>
          </div>
        </section>

        <section class="pj-data">
          <h3>先下载数据</h3>
          <p class="pj-hint">这两个文件是示例数据，里面故意埋了 4 种差异——这正是要核对出来的东西。下载后放到同一个文件夹里。</p>
          <div class="pj-files">
            ${(P.datasets || []).map((ds, i) => `
              <div class="pj-file">
                <div class="pj-file-head">
                  <strong>${esc(ds.name)}</strong>
                  <span>${esc(ds.rows || 0)} 行</span>
                </div>
                <p>${esc(ds.desc || "")}</p>
                <p class="pj-cols">列：${(ds.cols || []).map(esc).join(" · ")}</p>
                <button class="btn small" data-pj-dl="${i}" type="button">下载 ${esc(ds.name)}</button>
              </div>`).join("")}
          </div>
        </section>

        <section class="pj-step">
          <div class="pj-step-nav">
            ${P.steps.map((s, i) => `
              <button class="pj-dot${i === cur ? " is-cur" : ""}${st.done.includes(i) ? " is-done" : ""}"
                data-pj-goto="${i}" type="button" title="${esc(s.t)}"
                aria-label="第 ${i + 1} 步${st.done.includes(i) ? "（已完成）" : ""}"
                aria-current="${i === cur ? "step" : "false"}">${i + 1}</button>`).join("")}
          </div>

          <article class="pj-step-body">
            <h3>${esc(step.t)}</h3>
            <p class="pj-goal">${esc(step.goal || "")}</p>

            <div class="pj-code-wrap">
              <div class="pj-code-bar">
                <span>${esc(String(cur + 1).padStart(2, "0"))}_${esc(P.id)}.py</span>
                <button class="btn small" data-pj-copy type="button">复制</button>
              </div>
              <pre class="res-out"><code>${esc(step.code)}</code></pre>
            </div>

            <div class="pj-explain">
              <div class="pj-box">
                <h4>为什么这么写</h4>
                <p>${esc(step.why || "")}</p>
              </div>
              ${step.pitfall ? `<div class="pj-box is-warn"><h4>容易踩的坑</h4><p>${esc(step.pitfall)}</p></div>` : ""}
              <div class="pj-box is-ok">
                <h4>怎么确认做对了</h4>
                <p>${esc(step.verify || "")}</p>
              </div>
              ${step.output ? `
              <div class="pj-box is-out">
                <h4>应该看到什么</h4>
                <pre class="res-out"><code>${esc(step.output.replace(/\n$/, ""))}</code></pre>
              </div>` : ""}
            </div>

            <div class="pj-actions">
              <button class="btn" data-pj-prev type="button" ${cur === 0 ? "disabled" : ""}>← 上一步</button>
              <button class="btn ${st.done.includes(cur) ? "" : "accent"}" data-pj-done type="button">
                ${st.done.includes(cur) ? "已完成 ✓" : "这步做完了"}
              </button>
              <button class="btn" data-pj-next type="button" ${cur === P.steps.length - 1 ? "disabled" : ""}>下一步 →</button>
            </div>
          </article>
        </section>

        <section class="pj-tail">
          <div class="pj-card">
            <h3>交付物</h3>
            <p>${esc(P.deliver || "")}</p>
          </div>
          ${(P.extend || []).length ? `
          <div class="pj-card">
            <h3>还能往下做什么</h3>
            <ul class="pj-extend">${P.extend.map(e => `<li>${esc(e)}</li>`).join("")}</ul>
          </div>` : ""}
          ${(P.rubric || []).length ? `
          <div class="pj-card pj-rubric${rubricDone === P.rubric.length ? " is-complete" : ""}">
            <h3>验收清单 <span class="pj-rubric-progress" data-pj-rubric-progress>${rubricDone} / ${P.rubric.length}</span></h3>
            <p class="pj-rubric-hint">自己逐项确认，全部能勾上再写进简历；勾选只做自查，不发经验值。</p>
            <div class="pj-rubric-list">${P.rubric.map(item => `
              <label class="pj-rubric-item"><input type="checkbox" data-pj-rubric="${esc(item.id)}"${st.rubric[item.id] ? " checked" : ""}><span>${esc(item.label)}</span></label>`).join("")}
            </div>
          </div>` : ""}
        </section>

        <p class="pj-foot">这个项目要在本地跑：浏览器版解释器装不了 pandas。学完每一步的思路，把代码复制到 .py 文件里，在终端 <code>python 文件名.py</code>。</p>
      `;
    }

    root.addEventListener("change", e => {
      const cb = e.target.closest ? e.target.closest("[data-pj-rubric]") : null;
      if (!cb || !Array.isArray(P.rubric)) return;
      const item = P.rubric.find(x => x.id === cb.dataset.pjRubric);
      if (!item) return;
      st.rubric ??= {};
      st.rubric[item.id] = cb.checked;
      save(progress);
      const done = P.rubric.filter(x => st.rubric[x.id]).length;
      const prog = root.querySelector("[data-pj-rubric-progress]");
      if (prog) prog.textContent = `${done} / ${P.rubric.length}`;
      const card = root.querySelector(".pj-rubric");
      if (card) card.classList.toggle("is-complete", done === P.rubric.length);
      if (done === P.rubric.length && cb.checked && typeof toast === "function") {
        toast("验收清单全部确认，可以交付了");
      }
    });

    root.addEventListener("click", e => {
      const t = e.target;
      const dl = t.closest("[data-pj-dl]");
      if (dl) {
        const ds = P.datasets[Number(dl.dataset.pjDl)];
        download(ds.name, csvFor(ds), "text/csv");
        if (typeof toast === "function") toast(`已下载 ${ds.name}，放到你的代码同一个文件夹`);
        return;
      }
      const goto = t.closest("[data-pj-goto]");
      if (goto) { cur = +goto.dataset.pjGoto; st.step = cur; save(progress); render(); return; }
      if (t.closest("[data-pj-copy]")) {
        const text = P.steps[cur].code;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            if (typeof toast === "function") toast("已复制，粘贴到你的 .py 文件里");
          }).catch(() => { /* 剪贴板不可用就不提示 */ });
        }
        return;
      }
      if (t.closest("[data-pj-prev]")) { if (cur > 0) { cur--; st.step = cur; save(progress); render(); } return; }
      if (t.closest("[data-pj-next]")) { if (cur < P.steps.length - 1) { cur++; st.step = cur; save(progress); render(); } return; }
      if (t.closest("[data-pj-done]")) {
        if (st.done.includes(cur)) {
          st.done = st.done.filter(i => i !== cur);
        } else {
          st.done.push(cur);
          if (!st.rewarded.includes(cur) && typeof addXP === "function") {
            st.rewarded.push(cur);
            addXP(8, "项目进度");
          }
          if (typeof toast === "function") toast(`第 ${cur + 1} 步完成`);
        }
        save(progress);
        render();
        return;
      }
    });

    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
