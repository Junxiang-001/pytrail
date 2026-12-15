/* 本机实操作业渲染（localwork.js）
 * 第 10 / 15 / 16 / 17 章：浏览器教室只有等价模型，这里给出必须在本机 Python 真跑的作业。
 * 数据：data-localwork.js。完成状态写进主记录 store.localWork[chId] = { done, doneAt, rewarded }，随备份/本机自动保存。
 * 依赖 app.js 的 store / save / markToday / addXP / toast。
 */
(function () {
  "use strict";
  if (typeof document === "undefined") return;

  const has = () => typeof LOCAL_WORK !== "undefined" && typeof store !== "undefined";
  const escH = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function toastMsg(msg) { if (typeof toast === "function") toast(msg); }

  function copyText(text, okMsg) {
    const done = () => toastMsg(okMsg);
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      if (ok) done(); else toastMsg("复制失败，请手动选中代码复制");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function recordOf(chId) {
    store.localWork ??= {};
    if (!store.localWork[chId] || typeof store.localWork[chId] !== "object") store.localWork[chId] = {};
    return store.localWork[chId];
  }

  function renderLocalWork(chId) {
    const box = document.getElementById("chapterLocalWork");
    if (!box) return;
    const task = has() ? LOCAL_WORK[chId] : null;
    if (!task) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    const rec = recordOf(chId);
    const done = !!rec.done;
    box.innerHTML = `
      <details class="lw${done ? " is-done" : ""}"${done ? "" : " open"}>
        <summary class="lw-summary">
          <span class="lw-summary-main"><span class="lw-badge">💻 本机实操</span><span class="lw-title">${escH(task.title)}</span><span class="lw-done-chip"${done ? "" : " hidden"}>已完成 ✓</span></span>
          <span class="lw-meta-line">${escH(task.time)} · ${escH(task.needs)}</span>
        </summary>
        <div class="lw-body">
          <p class="lw-mission">${escH(task.mission)}</p>
          <div class="lw-meta"><span><b>准备文件</b></span><button class="btn small" type="button" data-lw-copy="setup">复制准备说明</button></div>
          <pre class="lw-pre"><code>${escH(task.setup)}</code></pre>
          <div class="lw-meta"><span><b>完整代码</b> · 另存为 <code>${escH(task.fileName)}</code></span><button class="btn small" type="button" data-lw-copy="code">复制代码</button></div>
          <pre class="lw-pre lw-code"><code>${escH(task.code)}</code></pre>
          <p class="lw-run"><b>运行：</b><code>${escH(task.runCommand)}</code></p>
          <div class="lw-check">
            <h4>应该看到</h4>
            <pre class="lw-pre lw-out"><code>${escH(task.expected)}</code></pre>
            <p>${escH(task.verify)}</p>
            <p class="lw-artifact">核对产物：${task.artifacts.map(a => `<code>${escH(a)}</code>`).join("、")}</p>
          </div>
          <label class="lw-done"><input type="checkbox" id="lwDone"${done ? " checked" : ""}> 我在本机真跑过，并看到了上面的结果</label>
        </div>
      </details>`;

    box.onclick = (e) => {
      const btn = e.target.closest && e.target.closest("[data-lw-copy]");
      if (!btn) return;
      if (btn.dataset.lwCopy === "setup") copyText(task.setup, "已复制准备说明");
      else copyText(task.code, "已复制代码，保存为 " + task.fileName + " 后在本机运行");
    };

    box.onchange = (e) => {
      if (!e.target || e.target.id !== "lwDone") return;
      const recNow = recordOf(chId);
      const first = e.target.checked && !recNow.done;
      recNow.done = e.target.checked;
      if (e.target.checked) recNow.doneAt = typeof todayStr === "function" ? todayStr() : new Date().toISOString().slice(0, 10);
      else delete recNow.doneAt;
      if (typeof save === "function") save();
      if (typeof markToday === "function") markToday();
      if (first && !recNow.rewarded && typeof addXP === "function") {
        recNow.rewarded = true;
        addXP(8, "完成本机实操作业");
      } else if (typeof checkAchievements === "function") {
        checkAchievements();
      }
      const det = box.querySelector(".lw");
      if (det) det.classList.toggle("is-done", recNow.done);
      const chip = box.querySelector(".lw-done-chip");
      if (chip) chip.hidden = !recNow.done;
      if (e.target.checked) toastMsg("记下了。这一章的真实文件才算你真的跑过。");
      window.dispatchEvent(new CustomEvent("wb-progress"));
    };
  }

  window.__wbRenderLocalWork = renderLocalWork;
  window.__wbLocalWorkStats = () => {
    if (!has()) return { total: 0, done: 0, chapters: [] };
    const chapters = Object.keys(LOCAL_WORK).filter((k) => !!(store.localWork && store.localWork[k] && store.localWork[k].done));
    return { total: Object.keys(LOCAL_WORK).length, done: chapters.length, chapters };
  };

  /* 首次渲染：app.js 早于本文件加载，这里补上当前章节的本机作业 */
  if (typeof curChapter !== "undefined" && has()) renderLocalWork(curChapter);
})();
