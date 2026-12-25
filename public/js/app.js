(function () {
  'use strict';

  /* Cấu hình hiệu ứng bút lông vũ: px/giây, độ mềm mép mực (px), nghỉ giữa từ (ms). */
  const PEN_CONFIG = Object.freeze({ speed: 190, featherBlur: 2.2, staggerDelay: 115 });

  var B = window.BOOK;
  var STORY_VERSION = Number(B.storyVersion) || 1;

  /* Chủ đề theo thứ tự đọc. Truyện từ trang admin không ghi chủ đề thì lấy theo id gốc. */
  var TOPICS = ['Hạnh phúc quanh đây', 'Hiểu để thương', 'Ngộ'], OTHER = 'Truyện khác', TOPIC_OF = {};
  (B.stories || []).forEach(function (s) { if (s.topic) TOPIC_OF[s.id] = s.topic; });
  function topicOf(s) { var t = s.topic || TOPIC_OF[s.id]; return TOPICS.indexOf(t) < 0 ? OTHER : t; }
  function rank(s) { var k = TOPICS.indexOf(topicOf(s)); return k < 0 ? TOPICS.length : k; }
  function arrange(l) {
    return l.map(function (s, k) { return [s, k]; })
      .sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; })
      .map(function (x) { return x[0]; });
  }
  /* Chỉ dùng bản cache/ máy chủ cùng phiên bản; dữ liệu cũ không được ghi đè tuyển tập mới. */
  function goodStories(l) {
    return Array.isArray(l) && l.length > 0 && l.every(function (s) {
      return s && s.id && s.title && Array.isArray(s.paras) && s.paras.length && s.proverb && s.proverb.text;
    });
  }
  try {
    var cs = JSON.parse(localStorage.getItem('tkk-stories') || 'null');
    if (cs && cs.version === STORY_VERSION && goodStories(cs.stories)) B.stories = cs.stories;
    else if (cs) localStorage.removeItem('tkk-stories');
  } catch (e) {}
  var S = arrange(B.stories).filter(function (s) { return s.hidden !== true; });
  var X = window.CHIEM_NGHIEM || { sections: [] };
  var RBASE = X.sections || [], R = RBASE.slice();
  /* điều lưu trên máy chủ: cùng id (hoặc cùng tiêu đề) với một mục có sẵn thì thay đúng mục đó, còn lại thì thêm vào cuối */
  function setRemote(list, order) {
    var seen = {}, extra = [], next = RBASE.slice();
    var byId = {}, byTitle = {};
    RBASE.forEach(function (x, k) { byId[rid(x, k)] = k; byTitle[x.title] = k; });
    (list || []).forEach(function (x) {
      if (!x || !x.id || !x.title || !Array.isArray(x.paras) || seen[x.id]) return;
      seen[x.id] = 1;
      var at = byId[x.id] != null ? byId[x.id] : byTitle[x.title];
      if (at != null) next[at] = { id: rid(RBASE[at], at), title: x.title, paras: x.paras };
      else extra.push(x);
    });
    R = next.concat(extra);
    /* thứ tự do admin sắp: điều nào chưa có trong danh sách thì nằm cuối, giữ nguyên thứ tự cũ */
    if (Array.isArray(order) && order.length) {
      var pos = {};
      order.forEach(function (id, n) { pos[id] = n; });
      R = R.map(function (x, k) { return { x: x, k: k, p: pos[rid(x, k)] != null ? pos[rid(x, k)] : 1e6 }; })
        .sort(function (a, b) { return a.p - b.p || a.k - b.k; }).map(function (o) { return o.x; });
    }
  }
  /* trang sách: 0 bìa, 1 mục lục, 2... các truyện, LAST trang cuối.
     Chiêm nghiệm và Ghi tâm là khu riêng, không nằm trong dòng lật trang. */
  var FIRST = 2, LAST = FIRST + S.length, TOTAL = LAST + 1;

  var ICO = {
    heart: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    speak: '<svg class="ic" viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/></svg>',
    music: '<svg class="ic" viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
    card:  '<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
    share: '<svg class="ic" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.7 10.6l6.6-4.2M8.7 13.4l6.6 4.2"/></svg>',
    play:  '<svg class="ic i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg class="ic i-pause" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    pen:   '<svg class="ic" viewBox="0 0 24 24"><path d="M3 21l3.6-.9L19.4 7.3a2.2 2.2 0 0 0-3.1-3.1L3.5 17z"/><path d="M14.5 6l3.5 3.5"/></svg>'
  };

  var root = document.documentElement;
  var stage = document.getElementById('stage');
  var stripEl = document.getElementById('strip');
  var posEl = document.getElementById('pos');
  var prevB = document.getElementById('prev');
  var nextB = document.getElementById('next');
  var noteEl = document.getElementById('note');
  var SKINS = ['co', 'den', 'sang', 'toi'];
  var SKIN_NAME = { co: 'Cổ', den: 'Đèn dầu', sang: 'Sáng', toi: 'Tối' };
  var SKIN_BAR = { co: '#d9c08c', den: '#2c1d0f', sang: '#f4f2f8', toi: '#1b1730' };
  var skin = get('tkk-skin');
  if (skin === 'hien') skin = 'sang';
  if (SKINS.indexOf(skin) < 0) skin = 'co';
  var i = 0, curStory = null, navPrev = null, navNext = null;
  var preserveEntryPosition = false, shareEntryActive = false, shareEntryNavigated = false, shareEntryState = 'idle';
  var timers = [], deferred = null;
  var waitingWorker = null, reloadAfterUpdate = false, swReloading = false, updateDismissedUntilResume = false;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- tiện ích ---------- */
  function hhmm() { var d = new Date(); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function byId(id) { return S.find(function (s) { return s.id === id; }); }
  function dayPick() { return Math.floor((Date.now() + 7 * 3600000) / 86400000) % S.length; }
  function by(p) { return p.by ? p.by : ''; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rid(s, k) {
    if (s.id) return s.id;
    return (s.title || 'r' + k).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function origin(s) {
    if (!s.source || !s.source.url) return '';
    var u;
    try {
      u = new URL(s.source.url, location.href);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      if (u.username || u.password) return '';
    } catch (e) { return ''; }
    var a = '<a href="' + esc(u.href) + '" target="_blank" rel="noopener noreferrer">' + esc(s.source.name || 'Nguồn tham khảo') + '</a>';
    if (s.kind === 'real') return '<p class="origin">Dựa trên câu chuyện có thật, kể lại bằng lời của sách và không nêu tên người. Nguồn: ' + a + '.</p>';
    return '<p class="origin">Truyện sáng tác, lấy ý từ bài viết: ' + a + '. ' + esc(s.source.idea || '') + '</p>';
  }

  var nt;
  function note(m) {
    noteEl.textContent = m; noteEl.classList.add('show');
    clearTimeout(nt); nt = setTimeout(function () { noteEl.classList.remove('show'); }, 2400);
  }
  function clearAll() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; }

  /* ---------- Ghi tâm: những điều giữ lại và tự viết ---------- */
  var tam = { saved: [], own: [] };
  (function loadTam() {
    try {
      var t = JSON.parse(get('tkk-tam') || 'null');
      if (t && Array.isArray(t.saved) && Array.isArray(t.own)) { tam = t; return; }
    } catch (e) {}
    try {   /* chuyển dữ liệu "hũ khoảnh khắc" của bản cũ */
      var old = JSON.parse(get('tkk-saved') || '[]');
      if (Array.isArray(old)) tam.saved = old.map(function (id) { return 's:' + id; });
    } catch (e) {}
  })();
  function saveTam() { put('tkk-tam', JSON.stringify(tam)); }
  function isSaved(ref) { return tam.saved.indexOf(ref) >= 0; }
  function toggleRef(ref) {
    var k = tam.saved.indexOf(ref);
    if (k < 0) tam.saved.push(ref); else tam.saved.splice(k, 1);
    saveTam();
    return k < 0;
  }
  function refInfo(ref) {
    var t = ref.slice(0, 1), id = ref.slice(2);
    if (t === 's') {
      var s = byId(id);
      return s ? { title: s.title, kind: 'Truyện', act: 'goto', n: S.indexOf(s) + FIRST } : null;
    }
    if (t === 'r') {
      for (var k = 0; k < R.length; k++) if (rid(R[k], k) === id) return { title: R[k].title, kind: 'Chiêm nghiệm', act: 'reflOpen', n: k };
    }
    return null;
  }
  function savedHtml(withRemove) {
    var items = tam.saved.map(function (ref) { return { ref: ref, info: refInfo(ref) }; }).filter(function (o) { return o.info; });
    if (!items.length) return '<p class="empty">Chưa có gì. Bấm “Ghi tâm” ở cuối mỗi truyện hoặc mỗi điều chiêm nghiệm, những điều bạn muốn giữ lại sẽ nằm ở đây.</p>';
    return '<ul class="saved-list">' + items.map(function (o) {
      return '<li><button class="lnk" data-act="' + o.info.act + '" data-n="' + o.info.n + '" data-k="' + o.info.n + '">' + esc(o.info.title) + '<small>' + o.info.kind + '</small></button>' +
        (withRemove ? '<button class="mini" data-act="unsave" data-ref="' + o.ref + '" aria-label="Bỏ khỏi Ghi tâm">Bỏ</button>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  /* ---------- header: dòng người và người đi ngược dòng ---------- */
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function crowd(n, y, s, seed) {
    var r = rnd(seed), W = 780, step = W / n, out = '';
    for (var k = 0; k < n; k++) {
      var x = k * step + (r() - .5) * step * .55, sc = s * (.84 + r() * .3);
      out += '<use href="#' + (r() < .4 ? 'pb' : 'pa') + '" transform="translate(' + x.toFixed(1) + ' ' + y + ') scale(' + sc.toFixed(2) + ')"/>';
    }
    return '<g>' + out + '</g><g transform="translate(-780 0)">' + out + '</g>';
  }
  function buildScene() {
    var far = document.getElementById('crowdFar'), near = document.getElementById('crowdNear');
    if (far) far.innerHTML = crowd(12, 197, .5, 7);
    if (near) near.innerHTML = crowd(7, 200, .78, 3);
  }

  /* ---------- chữ được viết tuần tự bằng bút lông vũ ---------- */
  var REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var penRuns = [], penIO = null;

  /* Hiệu ứng mặc định bật; chỉ tôn trọng thiết lập giảm chuyển động của hệ điều hành. */
  function penOn() { return !REDUCED; }
  function penSeen(key) { try { return JSON.parse(get('tkk-penned') || '[]').indexOf(key) >= 0; } catch (e) { return false; } }
  function penDone(key) {
    try {
      var l = JSON.parse(get('tkk-penned') || '[]');
      if (l.indexOf(key) < 0) { l.push(key); put('tkk-penned', JSON.stringify(l)); }
    } catch (e) {}
  }
  function penStop() {
    penRuns.slice().forEach(function (r) { r.stop(); });
    penRuns = [];
    if (penIO) { penIO.disconnect(); penIO = null; }
  }

  /* Viết trực tiếp trên nội dung gốc: chỉ áp mask, không thay text hoặc dựng lại DOM chữ. */
  function applyFeatherInk(element) {
    var raf = 0, observer = null, resizeTimer = 0, fontWaitTimer = 0;
    var ended = false, startedAt = 0, started = false, firstResizeEntry = true;
    var lines = [], total = 0, nib = null, resolveFinished;
    var finished = new Promise(function (resolve) { resolveFinished = resolve; });
    var stageRect = stage.getBoundingClientRect();
    var speed = PEN_CONFIG.speed;
    var feather = Math.max(5, PEN_CONFIG.featherBlur * 3);
    var reduce = REDUCED || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var hadQuillClass = element.classList.contains('quill-ink');
    var lastWidth = element.getBoundingClientRect().width;
    var original = {
      webkitMaskImage: element.style.webkitMaskImage,
      maskImage: element.style.maskImage,
      webkitMaskSize: element.style.webkitMaskSize,
      maskSize: element.style.maskSize,
      webkitMaskPosition: element.style.webkitMaskPosition,
      maskPosition: element.style.maskPosition,
      webkitMaskRepeat: element.style.webkitMaskRepeat,
      maskRepeat: element.style.maskRepeat
    };

    function measure() {
      stageRect = stage.getBoundingClientRect();
      var er = element.getBoundingClientRect(), grouped = [], canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      var walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (!node.nodeValue || !node.nodeValue.length) continue;
        var style = window.getComputedStyle(node.parentElement || element);
        ctx.font = style.font || (style.fontSize + ' ' + style.fontFamily);
        var fontSize = parseFloat(style.fontSize) || 16;
        var segments = [];
        if (window.Intl && Intl.Segmenter) {
          var segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
          segments = Array.from(segmenter.segment(node.nodeValue), function (part) {
            return { text: part.segment, index: part.index, end: part.index + part.segment.length };
          });
        } else {
          var offset = 0;
          Array.from(node.nodeValue).forEach(function (part) {
            segments.push({ text: part, index: offset, end: offset + part.length });
            offset += part.length;
          });
        }
        for (var g = 0; g < segments.length; g++) {
          var part = segments[g], range = document.createRange();
          range.setStart(node, part.index);
          range.setEnd(node, part.end);
          var rects = range.getClientRects();
          for (var r = 0; r < rects.length; r++) {
            var rc = rects[r];
            if (rc.width < 0.1 || rc.height < 0.1) continue;
            var top = rc.top - er.top, found = null;
            for (var q = 0; q < grouped.length; q++) {
              if (Math.abs(grouped[q].top - top) < 2) { found = grouped[q]; break; }
            }
            if (!found) {
              found = { top: top, left: rc.left - er.left, right: rc.right - er.left, height: rc.height, glyphs: [] };
              grouped.push(found);
            } else {
              found.left = Math.min(found.left, rc.left - er.left);
              found.right = Math.max(found.right, rc.right - er.left);
              found.height = Math.max(found.height, rc.height);
            }
            var metrics = ctx.measureText(part.text);
            var ascent = metrics.actualBoundingBoxAscent || fontSize * .72;
            var descent = metrics.actualBoundingBoxDescent || fontSize * .18;
            var lineHeight = parseFloat(style.lineHeight);
            if (!isFinite(lineHeight)) lineHeight = rc.height;
            var baseline = rc.top + (rc.height - fontSize) / 2 + fontSize * .8;
            var glyphY = baseline + (descent - ascent) / 2;
            found.glyphs.push({
              x: (rc.left + rc.right) / 2 - er.left,
              y: glyphY - er.top,
              width: Math.max(1, rc.width),
              top: top,
              height: rc.height
            });
          }
          range.detach && range.detach();
        }
      }
      grouped.sort(function (a, b) { return a.top - b.top || a.left - b.left; });
      var offsetX = er.left - stageRect.left, offsetY = er.top - stageRect.top;
      lines = grouped.map(function (line) {
        line.glyphs.sort(function (a, b) { return a.x - b.x; });
        return {
          x: line.left, y: line.top, width: Math.max(1, line.right - line.left),
          height: line.height, stageX: offsetX + line.left,
          stageY: offsetY + line.top + line.height * .58,
          glyphs: line.glyphs.map(function (glyph) {
            return { x: glyph.x, y: offsetY + glyph.y };
          }),
          start: 0, duration: 0, gap: 0
        };
      });
      total = 0;
      lines.forEach(function (line, index) {
        if (index) {
          var prev = lines[index - 1];
          line.gap = Math.max(100, Math.abs(line.stageY - prev.stageY) / speed * 1000) +
            Math.max(0, Number(PEN_CONFIG.staggerDelay) || 0);
          total += line.gap;
        }
        line.start = total;
        line.duration = line.width / speed * 1000;
        total += line.duration;
      });
      lastWidth = er.width;
      return er;
    }

    function makeNib() {
      nib = document.createElement('i');
      nib.className = 'nib quill-nib';
      nib.setAttribute('aria-hidden', 'true');
      nib.innerHTML = '<svg viewBox="0 0 46 46" width="46" height="46" overflow="visible"><g stroke-linejoin="round" stroke-linecap="round"><path d="M15 31 L12.4 25 L13.6 25.2 L13 19.6 L14.4 20 L15.6 14.8 L16.8 15.4 L20.4 10.6 L20.8 11.8 L22.6 14.2 L24 9 L25 9.8 L29 6.2 L29.3 7.4 L34 4.4 L34 5.6 L38.6 3 L44 2 C38 8.5 30 16.5 22 24 C19 27 17 29.2 15 31Z" fill="#f6eedb" stroke="#6b5230" stroke-width=".9"/><path d="M18 29.5 L20.6 33.2 L21 32.2 L25 34.6 L25 33.4 L30 33 L29.6 31.8 L34 28.6 L33.4 27.6 L37.6 22.4 L36.8 21.6 L40.4 14.6 L39.5 14 L43 6.4 L44 2 C38 10 28 20 18 29.5Z" fill="#e9dcbd" stroke="#6b5230" stroke-width=".9"/><path d="M20 27 L14.5 23 M23.4 23.4 L17 17.6 M26.8 19.6 L21.6 12.6 M30 16.2 L26.2 9 M33.4 12.6 L31 6.4 M22 28 L24.6 32.6 M26 24.4 L31.5 29.5 M29.6 20.6 L35 25 M33 16.6 L38 19.6 M37 12 L40.6 12.6" stroke="#b39a6c" stroke-width=".6" fill="none"/><path d="M4 42 C12 34 24 20 44 2" stroke="#5a4326" stroke-width="1.6" fill="none"/><path d="M2.2 44.4 L5 40.4 L7.2 42.6Z" fill="#2c1d0c" stroke="none"/></g></svg>';
      stage.appendChild(nib);
    }

    function setMask(elapsed) {
      var images = [], sizes = [], positions = [], active = null, activeProgress = 0;
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i], p = 0;
        if (elapsed >= line.start + line.duration) p = line.width;
        else if (elapsed > line.start) {
          p = Math.min(line.width, (elapsed - line.start) / Math.max(1, line.duration) * line.width);
          if (!active) { active = line; activeProgress = p; }
        }
        /* Mép mực chỉ mềm rất nhẹ; không kéo vùng trong suốt vượt xa đầu ngòi. */
        images.push('linear-gradient(90deg, #000 0%, #000 96%, transparent 100%)');
        sizes.push((p > 0 ? (p / .96 + 1.5) : 0) + 'px ' + line.height + 'px');
        positions.push(line.x + 'px ' + line.y + 'px');
      }
      if (images.length) {
        var image = images.join(', ');
        var size = sizes.join(', ');
        var position = positions.join(', ');
        element.style.webkitMaskImage = image;
        element.style.maskImage = image;
        element.style.webkitMaskSize = size;
        element.style.maskSize = size;
        element.style.webkitMaskPosition = position;
        element.style.maskPosition = position;
        element.style.webkitMaskRepeat = 'no-repeat';
        element.style.maskRepeat = 'no-repeat';
      }
      return { line: active, progress: activeProgress };
    }

    function glyphPosition(line, x) {
      var points = line.glyphs;
      if (!points || !points.length) return line.stageY;
      if (x <= points[0].x) return points[0].y;
      for (var i = 1; i < points.length; i++) {
        if (x <= points[i].x) {
          var left = points[i - 1], right = points[i];
          var span = Math.max(1, right.x - left.x);
          var t = Math.max(0, Math.min(1, (x - left.x) / span));
          return left.y + (right.y - left.y) * t;
        }
      }
      return points[points.length - 1].y;
    }

    function restoreMask() {
      element.style.webkitMaskImage = original.webkitMaskImage;
      element.style.maskImage = original.maskImage;
      element.style.webkitMaskSize = original.webkitMaskSize;
      element.style.maskSize = original.maskSize;
      element.style.webkitMaskPosition = original.webkitMaskPosition;
      element.style.maskPosition = original.maskPosition;
      element.style.webkitMaskRepeat = original.webkitMaskRepeat;
      element.style.maskRepeat = original.maskRepeat;
      if (!hadQuillClass) element.classList.remove('quill-ink');
      element.classList.remove('pen-pending');
    }

    function cleanup() {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      clearTimeout(fontWaitTimer);
      if (observer) observer.disconnect();
      element.removeEventListener('click', skip);
      if (nib && nib.parentNode) {
        nib.classList.add('quill-nib-fade');
        window.setTimeout(function () { if (nib && nib.parentNode) nib.parentNode.removeChild(nib); }, 520);
      }
    }

    function finish() {
      if (ended) return;
      ended = true;
      restoreMask();
      cleanup();
      resolveFinished();
    }
    function skip() { finish(); }

    function onResize(entries) {
      if (ended || !started) return;
      var width = element.getBoundingClientRect().width;
      if (firstResizeEntry) {
        firstResizeEntry = false;
        lastWidth = width;
        return;
      }
      if (Math.abs(width - lastWidth) <= 1) return;
      lastWidth = width;
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (ended) return;
        var now = performance.now();
        var elapsed = Math.max(0, now - startedAt);
        var progressRatio = total > 0 ? Math.max(0, Math.min(1, elapsed / total)) : 0;
        measure();
        if (!lines.length || total <= 0) { finish(); return; }
        startedAt = now - progressRatio * total;
        setMask(progressRatio * total);
      }, 100);
    }

    function frame(now) {
      if (ended || !started) return;
      if (!startedAt) startedAt = now;
      var elapsed = now - startedAt;
      if (elapsed >= total) { finish(); return; }
      var state = setMask(elapsed), line = state.line;
      if (line) {
        var x = line.stageX + state.progress;
        var y = glyphPosition(line, state.progress);
        nib.style.transform = 'translate3d(' + (x - 2) + 'px,' + (y - 44) + 'px,0) rotate(-5deg)';
        nib.style.opacity = '1';
      } else if (lines.length) {
        var nextIndex = 0;
        while (nextIndex < lines.length && elapsed >= lines[nextIndex].start) nextIndex++;
        if (nextIndex > 0 && nextIndex < lines.length) {
          var prevLine = lines[nextIndex - 1], nextLine = lines[nextIndex];
          var gapStart = prevLine.start + prevLine.duration;
          var gapSpan = Math.max(1, nextLine.start - gapStart);
          var glide = Math.max(0, Math.min(1, (elapsed - gapStart) / gapSpan));
          var fromX = prevLine.stageX + prevLine.width;
          var fromY = glyphPosition(prevLine, prevLine.width);
          var toX = nextLine.stageX, toY = glyphPosition(nextLine, 0);
          var lift = Math.sin(glide * Math.PI) * 5;
          nib.style.transform = 'translate3d(' + (fromX + (toX - fromX) * glide - 2) + 'px,' + (fromY + (toY - fromY) * glide - lift - 44) + 'px,0) rotate(-5deg)';
        } else {
          var first = lines[0];
          nib.style.transform = 'translate3d(' + (first.stageX - 2) + 'px,' + (glyphPosition(first, 0) - 44) + 'px,0) rotate(-5deg)';
        }
        nib.style.opacity = '1';
      }
      raf = requestAnimationFrame(frame);
    }

    function beginWriting() {
      if (ended || started) return;
      started = true;
      measure();
      if (reduce || !lines.length || total <= 0) { finish(); return; }
      makeNib();
      setMask(0);
      element.classList.remove('pen-pending');
      if (window.ResizeObserver) {
        observer = new ResizeObserver(onResize);
        observer.observe(element);
      }
      raf = requestAnimationFrame(frame);
    }

    element.classList.add('quill-ink', 'pen-pending');
    element.addEventListener('click', skip);
    if (reduce) { finish(); return { stop: finish, finished: finished }; }

    var fontsReady = document.fonts && document.fonts.ready;
    if (fontsReady && typeof fontsReady.then === 'function') {
      fontWaitTimer = window.setTimeout(beginWriting, 1500);
      fontsReady.then(beginWriting, beginWriting);
    } else {
      beginWriting();
    }
    return { stop: finish, finished: finished };
  }
  function penWrite(els, speed, done) {
    var index = 0, current = null, stopped = false, run;
    function next() {
      if (stopped) return;
      if (index >= els.length) {
        var at = penRuns.indexOf(run);
        if (at >= 0) penRuns.splice(at, 1);
        if (done) done();
        return;
      }
      current = applyFeatherInk(els[index++]);
      current.finished.then(next);
    }
    run = { stop: function () {
      stopped = true;
      if (current) current.stop();
      var at = penRuns.indexOf(run);
      if (at >= 0) penRuns.splice(at, 1);
    } };
    penRuns.push(run);
    next();
  }
  /* always = true: viết lại mỗi lần trang hiện ra (trang bìa). Ngược lại chỉ viết lần đầu. */
  function setupPen(key, always) {
    var els = [].slice.call(stage.querySelectorAll('[data-pen], .quill-ink'));
    if (!els.length || !penOn()) return;
    /* Danh sách Chiêm nghiệm cần viết lại mỗi lần mở để chờ người đọc cuộn tới; các trang khác vẫn chỉ viết lần đầu. */
    if (!always && key && key !== 'refl-list' && penSeen(key)) return;
    els.forEach(function (el) { el.classList.add('pen-pending'); });
    if (always) {
      var tm = setTimeout(function () { penWrite(els, PEN_CONFIG.speed); }, 700);
      penRuns.push({ stop: function () { clearTimeout(tm); } });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.remove('pen-pending'); });
      return;
    }
    var left = els.length, started = [];
    function begin(el) {
      if (started.indexOf(el) >= 0) return;
      started.push(el);
      try { penIO.unobserve(el); } catch (e) {}
      try {
        penWrite([el], PEN_CONFIG.speed, function () {
          if (--left === 0 && key) penDone(key);
        });
      } catch (err) {
        el.classList.remove('pen-pending');
        if (--left === 0 && key) penDone(key);
      }
    }
    penIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        /* Bắt đầu ngay khi phần tử chạm vùng đọc; threshold 0 chỉ phát hiện lúc vừa giao nhau,
           nên không đặt thêm ngưỡng chiều cao ở đây (có thể khiến callback không chạy lại). */
        if (entry.isIntersecting) begin(entry.target);
      });
    }, { root: null, rootMargin: '0px 0px -18% 0px', threshold: 0 });
    penRuns.push({ stop: function () {
      if (penIO) { penIO.disconnect(); penIO = null; }
    } });
    els.forEach(function (el) { penIO.observe(el); });
  }
  function rewrite() {
    var el = stage.querySelector('[data-pen], .quill-ink');
    if (!el || !penOn()) return;
    penStop();
    penWrite([el], PEN_CONFIG.speed);
  }

  /* ---------- các trang ---------- */
  function installHint() {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone;
    if (standalone) return '';
    return ios ? 'Trên iPhone: bấm nút Chia sẻ của Safari, chọn "Thêm vào MH chính" để cài sách.' : '';
  }

  function listenBar(id) {
    return '<div class="listen" data-id="' + id + '" role="group" aria-label="Nghe bài">' +
      '<button class="lbtn" data-act="listen" aria-label="Nghe hoặc dừng bài này">' + ICO.play + ICO.pause + '</button>' +
      '<div class="lmid"><div class="lt">Nghe bài này</div><div class="lbar"><i></i></div>' +
      '<div class="lmeta"><span class="lsrc"></span><span class="ltime"></span></div></div></div>' +
      '<p class="voice-hint" role="status" hidden></p>';
  }

  function cover() {
    /* tkk-last chỉ đổi khi mở truyện, nên vẽ bìa không ghi đè mất */
    var last = lastPage();
    var resume = last >= FIRST;
    return '<article class="page cover">' +
      '<p class="kick">Lời động viên cho từng ngày</p>' +
      '<h1 class="h-story">Từng <em>Khoảnh Khắc</em></h1>' +
      '<div class="btns"><button class="btn" data-act="open">Mở sách</button>' +
      (resume ? '<button class="btn ghost" data-act="resume">Đọc tiếp “' + S[last - FIRST].title + '”</button>' : '') +
      '<button class="btn ghost" data-act="bookListen">' + ICO.speak + '<span data-bl>Nghe cả sách</span></button>' +
      '<button class="btn ghost" data-act="install" ' + (deferred ? '' : 'hidden') + '>Cài lên màn hình</button></div>' +
      '<blockquote class="epi hand"><p data-pen>Cuộc đời có lẽ không cần chúng ta phải hiểu hết mọi người, cũng không cần mọi người phải hiểu mình.</p><p data-pen>Điều quan trọng là hiểu đủ để không làm tổn thương người khác, tỉnh táo đủ để không đánh mất chính mình và khiêm nhường đủ để biết rằng mình vẫn còn nhiều điều phải học.</p></blockquote>' +
      '<div class="cover-foot"><p class="foot">' + S.length + ' truyện · đọc được khi không có mạng' + (installHint() ? ' · ' + installHint() : '') + '</p>' +
      '<div class="seal" aria-hidden="true"><span>Từng</span><span>Khoảnh</span><span>Khắc</span></div></div>' +
      '</article>';
  }

  function toc() {
    var d = S[dayPick()], lr = lastPage();
    var list = TOPICS.concat(OTHER).map(function (t) {
      var items = S.map(function (st, n) {
        if (topicOf(st) !== t) return '';
        return '<li><button data-act="goto" data-n="' + (n + FIRST) + '"><em>' + st.title + '</em>' +
          '<span class="tk">' + (isSaved('s:' + st.id) ? ICO.heart : '') + '</span></button></li>';
      }).join('');
      return items ? '<section class="toc-part"><h2 class="topic">' + t + '</h2><ol class="toc-list">' + items + '</ol></section>' : '';
    }).join('');
    var resume = (lr >= FIRST)
      ? '<button class="now" data-act="resume"><span class="now-t">Đọc tiếp</span><span class="now-n">“' + S[lr - FIRST].title + '”</span></button>' : '';
    return '<article class="page toc">' +
      '<p class="kick">Mục lục</p>' +
      '<h1 class="h-story">Các câu chuyện</h1>' +
      '<section class="today"><span class="t-lab">Phương ngôn hôm nay</span><q>' + d.proverb.text + '</q><span class="by">' + by(d.proverb) + '</span>' +
      '<div class="btns"><button class="chip" data-act="goto" data-n="' + (dayPick() + FIRST) + '">Đọc truyện “' + d.title + '”</button></div></section>' +
      '<div class="dual">' +
      '<button class="dcard" data-act="bookListen"><b>Nghe</b><em data-bl>Nghe cả sách</em><small>Phát liên tục từ truyện đầu đến truyện cuối, tự sang trang</small></button>' +
      '</div>' +
      resume +
      '<details class="kept"><summary>' + ICO.heart + '<span>Đã ghi tâm</span></summary>' + savedHtml(false) + '</details>' +
      list + '</article>';
  }

  function story(s) {
    var on = isSaved('s:' + s.id), num = S.indexOf(s) + 1;
    return '<article class="page story">' +
      '<button class="story-back" data-act="toc">← Mục lục</button>' +
      '<p class="kick">' + (topicOf(s) === OTHER ? '' : topicOf(s) + ' · ') + 'Truyện ' + num + ' / ' + S.length + (s.kind === 'real' ? ' · Chuyện có thật' : '') + '</p>' +
      '<h1 class="h-story">' + s.title + '</h1>' +
      listenBar(s.id) +
      '<div class="prose">' + s.paras.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
      origin(s) +
      '<figure class="proverb"><figcaption>Phương ngôn</figcaption><blockquote class="hand" data-pen>' + s.proverb.text + '</blockquote><p class="by">' + by(s.proverb) + '</p>' +
      '<button class="chip pen-btn" data-act="rewrite">' + ICO.pen + '<span>Viết lại</span></button></figure>' +
      (s.task ? '<section class="task"><h2>Việc nhỏ cho hôm nay</h2><p>' + s.task + '</p>' +
      '<div class="t-bar"><i></i></div><p class="t-out" role="status"></p>' +
      '<button class="btn ghost" data-act="task">Bắt đầu 1 phút</button></section>' : '') +
      '<section class="pause"><button class="btn ghost" data-act="breath">Dừng lại một nhịp</button>' +
      '<p class="hint">10 giây hít thở trước khi sang trang.</p></section>' +
      '<div class="acts">' +
      '<button class="chip" data-act="save" data-ref="s:' + s.id + '" aria-pressed="' + on + '">' + ICO.heart + '<span>' + (on ? 'Đã ghi tâm' : 'Ghi tâm') + '</span></button>' +
      '<button class="chip" data-act="card">' + ICO.card + '<span>Tạo thẻ phương ngôn</span></button>' +
      '<button class="chip" data-act="shareStory">' + ICO.share + '<span>Chia sẻ</span></button>' +
      '</div>' +
      '</article>';
  }

  function end() {
    return '<article class="page end">' +
      '<p class="kick">Hết một ngày</p>' +
      '<h1 class="h-story">Bạn vừa đi trọn một ngày bằng đúng nhịp của mình</h1>' +
      '<p class="lead hand" data-pen>Ngày mai là một trang mới, và bạn đã sẵn sàng.</p>' +
      '<section><h2 class="h2">Đã ghi tâm</h2>' + savedHtml(true) + '</section>' +
      '<p class="care">Hôm nào thấy mệt, cứ làm chậm lại một chút. Nhắn cho một người bạn hay gọi về nhà cũng là một việc đáng làm.</p>' +
      '<div class="btns"><button class="btn" data-act="refl">Đọc những điều chiêm nghiệm</button><button class="btn ghost" data-act="goto" data-n="' + FIRST + '">Đọc lại từ đầu</button></div>' +
      '<p class="src">Các câu trích từ kinh điển (Phật giáo, Nho gia, Lão Tử, khắc kỷ) được diễn đạt lại bằng tiếng Việt hiện đại, ghi “(ý)” khi không phải bản dịch từng chữ.' +
      (S.some(function (s) { return s.kind === 'real'; }) ? ' Truyện có nhãn “Chuyện có thật” được kể lại từ báo chí bằng lời của sách, kèm nguồn ở cuối truyện; các truyện còn lại là sáng tác.' : '') + '</p>' +
      '</article>';
  }

  function pageHtml(n) {
    if (n === 0) return cover();
    if (n === 1) return toc();
    if (n === LAST) return end();
    return story(S[n - FIRST]);
  }

  /* thanh tiến độ đọc: truyện đang đọc trên tổng số truyện */
  function drawStrip(cur) {
    var pct = cur >= 0 ? Math.round((cur + 1) / S.length * 100) : 0;
    stripEl.innerHTML = '<li><span class="bar"><i style="width:' + pct + '%"></i></span></li>';
  }

  /* hiện một trang vào khung đọc, dùng chung cho sách, Chiêm nghiệm và Ghi tâm */
  function mount(html, o) {
    clearAll(); penStop();
    if (!keepPlay) stopPlay();
    var y = window.scrollY;
    root.setAttribute('data-part', o.refl ? 'refl' : 'read');
    setMenu(o.menu || 'read');
    document.body.classList.toggle('reading', !o.cover);
    stage.innerHTML = html;
    if (!o.keepPath) {
      if (o.storyId) { history.replaceState(null, '', storyUrl({ id: o.storyId, title: o.storyTitle || '' })); document.title = (o.storyTitle || 'Truyện') + ' · Từng Khoảnh Khắc'; }
      else { history.replaceState(null, '', '/'); document.title = 'Từng Khoảnh Khắc'; shareEntryActive = false; shareEntryNavigated = true; }
    }
    if (!o.keep && stage.firstElementChild) stage.firstElementChild.classList.add('turn-' + (o.dir || 'next'));
    setupPen(o.penKey, !!o.penAlways);
    drawStrip(o.cur);
    stripEl.hidden = o.menu === 'refl' || !(o.cur >= 0);
    posEl.textContent = o.pos;
    navPrev = o.prev || null; navNext = o.next || null;
    prevB.style.visibility = navPrev ? 'visible' : 'hidden';
    nextB.style.visibility = navNext ? 'visible' : 'hidden';
    syncListen();
    window.scrollTo(0, o.keep ? y : 0);
  }
  function setMenu(m) {
    var a = document.getElementById('mRead'), b = document.getElementById('mRefl');
    if (m === 'refl') { b.setAttribute('aria-current', 'page'); a.removeAttribute('aria-current'); }
    else { a.setAttribute('aria-current', 'page'); b.removeAttribute('aria-current'); }
  }

  function go(n, dir) {
    n = Math.max(0, Math.min(LAST, n));
    dir = dir || (n >= i ? 'next' : 'prev');
    i = n; view = 'book';
    if (preserveEntryPosition) shareEntryActive = true;
    else { shareEntryActive = false; shareEntryNavigated = true; put('tkk-page', String(i)); if (n >= FIRST && n < LAST) put('tkk-last-id', S[n - FIRST].id); }
    var s = (i >= FIRST && i < LAST) ? S[i - FIRST] : null;
    curStory = s;
    mount(pageHtml(i), {
      cur: s ? i - FIRST : -1,
      cover: i === 0, dir: dir,
      pos: 'Trang ' + (i + 1) + ' / ' + TOTAL,
      prev: i > 0 ? function () { go(i - 1, 'prev'); } : null,
      next: i < LAST ? function () { go(i + 1, 'next'); } : null,
      penKey: i === 0 ? 'cover' : (i === LAST ? 'end' : (s ? s.id : null)),
      penAlways: i === 0, storyId: s ? s.id : null, storyTitle: s ? s.title : null
    });
  }

  /* ---------- nhớ chỗ đang đọc trong truyện ---------- */
  function lastPage() {
    var id = get('tkk-last-id');
    if (!id) { try { id = JSON.parse(get('tkk-pos') || 'null').id; } catch (e) {} }
    for (var k = 0; k < S.length; k++) if (S[k].id === id) return k + FIRST;
    return -1;
  }
  var posTimer = 0;
  function savePos() {
    posTimer = 0;
    if (view !== 'book' || !curStory || shareEntryActive) return;
    var past = Math.max(0, Math.round(-stage.getBoundingClientRect().top));
    put('tkk-pos', JSON.stringify({ id: curStory.id, y: past }));
  }
  window.addEventListener('scroll', function () { if (!posTimer) posTimer = setTimeout(savePos, 200); }, { passive: true });
  window.addEventListener('pagehide', savePos);

  /* mở lại truyện đang đọc, đúng đoạn đã dừng */
  function openWhereLeft(n, dir) {
    var pos = null, st = S[n - FIRST];
    try { pos = JSON.parse(get('tkk-pos') || 'null'); } catch (e) {}
    var hero = document.querySelector('.hero');
    if (hero) hero.style.transition = 'none';
    view = 'book';
    go(n, dir);
    if (pos && st && pos.id === st.id && pos.y > 0) window.scrollTo(0, window.scrollY + stage.getBoundingClientRect().top + pos.y);
    if (hero) setTimeout(function () { hero.style.transition = ''; }, 50);
  }

  /* ---------- khu Chiêm nghiệm: Chung (admin thêm) và Của bạn (tự viết) ---------- */
  var reflTab = 'common';
  var reflListScrollY = 0;
  function commonHtml() {
    var c = X.closing, sp = X.spirit || [];
    /* danh sách đứng trước lời dặn, để mở ra là thấy ngay điều để chọn */
    return '<ol class="toc-list refl-list">' + R.map(function (s, k) {
        return '<li><button data-act="reflOpen" data-k="' + k + '"><em>' + esc(s.title) + '</em><span class="tk">' + (isSaved('r:' + rid(s, k)) ? ICO.heart : '') + '</span></button></li>';
      }).join('') + '</ol>' +
      '<p class="lead">Đọc chậm, từng điều một. Điều nào chạm vào bạn, hãy ghi tâm.</p>' +
      (c ? '<figure class="proverb"><figcaption>' + esc(c.label) + '</figcaption><blockquote class="hand" data-pen>' + esc(c.text) + '</blockquote><p class="by">' + esc(c.by) + '</p>' +
        '<button class="chip pen-btn" data-act="rewrite">' + ICO.pen + '<span>Viết lại</span></button></figure>' : '') +
      (sp.length ? '<ul class="spirit">' + sp.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '');
  }
  function ownHtml() {
    var own = tam.own.map(function (e) {
      return '<li class="entry"><p>' + esc(e.text).replace(/\n/g, '<br>') + '</p><div class="entry-foot"><span>' + new Date(e.ts).toLocaleDateString('vi-VN') + '</span>' +
        '<button class="mini" data-act="tamDel" data-id="' + e.id + '">Xóa</button></div></li>';
    }).join('');
    return '<p class="kick own-tag">Tự chiêm nghiệm · chỉ mình bạn thấy</p>' +
      '<section class="tam-form"><label class="h2" for="tamText">Hôm nay bạn nghiệm ra điều gì?</label>' +
      '<textarea id="tamText" rows="4" maxlength="800" placeholder="Một câu thôi cũng được…"></textarea>' +
      '<div class="btns"><button class="btn" data-act="tamAdd">Ghi lại</button></div></section>' +
      (own ? '<ul class="entries">' + own + '</ul>' : '<p class="empty">Chưa có điều nào. Hãy viết điều bạn nghĩ ở khung phía trên.</p>') +
      (tam.own.length ? '<div class="btns"><button class="btn ghost" data-act="tamCopy">Sao chép tất cả</button></div>' : '') +
      '<p class="src">Những điều bạn tự viết chỉ lưu trên thiết bị này. Xóa dữ liệu trình duyệt hoặc đổi máy thì sẽ mất, nên hãy sao chép một bản để giữ.</p>';
  }
  function showReflList(dir, tab, keep, historyMode) {
    curStory = null; view = 'refl';
    if (tab) reflTab = tab;
    if (historyMode !== 'pop') history.replaceState(Object.assign({}, history.state || {}, { tkkRefl: 'list', tab: reflTab }), '', '/');
    var html = '<article class="page refl refl-home">' +
      '<p class="kick">Chiêm nghiệm</p>' +
      '<h1 class="h-story">Những điều chiêm nghiệm về cuộc đời</h1>' +
      '<p class="lead">Khi ta nhận ra những điều mình từng ngộ nhận</p>' +
      '<section class="today refl-intro"><span class="t-lab">Một chút để suy ngẫm</span>' +
        '<q>Khi những điều ta từng tin không còn đứng vững trước thực tế.</q>' +
        '<p class="dv">Trải qua một cuộc bể dâu,<br>Những điều trông thấy mà đau đớn lòng.</p>' +
        '<small>' + R.length + ' điều chung, và chỗ để bạn tự viết</small></section>' +
      (reflTab === 'common' && R.length ? '<div class="btns refl-all"><button class="btn ghost" data-act="reflListen">' + ICO.speak + '<span data-bl data-lab="Nghe tất cả">Nghe tất cả</span></button></div>' : '') +
      '<div class="pills" role="tablist" aria-label="Loại chiêm nghiệm">' +
      '<button class="pill" role="tab" data-act="reflTab" data-tab="common" aria-selected="' + (reflTab === 'common') + '">Chung</button>' +
      '<button class="pill" role="tab" data-act="reflTab" data-tab="own" aria-selected="' + (reflTab === 'own') + '">Của bạn</button></div>' +
      (reflTab === 'common' ? commonHtml() : ownHtml()) +
      '</article>';
    mount(html, {
      menu: 'refl', refl: true, cur: -1, dir: dir || 'next', keep: !!keep, pos: 'Chiêm nghiệm',
      prev: function () { view = 'book'; go(i, 'prev'); },
      next: (reflTab === 'common' && R.length) ? function () { showRefl(0, 'next'); } : null,
      penKey: 'refl-list', keepPath: true
    });
    if (historyMode === 'pop') window.requestAnimationFrame(function () { window.scrollTo(0, reflListScrollY); });
  }

  function showRefl(k, dir, historyMode) {
    var s = R[k]; if (!s) { showReflList(dir, 'common'); return; }
    var ref = 'r:' + rid(s, k), on = isSaved(ref);
    curStory = null; view = 'refl';
    if (historyMode !== 'pop') {
      var nextState = Object.assign({}, history.state || {}, { tkkRefl: 'detail', id: s.id });
      if (history.state && history.state.tkkRefl === 'list') {
        reflListScrollY = window.scrollY;
        history.pushState(nextState, '', '/?chiem-nghiem=' + encodeURIComponent(s.id));
      } else history.replaceState(nextState, '', '/?chiem-nghiem=' + encodeURIComponent(s.id));
    }
    var html = '<article class="page refl">' +
      '<button class="refl-back" type="button" data-act="reflBack">← Tất cả chiêm nghiệm</button>' +
      '<p class="kick">Chiêm nghiệm · ' + (k + 1) + ' trong ' + R.length + '</p>' +
      '<h1 class="h-story">' + esc(s.title) + '</h1>' +
      listenBar('r-' + rid(s, k)) +
      '<div class="refl-body">' + s.paras.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
      '<div class="acts"><button class="chip" data-act="save" data-ref="' + ref + '" aria-pressed="' + on + '">' + ICO.heart + '<span>' + (on ? 'Đã ghi tâm' : 'Ghi tâm') + '</span></button></div>' +
      '</article>';
    mount(html, {
      menu: 'refl', refl: true, cur: -1, dir: dir || 'next', pos: 'Chiêm nghiệm ' + (k + 1) + ' / ' + R.length, keepPath: true,
      prev: function () { if (k > 0) showRefl(k - 1, 'prev'); else showReflList('prev', 'common'); },
      next: function () { if (k < R.length - 1) showRefl(k + 1, 'next'); else showReflList('next', 'common'); }
    });
  }

  function tamAdd() {
    var ta = document.getElementById('tamText');
    var text = ta ? ta.value.trim() : '';
    if (!text) { note('Hãy viết vài chữ trước nhé'); return; }
    tam.own.unshift({ id: Date.now().toString(36), text: text, ts: Date.now() });
    saveTam();
    showReflList(null, 'own', true);
    note('Đã ghi lại');
  }
  function tamCopy() {
    if (!tam.own.length) { note('Chưa có gì để sao chép'); return; }
    var txt = tam.own.map(function (e) { return '- ' + e.text + ' (' + new Date(e.ts).toLocaleDateString('vi-VN') + ')'; }).join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { note('Đã sao chép'); }, function () { note('Không sao chép được. Hãy chép tay từng mục.'); });
    } else note('Không sao chép được. Hãy chép tay từng mục.');
  }

  /* ---------- tính năng nhỏ ---------- */
  function startTask(b) {
    var box = b.closest('.task'), out = box.querySelector('.t-out'), bar = box.querySelector('.t-bar i');
    var s = 60;
    b.hidden = true; box.classList.add('run');
    out.textContent = '1:00';
    bar.style.transition = 'none'; bar.style.width = '0';
    bar.offsetWidth;
    bar.style.transition = 'width 60s linear'; bar.style.width = '100%';
    var id = setInterval(function () {
      s--;
      if (s <= 0) { clearInterval(id); out.textContent = 'Xong rồi. Bạn vừa dành cho mình một phút.'; return; }
      out.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
    timers.push(id);
  }

  function startBreath(b) {
    var box = b.closest('.pause');
    box.innerHTML = '<div class="orb" aria-hidden="true"></div><p class="b-txt" role="status">Hít vào chậm…</p>';
    var orb = box.querySelector('.orb'), t = box.querySelector('.b-txt');
    orb.offsetWidth;
    orb.style.transition = 'transform 4s ease-in-out'; orb.style.transform = 'scale(1)';
    timers.push(setTimeout(function () {
      t.textContent = 'Thở ra thật chậm…';
      orb.style.transition = 'transform 6s ease-in-out'; orb.style.transform = 'scale(.5)';
    }, 4000));
    timers.push(setTimeout(function () {
      t.textContent = 'Xong rồi. Sang trang khi bạn sẵn sàng.';
      var nb = document.createElement('button');
      nb.className = 'btn'; nb.setAttribute('data-act', 'next'); nb.textContent = 'Sang trang';
      box.appendChild(nb);
    }, 10000));
  }

  /* đọc to: chỉ dùng giọng tiếng Việt có sẵn trên thiết bị, nếu không có thì hướng dẫn cách cài */
  /* ---------- nghe: file thu âm của admin, hoặc giọng máy tiếng Việt nếu bài chưa có thu ---------- */
  var AUD = {};                         /* id bài -> mốc tải lên của file thu */
  var aud = new Audio(); aud.preload = 'none';
  var play = { id: null, playing: false, book: false };
  var keepPlay = false;

  function textOf(id) {
    var s = /^s\d+$/.test(id) ? byId(id) : null;
    if (s) return { chunks: [s.title].concat(s.paras, [s.proverb.text]) };
    for (var k = 0; k < R.length; k++) if ('r-' + rid(R[k], k) === id) return { chunks: [R[k].title].concat(R[k].paras) };
    return null;
  }
  function fmt(t) { if (!isFinite(t)) return ''; return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); }
  function showVoiceHint(msg) {
    var el = stage.querySelector('.voice-hint');
    if (!el) { note('Chưa đọc to được trên thiết bị này'); return; }
    el.textContent = msg || 'Bài này chưa có bản thu.'; el.hidden = false;
  }
  function syncListen() {
    [].forEach.call(stage.querySelectorAll('.listen[data-id]'), function (el) {
      var id = el.getAttribute('data-id'), me = play.id === id, on = me && play.playing, pct = 0, t = '';
      if (me) {
        if (aud.duration) { pct = aud.currentTime / aud.duration * 100; t = fmt(aud.currentTime) + ' / ' + fmt(aud.duration); }
      }
      el.classList.toggle('on', on);
      var has = !!AUD[id];
      el.classList.toggle('none', !has);
      el.querySelector('.lbtn').disabled = !has;
      el.querySelector('.lsrc').textContent = has ? 'Giọng người đọc' : '';
      el.querySelector('.lbar i').style.width = pct + '%';
      el.querySelector('.ltime').textContent = t;
      el.querySelector('.lt').textContent = !has ? 'Chưa có bản thu' : (on ? 'Đang nghe' : (me && aud.currentTime > 0 ? 'Tạm dừng' : 'Nghe bài này'));
    });
    /* chưa có bản thu thì không bày nút nghe */
    var anyStory = S.some(function (s) { return !!AUD[s.id]; });
    var anyRefl = R.some(function (s, k) { return !!AUD['r-' + rid(s, k)]; });
    [].forEach.call(stage.querySelectorAll('[data-act="bookListen"]'), function (b) { b.hidden = !anyStory; });
    [].forEach.call(stage.querySelectorAll('.refl-all'), function (b) { b.hidden = !anyRefl; });
    [].forEach.call(document.querySelectorAll('[data-bl]'), function (b) { b.textContent = play.book ? 'Dừng nghe' : (b.getAttribute('data-lab') || 'Nghe cả sách'); });
  }
  aud.addEventListener('timeupdate', syncListen);
  aud.addEventListener('loadedmetadata', syncListen);

  function stopCore() {
    play.playing = false;
    aud.onended = null; aud.onerror = null;
    try { aud.pause(); } catch (e) {}
  }
  function stopPlay() {
    stopCore();
    play.id = null; play.book = false;
    try { aud.currentTime = 0; } catch (e) {}
    syncListen();
  }
  /* chỉ có một luồng âm thanh duy nhất: bản thu đã trộn sẵn nhạc nền */
  function startItem(id, onEnd) {
    if (!AUD[id]) { play.playing = false; showVoiceHint('Bài này chưa có bản thu.'); syncListen(); return false; }
    stopCore();
    play.id = id; play.playing = true;
    aud.src = '/api/audio/' + id + '?v=' + AUD[id];
    aud.onended = function () { play.playing = false; syncListen(); if (onEnd) onEnd(); };
    aud.onerror = function () { play.playing = false; showVoiceHint('Không tải được bản thu. Kiểm tra mạng rồi thử lại.'); syncListen(); };
    var pr = aud.play();
    if (pr && pr.catch) pr.catch(function (err) {
      if (err && err.name === 'NotAllowedError') { play.playing = false; syncListen(); note('Chạm nút nghe một lần nữa để phát'); }
    });
    try {
      if ('mediaSession' in navigator && window.MediaMetadata) { var it = textOf(id); navigator.mediaSession.metadata = new MediaMetadata({ title: it ? it.chunks[0] : 'Từng Khoảnh Khắc', artist: 'Từng Khoảnh Khắc' }); }
    } catch (e) {}
    syncListen();
    return true;
  }
  function toggleListen(bar) {
    var id = bar.getAttribute('data-id');
    if (!AUD[id]) { showVoiceHint('Bài này chưa có bản thu.'); return; }
    if (play.id === id && play.playing) { aud.pause(); play.playing = false; syncListen(); return; }
    if (play.id === id && aud.currentTime > 0 && !aud.ended) { aud.play(); play.playing = true; syncListen(); return; }
    play.book = false;
    startItem(id, null);
  }
  function bookListen() {
    if (play.book) { stopPlay(); return; }
    stopPlay();
    var n = (view === 'book' && i >= FIRST && i < LAST) ? i : FIRST;
    while (n < LAST && !AUD[S[n - FIRST].id]) n++;
    if (n >= LAST) { note('Chưa có bản thu nào để nghe'); return; }
    if (n !== i || view !== 'book') { keepPlay = true; go(n, 'next'); keepPlay = false; }
    play.book = true;
    startItem(S[n - FIRST].id, bookNext);
  }
  /* nghe tất cả các điều chiêm nghiệm chung, tự sang điều kế tiếp (bỏ qua điều chưa thu) */
  function reflListen() {
    if (play.book) { stopPlay(); return; }
    stopPlay();
    var k = 0;
    while (k < R.length && !AUD['r-' + rid(R[k], k)]) k++;
    if (k >= R.length) { note('Chưa có bản thu nào để nghe'); return; }
    keepPlay = true; showRefl(k, 'next'); keepPlay = false;
    play.book = true;
    startItem('r-' + rid(R[k], k), reflNext(k));
  }
  function reflNext(k) {
    return function () {
      if (!play.book) return;
      var n = k + 1;
      while (n < R.length && !AUD['r-' + rid(R[n], n)]) n++;
      keepPlay = true;
      if (n < R.length) { showRefl(n, 'next'); keepPlay = false; startItem('r-' + rid(R[n], n), reflNext(n)); }
      else { play.book = false; showReflList('next', 'common'); keepPlay = false; play.playing = false; syncListen(); }
    };
  }
  function bookNext() {
    if (!play.book) return;
    var n = i + 1;
    while (n < LAST && !AUD[S[n - FIRST].id]) n++;
    keepPlay = true;
    if (n < LAST) { go(n, 'next'); keepPlay = false; startItem(S[n - FIRST].id, bookNext); }
    else { play.book = false; go(LAST, 'next'); keepPlay = false; play.playing = false; syncListen(); }
  }

  /* nút trên màn hình khoá và tai nghe */
  aud.addEventListener('pause', function () { if (play.id && !aud.ended && play.playing && aud.paused) { play.playing = false; syncListen(); } });
  aud.addEventListener('playing', function () { if (play.id) { play.playing = true; syncListen(); } });
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', function () { if (play.id) aud.play(); });
      navigator.mediaSession.setActionHandler('pause', function () { if (play.id) aud.pause(); });
      navigator.mediaSession.setActionHandler('stop', function () { stopPlay(); });
    } catch (e) {}
  }

  function closeSkin() {
    var pp = document.getElementById('skinpop'), sb = document.getElementById('skinB');
    if (pp) pp.hidden = true; if (sb) sb.setAttribute('aria-expanded', 'false');
  }
  function applySkin() {
    root.setAttribute('data-skin', skin);
    if (skin === 'sang' || skin === 'toi') root.setAttribute('data-theme', skin === 'toi' ? 'dark' : 'light'); else root.removeAttribute('data-theme');
    var pop = document.getElementById('skinpop');
    if (pop) pop.innerHTML = SKINS.map(function (k) { return '<button class="sk" data-act="skin" data-v="' + k + '" aria-pressed="' + (skin === k) + '">' + SKIN_NAME[k] + '</button>'; }).join('');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', SKIN_BAR[skin]);
  }
  applySkin();

  function toggleSave(b) {
    var ref = b.getAttribute('data-ref'), on = toggleRef(ref);
    b.setAttribute('aria-pressed', String(on));
    b.querySelector('span').textContent = on ? 'Đã ghi tâm' : 'Ghi tâm';
    note(on ? 'Đã ghi tâm' : 'Đã bỏ khỏi Ghi tâm');
  }

  /* ---------- thẻ phương ngôn (ảnh) ---------- */
  var PAL = ['#2a1612', '#a8452a', '#ffd0a1'];
  var cardBlob = null, cardUrl = '';
  function wrap(x, text, maxW) {
    var words = text.split(' '), lines = [], line = '';
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }
  function makeCard(s, done) {
    var c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    var x = c.getContext('2d'), p = PAL;
    function draw() {
      var g = x.createLinearGradient(0, 0, 0, 1350);
      g.addColorStop(0, p[0]); g.addColorStop(1, p[1]);
      x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
      var r = x.createRadialGradient(540, 1180, 20, 540, 1180, 620);
      r.addColorStop(0, p[2] + 'cc'); r.addColorStop(1, p[2] + '00');
      x.fillStyle = r; x.fillRect(0, 500, 1080, 850);
      x.fillStyle = p[2]; x.globalAlpha = .9; x.beginPath(); x.arc(540, 1180, 70, 0, 7); x.fill(); x.globalAlpha = 1;
      x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, 1180, 1080, 170);
      x.textBaseline = 'alphabetic';
      x.fillStyle = '#fff';
      var size = 100, lines;
      do { x.font = '600 ' + size + 'px "Dancing Script", Fraunces, Georgia, serif'; lines = wrap(x, s.proverb.text, 900); size -= 4; }
      while (lines.length > 6 && size > 56);
      var lh = (size + 4) * 1.25, y = 340;
      lines.forEach(function (l, k) { x.fillText(l, 90, y + k * lh); });
      /* tên sách đã in ở chân thẻ, không lặp lại */
      if (s.proverb.by && s.proverb.by !== 'Từng Khoảnh Khắc') {
        x.fillStyle = p[2]; x.font = '400 34px "Be Vietnam Pro", sans-serif';
        x.fillText(s.proverb.by, 90, y + lines.length * lh + 40);
      }
      x.fillStyle = '#fff'; x.font = 'italic 400 44px Fraunces, Georgia, serif';
      x.fillText('Từng Khoảnh Khắc', 90, 1290);
      c.toBlob(function (b) { done(b); }, 'image/png');
    }
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('600 60px "Dancing Script"'), document.fonts.load('italic 400 40px Fraunces'), document.fonts.load('400 30px "Be Vietnam Pro"')]).then(draw, draw);
    } else draw();
  }
  function openCard() {
    var s = curStory; if (!s) return;
    note('Đang tạo thẻ…');
    makeCard(s, function (blob) {
      if (!blob) { note('Không tạo được thẻ lúc này'); return; }
      if (cardUrl) URL.revokeObjectURL(cardUrl);
      cardBlob = blob; cardUrl = URL.createObjectURL(blob);
      document.getElementById('shImg').src = cardUrl;
      document.getElementById('sheet').hidden = false;
    });
  }
  function shareCard() {
    if (!cardBlob) return;
    var f;
    try { f = new File([cardBlob], 'tung-khoanh-khac.png', { type: 'image/png' }); } catch (e) { f = null; }
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f], title: 'Từng Khoảnh Khắc' }).catch(function () {});
    } else saveCard();
  }
  function saveCard() {
    if (!cardUrl) return;
    var a = document.createElement('a'); a.href = cardUrl; a.download = 'tung-khoanh-khac.png';
    document.body.appendChild(a); a.click(); a.remove();
    note('Nếu ảnh chưa tải, hãy nhấn giữ vào ảnh để lưu');
  }

  function storySlug(title) {
    return String(title || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100) || 'truyen';
  }
  function storyUrl(story) {
    return location.origin + '/truyen/' + encodeURIComponent(story.id) + '/' + storySlug(story.title);
  }
  function openSharedStory(id) {
    var story = byId(id);
    if (!story) { showStoryNotFound(true); return false; }
    preserveEntryPosition = true;
    shareEntryNavigated = false;
    shareEntryState = 'story';
    go(S.indexOf(story) + FIRST, 'next');
    preserveEntryPosition = false;
    return true;
  }
  function showStoryLoading() {
    shareEntryState = 'loading';
    mount('<article class="page" role="status" aria-live="polite"><p class="kick">Từng Khoảnh Khắc</p><h1 class="h-story">Đang mở truyện…</h1><p class="lead">Xin chờ một chút.</p></article>', {
      cur: -1, cover: false, dir: 'next', pos: '', prev: null, next: null, keepPath: true
    });
  }
  function showStoryNotFound(keepPath) {
    shareEntryState = 'missing';
    mount('<article class="page"><p class="kick">Từng Khoảnh Khắc</p><h1 class="h-story">Không tìm thấy truyện này</h1><p class="lead">Có thể liên kết đã cũ hoặc truyện không còn trong tuyển tập.</p><div class="btns"><button class="btn" data-act="home">Về trang chủ</button></div></article>', {
      cur: -1, cover: false, dir: 'next', pos: '', prev: null, next: null, keepPath: !!keepPath
    });
  }
  function showStoryLoadError() {
    shareEntryState = 'error';
    mount('<article class="page" role="alert"><p class="kick">Từng Khoảnh Khắc</p><h1 class="h-story">Không tải được truyện</h1><p class="lead">Kiểm tra mạng rồi thử lại.</p><div class="btns"><button class="btn" data-act="retryStories">Thử lại</button><button class="btn" data-act="home">Về trang chủ</button></div></article>', {
      cur: -1, cover: false, dir: 'next', pos: '', prev: null, next: null, keepPath: true
    });
  }
  function updateSharedStoryNavigation(story) {
    var index = S.indexOf(story);
    if (index < 0) return false;
    i = FIRST + index;
    curStory = story;
    view = 'book';
    posEl.textContent = 'Trang ' + (i + 1) + ' / ' + TOTAL;
    drawStrip(index);
    stripEl.hidden = false;
    navPrev = i > 0 ? function () { go(i - 1, 'prev'); } : null;
    navNext = i < LAST ? function () { go(i + 1, 'next'); } : null;
    prevB.style.visibility = navPrev ? 'visible' : 'hidden';
    nextB.style.visibility = navNext ? 'visible' : 'hidden';
    syncListen();
    history.replaceState(null, '', storyUrl(story));
    document.title = story.title + ' · Từng Khoảnh Khắc';
    return true;
  }
  async function shareStory(story) {
    if (!story) return;
    var url = storyUrl(story);
    if (navigator.share) {
      try { await navigator.share({ title: story.title, url: url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        note('Đã sao chép liên kết');
        return;
      }
    } catch (e) {}
    try {
      var area = document.createElement('textarea');
      area.value = url; area.setAttribute('readonly', ''); area.style.position = 'fixed';
      area.style.opacity = '0'; document.body.appendChild(area); area.select();
      var copied = document.execCommand('copy'); area.remove();
      if (copied) { note('Đã sao chép liên kết'); return; }
    } catch (e) {}
    window.prompt('Sao chép liên kết này:', url);
  }

  window.addEventListener('popstate', function (event) {
    var state = event.state || {};
    if (state.tkkRefl === 'list') showReflList('prev', state.tab || 'common', true, 'pop');
    else if (state.tkkRefl === 'detail') {
      var index = R.findIndex(function (item) { return item.id === state.id; });
      if (index >= 0) showRefl(index, 'next', 'pop');
    }
  });

  /* ---------- sự kiện ---------- */
  var view = 'book';
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!e.target.closest('#skinpop') && !(b && b.getAttribute('data-act') === 'skinMenu')) closeSkin();
    if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'shareStory') shareStory(curStory);
    else if (a === 'retryStories') loadStories();
    else if (a === 'open') go(1);
    else if (a === 'resume') openWhereLeft(lastPage());
    else if (a === 'goto') { view = 'book'; go(parseInt(b.getAttribute('data-n'), 10)); }
    else if (a === 'next') { if (navNext) navNext(); }
    else if (a === 'prev') { if (navPrev) navPrev(); }
    else if (a === 'toc') { view = 'book'; go(1); }
    else if (a === 'home') { stopPlay(); view = 'book'; go(0, 'prev'); }
    else if (a === 'refl' || a === 'menuRefl') showReflList('next');
    else if (a === 'menuRead') { if (i >= FIRST && i < LAST) openWhereLeft(i, 'prev'); else { view = 'book'; go(i, 'prev'); } }
    else if (a === 'reflTab') showReflList(null, b.getAttribute('data-tab'), true);
    else if (a === 'reflOpen') showRefl(parseInt(b.getAttribute('data-k'), 10));
    else if (a === 'reflBack') { if (history.state && history.state.tkkRefl === 'detail') history.back(); else showReflList('prev', 'common'); }
    else if (a === 'tamAdd') tamAdd();
    else if (a === 'tamCopy') tamCopy();
    else if (a === 'tamDel') {
      if (b.getAttribute('data-arm') !== '1') {
        b.setAttribute('data-arm', '1'); b.textContent = 'Bấm lần nữa để xóa';
        setTimeout(function () { if (b.isConnected) { b.removeAttribute('data-arm'); b.textContent = 'Xóa'; } }, 3000);
      } else {
        var id = b.getAttribute('data-id');
        tam.own = tam.own.filter(function (x) { return x.id !== id; });
        saveTam(); showReflList(null, 'own', true);
      }
    }
    else if (a === 'unsave') {
      toggleRef(b.getAttribute('data-ref'));
      var li = b.closest('li'), ul = li && li.parentNode;
      if (li) li.remove();
      if (ul && !ul.children.length) ul.outerHTML = savedHtml(true);
    }
    else if (a === 'task') startTask(b);
    else if (a === 'breath') startBreath(b);
    else if (a === 'save') toggleSave(b);
    else if (a === 'listen') { toggleListen(b.closest('.listen')); }
    else if (a === 'bookListen') { bookListen(); }
    else if (a === 'reflListen') { reflListen(); }
    else if (a === 'skin') { skin = b.getAttribute('data-v'); put('tkk-skin', skin); applySkin(); closeSkin(); note('Giao diện: ' + SKIN_NAME[skin]); }
    else if (a === 'skinMenu') { var pp = document.getElementById('skinpop'); pp.hidden = !pp.hidden; b.setAttribute('aria-expanded', String(!pp.hidden)); }
    else if (a === 'rewrite') rewrite();
    else if (a === 'card') openCard();
    else if (a === 'shShare') shareCard();
    else if (a === 'shSave') saveCard();
    else if (a === 'shClose') document.getElementById('sheet').hidden = true;
    else if (a === 'updateNow') { if (waitingWorker) { reloadAfterUpdate = true; b.disabled = true; b.textContent = 'Đang cập nhật…'; waitingWorker.postMessage({ type: 'SKIP_WAITING' }); } }
    else if (a === 'updateLater') { updateDismissedUntilResume = true; document.getElementById('upd').hidden = true; }
    else if (a === 'reload') location.reload();
    else if (a === 'install' && deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; b.hidden = true; });
    }
  });

  var sx = 0, sy = 0;
  stage.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      var f = dx < 0 ? navNext : navPrev; if (f) f();
    }
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.target && /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
    if (e.key === 'Escape') document.getElementById('sheet').hidden = true;
    else if (e.key === 'ArrowRight') { if (navNext) navNext(); }
    else if (e.key === 'ArrowLeft') { if (navPrev) navPrev(); }
  });

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    var b = document.querySelector('[data-act="install"]');
    if (b) b.hidden = false;
  });

  /* ---------- khởi động ---------- */
  buildScene();
  function loadJson(u, cb, onError) {
    fetch(u, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) { if (onError) throw new Error('HTTP ' + r.status); return null; }
      return r.json();
    }).then(function (d) {
      if (d) cb(d);
      else if (onError) onError(new Error('Empty response'));
    }).catch(function (error) { if (onError) onError(error); });
  }
  try { var c1 = JSON.parse(get('tkk-aud') || 'null'); if (c1 && typeof c1 === 'object') AUD = c1; } catch (e) {}
  try { var c2 = JSON.parse(get('tkk-cn') || 'null'); if (c2) setRemote(c2.sections, c2.order); } catch (e) {}
  var sharePath = location.pathname.indexOf('/truyen/') === 0;
  var shareMatch = location.pathname.match(/^\/truyen\/([^/]+)(?:\/[^/]*)?\/?$/);
  var shareId = '';
  try { shareId = shareMatch ? decodeURIComponent(shareMatch[1]) : ''; } catch (e) {}
  if (sharePath && /^[a-z0-9][a-z0-9-]{0,63}$/.test(shareId)) {
    if (byId(shareId)) openSharedStory(shareId);
    else showStoryLoading();
  } else if (sharePath) showStoryNotFound(true);
  else go(0, 'next');
  loadJson('/api/audio-list', function (d) {
    if (d.items) { AUD = d.items; put('tkk-aud', JSON.stringify(AUD)); syncListen(); }
  });
  function loadStories() {
    loadJson('/api/stories', function (d) {
      if (!goodStories(d.stories)) { if (sharePath && !shareEntryNavigated && shareEntryState === 'loading') showStoryLoadError(); return; }
      var remoteVersion = Number(d.version);
      if (!remoteVersion || remoteVersion > STORY_VERSION) { if (sharePath && !shareEntryNavigated && shareEntryState === 'loading') showStoryLoadError(); return; }
      var next = d.stories.slice();
      /* Nâng dữ liệu KV cũ lên phiên bản hiện tại: cập nhật truyện gốc theo ID, giữ truyện admin bổ sung. */
      if (remoteVersion < STORY_VERSION) {
        var revisedById = {};
        S.forEach(function (x) { revisedById[x.id] = x; });
        var seenStoryIds = {};
        next = next.map(function (x) {
          if (revisedById[x.id]) { seenStoryIds[x.id] = true; return revisedById[x.id]; }
          return x;
        });
        S.forEach(function (x) { if (!seenStoryIds[x.id]) next.push(x); });
      }
      next = arrange(next);
      var changed = JSON.stringify(next) !== JSON.stringify(S);
      if (changed) put('tkk-stories', JSON.stringify({ version: STORY_VERSION, stories: next }));

      if (sharePath && !shareEntryNavigated) {
        if (changed) {
          S.length = 0; next.forEach(function (x) { S.push(x); });
          LAST = FIRST + S.length; TOTAL = LAST + 1;
        }
        var linkedStory = byId(shareId);
        if (!linkedStory) { showStoryNotFound(true); return; }
        if (curStory && curStory.id === shareId && shareEntryState === 'story') {
          updateSharedStoryNavigation(linkedStory);
          return;
        }
        if (shareEntryState === 'loading' || shareEntryState === 'missing' || shareEntryState === 'error' || !curStory || curStory.id !== shareId) {
          openSharedStory(shareId);
        }
        return;
      }

      if (!changed) return;
      /* giữ nguyên hành vi cũ với đường dẫn không phải link chia sẻ */
      if (view === 'book' && i <= 1 && !play.playing) {
        S.length = 0; next.forEach(function (x) { S.push(x); });
        LAST = FIRST + S.length; TOTAL = LAST + 1;
        go(i, 'next');
      }
    }, function () {
      if (sharePath && !shareEntryNavigated && shareEntryState === 'loading') showStoryLoadError();
    });
  }
  loadStories();
  loadJson('/api/chiem-nghiem', function (d) {
    if (!Array.isArray(d.sections)) return;
    put('tkk-cn', JSON.stringify(d)); setRemote(d.sections, d.order);
    if (view === 'refl' && stage.querySelector('.refl-list')) showReflList(null, null, true);
  });
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    var updateBanner = document.getElementById('upd');
    function showWaiting(worker) { if (!worker || updateDismissedUntilResume) return; waitingWorker = worker; updateBanner.hidden = false; }
    function watchRegistration(reg) {
      if (reg.waiting && navigator.serviceWorker.controller) showWaiting(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var installing = reg.installing;
        if (!installing) return;
        installing.addEventListener('statechange', function () {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) showWaiting(reg.waiting || installing);
        });
      });
      function checkForUpdate() {
        if (document.visibilityState !== 'visible') return;
        updateDismissedUntilResume = false;
        if (reg.waiting && navigator.serviceWorker.controller) showWaiting(reg.waiting);
        reg.update().catch(function () {});
      }
      window.setInterval(checkForUpdate, 5 * 60 * 1000);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') checkForUpdate(); });
      window.addEventListener('pageshow', function () { if (document.visibilityState === 'visible') checkForUpdate(); });
      window.addEventListener('focus', checkForUpdate);
      checkForUpdate();
    }
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloadAfterUpdate && !swReloading) { swReloading = true; location.reload(); }
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(watchRegistration).catch(function () {});
    });
  }
})();
