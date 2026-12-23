/* Trang quản trị: thu âm cho từng bài, thêm và sửa truyện, thêm chiêm nghiệm chung.
   Mọi thao tác ghi đều đi qua /api và chỉ chạy khi đã đăng nhập bằng mật khẩu (secret ADMIN_PASSWORD trên Cloudflare). */
(function () {
  'use strict';
  var BASE_S = window.BOOK.stories, S = BASE_S.slice();
  var stRemote = false, stEditing = null;
  var BASE = (window.CHIEM_NGHIEM && window.CHIEM_NGHIEM.sections) || [];
  var $ = function (id) { return document.getElementById(id); };
  var AUD = {}, remote = [], editing = null, cnOrder = [], meta = {};
  var MAX_PARA = 8000, MAX_PARAS = 60;   /* giống giới hạn của máy chủ */
  /* trả về lỗi có kèm lời giải thích của máy chủ (nếu có) để hiện cho người dùng */
  function chk(r) {
    if (r.ok) return r;
    return r.json().catch(function () { return {}; }).then(function (d) { var e = new Error(String(r.status)); e.detail = d && d.detail; e.status = r.status; e.code = d && d.error; if (e.code === 'version-mismatch') e.detail = 'Phiên bản dữ liệu truyện chưa đồng bộ với máy chủ. Hãy tải lại trang quản trị rồi thử lưu lại.'; throw e; });
  }
  function lenInfo(textEl, outEl) {
    var raw = textEl.value;
    var paras = raw.split(/\n\s*\n/).map(function (p) { return p.replace(/\s*\n\s*/g, ' ').trim(); }).filter(Boolean);
    var longest = paras.reduce(function (m, p) { return Math.max(m, p.length); }, 0);
    var total = paras.reduce(function (n, p) { return n + p.length; }, 0);
    var bad = false, msg = paras.length + ' đoạn · ' + total + ' ký tự · đoạn dài nhất ' + longest + '/' + MAX_PARA;
    if (paras.length > MAX_PARAS) { msg += '. Quá ' + MAX_PARAS + ' đoạn, hãy bớt đoạn'; bad = true; }
    if (longest > MAX_PARA) { msg += '. Có đoạn quá dài, hãy tách bằng một dòng trống'; bad = true; }
    if (/[<>]/.test(raw)) msg += '. Ký tự < và > sẽ bị bỏ khi lưu';
    outEl.textContent = msg + '.'; outEl.style.color = bad ? '#b3261e' : '';
    return !bad;
  }

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function rid(s, k) { return s.id || slug(s.title || 'r' + k); }
  var nt;
  function note(m) {
    var n = $('note'); n.textContent = m; n.classList.add('show');
    clearTimeout(nt); nt = setTimeout(function () { n.classList.remove('show'); }, 2600);
  }
  function api(path, opt) {
    opt = opt || {}; opt.credentials = 'same-origin';
    return fetch('api/' + path, opt);
  }
  function fatal(msg) { var f = $('fatal'); f.textContent = msg; f.hidden = false; }
  function fatalFor(res) {
    if (res.status === 503) fatal('Máy chủ chưa được cấu hình. Cần gắn KV namespace tên STORE và đặt secret ADMIN_PASSWORD trên Cloudflare (xem README).');
    else if (res.status === 404) fatal('Trang này cần chạy trên Cloudflare Workers (có /api). Trên máy chủ tĩnh thông thường thì chưa dùng được.');
    else fatal('Có lỗi từ máy chủ (' + res.status + '). Thử tải lại trang.');
  }

  /* ---------- danh sách bài ---------- */
  function items() {
    var out = S.map(function (s) { return { id: s.id, title: s.title, group: 'Truyện', chunks: [s.title].concat(s.paras, [s.proverb.text]) }; });
    mergedCn().forEach(function (r, k) {
      out.push({ id: 'r-' + rid(r, k), title: r.title, group: 'Chiêm nghiệm', chunks: [r.title].concat(r.paras) });
    });
    return out;
  }
  var player = new Audio(), playing = null;
  function renderRec() {
    var last = '', html = '';
    items().forEach(function (it) {
      if (it.group !== last) { html += '<h2 class="h2" style="margin-top:1rem">' + it.group + '</h2>'; last = it.group; }
      var has = !!AUD[it.id];
      html += '<div class="adm-row"><span class="t">' + esc(it.title) + '</span>' +
        '<span class="st' + (has ? ' ok' : '') + '">' + (has ? 'Đã có thu' : 'Chưa thu') + '</span>' +
        '<span class="ops"><button class="mini" data-a="rec" data-id="' + it.id + '">' + (has ? 'Thu lại' : 'Thu âm') + '</button>' +
        (has ? '<button class="mini" data-a="remix" data-id="' + it.id + '">Trộn lại…</button><button class="mini" data-a="play" data-id="' + it.id + '">' + (playing === it.id ? 'Dừng' : 'Nghe') + '</button>' +
          '<button class="mini" data-a="del" data-id="' + it.id + '">Xóa</button>' : '') + '</span></div>';
    });
    $('recList').innerHTML = html;
  }
  function loadAudio() {
    return api('audio-list?fresh=1').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d && d.items) AUD = d.items; renderRec(); });
  }

  $('recList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var id = b.getAttribute('data-id'), a = b.getAttribute('data-a');
    if (a === 'rec') openRec(id);
    else if (a === 'remix') { openRemix(id, b); }
    else if (a === 'play') {
      if (playing === id) { player.pause(); playing = null; renderRec(); return; }
      playing = id; player.src = 'api/audio/' + id + '?v=' + AUD[id]; player.play().catch(function () {});
      player.onended = function () { playing = null; renderRec(); };
      renderRec();
    } else if (a === 'del') {
      if (b.getAttribute('data-arm') !== '1') {
        b.setAttribute('data-arm', '1'); b.textContent = 'Bấm lần nữa để xóa';
        setTimeout(function () { if (b.isConnected) { b.removeAttribute('data-arm'); b.textContent = 'Xóa'; } }, 3000);
        return;
      }
      api('audio/' + id, { method: 'DELETE' }).then(function (r) {
        if (r.ok) { delete AUD[id]; renderRec(); note('Đã xóa bản thu'); } else note('Không xóa được (' + r.status + ')');
      });
    }
  });

  /* ---------- thu âm ---------- */
  var rec = { sraf: 0, auto: false, id: null, mr: null, chunks: [], stream: null, blob: null, t0: 0, tick: 0, ac: null, raf: 0, url: '' };
  function mixUi() { $('recMix').disabled = !$('recTrack').value; $('recMix').style.opacity = $('recTrack').value ? '' : '.4'; }
  function recMsg(m) { var el = $('recMsg'); el.textContent = m || ''; el.hidden = !m; }
  function recUi(state) {
    $('recStart').hidden = state !== 'idle';
    $('recStop').hidden = state !== 'rec';
    $('recSave').hidden = state !== 'review';
    $('recPrompt').hidden = state === 'review';
    $('recScroll').hidden = state !== 'rec';
    $('recPrev').hidden = state !== 'review';
    $('recMixBox').hidden = state !== 'review';
    $('recAgain').hidden = state !== 'review';
    $('recPlayer').hidden = state !== 'review';
    $('rec').classList.toggle('adm-recording', state === 'rec');
  }
  /* chữ tự cuộn như máy nhắc chữ, theo tốc độ đọc; vuốt tay thì dừng, bấm nút để cuộn tiếp */
  var WPS = { slow: 1.9, mid: 2.4, fast: 3.0 };
  function scrollStart() {
    var box = $('recScript'), top = $('spT'), bot = $('spB');
    top.style.height = Math.round(box.clientHeight * 0.3) + 'px';
    bot.style.height = Math.round(box.clientHeight * 0.7) + 'px';
    var textH = Math.max(1, box.scrollHeight - top.offsetHeight - bot.offsetHeight);
    var words = Math.max(1, box.textContent.trim().split(/\s+/).length);
    var pos = 0, last = 0;
    box.scrollTop = 0; box.classList.add('going'); box.classList.remove('hand');
    rec.auto = true; $('recScroll').textContent = 'Tạm dừng cuộn';
    function mark() {
      var line = box.scrollTop + box.clientHeight * 0.3, ps = box.querySelectorAll('p'), cur = null;
      for (var k = 0; k < ps.length; k++) { if (ps[k].offsetTop <= line + 4) cur = ps[k]; }
      for (var j = 0; j < ps.length; j++) ps[j].classList.toggle('on', ps[j] === cur);
    }
    rec.sResume = function () { pos = box.scrollTop; last = 0; rec.auto = true; box.classList.remove('hand'); $('recScroll').textContent = 'Tạm dừng cuộn'; };
    rec.sHold = function () { rec.auto = false; box.classList.add('hand'); $('recScroll').textContent = 'Tiếp tục cuộn'; };
    (function step(t) {
      rec.sraf = requestAnimationFrame(step);
      if (!last) last = t;
      var dt = Math.min(0.1, (t - last) / 1000); last = t;
      if (rec.auto) {
        var v = textH / (words / (WPS[$('recSpeed').value] || 2.4));
        pos = Math.min(box.scrollHeight - box.clientHeight, pos + v * dt);
        box.scrollTop = pos;
      }
      mark();
    })(0);
  }
  function scrollStop() {
    cancelAnimationFrame(rec.sraf); rec.sraf = 0; rec.auto = false; rec.sResume = rec.sHold = null;
    var box = $('recScript'); if (box) box.classList.remove('going', 'hand');
  }
  $('recScroll').addEventListener('click', function () { if (rec.auto) { if (rec.sHold) rec.sHold(); } else if (rec.sResume) rec.sResume(); });
  ['wheel', 'touchstart'].forEach(function (ev) { $('recScript').addEventListener(ev, function () { if (rec.auto && rec.sHold) rec.sHold(); }, { passive: true }); });
  $('recSpeed').addEventListener('change', function () { try { localStorage.setItem('tkk-adm-speed', $('recSpeed').value); } catch (e) {} });
  function openRec(id) {
    var it = items().filter(function (x) { return x.id === id; })[0]; if (!it) return;
    if (playing) { player.pause(); playing = null; renderRec(); }
    rec.id = id; rec.blob = null; rec.mixed = null; rec.fromRaw = false; recMsg('');
    var mt = meta[id], lv = mt ? mt.level : setVolume;
    fillSelect($('recTrack'), mt ? mt.track : defTrack());
    $('recMix').value = lv; $('recMixV').textContent = lv; mixUi();
    $('recTitle').textContent = it.title;
    $('recScript').innerHTML = '<span class="sp" id="spT"></span>' + it.chunks.slice(1).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '<span class="sp" id="spB"></span>';
    $('recScript').className = 'adm-script'; $('recScript').scrollTop = 0;
    try { var sv = localStorage.getItem('tkk-adm-speed'); if (sv) $('recSpeed').value = sv; } catch (e) {}
    $('recTime').textContent = '0:00'; $('recLevel').style.width = '0';
    recUi('idle');
    $('rec').hidden = false;
  }
  function cleanup() {
    cancelAnimationFrame(rec.raf); clearInterval(rec.tick); scrollStop();
    if (rec.stream) rec.stream.getTracks().forEach(function (t) { t.stop(); });
    if (rec.ac) { try { rec.ac.close(); } catch (e) {} rec.ac = null; }
    rec.stream = null;
  }
  function closeRec() {
    if (rec.mr && rec.mr.state === 'recording') { rec.mr.onstop = null; try { rec.mr.stop(); } catch (e) {} }
    cleanup();
    if (rec.url) { URL.revokeObjectURL(rec.url); rec.url = ''; }
    $('recPlayer').removeAttribute('src');
    $('rec').hidden = true;
  }
  function startRec() {
    recMsg('');
    if (!navigator.mediaDevices || !window.MediaRecorder) { recMsg('Trình duyệt này không thu âm được. Hãy dùng Chrome, Edge, Firefox hoặc Safari mới.'); return; }
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (stream) {
      rec.stream = stream; rec.chunks = [];
      var types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
      var mt = types.filter(function (t) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); })[0] || '';
      var mr = new MediaRecorder(stream, mt ? { mimeType: mt, audioBitsPerSecond: 64000 } : { audioBitsPerSecond: 64000 });
      rec.mr = mr;
      mr.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); };
      mr.onstop = function () {
        cleanup();
        $('recScript').scrollTop = 0;
        rec.blob = new Blob(rec.chunks, { type: (mr.mimeType || mt || 'audio/webm') });
        if (rec.url) URL.revokeObjectURL(rec.url);
        rec.url = URL.createObjectURL(rec.blob);
        $('recPlayer').src = rec.url;
        $('recLevel').style.width = '0';
        recUi('review');
      };
      /* thanh mức âm để biết micro có nghe thấy không */
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        rec.ac = new AC();
        var an = rec.ac.createAnalyser(); an.fftSize = 512;
        rec.ac.createMediaStreamSource(stream).connect(an);
        var buf = new Uint8Array(an.fftSize);
        (function loop() {
          an.getByteTimeDomainData(buf);
          var sum = 0; for (var k = 0; k < buf.length; k++) { var v = (buf[k] - 128) / 128; sum += v * v; }
          $('recLevel').style.width = Math.min(100, Math.sqrt(sum / buf.length) * 320) + '%';
          rec.raf = requestAnimationFrame(loop);
        })();
      } catch (e) {}
      rec.t0 = Date.now();
      rec.tick = setInterval(function () {
        var s = Math.floor((Date.now() - rec.t0) / 1000);
        $('recTime').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
        if (s >= 15 * 60) $('recStop').click();
      }, 250);
      mr.start(1000);
      recUi('rec');
      scrollStart();
    }).catch(function (err) {
      recMsg(err && err.name === 'NotAllowedError'
        ? 'Chưa được phép dùng micro. Hãy bấm vào biểu tượng ổ khóa cạnh địa chỉ trang, cho phép micro rồi thử lại.'
        : 'Không mở được micro. Kiểm tra micro đã cắm và không bị ứng dụng khác chiếm.');
    });
  }
  /* ---------- trộn nhạc nền vào giọng đọc (chạy ngay trên máy admin) ---------- */
  var setVolume = 35, tracks = [], savedTrack;
  /* danh sách nhạc nền: file music-list.json do bước build tạo từ thư mục public/audio */
  function loadTracks() {
    return fetch('audio/music-list.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (d) {
      if (d && Array.isArray(d.tracks)) { tracks = d.tracks; return; }
      return fetch('audio/nhac-nen.mp3', { method: 'HEAD' }).then(function (r) { tracks = r.ok ? ['nhac-nen.mp3'] : []; }).catch(function () { tracks = []; });
    });
  }
  function defTrack() {
    if (typeof savedTrack === 'string') return savedTrack;
    return tracks.indexOf('nhac-nen.mp3') >= 0 ? 'nhac-nen.mp3' : (tracks[0] || '');
  }
  function fillSelect(sel, value) {
    var list = tracks.slice();
    if (value && list.indexOf(value) < 0) list.push(value);
    sel.innerHTML = '<option value="">Không dùng nhạc nền</option>' + list.map(function (f) {
      return '<option value="' + esc(f) + '">' + esc(f.replace(/\.(mp3|m4a|wav|ogg)$/i, '')) + (tracks.indexOf(f) < 0 ? ' (không còn trong thư mục audio)' : '') + '</option>';
    }).join('');
    sel.value = value || '';
  }
  function fillTrackSelects() { fillSelect($('setTrack'), defTrack()); }
  function saveMeta(id, track, level) {
    meta[id] = { track: track, level: level };
    return api('audio-meta/' + id, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ track: track, level: level }) }).catch(function () {});
  }
  function decode(ac, buf) {
    return new Promise(function (ok, fail) { var r = ac.decodeAudioData(buf, ok, fail); if (r && r.then) r.then(ok, fail); });
  }
  function wavOf(data, rate) {
    var n = data.length, out = new DataView(new ArrayBuffer(44 + n * 2));
    function str(o, t) { for (var k = 0; k < t.length; k++) out.setUint8(o + k, t.charCodeAt(k)); }
    str(0, 'RIFF'); out.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
    out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
    str(36, 'data'); out.setUint32(40, n * 2, true);
    for (var k = 0; k < n; k++) { var v = Math.max(-1, Math.min(1, data[k])); out.setInt16(44 + k * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); }
    return new Blob([out], { type: 'audio/wav' });
  }
  function renderMix(voiceBuf, musicBuf, level, rate) {
    var lead = 1.5, tail = 3, dur = lead + voiceBuf.duration + tail;
    var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    var off = new OAC(1, Math.ceil(dur * rate), rate);
    var peak = 0, ch = voiceBuf.getChannelData(0);
    for (var k = 0; k < ch.length; k += 4) { var a = Math.abs(ch[k]); if (a > peak) peak = a; }
    var gv = off.createGain(); gv.gain.value = peak > 0 ? Math.min(4, 0.9 / peak) : 1; gv.connect(off.destination);
    var vs = off.createBufferSource(); vs.buffer = voiceBuf; vs.connect(gv); vs.start(lead);
    if (musicBuf && level > 0) {
      var m = Math.min(1, level / 100 * 0.4), gm = off.createGain();
      gm.gain.setValueAtTime(0, 0); gm.gain.linearRampToValueAtTime(m, 1.2);
      gm.gain.setValueAtTime(m, Math.max(1.3, dur - 2.5)); gm.gain.linearRampToValueAtTime(0, dur);
      gm.connect(off.destination);
      var ms = off.createBufferSource(); ms.buffer = musicBuf; ms.loop = true; ms.connect(gm); ms.start(0);
    }
    return off.startRendering();
  }
  /* trả về { blob, msg } ; msg khác rỗng khi phải bỏ nhạc hoặc hạ chất lượng */
  function mixVoice(voiceBlob, level, track) {
    var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), msg = '';
    return voiceBlob.arrayBuffer().then(function (ab) { return decode(ac, ab); }).then(function (voice) {
      var musicP = !track ? Promise.resolve(null) : fetch('audio/' + encodeURIComponent(track)).then(function (r) {
        if (!r.ok) throw new Error('nomusic');
        return r.arrayBuffer();
      }).then(function (mb) { return decode(ac, mb); }).catch(function () { msg = 'Không đọc được file nhạc “' + track + '”, bản này được lưu không có nhạc nền. '; return null; });
      return musicP.then(function (music) {
        return renderMix(voice, music, level, 22050).then(function (r) {
          var blob = wavOf(r.getChannelData(0), 22050);
          if (blob.size <= 23.5 * 1024 * 1024) return { blob: blob, msg: msg };
          return renderMix(voice, music, level, 16000).then(function (r2) {
            var b2 = wavOf(r2.getChannelData(0), 16000);
            if (b2.size > 23.5 * 1024 * 1024) throw new Error('toolong');
            return { blob: b2, msg: msg + 'Bài dài nên hạ chất lượng âm thanh một chút. ' };
          });
        });
      });
    }).then(function (x) { try { ac.close(); } catch (e) {} return x; }, function (e) { try { ac.close(); } catch (e2) {} throw e; });
  }
  function mixErr(e) {
    return e && e.message === 'toolong' ? 'Bài quá dài để lưu (tối đa khoảng 12 phút). Hãy chia nhỏ bài.' : 'Không trộn được bản thu trên trình duyệt này. Thử Chrome hoặc Edge mới.';
  }
  function putAudio(id, blob, raw) {
    return api('audio/' + id + (raw ? '?raw=1' : ''), { method: 'PUT', headers: { 'content-type': blob.type || 'audio/webm' }, body: blob });
  }
  $('recMix').addEventListener('input', function () { $('recMixV').textContent = $('recMix').value; rec.mixed = null; });
  $('recTrack').addEventListener('change', function () { rec.mixed = null; mixUi(); });
  $('recPrev').addEventListener('click', function () {
    if (!rec.blob) return;
    $('recPrev').disabled = true; recMsg('Đang trộn thử…');
    var pTrack = $('recTrack').value;
    mixVoice(rec.blob, +$('recMix').value, pTrack).then(function (x) {
      $('recPrev').disabled = false; recMsg(x.msg);
      rec.mixed = { level: +$('recMix').value, track: pTrack, blob: x.blob };
      if (rec.url) URL.revokeObjectURL(rec.url);
      rec.url = URL.createObjectURL(x.blob); $('recPlayer').src = rec.url; $('recPlayer').play().catch(function () {});
    }).catch(function (e) { $('recPrev').disabled = false; recMsg(mixErr(e)); });
  });
  function saveRec() {
    if (!rec.blob || !rec.id) return;
    $('recSave').disabled = true; recMsg('Đang trộn và lưu…');
    var level = +$('recMix').value, id = rec.id, track = $('recTrack').value;
    var pre = rec.mixed && rec.mixed.level === level && rec.mixed.track === track ? Promise.resolve({ blob: rec.mixed.blob, msg: '' }) : mixVoice(rec.blob, level, track);
    pre.then(function (x) {
      /* bản gốc chỉ cần lưu khi vừa thu xong; mở lại để trộn thì bản gốc đã có sẵn */
      var rawStep = rec.fromRaw ? Promise.resolve({ ok: true }) : putAudio(id, rec.blob, true);
      return rawStep.then(function (rr) {
        if (!rr.ok) throw { status: rr.status };
        return putAudio(id, x.blob, false);
      }).then(function (r) { return r.json().then(function (d) { return { r: r, d: d, msg: x.msg }; }); });
    }).then(function (x) {
      $('recSave').disabled = false;
      if (x.r.ok) { AUD[id] = x.d.v; saveMeta(id, track, level); renderRec(); closeRec(); note(x.msg + 'Đã lưu bản thu'); }
      else if (x.r.status === 413) recMsg('File quá lớn (tối đa 24 MB). Hãy thu ngắn hơn.');
      else recMsg('Không lưu được (' + x.r.status + ').');
    }).catch(function (e) {
      $('recSave').disabled = false;
      if (e && e.status === 401) recMsg('Phiên đăng nhập đã hết hạn. Hãy tải lại trang và đăng nhập lại.');
      else if (e && e.status) recMsg('Không lưu được bản gốc (' + e.status + ').');
      else if (e && (e.message === 'toolong' || e.name === 'EncodingError' || e.name === 'DOMException' || /decode/i.test(String(e.message)))) recMsg(mixErr(e));
      else recMsg('Không kết nối được hoặc không trộn được. Kiểm tra mạng rồi bấm lưu lại.');
    });
  }
  /* mở bản gốc của một bài trong khung thu để đổi nhạc hoặc mức nhạc rồi trộn lại */
  function openRemix(id, btn) {
    var old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Đang mở…'; }
    function done() { if (btn && btn.isConnected) { btn.disabled = false; btn.textContent = old; } }
    api('audio/' + id + '?raw=1').then(function (r) {
      if (r.status === 404) throw { gone: true };
      if (!r.ok) throw { status: r.status };
      return r.blob();
    }).then(function (raw) {
      done();
      openRec(id);
      rec.blob = raw; rec.fromRaw = true; rec.mixed = null;
      if (rec.url) URL.revokeObjectURL(rec.url);
      rec.url = URL.createObjectURL(raw); $('recPlayer').src = rec.url;
      recUi('review');
      recMsg('Đây là bản gốc chưa có nhạc. Chọn nhạc và mức nhạc, bấm "Nghe thử bản trộn", rồi "Lưu bài này".');
    }).catch(function (e) {
      done();
      note(e && e.gone ? 'Bài này chưa có bản gốc, hãy thu lại' : 'Không mở được bản gốc' + (e && e.status ? ' (' + e.status + ')' : ''));
    });
  }
  /* trộn lại một bài từ bản gốc đã lưu theo bài nhạc và mức mặc định */
  function remixOne(id) {
    var track = defTrack(), level = setVolume;
    return api('audio/' + id + '?raw=1').then(function (r) {
      if (r.status === 404) throw { gone: true };
      if (!r.ok) throw { status: r.status };
      return r.blob();
    }).then(function (raw) { return mixVoice(raw, level, track); }).then(function (x) {
      return putAudio(id, x.blob, false).then(function (r) { return r.json().then(function (d) { return { r: r, d: d }; }); });
    }).then(function (x) {
      if (x.r.ok) { AUD[id] = x.d.v; saveMeta(id, track, level); renderRec(); return true; }
      return false;
    }).catch(function () { return false; });
  }
  $('recStart').addEventListener('click', startRec);
  $('recStop').addEventListener('click', function () { if (rec.mr && rec.mr.state === 'recording') rec.mr.stop(); });
  $('recAgain').addEventListener('click', function () { rec.blob = null; rec.mixed = null; rec.fromRaw = false; recMsg(''); $('recTime').textContent = '0:00'; recUi('idle'); });
  $('recSave').addEventListener('click', saveRec);
  $('recClose').addEventListener('click', closeRec);

  /* ---------- chiêm nghiệm chung ---------- */
  /* bản trên máy chủ cùng id hoặc cùng tiêu đề với mục có sẵn thì thay mục đó (giống cách sách hiển thị) */
  function baseAt(x) {
    for (var k = 0; k < BASE.length; k++) if (rid(BASE[k], k) === x.id) return k;
    for (var m = 0; m < BASE.length; m++) if (BASE[m].title === x.title) return m;
    return -1;
  }
  function mergedCn() {
    var out = BASE.slice(), extra = [];
    remote.forEach(function (x) {
      var at = baseAt(x);
      if (at >= 0) out[at] = { id: rid(BASE[at], at), title: x.title, paras: x.paras }; else extra.push(x);
    });
    var all = out.concat(extra);
    if (cnOrder.length) {
      var pos = {};
      cnOrder.forEach(function (id, n) { pos[id] = n; });
      all = all.map(function (x, k) { return { x: x, k: k, p: pos[rid(x, k)] != null ? pos[rid(x, k)] : 1e6 }; })
        .sort(function (a, b) { return a.p - b.p || a.k - b.k; }).map(function (o) { return o.x; });
    }
    return all;
  }
  var editingBase = null;
  /* vị trí trong danh sách remote của điều có mã id: cùng id, hoặc (với điều có sẵn) bản sửa trùng id/tiêu đề */
  function remoteIdx(id) {
    var bi = -1, q;
    BASE.forEach(function (b, k) { if (rid(b, k) === id) bi = k; });
    for (q = 0; q < remote.length; q++) if (remote[q].id === id) return q;
    if (bi >= 0) for (q = 0; q < remote.length; q++) if (baseAt(remote[q]) === bi) return q;
    return -1;
  }
  function renderCn() {
    $('cnRev').textContent = 'File nội dung có sẵn đang tải: bản ' + ((window.CHIEM_NGHIEM && window.CHIEM_NGHIEM.rev) || 'cũ (chưa có số bản)') + '. Bản mới nhất là 28-11-b.';
    var all = mergedCn(), baseIds = BASE.map(rid);
    $('cnAll').innerHTML = all.map(function (r, k) {
      var id = rid(r, k), isBase = baseIds.indexOf(id) >= 0, over = isBase && remoteIdx(id) >= 0;
      var tag = isBase ? (over ? 'có sẵn · đã sửa' : 'có sẵn') : 'đã thêm';
      return '<div class="adm-cn"><b>' + (k + 1) + '. ' + esc(r.title) + '</b> <small>(' + tag + ')</small><p>' + esc(r.paras[0]).slice(0, 140) + (r.paras[0].length > 140 ? '…' : '') + '</p>' +
        '<span class="ops"><button class="mini" data-a="edit" data-id="' + id + '">Sửa</button>' +
        (k > 0 ? '<button class="mini" data-a="ctop" data-id="' + id + '">Đầu</button><button class="mini" data-a="up" data-id="' + id + '">Lên</button>' : '') +
        (k < all.length - 1 ? '<button class="mini" data-a="down" data-id="' + id + '">Xuống</button><button class="mini" data-a="cbot" data-id="' + id + '">Cuối</button>' : '') +
        (!isBase || over ? '<button class="mini" data-a="cdel" data-id="' + id + '">' + (isBase ? 'Bỏ bản sửa' : 'Xóa') + '</button>' : '') + '</span></div>';
    }).join('');
  }
  function saveRemote() {
    var ids = {}; mergedCn().forEach(function (x, k) { ids[rid(x, k)] = 1; });
    cnOrder = cnOrder.filter(function (id) { return ids[id]; });
    return api('chiem-nghiem', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sections: remote, order: cnOrder }) }).then(chk);
  }
  function resetCn() { editing = null; editingBase = null; $('cnTitle').value = ''; $('cnText').value = ''; lenInfo($('cnText'), $('cnCount')); $('cnSave').textContent = 'Thêm điều này'; $('cnCancel').hidden = true; }
  $('cnForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var title = $('cnTitle').value.trim();
    var paras = $('cnText').value.split(/\n\s*\n/).map(function (p) { return p.replace(/\s*\n\s*/g, ' ').trim(); }).filter(Boolean);
    if (!title || !paras.length) { note('Cần có tiêu đề và nội dung'); return; }
    if (!lenInfo($('cnText'), $('cnCount'))) { note('Nội dung quá dài, xem dòng đếm ký tự bên dưới ô nhập'); return; }
    var before = remote.slice(), beforeOrder = cnOrder.slice();
    if (editing !== null) remote[editing] = { id: remote[editing].id, title: title, paras: paras };
    else if (editingBase !== null) {
      var bid = rid(BASE[editingBase], editingBase), at = -1;
      remote.forEach(function (x, q) { if (baseAt(x) === editingBase) at = q; });
      if (at >= 0) remote[at] = { id: remote[at].id, title: title, paras: paras }; else remote.push({ id: bid, title: title, paras: paras });
    } else {
      var taken = BASE.map(rid).concat(remote.map(function (r) { return r.id; }));
      var id = (slug(title).slice(0, 40) || 'dieu') + '-' + Math.random().toString(36).slice(2, 6);
      while (taken.indexOf(id) >= 0) id += 'x';
      remote.push({ id: id, title: title, paras: paras });
    }
    saveRemote().then(function () { renderCn(); renderRec(); resetCn(); note('Đã lưu'); })
      .catch(function (e) { remote = before; cnOrder = beforeOrder; note(e && e.detail ? e.detail : 'Không lưu được. Kiểm tra đăng nhập và mạng.'); });
  });
  $('cnText').addEventListener('input', function () { lenInfo($('cnText'), $('cnCount')); });
  $('cnCancel').addEventListener('click', resetCn);
  $('cnAll').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var id = b.getAttribute('data-id'), a = b.getAttribute('data-a');
    var all = mergedCn(), pos = -1, baseIds = BASE.map(rid);
    all.forEach(function (x, k) { if (rid(x, k) === id) pos = k; });
    if (pos < 0) return;
    var bi = baseIds.indexOf(id), ri = remoteIdx(id);
    if (a === 'edit') {
      resetCn();
      if (bi >= 0) { editingBase = bi; }
      else { editing = ri; }
      $('cnTitle').value = all[pos].title; $('cnText').value = all[pos].paras.join('\n\n'); lenInfo($('cnText'), $('cnCount'));
      $('cnSave').textContent = bi >= 0 ? 'Lưu bản sửa' : 'Lưu thay đổi'; $('cnCancel').hidden = false; $('cnForm').scrollIntoView({ behavior: 'smooth' }); $('cnTitle').focus();
      return;
    }
    var before = remote.slice(), beforeOrder = cnOrder.slice(), ids = all.map(rid);
    if (a === 'cdel') {
      if (b.getAttribute('data-arm') !== '1') {
        var lab = b.textContent;
        b.setAttribute('data-arm', '1'); b.textContent = 'Bấm lần nữa';
        setTimeout(function () { if (b.isConnected) { b.removeAttribute('data-arm'); b.textContent = lab; } }, 3000);
        return;
      }
      if (ri < 0) return;
      remote.splice(ri, 1);
      if (editing !== null || editingBase !== null) resetCn();
    } else {
      var to = a === 'up' ? pos - 1 : a === 'down' ? pos + 1 : a === 'ctop' ? 0 : a === 'cbot' ? ids.length - 1 : -1;
      if (to < 0 || to >= ids.length || to === pos) return;
      ids.splice(to, 0, ids.splice(pos, 1)[0]);
      cnOrder = ids;
    }
    saveRemote().then(function () { renderCn(); renderRec(); }).catch(function (er) { remote = before; cnOrder = beforeOrder; renderCn(); note(er && er.detail ? er.detail : 'Không lưu được.'); });
  });

  /* ---------- truyện ---------- */
  function renderSt() {
    $('stState').textContent = stRemote
      ? 'Danh sách dưới đây lưu trên máy chủ và là bản người đọc đang thấy.'
      : 'Chưa sửa lần nào: đang hiện bản có sẵn trong sách. Lần lưu đầu tiên sẽ chuyển cả danh sách lên máy chủ, từ đó sửa ở đây.';
    var html = '';
    S.forEach(function (s, k) {
      var same = k > 0, sameN = k < S.length - 1;
      var baseStory = BASE_S.find(function (x) { return x.id === s.id; });
      var topicLabel = s.topic || (baseStory && baseStory.topic) || 'Truyện khác';
      html += '<div class="adm-cn"><b>' + (k + 1) + '. ' + esc(s.title) + '</b><p class="src">' + esc(topicLabel) + (s.kind === 'real' ? ' · có thật' : '') + (s.hidden ? ' · <strong>ĐANG ẨN</strong>' : ' · Đang hiển thị') + '</p><p>' + esc(s.paras[0]).slice(0, 120) + '…</p>' +
        '<span class="ops"><button class="mini" data-a="sedit" data-k="' + k + '">Sửa</button>' +
        '<button class="mini" data-a="stoggle" data-k="' + k + '">' + (s.hidden ? 'Hiện truyện' : 'Ẩn truyện') + '</button>' +
        (same ? '<button class="mini" data-a="stop" data-k="' + k + '">Đầu</button><button class="mini" data-a="sup" data-k="' + k + '">Lên</button>' : '') +
        (sameN ? '<button class="mini" data-a="sdown" data-k="' + k + '">Xuống</button><button class="mini" data-a="sbot" data-k="' + k + '">Cuối</button>' : '') +
        '<button class="mini" data-a="sdel" data-k="' + k + '">Xóa</button></span></div>';
    });
    $('stList').innerHTML = html;
  }
  function saveStories() {
    return api('stories', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ version: Number(window.BOOK.storyVersion) || 1, stories: S }) })
      .then(chk).then(function () { stRemote = true; });
  }
  function nextStoryId() {
    var n = 0; S.forEach(function (s) { var m = /^s(\d+)$/.exec(s.id); if (m) n = Math.max(n, +m[1]); });
    return 's' + (n + 1 < 10 ? '0' : '') + (n + 1);
  }
  function resetSt() {
    stEditing = null; $('stForm').reset(); $('stSrc').hidden = true;
    $('stSave').textContent = 'Thêm truyện này'; $('stCancel').hidden = true; lenInfo($('stText'), $('stCount'));
  }
  $('stKind').addEventListener('change', function () { $('stSrc').hidden = !$('stKind').value; });
  $('stForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var title = $('stTitle').value.trim(), prov = $('stProv').value.trim();
    var paras = $('stText').value.split(/\n\s*\n/).map(function (p) { return p.replace(/\s*\n\s*/g, ' ').trim(); }).filter(Boolean);
    if (!title || !paras.length || !prov) { note('Cần có tiêu đề, nội dung và phương ngôn'); return; }
    if (!lenInfo($('stText'), $('stCount'))) { note('Nội dung quá dài, xem dòng đếm ký tự bên dưới ô nhập'); return; }
    var o = { id: stEditing !== null ? S[stEditing].id : nextStoryId(), title: title, topic: $('stTopic').value };
    var kind = $('stKind').value;
    if (kind) {
      var url = $('stSrcUrl').value.trim(), name = $('stSrcName').value.trim();
      if (!/^https?:\/\/\S+$/i.test(url) || !name) { note('Truyện lấy từ báo cần tên nguồn và đường dẫn bắt đầu bằng https://'); return; }
      o.kind = kind;
    }
    if (stEditing !== null && S[stEditing].hidden === true) o.hidden = true;
    o.paras = paras; o.proverb = { text: prov };
    if ($('stBy').value.trim()) o.proverb.by = $('stBy').value.trim();
    o.task = $('stTask').value.trim();
    if (kind) { o.source = { name: name, url: url }; if ($('stSrcIdea').value.trim()) o.source.idea = $('stSrcIdea').value.trim(); }
    var before = S.slice(), was = stRemote;
    if (stEditing !== null) S[stEditing] = o; else S.push(o);
    saveStories().then(function () { renderSt(); renderRec(); resetSt(); note('Đã lưu'); })
      .catch(function (e) { S = before; stRemote = was; note(e && e.detail ? e.detail : 'Không lưu được. Kiểm tra đăng nhập và mạng.'); });
  });
  $('stText').addEventListener('input', function () { lenInfo($('stText'), $('stCount')); });
  $('stCancel').addEventListener('click', resetSt);
  $('stList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var k = parseInt(b.getAttribute('data-k'), 10), a = b.getAttribute('data-a'), before = S.slice(), was = stRemote, gone = null;
    if (a === 'stoggle') {
      if (!S[k]) return;
      S[k].hidden = S[k].hidden !== true;
      saveStories().then(function () { renderSt(); renderRec(); note(S[k] && S[k].hidden ? 'Đã ẩn truyện' : 'Đã hiện truyện'); })
        .catch(function (e) { S = before; stRemote = was; renderSt(); note(e && e.detail ? e.detail : 'Không lưu được.'); });
      return;
    }
    if (a === 'sedit') {
      var s = S[k]; stEditing = k;
      $('stTitle').value = s.title; $('stTopic').value = s.topic || ''; $('stText').value = s.paras.join('\n\n'); lenInfo($('stText'), $('stCount'));
      $('stProv').value = s.proverb.text; $('stBy').value = s.proverb.by || ''; $('stTask').value = s.task || '';
      $('stKind').value = s.kind || ''; $('stSrc').hidden = !s.kind;
      $('stSrcName').value = s.source ? s.source.name : ''; $('stSrcUrl').value = s.source ? s.source.url : ''; $('stSrcIdea').value = s.source && s.source.idea || '';
      $('stSave').textContent = 'Lưu thay đổi'; $('stCancel').hidden = false; $('stForm').scrollIntoView({ behavior: 'smooth' }); $('stTitle').focus(); return;
    }
    if (a === 'sup' && k > 0) { var t = S[k - 1]; S[k - 1] = S[k]; S[k] = t; }
    else if (a === 'stop' && k > 0) { S.unshift(S.splice(k, 1)[0]); }
    else if (a === 'sbot' && k < S.length - 1) { S.push(S.splice(k, 1)[0]); }
    else if (a === 'sdown' && k < S.length - 1) { var u = S[k + 1]; S[k + 1] = S[k]; S[k] = u; }
    else if (a === 'sdel') {
      if (S.length <= 1) { note('Sách cần còn ít nhất một truyện'); return; }
      if (b.getAttribute('data-arm') !== '1') {
        b.setAttribute('data-arm', '1'); b.textContent = 'Bấm lần nữa để xóa';
        setTimeout(function () { if (b.isConnected) { b.removeAttribute('data-arm'); b.textContent = 'Xóa'; } }, 3000);
        return;
      }
      gone = S.splice(k, 1)[0];
    } else return;
    saveStories().then(function () {
      renderSt(); renderRec();
      if (gone && AUD[gone.id]) api('audio/' + gone.id, { method: 'DELETE' }).then(function () { delete AUD[gone.id]; renderRec(); });
    }).catch(function (e) { S = before; stRemote = was; renderSt(); note(e && e.detail ? e.detail : 'Không lưu được.'); });
  });

  /* ---------- cài đặt nhạc nền ---------- */
  $('setVol').addEventListener('input', function () { $('setVolV').textContent = $('setVol').value; });
  function setMsg(m) { var el = $('setMsg'); el.textContent = m || ''; el.hidden = !m; }
  function loadSet() {
    return api('settings?fresh=1').then(function (r) { return r.ok ? r.json() : { settings: null }; }).then(function (d) {
      var s = d.settings || { volume: 35 };
      setVolume = typeof s.volume === 'number' ? s.volume : 35;
      savedTrack = typeof s.track === 'string' ? s.track : undefined;
      $('setVol').value = setVolume; $('setVolV').textContent = setVolume;
    });
  }
  function saveSet() {
    var v = +$('setVol').value;
    return api('settings', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ settings: { music: true, userControl: false, volume: v, track: $('setTrack').value } }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); setVolume = v; savedTrack = $('setTrack').value; });
  }
  $('setForm').addEventListener('submit', function (e) {
    e.preventDefault();
    saveSet().then(function () { note('Đã lưu mặc định'); }).catch(function () { note('Không lưu được. Kiểm tra đăng nhập và mạng.'); });
  });
  $('setRemix').addEventListener('click', function () {
    var ids = Object.keys(AUD), n = 0, bad = 0, btn = $('setRemix');
    if (!ids.length) { setMsg('Chưa có bài nào đã thu.'); return; }
    btn.disabled = true;
    saveSet().then(function () {
      return ids.reduce(function (p, id) {
        return p.then(function () { setMsg('Đang trộn ' + (n + bad + 1) + '/' + ids.length + '…'); return remixOne(id).then(function (ok) { if (ok) n++; else bad++; }); });
      }, Promise.resolve());
    }).then(function () {
      btn.disabled = false;
      setMsg('Xong: trộn lại ' + n + ' bài' + (bad ? ', ' + bad + ' bài bỏ qua (chưa có bản gốc hoặc lỗi), hãy thu lại các bài đó.' : '.'));
    }).catch(function () { btn.disabled = false; setMsg('Không lưu được mức nhạc. Kiểm tra đăng nhập và mạng.'); });
  });

  /* ---------- đăng nhập và khởi động ---------- */
  function showPanel() {
    $('login').hidden = true; $('panel').hidden = false; $('logout').hidden = false;
    Promise.all([
      loadAudio(),
      loadSet(),
      loadTracks(),
      api('audio-meta').then(function (r) { return r.ok ? r.json() : { meta: {} }; }).then(function (d) { meta = d.meta || {}; }).catch(function () {}),
      api('stories?fresh=1').then(function (r) { return r.ok ? r.json() : { stories: null }; }).then(function (d) {
        var currentVersion = Number(window.BOOK.storyVersion) || 1, remoteVersion = Number(d.version);
        if (Array.isArray(d.stories) && d.stories.length && remoteVersion === currentVersion) {
          S = d.stories; stRemote = true;
        } else if (Array.isArray(d.stories) && d.stories.length && remoteVersion < currentVersion) {
          /* Nâng dữ liệu KV cũ lên phiên bản hiện tại, giữ truyện admin bổ sung. */
          var remoteById = {};
          d.stories.forEach(function (x) { remoteById[x.id] = x; });
          S = BASE_S.map(function (base) {
            var old = remoteById[base.id];
            return old ? Object.assign({}, base, { topic: old.topic || base.topic }) : base;
          });
          d.stories.forEach(function (x) {
            if (!BASE_S.some(function (base) { return base.id === x.id; })) S.push(x);
          });
          stRemote = true;
        }
        renderSt(); renderRec();
      }),
      api('chiem-nghiem?fresh=1').then(function (r) { return r.ok ? r.json() : { sections: [] }; }).then(function (d) { remote = d.sections || []; cnOrder = Array.isArray(d.order) ? d.order : []; renderCn(); renderRec(); })
    ]).then(fillTrackSelects);
  }
  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var m = $('loginMsg'); m.hidden = true;
    api('login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: $('pw').value }) })
      .then(function (r) {
        if (r.ok) { $('pw').value = ''; showPanel(); }
        else if (r.status === 401) { m.textContent = 'Mật khẩu chưa đúng.'; m.hidden = false; }
        else fatalFor(r);
      }).catch(function () { m.textContent = 'Không kết nối được.'; m.hidden = false; });
  });
  $('logout').addEventListener('click', function () {
    api('logout', { method: 'POST' }).then(function () { location.reload(); });
  });
  [].forEach.call(document.querySelectorAll('[data-tab]'), function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tab');
      [].forEach.call(document.querySelectorAll('[data-tab]'), function (x) { x.setAttribute('aria-selected', String(x === b)); });
      $('tabRec').hidden = t !== 'rec'; $('tabSt').hidden = t !== 'st'; $('tabCn').hidden = t !== 'cn'; $('tabSet').hidden = t !== 'set';
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('rec').hidden) closeRec(); });

  api('me').then(function (r) {
    if (!r.ok) { fatalFor(r); return null; }
    return r.json();
  }).then(function (d) {
    if (!d) return;
    if (d.admin) showPanel(); else $('login').hidden = false;
  }).catch(function () { fatal('Không kết nối được máy chủ.'); });
})();
