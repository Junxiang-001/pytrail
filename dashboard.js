/* ================= 仪表盘初始化和更新 ================= */
function initDashboard() {
  updateDashboard();
  
  // 快速操作按钮点击事件
  document.querySelectorAll('.action-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      const targetTab = document.querySelector(`.tab[data-view="${view}"]`);
      if (targetTab) targetTab.click();
    });
  });
  
  // 建议按钮点击事件监听（需要在updateDashboardSuggestion中绑定）
}

function updateDashboard() {
  // 计算统计数据
  const doneCount = Object.keys(store.done || {}).length;
  const noteCount = Object.keys(store.notes || {}).length;
  const streak = calculateStreak();
  const achievementCount = Object.keys(store.achievements || {}).length;
  const xp = store.xp || 0;
  
  // 更新统计卡片
  const dashTotalChapters = document.getElementById('dashTotalChapters');
  const dashTotalNotes = document.getElementById('dashTotalNotes');
  const dashStreak = document.getElementById('dashStreak');
  const dashAchievements = document.getElementById('dashAchievements');
  
  if (dashTotalChapters) dashTotalChapters.textContent = doneCount;
  if (dashTotalNotes) dashTotalNotes.textContent = noteCount;
  if (dashStreak) dashStreak.textContent = streak;
  if (dashAchievements) dashAchievements.textContent = achievementCount;
  
  // 更新欢迎问候
  updateDashboardGreeting();
  
  // 更新等级卡片
  updateDashboardLevel();
  
  // 更新学习建议
  updateDashboardSuggestion();
  
  // 更新最近成就
  updateDashboardAchievements();
  // 更新学习体检（结果指标，样本不足显示 —）
  updateLearningHealth();
}

function updateDashboardGreeting() {
  const greeting = document.getElementById('dashGreeting');
  const motivation = document.getElementById('dashMotivation');
  if (!greeting || !motivation) return;
  
  const hour = new Date().getHours();
  let timeGreeting = '';
  if (hour < 6) timeGreeting += '深夜了，注意休息哦';
  else if (hour < 12) timeGreeting += '早上好！';
  else if (hour < 14) timeGreeting += '中午好！';
  else if (hour < 18) timeGreeting += '下午好！';
  else if (hour < 22) timeGreeting += '晚上好！';
  else timeGreeting += '夜深了，早点休息';
  
  greeting.textContent = timeGreeting;
  
  const doneCount = Object.keys(store.done || {}).length;
  if (doneCount === 0) {
    motivation.textContent = '开始你的 Python 学习之旅吧！';
  } else if (doneCount < 5) {
    motivation.textContent = '很棒的开始，继续保持！';
  } else if (doneCount < 10) {
    motivation.textContent = '进步神速，你真是个学习天才！';
  } else {
    motivation.textContent = '已经学了这么多了，太厉害了！';
  }
}

function updateDashboardLevel() {
  const xp = store.xp || 0;
  const currentLevel = getCurrentLevel(xp);
  const nextLevel = getNextLevel(xp);
  
  const dashLevelEmoji = document.getElementById('dashLevelEmoji');
  const dashLevelName = document.getElementById('dashLevelName');
  const dashLevelXP = document.getElementById('dashLevelXP');
  const dashXPFill = document.getElementById('dashXPFill');
  const dashXPPercent = document.getElementById('dashXPPercent');
  const dashNextLevel = document.getElementById('dashNextLevel');
  
  if (dashLevelEmoji) dashLevelEmoji.textContent = currentLevel.emoji;
  if (dashLevelName) dashLevelName.textContent = currentLevel.name;
  
  if (nextLevel) {
    const progress = xp - currentLevel.xp;
    const required = nextLevel.xp - currentLevel.xp;
    const percent = Math.round((progress / required) * 100);
    
    if (dashLevelXP) dashLevelXP.textContent = `${xp} / ${nextLevel.xp} XP`;
    if (dashXPFill) dashXPFill.style.width = `${percent}%`;
    if (dashXPPercent) dashXPPercent.textContent = `${percent}%`;
    if (dashNextLevel) dashNextLevel.textContent = `距离「${nextLevel.name}」还差 ${required - progress} XP`;
  } else {
    if (dashLevelXP) dashLevelXP.textContent = `${xp} XP (已满级)`;
    if (dashXPFill) dashXPFill.style.width = '100%';
    if (dashXPPercent) dashXPPercent.textContent = '100%';
    if (dashNextLevel) dashNextLevel.textContent = '🎉 已达到最高等级！';
  }
}

function updateDashboardSuggestion() {
  const suggestion = getPersonalizedSuggestion();
  const suggestionBox = document.getElementById('dashSuggestion');
  if (!suggestionBox) return;
  
  suggestionBox.innerHTML = `
    <div class="suggestion-icon">${suggestion.icon}</div>
    <div class="suggestion-content">
      <h4 class="suggestion-title">${suggestion.title}</h4>
      <p class="suggestion-desc">${suggestion.desc}</p>
      <button class="btn accent btn-suggestion" id="dashSuggestionBtn">立即开始</button>
    </div>
  `;
  
  // 重新绑定按钮事件
  const btn = document.getElementById('dashSuggestionBtn');
  if (btn && suggestion.action) {
    btn.addEventListener('click', suggestion.action);
  }
}

function updateDashboardAchievements() {
  const container = document.getElementById('dashRecentAchievements');
  if (!container) return;
  
  const unlockedAchievements = [];
  Object.entries(ACHIEVEMENTS).forEach(([id, ach]) => {
    if (store.achievements && store.achievements[id]) {
      unlockedAchievements.push(ach);
    }
  });
  
  if (unlockedAchievements.length === 0) {
    container.innerHTML = '<div class="no-achievements-hint">完成学习任务即可解锁成就！</div>';
  } else {
    // 显示最近3个成就
    const recent = unlockedAchievements.slice(-3);
    container.innerHTML = recent.map(ach => `
      <div class="achievement-preview">
        <div class="achievement-preview-icon">${ach.icon}</div>
        <div class="achievement-preview-title">${ach.title}</div>
        <div class="achievement-preview-desc">${ach.desc}</div>
      </div>
    `).join('');
  }
}

/* 学习体检：四个结果指标。样本不足时显示「—」，不拿 0% 冒充成绩。 */
function updateLearningHealth() {
  const container = document.getElementById('learningHealth');
  if (!container) return;

  function rate(numerator, denominator, unit, emptyNote) {
    if (!denominator || denominator <= 0) {
      return { value: '—', percent: 0, empty: true, note: emptyNote };
    }
    const percent = Math.max(0, Math.min(100, Math.round(numerator / denominator * 100)));
    return { value: percent + '%', percent, empty: false, note: `${numerator} / ${denominator} ${unit}` };
  }

  // 练习首答 / 无提示：来自 exercises.js 的只读统计。旧记录缺字段时样本为 0，不猜。
  const health = typeof window.__wbExerciseHealth === 'function' ? window.__wbExerciseHealth() : null;
  const firstTry = health
    ? rate(health.firstTryPassed, health.firstTryKnown, '道首次提交通过', '完成一道练习后开始统计')
    : rate(0, 0, '', '完成一道练习后开始统计');
  const noHint = health
    ? rate(health.hintFree, health.hintKnown, '道首次通过前没看提示', '完成一道练习后开始统计')
    : rate(0, 0, '', '完成一道练习后开始统计');

  // 复习记住率：来自 review.js 累积的 good / hard / again 评分。
  const rs = store.reviewStats && typeof store.reviewStats === 'object' ? store.reviewStats : {};
  const good = Number(rs.good) || 0;
  const again = Number(rs.again) || 0;
  const hard = Number(rs.hard) || 0;
  const review = rate(good, good + again + hard, '次评「记得」', '去复习一张卡评分后开始统计');

  // 课堂动手率：跑过的步骤里，真正改过代码（忽略空白/注释差异）再运行的比例。
  let ranSteps = 0;
  let editedSteps = 0;
  const normalizeTry = typeof window.__wbNormalizeTry === 'function'
    ? window.__wbNormalizeTry
    : (src => String(src || '').trim());
  const chapters = typeof LESSONS !== 'undefined' && Array.isArray(LESSONS) ? LESSONS : [];
  chapters.forEach(ch => {
    const steps = Array.isArray(ch.steps) ? ch.steps : [];
    steps.forEach((step, idx) => {
      if (!store.lessonRun || !store.lessonRun[ch.id] || !store.lessonRun[ch.id][idx]) return;
      ranSteps++;
      const tried = !!(store.lessonTry && store.lessonTry[ch.id] && store.lessonTry[ch.id][idx]);
      const savedCode = store.lessonTryCode && store.lessonTryCode[ch.id] ? store.lessonTryCode[ch.id][idx] : undefined;
      if (tried && typeof savedCode === 'string' && normalizeTry(savedCode) !== normalizeTry(step.code)) editedSteps++;
    });
  });
  const handsOn = rate(editedSteps, ranSteps, '步改过后再运行', '去互动课堂运行一步后开始统计');

  const metrics = [
    Object.assign({ label: '练习首答通过率' }, firstTry),
    Object.assign({ label: '无提示通过率' }, noHint),
    Object.assign({ label: '复习记住率' }, review),
    Object.assign({ label: '课堂动手率' }, handsOn)
  ];

  // 模板里只有固定文案和计算出的数字，不含用户输入，可以直接用 innerHTML。
  container.innerHTML = metrics.map(m => `
    <div class="health-metric${m.empty ? ' is-empty' : ''}">
      <div class="health-metric-top">
        <span class="health-label">${m.label}</span>
        <span class="health-value">${m.value}</span>
      </div>
      <div class="health-bar" aria-hidden="true"><span style="width:${m.percent}%"></span></div>
      <p class="health-note">${m.note}</p>
    </div>
  `).join('');
}
