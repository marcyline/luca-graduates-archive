/* Works index: filters, progressive display, deep-linkable detail dialog. */
(function () {
  'use strict';

  var archive = window.ARCHIVE;
  if (!archive || !Array.isArray(archive.works)) return;

  var all = archive.works.slice().sort(function (a, b) { return b.year - a.year; });
  var PAGE = 12;

  var grid = document.getElementById('works-grid');
  var empty = document.getElementById('works-empty');
  var more = document.getElementById('works-more');
  var loadMoreBtn = document.getElementById('works-load-more');
  var endNote = document.getElementById('works-end');
  var countEl = document.getElementById('works-count');
  var resetBtn = document.getElementById('works-reset');
  var emptyResetBtn = document.getElementById('works-empty-reset');
  var searchInput = document.getElementById('works-search-input');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-chips [data-year]'));
  var dialog = document.getElementById('work-dialog');
  var dialogMedia = document.getElementById('work-dialog-media');
  var dialogBody = document.getElementById('work-dialog-body');
  if (!grid || !dialog) return;

  var state = { year: 'all', query: '', shown: PAGE, filtered: all.slice(), currentId: null, navList: all, navIndex: 0 };

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function escBr(value) { return esc(value).replace(/\n/g, '<br>'); }
  function norm(value) {
    var s = String(value == null ? '' : value).toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
  }
  function initials(name) {
    var cleaned = String(name || '').replace(/\([^)]*\)/g, ' ');
    var words = cleaned.match(/[A-Za-z\u00C0-\u024F]+/g) || [];
    if (!words.length) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }
  function titleHtml(title) {
    if (!title) return '<span class="is-missing">标题未标注</span>';
    var m = String(title).match(/^(.*?)\s*(\((?:\d{4}(?:\s*[-\u2013\u2014]\s*(?:\d{4}|\d{2}))?|dec-\d{2})\))\s*$/);
    if (m && m[1]) return esc(m[1]) + ' <span class="work-title-year">' + esc(m[2]) + '</span>';
    return esc(title);
  }
  function frameRatio(w) {
    if (!w.image) return 0.8;
    return Math.max(0.72, Math.min(1.4, w.image.width / w.image.height)).toFixed(3);
  }
  function haystack(w) {
    return norm([w.artist, w.title || '', w.materials || '', (w.statement || []).join(' '), String(w.year)].join(' '));
  }
  all.forEach(function (w) { w._hay = haystack(w); });

  /* ---------- filtering ---------- */
  function computeFiltered() {
    var tokens = norm(state.query).split(' ').filter(Boolean);
    return all.filter(function (w) {
      if (state.year !== 'all' && String(w.year) !== state.year) return false;
      for (var i = 0; i < tokens.length; i++) {
        if (w._hay.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    });
  }
  function syncChips() {
    chips.forEach(function (btn) {
      var active = btn.getAttribute('data-year') === state.year;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  /* ---------- card markup ---------- */
  function cardHtml(w) {
    var frame;
    if (w.image) {
      frame = '<div class="work-card__frame" style="--ar: ' + frameRatio(w) + '">' +
        '<img src="' + esc(w.image.thumb) + '" width="' + w.image.width + '" height="' + w.image.height + '" alt="" loading="lazy" decoding="async">' +
        '<span class="work-card__arrow" aria-hidden="true">↗</span>' +
        '</div>';
    } else {
      frame = '<div class="work-card__frame work-card__frame--empty" style="--ar: 0.8">' +
        '<span class="work-card__initials" aria-hidden="true">' + esc(initials(w.artist)) + '</span>' +
        '<span class="work-card__noimg">图像未收录</span>' +
        '</div>';
    }
    var zhTitle = w.titleZh ? '<span class="work-card__title-zh" lang="zh-CN">' + esc(w.titleZh) + '</span>' : '';
    var label = '查看作品：' + (w.titleZh || w.title || '标题未标注') + '，艺术家 ' + w.artist + '，' + w.year + ' 届';
    return '<button class="work-card" type="button" data-work="' + esc(w.id) + '" aria-label="' + esc(label) + '">' +
      frame +
      '<span class="work-card__meta">' +
        '<span class="work-card__artist">' + esc(w.artist) + '</span>' +
        '<span class="work-card__year">' + w.year + ' 届</span>' +
        '<span class="work-card__title">' + titleHtml(w.title) + '</span>' +
        zhTitle +
      '</span>' +
    '</button>';
  }

  function render() {
    var list = computeFiltered();
    state.filtered = list;
    var shown = list.slice(0, state.shown);
    grid.innerHTML = shown.map(cardHtml).join('');
    grid.hidden = list.length === 0;
    empty.hidden = list.length !== 0;
    var filtered = state.year !== 'all' || !!state.query;
    countEl.textContent = filtered ? ('找到 ' + list.length + ' 件作品') : (all.length + ' 件作品 · 39 张图');
    resetBtn.hidden = !filtered;

    if (!list.length) {
      more.hidden = true;
      return;
    }
    more.hidden = false;
    if (state.shown < list.length) {
      loadMoreBtn.hidden = false;
      loadMoreBtn.innerHTML = '加载更多 <span aria-hidden="true">↓</span>';
      endNote.hidden = true;
    } else {
      loadMoreBtn.hidden = true;
      endNote.hidden = false;
      endNote.textContent = '已显示全部 ' + list.length + ' 件' + (filtered ? '匹配' : '') + '作品';
    }
    if (state.currentId && list.some(function (w) { return w.id === state.currentId; })) {
      state.navList = list;
      state.navIndex = list.indexOf(list.filter(function (w) { return w.id === state.currentId; })[0]);
    }
  }

  function applyReset() {
    state.year = 'all';
    state.query = '';
    state.shown = PAGE;
    if (searchInput) searchInput.value = '';
    syncChips();
    render();
  }

  /* ---------- events: toolbar ---------- */
  if (searchInput) {
    var debounce;
    searchInput.addEventListener('input', function () {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(function () {
        state.query = searchInput.value;
        state.shown = PAGE;
        render();
      }, 120);
    });
  }
  chips.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var year = btn.getAttribute('data-year');
      if (state.year === year) return;
      state.year = year;
      state.shown = PAGE;
      syncChips();
      render();
    });
  });
  if (resetBtn) resetBtn.addEventListener('click', applyReset);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', applyReset);
  if (loadMoreBtn) loadMoreBtn.addEventListener('click', function () {
    state.shown += PAGE;
    render();
  });
  grid.addEventListener('click', function (e) {
    var card = e.target.closest ? e.target.closest('[data-work]') : null;
    if (card) openWork(card.getAttribute('data-work'), 'push');
  });

  /* ---------- dialog ---------- */
  function altFor(w) {
    return w.artist + ' 的作品' + (w.titleZh ? '《' + w.titleZh + '》' : (w.title ? '《' + w.title + '》' : '（标题未标注）')) + '，' + w.year + ' 届';
  }

  function fillDialog(w, position, total) {
    if (w.image) {
      dialogMedia.className = 'work-dialog__media';
      dialogMedia.innerHTML = '<img src="' + esc(w.image.large) + '" width="' + w.image.width + '" height="' + w.image.height + '" alt="' + esc(altFor(w)) + '">' +
        '<a class="work-dialog__view-large" href="' + esc(w.image.large) + '" target="_blank" rel="noopener">单独查看大图 <span aria-hidden="true">↗</span></a>';
    } else {
      dialogMedia.className = 'work-dialog__media work-dialog__media--empty';
      dialogMedia.innerHTML = '<span class="work-dialog__initials" aria-hidden="true">' + esc(initials(w.artist)) + '</span>' +
        '<span class="work-dialog__noimg">官方页面未提供该作品的图像</span>';
    }

    var original = '';
    if (w.statement && w.statement.length) {
      var poem = w.statement.length > 3 && w.statement.every(function (p) { return p.length < 95; });
      original += '<div class="work-dialog__statement' + (poem ? ' work-dialog__statement--poem' : '') + '">' +
        w.statement.map(function (p) { return '<p>' + escBr(p) + '</p>'; }).join('') + '</div>';
    }
    if (w.materials) {
      original += '<div class="work-materials"><span class="work-materials__label">材料 / 媒介 · Materials</span><p>' + esc(w.materials) + '</p></div>';
    }
    if (!original) {
      original = '<p class="work-dialog__missing">官方毕业页没有附作品自述或材料说明。</p>';
    }
    if (!w.title) {
      original = '<p class="work-dialog__missing">官方毕业页没有给出作品标题。</p>' + original;
    }

    var zhParts = '';
    if (w.materialsZh) {
      zhParts += '<div class="translation-box__materials"><span>材料 / 媒介</span><p>' + escBr(w.materialsZh) + '</p></div>';
    }
    if (w.statementZh && w.statementZh.length) {
      zhParts += '<div class="translation-box__statement">' +
        w.statementZh.map(function (p) { return '<p>' + escBr(p) + '</p>'; }).join('') + '</div>';
    }
    if (!zhParts) {
      zhParts = '<p class="work-dialog__missing">此条目暂无中文翻译。</p>';
    }
    var titleZh = w.titleZh ? '<p class="work-dialog__title-zh" lang="zh-CN"><span>中文译名</span>' + esc(w.titleZh) + '</p>' : '';
    var originalBlock = '<div class="work-col work-col--original" lang="en"><p class="work-col__label"><span>原文</span> Original</p>' + original + '</div>';
    var translationBlock = '<aside class="translation-box" lang="zh-CN" aria-label="中文翻译">' +
      '<div class="translation-box__head"><span class="translation-box__label">中文翻译</span><span class="translation-box__note">仅供参考 · 原文为准</span></div>' +
      zhParts +
      '<p class="translation-box__foot">中文译注由本档案整理；以官方原文为准。</p>' +
    '</aside>';

    var links = (w.links || []).map(function (link) {
      return '<a class="work-link" href="' + esc(link.url) + '" target="_blank" rel="noopener">' + esc(link.label) + ' <span aria-hidden="true">↗</span></a>';
    }).join('');
    links += '<a class="work-link work-link--official" href="' + esc(w.officialUrl) + '" target="_blank" rel="noopener">官方毕业页 <span aria-hidden="true">↗</span></a>';

    dialogBody.innerHTML =
      '<div class="work-dialog__head">' +
        '<p class="eyebrow"><span class="eyebrow__dot"></span>作品记录 · ' + w.year + ' 届 · ' + (position + 1) + ' / ' + total + '</p>' +
        '<h2 class="work-dialog__title" id="work-dialog-title">' + titleHtml(w.title) + '</h2>' +
        '<p class="work-dialog__artist">' + esc(w.artist) + '</p>' +
        titleZh +
      '</div>' +
      '<div class="work-dialog__cols">' + originalBlock + translationBlock + '</div>' +
      '<div class="work-dialog__links">' + links + '</div>' +
      '<div class="work-dialog__foot">' +
        '<button type="button" class="work-dialog__nav" data-work-prev><span aria-hidden="true">←</span> 上一件</button>' +
        '<span class="work-dialog__hint">← → 切换 · Esc 关闭</span>' +
        '<button type="button" class="work-dialog__nav" data-work-next>下一件 <span aria-hidden="true">→</span></button>' +
      '</div>';

    dialogBody.scrollTop = 0;
    if (dialogMedia.scrollTop) dialogMedia.scrollTop = 0;
  }

  function findWork(id) {
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  function openWork(id, historyMode) {
    var w = findWork(id);
    if (!w) return;
    var nav = state.filtered.some(function (x) { return x.id === id; }) ? state.filtered : all;
    var idx = -1;
    for (var i = 0; i < nav.length; i++) if (nav[i].id === id) idx = i;
    if (idx === -1) { nav = all; idx = all.indexOf(w); }
    state.currentId = id;
    state.navList = nav;
    state.navIndex = idx;
    fillDialog(w, idx, nav.length);
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      try { dialog.focus({ preventScroll: true }); } catch (err) { try { dialog.focus(); } catch (e2) { /* ignore */ } }
      document.documentElement.classList.add('is-modal-open');
    }
    if (historyMode === 'push' || historyMode === 'replace') {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('work', id);
        window.history[historyMode === 'push' ? 'pushState' : 'replaceState']({ work: id }, '', url);
      } catch (err) {
        /* file:// can refuse history URL updates; the dialog still works without a deep link */
      }
    }
  }

  function stepWork(direction) {
    if (!dialog.open || !state.navList.length) return;
    var next = (state.navIndex + direction + state.navList.length) % state.navList.length;
    openWork(state.navList[next].id, 'replace');
  }

  function closeDialog() {
    if (!dialog.open) return;
    if (typeof dialog.close === 'function') dialog.close(); else { dialog.removeAttribute('open'); dialog.dispatchEvent(new Event('close')); }
  }

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) { closeDialog(); return; }
    var closer = e.target.closest ? e.target.closest('[data-dialog-close]') : null;
    if (closer) { closeDialog(); return; }
    if (e.target.closest && e.target.closest('[data-work-prev]')) { stepWork(-1); return; }
    if (e.target.closest && e.target.closest('[data-work-next]')) { stepWork(1); return; }
  });
  dialog.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepWork(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepWork(1); }
  });
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('is-modal-open');
    state.currentId = null;
    var url = new URL(window.location.href);
    if (url.searchParams.has('work')) {
      url.searchParams.delete('work');
      try { window.history.replaceState(null, '', url); } catch (err) { /* file:// */ }
    }
  });

  window.addEventListener('popstate', function () {
    var id = new URLSearchParams(window.location.search).get('work');
    if (id) {
      if (findWork(id)) openWork(id, 'none'); else closeDialog();
    } else if (dialog.open) {
      closeDialog();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (dialog.open) return;
    var t = e.target;
    var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
    if (searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  });

  /* ---------- boot: read URL, render, open deep-linked work ---------- */
  var params = new URLSearchParams(window.location.search);
  var yParam = params.get('year');
  if (yParam === '2026' || yParam === '2025') state.year = yParam;
  var qParam = params.get('q');
  if (qParam && searchInput) { state.query = qParam; searchInput.value = qParam; }
  syncChips();
  render();

  if (window.location.hash === '#search' && searchInput) {
    window.setTimeout(function () {
      try { searchInput.focus({ preventScroll: true }); } catch (err) { searchInput.focus(); }
    }, 80);
  }
  var workParam = params.get('work');
  if (workParam && findWork(workParam)) openWork(workParam, 'none');
})();
