/* Artists A–Z index, driven by the same archive data as the works page. */
(function () {
  'use strict';

  var archive = window.ARCHIVE;
  if (!archive || !Array.isArray(archive.works)) return;

  var indexEl = document.getElementById('artist-index');
  var letterEl = document.getElementById('letter-index');
  var countEl = document.getElementById('artists-count');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-chips [data-year]'));
  if (!indexEl || !letterEl) return;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function firstLetter(name) {
    var s = String(name || '');
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var m = s.match(/[A-Za-z]/);
    return m ? m[0].toUpperCase() : '#';
  }

  var rows = archive.works.map(function (w) {
    return { id: w.id, year: w.year, artist: w.artist, title: w.title, officialUrl: w.officialUrl, rosterOnly: !!w.rosterOnly };
  }).concat((archive.rosterOnly || []).map(function (w) {
    return { id: w.id, year: w.year, artist: w.artist, title: w.title, officialUrl: w.officialUrl, rosterOnly: true };
  }));

  rows.sort(function (a, b) { return a.artist.localeCompare(b.artist, 'en', { sensitivity: 'base' }); });
  rows.forEach(function (r) { r.letter = firstLetter(r.artist); });

  var state = { year: 'all' };
  var params = new URLSearchParams(window.location.search);
  var y = params.get('year');
  if (y === '2026' || y === '2025' || y === '2024') state.year = y;

  function rowHtml(r) {
    if (r.rosterOnly) {
      return '<div class="artist-row is-roster" data-year="' + r.year + '">' +
        '<span class="artist-row__name">' + esc(r.artist) + '<span class="artist-row__tag">仅名录</span></span>' +
        '<span class="artist-row__work">作品资料待补录 · <a class="artist-row__official" href="' + esc(r.officialUrl) + '" target="_blank" rel="noopener">官方页面 ↗</a></span>' +
        '<span class="artist-row__year">' + r.year + ' 届</span>' +
      '</div>';
    }
    return '<a class="artist-row" href="works.html?work=' + encodeURIComponent(r.id) + '" data-year="' + r.year + '">' +
      '<span class="artist-row__name">' + esc(r.artist) + '</span>' +
      '<span class="artist-row__work">' + (r.title ? esc(r.title) : '<span style="font-style:italic;color:var(--muted)">标题未标注</span>') + '</span>' +
      '<span class="artist-row__year">' + r.year + ' 届</span>' +
      '<span class="artist-row__arrow" aria-hidden="true">→</span>' +
    '</a>';
  }

  function render() {
    var visible = rows.filter(function (r) { return state.year === 'all' || String(r.year) === state.year; });
    var groups = {};
    var order = [];
    visible.forEach(function (r) {
      if (!groups[r.letter]) { groups[r.letter] = []; order.push(r.letter); }
      groups[r.letter].push(r);
    });
    order.sort();

    letterEl.innerHTML = order.map(function (letter) {
      return '<button class="letter-index__btn" type="button" data-letter="' + esc(letter) + '" aria-label="跳到 ' + esc(letter) + '">' + esc(letter) + '</button>';
    }).join('');

    indexEl.innerHTML = order.map(function (letter) {
      return '<section class="artist-group" id="artist-group-' + esc(letter) + '" data-letter="' + esc(letter) + '">' +
        '<h2 class="artist-group__letter" aria-hidden="true">' + esc(letter) + '</h2>' +
        '<div class="artist-group__list">' + groups[letter].map(rowHtml).join('') + '</div>' +
      '</section>';
    }).join('');

    if (countEl) countEl.textContent = '显示 ' + visible.length + ' 条名录';

    chips.forEach(function (btn) {
      var active = btn.getAttribute('data-year') === state.year;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  chips.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var year = btn.getAttribute('data-year');
      if (state.year === year) return;
      state.year = year;
      render();
    });
  });

  letterEl.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-letter]') : null;
    if (!btn) return;
    var group = document.getElementById('artist-group-' + btn.getAttribute('data-letter'));
    if (group) group.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  render();
})();
