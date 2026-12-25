/* Page-turning viewer for the Master Mind Call 2026 internal regulation.
   Pages are pre-rendered WebP images (no PDF plug-in, no network). */
(function () {
  'use strict';

  var dialog = document.getElementById('flipbook');
  if (!dialog) return;

  var PAGE_COUNT = 5;
  var PAGE_RATIO = 1310 / 1853;
  var OPEN_HASH = '#master-mind-call-2026';
  var PAGE_ALTS = [
    'Master Mind Call 2026 内部规定第 1 页：LUCA 标志、奖学金项目介绍与资格说明。',
    'Master Mind Call 2026 内部规定第 2 页：GPA 3.5、作品集、英语要求与一般资格条件。',
    'Master Mind Call 2026 内部规定第 3 页：奖学金额度、学费、优先国家与申请流程。',
    'Master Mind Call 2026 内部规定第 4 页：内部截止日期、材料清单与评审计分。',
    'Master Mind Call 2026 内部规定第 5 页：Mobility-Online 提交、最终遴选与后续事项。'
  ];

  var el = {
    book: dialog.querySelector('[data-fb-book]'),
    page: dialog.querySelector('[data-fb-page]'),
    turner: dialog.querySelector('[data-fb-turner]'),
    turnFront: dialog.querySelector('[data-fb-turn-front]'),
    scroller: dialog.querySelector('[data-fb-scroller]'),
    current: dialog.querySelector('[data-fb-current]'),
    total: dialog.querySelector('[data-fb-total]'),
    zoomValue: dialog.querySelector('[data-fb-zoom-value]'),
    zoomIn: dialog.querySelector('[data-fb-zoom-in]'),
    zoomOut: dialog.querySelector('[data-fb-zoom-out]'),
    prev: dialog.querySelector('[data-fb-prev]'),
    next: dialog.querySelector('[data-fb-next]'),
    close: dialog.querySelector('[data-fb-close]'),
    thumbs: Array.prototype.slice.call(dialog.querySelectorAll('[data-fb-goto]')),
    zhPanel: dialog.querySelector('[data-fb-zh]'),
    zhContent: dialog.querySelector('[data-fb-zh-content]'),
    zhPageLabel: dialog.querySelector('[data-fb-zh-page]'),
    zhToggle: dialog.querySelector('[data-fb-zh-toggle]'),
    zhClose: dialog.querySelector('[data-fb-zh-close]')
  };
  if (!el.book || !el.page) return;

  var ZH = window.PDF_TRANSLATIONS;
  var state = { index: 0, zoom: 1, turning: false, loading: false, loaded: false, anim: null, firstOpen: true, zhOpen: false };
  var preloadPromise = null;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function pageSrc(i) { return 'assets/docs/page-' + pad(i + 1) + '.webp'; }

  function setBase(i) {
    el.page.src = pageSrc(i);
    el.page.alt = PAGE_ALTS[i] || ('第 ' + (i + 1) + ' 页');
  }
  function setTurnFront(i) {
    el.turnFront.src = pageSrc(i);
    el.turnFront.alt = '';
  }

  function renderTranslation() {
    if (!el.zhContent) return;
    var page = ZH && ZH.pages ? ZH.pages[state.index] : null;
    if (!page) {
      el.zhContent.innerHTML = '<p class="work-dialog__missing">本页暂无中文译文。</p>';
      if (el.zhPageLabel) el.zhPageLabel.textContent = '第 ' + (state.index + 1) + ' 页';
      return;
    }
    if (el.zhPageLabel) el.zhPageLabel.textContent = '第 ' + (state.index + 1) + ' 页 · ' + page.label;
    el.zhContent.innerHTML = page.html + '<p class="fb-zh__note">' + (ZH.note || '') + '</p>';
    el.zhContent.scrollTop = 0;
  }

  function setZh(open) {
    if (!el.zhPanel || !el.zhToggle) return;
    state.zhOpen = !!open;
    dialog.classList.toggle('is-zh-open', state.zhOpen);
    el.zhToggle.setAttribute('aria-expanded', state.zhOpen ? 'true' : 'false');
    el.zhToggle.textContent = state.zhOpen ? '收起中文译文' : '中文译文';
    el.zhPanel.setAttribute('aria-hidden', state.zhOpen ? 'false' : 'true');
    if ('inert' in el.zhPanel) el.zhPanel.inert = !state.zhOpen;
    if (state.zhOpen) renderTranslation();
    window.requestAnimationFrame(function () { if (dialog.open) applyZoom(false); });
  }

  if (!ZH || !ZH.pages) {
    if (el.zhPanel) el.zhPanel.style.display = 'none';
    if (el.zhToggle) el.zhToggle.hidden = true;
  }

  function updateUI() {
    el.current.textContent = pad(state.index + 1);
    el.total.textContent = pad(PAGE_COUNT);
    el.thumbs.forEach(function (t, i) {
      var active = i === state.index;
      t.classList.toggle('is-active', active);
      if (active) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      t.disabled = state.turning;
    });
    var busy = state.loading || state.turning;
    el.prev.disabled = busy || state.index === 0;
    el.next.disabled = busy || state.index === PAGE_COUNT - 1;
    if (el.zoomValue) el.zoomValue.textContent = Math.round(state.zoom * 100) + '%';
    if (el.zoomIn) el.zoomIn.disabled = state.zoom >= 2.2;
    if (el.zoomOut) el.zoomOut.disabled = state.zoom <= 1;
    el.book.setAttribute('aria-busy', busy ? 'true' : 'false');
  }

  function preloadImages() {
    if (state.loaded) return Promise.resolve();
    if (preloadPromise) return preloadPromise;
    state.loading = true;
    updateUI();
    var loads = [];
    for (var i = 0; i < PAGE_COUNT; i++) {
      loads.push(new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { resolve(); };
        img.onerror = function () { resolve(); };
        img.src = pageSrc(i);
        if (img.decode) img.decode().then(resolve, resolve); else img.onload = resolve;
      }));
    }
    preloadPromise = Promise.all(loads).then(function () {
      state.loaded = true;
      state.loading = false;
      updateUI();
    });
    return preloadPromise;
  }

  function applyZoom(center) {
    if (!dialog.open || !el.scroller.clientWidth) return;
    var narrow = window.innerWidth <= 560;
    var padX = narrow ? 92 : 176;
    var padY = narrow ? 30 : 42;
    var availW = Math.max(180, el.scroller.clientWidth - padX);
    var availH = Math.max(240, el.scroller.clientHeight - padY);
    var base = Math.min(610, availW, availH * PAGE_RATIO);
    el.book.style.width = Math.round(base * state.zoom) + 'px';
    if (el.zoomValue) el.zoomValue.textContent = Math.round(state.zoom * 100) + '%';
    if (center) {
      window.requestAnimationFrame(function () {
        var s = el.scroller;
        s.scrollLeft = Math.max(0, (s.scrollWidth - s.clientWidth) / 2);
        s.scrollTop = Math.max(0, (s.scrollHeight - s.clientHeight) / 2);
      });
    }
  }

  function setZoom(value) {
    var lower = 1, upper = 2.2;
    state.zoom = Math.min(upper, Math.max(lower, Math.round(value * 100) / 100));
    applyZoom(true);
    updateUI();
  }

  function hideTurner() {
    el.turner.classList.remove('is-active');
  }

  function finishTurn(target) {
    if (!state.turning) return;
    if (state.anim) {
      try { state.anim.cancel(); } catch (err) { /* already gone */ }
      state.anim = null;
    }
    setBase(target);
    state.index = target;
    state.turning = false;
    hideTurner();
    updateUI();
    renderTranslation();
  }

  function goTo(target) {
    if (!dialog.open || state.turning || state.loading) return;
    if (target < 0 || target >= PAGE_COUNT || target === state.index) return;

    if (reducedMotion) {
      setBase(target);
      state.index = target;
      updateUI();
      renderTranslation();
      return;
    }

    var from = state.index;
    var forward = target > from;
    state.turning = true;
    updateUI();

    if (forward) {
      // The target page is revealed underneath while the current leaf turns left.
      setBase(target);
      setTurnFront(from);
    } else {
      // The previous leaf swings back in from the left, covering the current page.
      setTurnFront(target);
    }
    el.turner.classList.add('is-active');

    try {
      state.anim = el.turner.animate(
        forward
          ? [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }]
          : [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0deg)' }],
        { duration: 760, easing: 'cubic-bezier(0.55, 0.05, 0.25, 1)', fill: 'both' }
      );
      state.anim.finished.then(function () {
        finishTurn(target);
      }).catch(function () {
        /* animation was cancelled (dialog closed) — cleanup happens in closeViewer */
      });
    } catch (err) {
      // Web Animations unavailable: switch instantly.
      finishTurn(target);
    }
  }

  function nextPage() { goTo(state.index + 1); }
  function previousPage() { goTo(state.index - 1); }

  function updateHashFromViewer() {
    if (window.location.hash === OPEN_HASH) return;
    try { window.history.pushState({ viewer: true }, '', OPEN_HASH); }
    catch (err) { try { window.location.hash = OPEN_HASH.slice(1); } catch (e2) { /* file:// fallback */ } }
  }

  function clearHash() {
    if (window.location.hash !== OPEN_HASH) return;
    try { window.history.replaceState(null, '', window.location.pathname + window.location.search); }
    catch (err) { try { window.location.hash = ''; } catch (e2) { /* ignore */ } }
  }

  function openViewer(updateHash) {
    if (dialog.open) return;
    if (state.anim) { try { state.anim.cancel(); } catch (err) {} state.anim = null; }
    state.turning = false;
    hideTurner();
    state.index = 0;
    state.zoom = 1;
    setBase(0);
    dialog.showModal();
    document.documentElement.classList.add('is-modal-open');
    el.scroller.scrollTop = 0;
    el.scroller.scrollLeft = 0;
    updateUI();
    setZh(window.innerWidth >= 1280 && !!ZH);
    window.requestAnimationFrame(function () { applyZoom(false); updateUI(); });
    preloadImages();
    if (updateHash) updateHashFromViewer();
  }

  function closeViewer() {
    if (dialog.open) dialog.close();
  }

  /* controls */
  el.prev.addEventListener('click', previousPage);
  el.next.addEventListener('click', nextPage);
  el.close.addEventListener('click', closeViewer);
  el.zoomIn.addEventListener('click', function () { setZoom(state.zoom + 0.2); });
  el.zoomOut.addEventListener('click', function () { setZoom(state.zoom - 0.2); });
  if (el.zhToggle) el.zhToggle.addEventListener('click', function () { setZh(!state.zhOpen); });
  if (el.zhClose) el.zhClose.addEventListener('click', function () {
    setZh(false);
    if (el.zhToggle) el.zhToggle.focus();
  });
  el.thumbs.forEach(function (t) {
    t.addEventListener('click', function () { goTo(parseInt(t.getAttribute('data-fb-goto'), 10)); });
  });
  el.book.addEventListener('dblclick', function (e) {
    e.preventDefault();
    setZoom(state.zoom > 1.01 ? 1 : 1.8);
  });

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeViewer();
  });

  dialog.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); nextPage(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); previousPage(); }
  });

  /* touch swipe (only at 100% zoom, where there is no horizontal panning to do) */
  var swipeStart = null;
  el.scroller.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    if (state.zoom > 1.01) return;
    swipeStart = { x: e.clientX, y: e.clientY };
  });
  el.scroller.addEventListener('pointerup', function (e) {
    if (!swipeStart) return;
    var dx = e.clientX - swipeStart.x;
    var dy = e.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) nextPage(); else previousPage();
    }
  });
  el.scroller.addEventListener('pointercancel', function () { swipeStart = null; });

  dialog.addEventListener('close', function () {
    if (state.anim) {
      try { state.anim.cancel(); } catch (err) { /* ignore */ }
      state.anim = null;
    }
    state.turning = false;
    hideTurner();
    document.documentElement.classList.remove('is-modal-open');
    clearHash();
  });

  window.addEventListener('resize', function () {
    if (dialog.open) applyZoom(false);
  });

  window.addEventListener('hashchange', function () {
    if (window.location.hash === OPEN_HASH) {
      if (!dialog.open) openViewer(false);
    } else if (dialog.open) {
      dialog.close();
    }
  });
  window.addEventListener('popstate', function () {
    if (window.location.hash === OPEN_HASH) {
      if (!dialog.open) openViewer(false);
    } else if (dialog.open) {
      dialog.close();
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-viewer]'), function (btn) {
    btn.addEventListener('click', function () {
      if (!dialog.open) openViewer(true);
    });
  });

  /* Deep link: apply.html#master-mind-call-2026 or plain #viewer */
  if (window.location.hash === OPEN_HASH || window.location.hash === '#viewer') {
    window.requestAnimationFrame(function () { openViewer(false); });
  }
})();
