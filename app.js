let state = {
  city: 'ALL',
  domainFilter: 'ALL',
  playFilter: 'ALL',
  happeningFilter: 'ALL',
  grade: 'G3-G4',
  area: 'ALL',
  enrolled: new Set(['reading']),
  learnPref: 4.0,
  partPref: 4.0,
  compareIds: []
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isHappeningExpired(item) {
  if (item.status === 'ended') return true;
  if (!item.deadline || item.deadline === 'ongoing') return false;
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-');
  return item.deadline < today;
}

function renderHapSegments(segments) {
  return (segments || []).map(seg => {
    if (seg.type === 'link') {
      return `<a href="${escapeHtml(seg.url)}" target="_blank" rel="noopener noreferrer" class="text-[#1d6fa5] hover:text-[#49a5de] hover:underline font-medium">${escapeHtml(seg.text)}</a>`;
    }
    if (seg.type === 'bold') {
      return `<strong class="font-semibold text-[var(--foreground)]">${escapeHtml(seg.text)}</strong>`;
    }
    return `<span>${escapeHtml(seg.text)}</span>`;
  }).join('');
}

function filterHappening(type) {
  state.happeningFilter = type;
  document.querySelectorAll('.hap-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.hap === type));
  renderHappeningItems();
}

function renderHappeningItems() {
  const ul = document.getElementById('happeningList');
  if (!ul) return;
  const raw = typeof happeningItems !== 'undefined' ? happeningItems : [];

  const sorted = raw.slice().sort((a, b) => {
    const expA = isHappeningExpired(a) ? 1 : 0;
    const expB = isHappeningExpired(b) ? 1 : 0;
    if (expA !== expB) return expA - expB;
    return (b.updatedAt || '').localeCompare(a.updatedAt || '');
  });

  const activeCount = sorted.filter(it => !isHappeningExpired(it)).length;
  const badgeEl = document.getElementById('happeningBadge');
  if (badgeEl) badgeEl.textContent = sorted.length ? `(${activeCount})` : '';
  const countEl = document.getElementById('happeningActiveCount');
  if (countEl) countEl.textContent = `进行中 ${activeCount} 项`;

  const filtered = sorted.filter(it => {
    const exp = isHappeningExpired(it);
    if (state.happeningFilter === 'active' && exp) return false;
    if (state.happeningFilter === 'ended' && !exp) return false;
    return true;
  });

  if (!filtered.length) {
    ul.innerHTML = `<li class="text-xs text-[var(--muted-foreground)] py-3">当前筛选条件下暂无动态。</li>`;
    return;
  }

  ul.innerHTML = filtered.map(item => {
    const expired = isHappeningExpired(item);
    const statusPill = expired
      ? `<span class="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200 font-medium shrink-0">已截止</span>`
      : `<span class="text-[11px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium shrink-0">🔥 进行中</span>`;
    const titleHtml = item.url
      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="text-sm font-bold ${expired ? 'text-slate-500' : 'text-[#1d6fa5] hover:text-[#49a5de]'} hover:underline">${escapeHtml(item.title)}</a>`
      : `<span class="text-sm font-bold">${escapeHtml(item.title)}</span>`;
    const tagsHtml = (item.tags || []).map(t =>
      `<span class="text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">${escapeHtml(t)}</span>`
    ).join('');
    const detailsHtml = (item.details || []).length
      ? `<ul class="list-disc pl-5 space-y-1 text-xs leading-relaxed text-[var(--foreground)] mt-1.5">
           ${item.details.map(d => `<li>${d.segments ? renderHapSegments(d.segments) : escapeHtml(d.text)}</li>`).join('')}
         </ul>`
      : '';
    const orgLink = item.relatedOrg
      ? `<a href="https://edu.junjie.live/?lib=ngo&q=${encodeURIComponent(item.relatedOrg)}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-[#1d6fa5] hover:text-[#49a5de] hover:underline font-medium">🏛️ 在教育资源库查看：${escapeHtml(item.relatedOrg)} ↗</a>`
      : '<span></span>';
    const srcBtn = item.url
      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded bg-[#49a5de] text-white text-xs font-medium hover:opacity-90 no-underline shrink-0">${escapeHtml(item.linkLabel || '查看详情')} ↗</a>`
      : '';

    return `
      <li class="space-y-2 ${expired ? 'opacity-65' : ''}">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5 min-w-0">
            ${statusPill}
            ${titleHtml}
          </div>
          <span class="text-[11px] text-[var(--muted-foreground)] shrink-0">更新：${escapeHtml(item.updatedAt || '未知')}</span>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-xs">
          ${item.recruitWindow ? `<span class="px-2 py-0.5 rounded bg-[#eef7fc] text-[#1d6fa5] border border-[#49a5de]/30 font-medium">📅 ${escapeHtml(item.recruitWindow)}</span>` : ''}
          ${tagsHtml}
        </div>
        ${detailsHtml}
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          ${orgLink}
          ${srcBtn}
        </div>
      </li>
    `;
  }).join('');
}

function runMatchEngine() {
  const list = courses.filter(c => {
    if (state.city !== 'ALL' && c.city !== state.city) return false;
    if (state.domainFilter !== 'ALL' && c.domain !== state.domainFilter) return false;
    return true;
  });

  const evaluated = list.map(c => {
    const gradeMatch = state.grade === 'ALL' || c.grades.includes(state.grade);
    const areaMatch =
      state.area === 'ALL' ||
      c.formatType === state.area ||
      (c.alsoFormats && c.alsoFormats.includes(state.area));

    const isSameDomain = state.enrolled.has(c.domain);
    let relationTag = '新领域探索';
    let relationNote = '孩子暂未接触过这个方向，可以作为新的兴趣探索尝试。';

    if (isSameDomain) {
      relationTag = '同方向参考';
      relationNote = `孩子已在参与【${DOMAIN_NAMES[c.domain]}】，可对比这门课不同的教学方式或${c.formatType}形式。`;
    } else if (state.enrolled.size > 0) {
      relationTag = '跨领域搭配';
      relationNote = `和孩子正在参与的【${Array.from(state.enrolled).map(d => DOMAIN_NAMES[d]).join(' / ')}】很搭，能形成能力互补。`;
    }

    const dist = Math.hypot(c.learningMode - state.learnPref, c.participation - state.partPref);
    let fitLabel = '高度契合';
    if (dist > 2.2) fitLabel = '风格不同 · 供参考';
    else if (dist > 1.2) fitLabel = '风格相近';

    let score = 100 - dist * 15;
    if (!gradeMatch) score -= 35;
    if (!areaMatch) score -= 25;
    if (!isSameDomain && state.enrolled.size > 0) score += 10;
    if (c.sourceType === 'real') score += 6;
    else if (c.sourceType === 'curated') score += 3;

    return { ...c, gradeMatch, areaMatch, isSameDomain, relationTag, relationNote, fitLabel, score };
  }).sort((a, b) => b.score - a.score);

  document.getElementById('courseCountLabel').textContent = `精选 ${evaluated.length} 门课程`;
  renderAlgoExplanation(evaluated);
  renderCoursesList(evaluated);
}

function sourceBadge(c) {
  if (c.sourceType === 'real') return '✅ 实地旁听';
  if (c.sourceType === 'curated') return '📌 公开课研档案';
  return '社区收录';
}

function renderAlgoExplanation() {
  const box = document.getElementById('algoExplanationBox');
  const enrolledText = state.enrolled.size
    ? Array.from(state.enrolled).map(d => DOMAIN_NAMES[d]).join('、')
    : '暂未勾选在学活动';

  box.innerHTML = `
    <span class="font-semibold text-[#49a5de]">为你整理：</span>
    已按「${state.grade === 'ALL' ? '不限学段' : state.grade} · ${state.area === 'ALL' ? '线下+线上' : state.area}」筛选，并结合孩子正在参加的【${enrolledText}】标出适合搭配或对比的课程。
  `;

  const inlineAdv = document.getElementById('progressionAdviceInline');
  if (state.enrolled.has('reading') && !state.enrolled.has('math_sci')) {
    inlineAdv.textContent = '🌱 搭配灵感：喜欢阅读思辨的孩子，不妨试试动手做数学、戏剧或周末飞盘。';
  } else {
    inlineAdv.textContent = '🌱 点击任意课程标题，可查看课堂真实片段、课程特色画像与“谁可能不适合”。';
  }
}

function renderCoursesList(list) {
  const ul = document.getElementById('courseMatchList');
  if (!list.length) {
    ul.innerHTML = `<li class="text-xs text-[var(--muted-foreground)] py-4">当前筛选条件下暂无课程，欢迎点击右侧“提名想了解的素养课程”告诉我们！</li>`;
    return;
  }

  ul.innerHTML = list.map(c => {
    const isChecked = state.compareIds.includes(c.id);
    return `
      <li class="flex items-start gap-3">
        <div class="w-8 h-8 rounded bg-[#49a5de]/15 text-[#49a5de] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#49a5de]/30">
          ${c.avatarText}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <a href="javascript:void(0)" onclick="openDetailModal('${c.id}')" class="font-semibold text-sm hover:text-[#49a5de] leading-snug">
              ${c.org} · ${c.title}
            </a>
            <span class="rank-badge shrink-0">${c.fitLabel}</span>
          </div>
          <p class="text-xs text-[var(--muted-foreground)] mt-1">${c.oneLiner}</p>

          <div class="mt-2 p-2 rounded bg-[var(--background)] border border-[var(--border)] text-[11px] space-y-1">
            <div>
              <span class="font-semibold text-[#49a5de]">[${c.relationTag}]</span>
              <span>${c.relationNote}</span>
            </div>
            <div class="text-[var(--muted-foreground)]">
              <span class="font-semibold text-amber-700">⚠ 可能不适合：</span>${c.notSuitableFor}
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 mt-1.5 text-[11px] text-[var(--muted-foreground)]">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[#49a5de]">${DOMAIN_NAMES[c.domain]}</span>
              <span>· ${c.city} / ${c.formatType}</span>
              <span>· ${sourceBadge(c)}</span>
              ${!c.gradeMatch ? '<span class="px-1.5 rounded border border-[var(--border)]">其他学段</span>' : ''}
              ${!c.areaMatch ? '<span class="px-1.5 rounded border border-[var(--border)]">其他形式</span>' : ''}
            </div>
            <label class="inline-flex items-center gap-1 cursor-pointer select-none">
              <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCompare('${c.id}')" />
              <span>加入对比</span>
            </label>
          </div>
        </div>
      </li>
    `;
  }).join('');
}

function renderPlayActivities() {
  const filtered = playActivities.filter(p => {
    if (state.city !== 'ALL' && p.city !== state.city) return false;
    if (state.playFilter !== 'ALL' && p.type !== state.playFilter) return false;
    return true;
  });
  const ul = document.getElementById('playActivitiesList');
  if (!filtered.length) {
    ul.innerHTML = `<li class="text-xs text-[var(--muted-foreground)] py-3">该地区或分类暂未发布活动，欢迎点击右上角“+ 发起约玩”。</li>`;
    return;
  }
  ul.innerHTML = filtered.map(p => `
    <li class="flex items-start justify-between gap-3">
      <div class="space-y-1 flex-1">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-[11px] px-1.5 py-0.5 rounded bg-[#49a5de]/15 text-[#49a5de] font-medium">${p.type}</span>
          <span class="text-[11px] px-1.5 py-0.5 rounded border border-[var(--border)]">${p.city} · ${p.area}</span>
          <span class="text-sm font-semibold">${p.title}</span>
        </div>
        <div class="text-xs text-[var(--muted-foreground)]">
          🕒 ${p.time} ｜ 适合 ${p.age} ｜ 发起人：${p.host} ｜ ${p.note}
        </div>
      </div>
      <div class="text-right shrink-0 space-y-1">
        <div class="text-xs text-[var(--muted-foreground)]">${p.joined}/${p.cap} 组</div>
        <button onclick="joinPlay('${p.id}')" class="px-2.5 py-1 rounded text-xs bg-[#49a5de] text-white hover:opacity-90">举手参加</button>
      </div>
    </li>
  `).join('');
}

function renderServiceLogs() {
  document.getElementById('logsList').innerHTML = serviceLogs.map(log => `
    <li class="flex items-start gap-3">
      <div class="w-8 h-8 rounded bg-[#49a5de] text-white font-bold text-xs flex items-center justify-center shrink-0">记</div>
      <div class="flex-1">
        <div class="text-sm">
          <span class="font-semibold text-[#49a5de]">${log.user}</span>：${log.action}@<a href="javascript:void(0)" onclick="openDetailModal('${log.courseId}')" class="font-semibold hover:underline text-[#49a5de]">${log.place}</a>
        </div>
        <div class="flex justify-between text-[11px] text-[var(--muted-foreground)] mt-0.5">
          <span>${log.time}</span><span>${log.tag}</span>
        </div>
        <p class="text-xs mt-1 leading-relaxed">${log.summary}</p>
      </div>
    </li>
  `).join('');
}

function renderExchange() {
  const filtered = exchangePosts.filter(e => state.city === 'ALL' || e.city === state.city || state.city === '线上');
  document.getElementById('exchangeList').innerHTML = filtered.map(e => `
    <li class="space-y-1">
      <div class="flex items-start justify-between gap-2">
        <span class="text-sm font-semibold">${e.title}</span>
        <span class="rank-badge shrink-0">${e.replies} 讨论</span>
      </div>
      <p class="text-xs text-[var(--muted-foreground)]">${e.snippet}</p>
      <div class="text-[11px] text-[var(--muted-foreground)]">${e.author} · ${e.city} · ${e.time}</div>
    </li>
  `).join('');
}

function renderWishes() {
  document.getElementById('wishesGrid').innerHTML = wishes.map(w => `
    <div class="rounded border border-[var(--border)] p-2.5 flex flex-col justify-between gap-2 bg-[var(--background)]">
      <div>
        <span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#49a5de]/15 text-[#49a5de] font-medium mb-1">${w.badge}</span>
        <div class="text-xs leading-snug font-medium">${w.title}</div>
      </div>
      <button onclick="voteWish('${w.id}')" class="text-[11px] text-left text-[#49a5de] hover:underline">👍 我也想了解 (${w.votes})</button>
    </div>
  `).join('');
}

function renderFeeds() {
  document.getElementById('feedList').innerHTML = communityFeeds.map(f => `
    <li class="flex items-start gap-2.5 text-xs">
      <span class="px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--background)] shrink-0">${f.city}</span>
      <div class="flex-1 leading-relaxed">
        <span class="font-semibold text-[#49a5de]">${f.user}</span>：${f.text}
        <span class="text-[11px] text-[var(--muted-foreground)] ml-2">${f.time}</span>
      </div>
    </li>
  `).join('');
}

function renderDocs() {
  const docs = courses.filter(c => c.sourceType === 'real' || c.sourceType === 'curated');
  document.getElementById('docsList').innerHTML = docs.map(c => `
    <li class="flex items-start gap-2.5">
      <div class="w-7 h-7 rounded bg-[#49a5de]/15 text-[#49a5de] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${c.avatarText}</div>
      <div class="flex-1 min-w-0">
        <a href="javascript:void(0)" onclick="openDetailModal('${c.id}')" class="text-xs font-semibold hover:text-[#49a5de] block leading-snug">${c.title}</a>
        <div class="flex justify-between text-[11px] text-[var(--muted-foreground)] mt-0.5">
          <span>${c.visitDate}</span><span class="text-[#49a5de]">${c.org.split('（')[0]}</span>
        </div>
        <p class="text-[11px] text-[var(--muted-foreground)] mt-1 line-clamp-2">${c.fullNoteSummary}</p>
      </div>
    </li>
  `).join('');
}

function onCityChange(val) {
  state.city = val;
  document.getElementById('citySelector').value = val;
  runMatchEngine();
  renderPlayActivities();
  renderExchange();
}

function selectDomainFilter(dom) {
  state.domainFilter = dom;
  document.querySelectorAll('.dom-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.dom === dom));
  runMatchEngine();
}

function filterPlay(type) {
  state.playFilter = type;
  document.querySelectorAll('.play-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.play === type));
  renderPlayActivities();
}

function joinPlay(id) {
  const item = playActivities.find(p => p.id === id);
  if (item && item.joined < item.cap) {
    item.joined += 1;
    renderPlayActivities();
  }
}

function selectGrade(val) {
  state.grade = val;
  document.querySelectorAll('.grade-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.val === val));
  runMatchEngine();
}

function selectArea(val) {
  state.area = val;
  document.querySelectorAll('.area-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.val === val));
  runMatchEngine();
}

function toggleEnrolled(dom) {
  if (state.enrolled.has(dom)) state.enrolled.delete(dom);
  else state.enrolled.add(dom);
  document.querySelectorAll('.enrolled-btn').forEach(b => b.classList.toggle('chip-active', state.enrolled.has(b.dataset.val)));
  runMatchEngine();
}

function updateSliders() {
  state.learnPref = parseFloat(document.getElementById('learnSlider').value);
  state.partPref = parseFloat(document.getElementById('partSlider').value);
  document.getElementById('learnLabel').textContent = `${state.learnPref >= 3.5 ? '偏探索建构' : state.learnPref <= 2.5 ? '偏讲授训练' : '均衡'} (${state.learnPref})`;
  document.getElementById('partLabel').textContent = `${state.partPref >= 3.5 ? '偏儿童主动' : state.partPref <= 2.5 ? '偏引导推进' : '均衡'} (${state.partPref})`;
  runMatchEngine();
}

function resetMatchDefaults() {
  state.grade = 'G3-G4';
  state.area = 'ALL';
  state.enrolled = new Set(['reading']);
  document.getElementById('learnSlider').value = 4.0;
  document.getElementById('partSlider').value = 4.0;
  selectGrade('G3-G4');
  selectArea('ALL');
  document.querySelectorAll('.enrolled-btn').forEach(b => b.classList.toggle('chip-active', state.enrolled.has(b.dataset.val)));
  updateSliders();
}

function scrollToSec(id, el) {
  if (el) {
    document.querySelectorAll('.subnav-link').forEach(a => {
      a.classList.toggle('active', a === el);
      a.classList.toggle('text-[var(--muted-foreground)]', a !== el);
    });
  }
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function handleSearch(q) {
  const term = q.trim().toLowerCase();
  const banner = document.getElementById('searchBanner');
  if (!term) { banner.classList.add('hidden'); return; }
  document.getElementById('searchKeywordLabel').textContent = q.trim();
  const courseHits = courses.filter(c => [c.org, c.title, c.oneLiner, c.fullNoteSummary, ...c.highlights].join(' ').toLowerCase().includes(term));
  const playHits = playActivities.filter(p => [p.title, p.area, p.type, p.note].join(' ').toLowerCase().includes(term));
  const hapHits = (typeof happeningItems !== 'undefined' ? happeningItems : []).filter(h =>
    [h.title, h.recruitWindow, h.relatedOrg, ...(h.tags || []), ...(h.details || []).map(d => d.text)].join(' ').toLowerCase().includes(term)
  );

  const html = [
    ...hapHits.map(h => `
      <button onclick="scrollToSec('sec-happening'); clearSearch();" class="text-left p-2.5 rounded border border-[var(--border)] bg-[var(--background)] hover:border-[#49a5de]">
        <div class="text-xs font-bold text-[#1d6fa5]">[正在发生] ${escapeHtml(h.title)}</div>
        <div class="text-[11px] text-[var(--muted-foreground)] mt-1">${escapeHtml(h.recruitWindow || '')} · 更新 ${escapeHtml(h.updatedAt || '')}</div>
      </button>
    `),
    ...courseHits.map(c => `
      <button onclick="openDetailModal('${c.id}')" class="text-left p-2.5 rounded border border-[var(--border)] bg-[var(--background)] hover:border-[#49a5de]">
        <div class="text-xs font-bold text-[#49a5de]">[课程] ${c.org} · ${c.title}</div>
        <div class="text-[11px] text-[var(--muted-foreground)] mt-1 line-clamp-2">${c.highlights[0] || c.oneLiner}</div>
      </button>
    `),
    ...playHits.map(p => `
      <button onclick="scrollToSec('sec-play'); clearSearch();" class="text-left p-2.5 rounded border border-[var(--border)] bg-[var(--background)] hover:border-[#49a5de]">
        <div class="text-xs font-bold text-[#49a5de]">[一起玩 · ${p.area}] ${p.title}</div>
        <div class="text-[11px] text-[var(--muted-foreground)] mt-1">${p.time} · ${p.age}</div>
      </button>
    `)
  ];
  document.getElementById('searchResultsList').innerHTML = html.length ? html.join('') : `<div class="text-xs text-[var(--muted-foreground)]">暂未找到相关内容，欢迎发起心愿或约玩活动。</div>`;
  banner.classList.remove('hidden');
}

function clearSearch() {
  document.getElementById('globalSearchInput').value = '';
  handleSearch('');
}

function toggleCompare(id) {
  if (state.compareIds.includes(id)) state.compareIds = state.compareIds.filter(x => x !== id);
  else {
    if (state.compareIds.length >= 2) state.compareIds.shift();
    state.compareIds.push(id);
  }
  document.getElementById('compareTriggerBtn').classList.toggle('hidden', state.compareIds.length < 2);
  runMatchEngine();
}

function openCompareModal() {
  if (state.compareIds.length < 2) return;
  const [a, b] = state.compareIds.map(id => courses.find(c => c.id === id));
  const rows = [
    ['机构与课程', `${a.org} · ${a.title}`, `${b.org} · ${b.title}`],
    ['素养领域', DOMAIN_NAMES[a.domain], DOMAIN_NAMES[b.domain]],
    ['形式与地区', `${a.city} · ${a.schedule}`, `${b.city} · ${b.schedule}`],
    ['学习方式 (1讲授~5探索)', a.learningMode, b.learningMode],
    ['参与空间 (1引导~5自主)', a.participation, b.participation],
    ['生活延展 / 协作互动', `${a.lifeExt} / ${a.socialInt}`, `${b.lifeExt} / ${b.socialInt}`],
    ['✅ 谁会爱上这门课', a.suitableFor, b.suitableFor],
    ['⚠ 谁可能不适合', a.notSuitableFor, b.notSuitableFor]
  ];
  document.getElementById('compareTableBody').innerHTML = `
    <table class="w-full text-xs border-collapse">
      <tbody>
        ${rows.map(([k, va, vb]) => `
          <tr class="border-b border-[var(--border)]">
            <td class="py-2 pr-3 font-semibold text-[var(--muted-foreground)] w-1/4 align-top">${k}</td>
            <td class="py-2 px-3 w-[37.5%] align-top">${va}</td>
            <td class="py-2 pl-3 w-[37.5%] align-top">${vb}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  document.getElementById('compareModal').classList.remove('hidden');
}

function closeCompareModal() { document.getElementById('compareModal').classList.add('hidden'); }

function openDetailModal(courseId) {
  const c = courses.find(x => x.id === courseId);
  if (!c) return;
  const related = courses.filter(o => o.id !== c.id).slice(0, 2);
  document.getElementById('modalTitleHeader').textContent = `${c.org} · ${c.title}`;
  const bar = (val, l, r) => `
    <div>
      <div class="flex justify-between text-[11px] mb-1"><span>${l}</span><span class="font-bold text-[#49a5de]">${val}/5</span><span>${r}</span></div>
      <div class="h-1.5 rounded bg-[var(--background)] border border-[var(--border)] overflow-hidden">
        <div class="h-full bg-[#49a5de]" style="width:${(val/5)*100}%"></div>
      </div>
    </div>
  `;
  document.getElementById('modalBody').innerHTML = `
    <div class="text-xs text-[var(--muted-foreground)]">
      ${DOMAIN_NAMES[c.domain]} ｜ ${c.city} · ${c.formatType} ｜ ${c.gradeLabel} ｜ ${c.schedule} ｜ ${c.priceNote} ｜ 来源：<strong>${sourceBadge(c)}</strong>
    </div>
    <div class="space-y-2 p-3 rounded border border-[var(--border)] bg-[var(--background)]">
      <div class="text-xs font-bold text-[#49a5de]">课程特色画像（帮助了解上课风格，不作高低打分）</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${bar(c.learningMode, '1 知识讲授/技能训练', '5 自主探索/实践建构')}
        ${bar(c.participation, '1 老师引导推进', '5 孩子自主选择')}
        ${bar(c.lifeExt, '1 课堂内完成', '5 延伸至真实生活')}
        ${bar(c.socialInt, '1 个人独立完成', '5 合作交流共创')}
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      <div class="p-3 rounded border border-[var(--border)]"><div class="font-bold mb-1">✅ 谁会爱上这门课</div>${c.suitableFor}</div>
      <div class="p-3 rounded border border-[var(--border)] bg-amber-50/60"><div class="font-bold mb-1">⚠ 谁可能不适合</div>${c.notSuitableFor}</div>
    </div>
    <div class="space-y-1.5 text-xs">
      <div class="font-bold text-sm">📝 课堂记录与亮点切片（${c.visitDate}）</div>
      <p class="leading-relaxed text-[var(--muted-foreground)]">${c.fullNoteSummary}</p>
      ${c.highlights.map(h => `<div class="p-2 rounded bg-[var(--background)] border border-[var(--border)]">• ${h}</div>`).join('')}
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      <div class="p-3 rounded border border-[var(--border)] space-y-1">
        <div class="font-bold">👨‍👩‍👧 家长体验反馈</div>
        ${c.parentReviews.length ? c.parentReviews.map(r => `<div><b>${r.author}</b>：${r.text}</div>`).join('') : '<div class="text-[var(--muted-foreground)]">欢迎体验过的家长分享反馈</div>'}
      </div>
      <div class="p-3 rounded border border-[var(--border)] space-y-1">
        <div class="font-bold">🧒 孩子感受（家长代发）</div>
        ${c.studentVoices.length ? c.studentVoices.map(s => `<div><b>${s.nick}</b>(${s.mood})：“${s.quote}”</div>`).join('') : '<div class="text-[var(--muted-foreground)]">等待小体验官分享感受</div>'}
      </div>
    </div>
    <div class="p-3 rounded border border-[var(--border)] bg-[var(--background)] text-xs">
      <strong>🌱 更多探索建议：</strong>${c.nextDirections}
    </div>
    <div class="pt-2 border-t border-[var(--border)] text-xs">
      <div class="font-bold mb-2">🔗 还可以看看这些课程：</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
        ${related.map(r => `
          <button onclick="openDetailModal('${r.id}')" class="text-left p-2.5 rounded border border-[var(--border)] hover:border-[#49a5de]">
            <div class="font-semibold text-[#49a5de]">${r.org} · ${r.title}</div>
            <div class="text-[11px] text-[var(--muted-foreground)] mt-0.5">${DOMAIN_NAMES[r.domain]} · ${r.city}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  document.getElementById('detailModal').classList.remove('hidden');
}
function closeDetailModal() { document.getElementById('detailModal').classList.add('hidden'); }

function voteWish(id) {
  const w = wishes.find(x => x.id === id);
  if (w) { w.votes += 1; renderWishes(); }
}

function openPublishModal(type) {
  document.getElementById('pubType').value = type;
  const cfg = {
    play: {
      title: '⚽ 发起「一起玩」活动 / 找玩伴',
      rule: '以兴趣和家庭连接为核心，孩子参与线下活动需由家长或监护人陪同确认。',
      l1: '活动名称（找什么玩伴 / 做什么活动）', p1: '例如：周六下午锦江公园找 8-10 岁孩子一起玩飞盘',
      l2: '城市 / 区域与时间', p2: '例如：成都锦江区 · 周六 15:00',
      l3: '适合年龄、人数与参与说明', p3: '例如：限 6 组家庭，家长现场陪同，自带饮用水'
    },
    wish: {
      title: '🌠 提交想了解的素养课程',
      rule: '填写你关注的素养课（阅读、科学探索、艺术、体育、自然户外等），同求人数越多我们会越快安排实地旁听。',
      l1: '课程或机构名称', p1: '例如：成都高新区 XX 自然观察与木工课',
      l2: '城市与方向', p2: '例如：成都 · 自然与户外',
      l3: '你最想了解什么', p3: '例如：孩子自己动手机会多吗？课堂氛围怎么样？'
    },
    exchange: {
      title: '💬 发起家庭交流 / 经验分享',
      rule: '分享真实养育思考、活动组织经验或聊聊选课困惑，互相支持。',
      l1: '话题标题', p1: '例如：怎么帮怕出错的孩子跨出动手制作第一步？',
      l2: '城市 / 孩子年龄', p2: '例如：成都 · 9岁',
      l3: '你的分享或问题', p3: '例如：上周末参加木工营发现……'
    },
    log: {
      title: '📝 提交课堂旁听记录',
      rule: '记录具体时间、地点和课堂真实互动细节，感谢真实分享！',
      l1: '机构与课程', p1: '例如：童行书院 · 小学思辨阅读',
      l2: '日期时长与城市', p2: '例如：2026-12-20 周日下午 · 90分钟 · 成都',
      l3: '课堂细节观察', p3: '例如：老师如何提问、孩子之间如何讨论……'
    },
    student: {
      title: '🧒 家长代发「孩子感受」',
      rule: '为保护未成年人隐私，请勿填写真实姓名、学校和住址，尽量保留孩子自己的原话。',
      l1: '参与的课程或活动', p1: '例如：Domath 动手做数学',
      l2: '孩子的小表情标签', p2: '例如：🤩 超级好玩 / 🛠️ 做出了一个作品',
      l3: '孩子的原话（不写真实姓名）', p3: '例如：锯木头手好酸，但是做出来挂树上太酷了！'
    },
    org: {
      title: '🏫 机构入驻与档案认领',
      rule: '欢迎提供客观课程信息（校区、排期、费用、营会名额）；社区旁听观察记录由观察员独立撰写，机构不可修改。',
      l1: '机构与课程名称', p1: '例如：成都 XX 森林户外营',
      l2: '服务城市与形式', p2: '例如：成都线下 / 寒假营期',
      l3: '客观排期与介绍信息', p3: '例如：2027 寒假班已定档，地铁 1 号线直达'
    }
  }[type];

  document.getElementById('publishModalTitle').textContent = cfg.title;
  document.getElementById('pubRuleHint').textContent = cfg.rule;
  document.getElementById('pubLabel1').textContent = cfg.l1;
  document.getElementById('pubInput1').placeholder = cfg.p1;
  document.getElementById('pubLabel2').textContent = cfg.l2;
  document.getElementById('pubInput2').placeholder = cfg.p2;
  document.getElementById('pubLabel3').textContent = cfg.l3;
  document.getElementById('pubInput3').placeholder = cfg.p3;
  document.getElementById('publishModal').classList.remove('hidden');
}
function closePublishModal() { document.getElementById('publishModal').classList.add('hidden'); }

function handlePublishSubmit(e) {
  e.preventDefault();
  const type = document.getElementById('pubType').value;
  const v1 = document.getElementById('pubInput1').value;
  const v2 = document.getElementById('pubInput2').value;
  const v3 = document.getElementById('pubInput3').value;

  if (type === 'play') {
    playActivities.unshift({ id: 'p' + Date.now(), type: '家庭活动', city: v2.includes('线上') ? '线上' : '成都', area: v2, time: '待约', age: '亲子/儿童', title: v1, host: '社区家长', joined: 1, cap: 8, note: v3 });
    renderPlayActivities();
  } else if (type === 'wish') {
    wishes.unshift({ id: 'w' + Date.now(), badge: v2, title: `${v1}：${v3}`, votes: 1 });
    renderWishes();
  } else if (type === 'exchange') {
    exchangePosts.unshift({ title: v1, author: '社区家长', city: v2, time: '刚刚', replies: 0, snippet: v3 });
    renderExchange();
  } else if (type === 'log') {
    serviceLogs.unshift({ courseId: 'tongxing-reading', user: '家长观察员', action: '第 1 次旁听', place: v1, time: v2, tag: '旁听日志', summary: v3 });
    renderServiceLogs();
  } else if (type === 'student') {
    communityFeeds.unshift({ city: '成都', user: '小体验官家长代发', text: `在 @${v1}：“${v3}” [${v2}]`, time: '刚刚' });
    renderFeeds();
  } else if (type === 'org') {
    communityFeeds.unshift({ city: '信息更新', user: v1, text: `更新了排期与说明（${v2}）：${v3}`, time: '刚刚' });
    renderFeeds();
  }
  e.target.reset();
  closePublishModal();
}

function openAboutModal() { document.getElementById('aboutModal').classList.remove('hidden'); }

updateSliders();
renderHappeningItems();
renderPlayActivities();
renderServiceLogs();
renderExchange();
renderWishes();
renderFeeds();
renderDocs();

