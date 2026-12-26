(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Menu và danh sách bài: thu gọn trên màn hình nhỏ
  var btn = $('.menu-btn');
  if (btn) btn.addEventListener('click', function () {
    btn.setAttribute('aria-expanded', String($('#menu').classList.toggle('open')));
  });
  var narrow = window.matchMedia('(max-width: 899px)');
  function fold() { var s = $('.side'); if (s) s.open = !narrow.matches; }
  fold(); narrow.addEventListener('change', fold);

  // Tiến độ học, chỉ lưu trên trình duyệt của người đọc
  var KEY = 'blog-da-hoc', done = [];
  try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  var has = function (u) { return done.indexOf(u) >= 0; };
  function paint() {
    $$('li[data-url]').forEach(function (li) {
      var ok = has(li.getAttribute('data-url')), a = $('a', li);
      li.classList.toggle('done', ok);
      if (ok) a.setAttribute('aria-description', 'Đã học'); else a.removeAttribute('aria-description');
    });
    $$('.stage').forEach(function (s) {
      var n = $$('.lessons li.done', s).length;
      $('.progress', s).textContent = n ? ' · đã học ' + n + '/' + $$('.lessons li', s).length : '';
    });
    var b = $('#done');
    if (b) {
      var on = has(b.getAttribute('data-url'));
      b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '✓ Đã học (bấm để bỏ)' : 'Đánh dấu đã học';
    }
    var r = $('#resume');
    if (r) {
      // Ưu tiên bài chưa học ngay sau bài vừa đánh dấu, rồi bài còn sót trong chặng, rồi cả lộ trình
      var last = done[done.length - 1], items = $$('.lessons li');
      var home = items.filter(function (li) { return li.getAttribute('data-url') === last; })[0];
      var open = function (li) { return !li.classList.contains('done'); };
      var set = home ? $$('li', home.parentNode) : [];
      var next = home && (set.slice(set.indexOf(home)).filter(open)[0] || set.filter(open)[0] ||
        items.slice(items.indexOf(home)).filter(open)[0] || items.filter(open)[0]);
      r.hidden = !next; r.textContent = '';
      if (next) { var a = $('a', next).cloneNode(true); r.append('Học tiếp: ', a); }
    }
  }
  if ($('#done')) $('#done').addEventListener('click', function () {
    var u = this.getAttribute('data-url');
    done = has(u) ? done.filter(function (x) { return x !== u; }) : done.concat(u);
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
    paint();
  });
  paint();

  // Mục lục, tạo từ các tiêu đề h2/h3
  var toc = $('#toc'), heads = $$('.post h2[id], .post h3[id]');
  if (toc && heads.length > 1) {
    var ol = $('ol', toc), links = {};
    heads.forEach(function (h) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      if (h.tagName === 'H3') li.className = 'sub';
      li.appendChild(a); ol.appendChild(li); links[h.id] = a;
    });
    toc.hidden = false;
    var small = window.matchMedia('(max-width: 1199px)');
    var foldToc = function () { $('details', toc).open = !small.matches; };
    foldToc(); small.addEventListener('change', foldToc);
    var mark = function () {
      var cur = heads[0];
      heads.forEach(function (h) { if (h.getBoundingClientRect().top < 110) cur = h; });
      heads.forEach(function (h) { links[h.id].classList.toggle('on', h === cur); });
    };
    mark(); addEventListener('scroll', mark, { passive: true });
  }

  // Công thức toán: kramdown đổi $$...$$ thành \(...\) và \[...\]
  if (window.renderMathInElement && $('.post')) {
    renderMathInElement($('.post'), { delimiters: [
      { left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }
    ], throwOnError: false });
  }

  // Nút sao chép code
  if (navigator.clipboard) $$('.post div.highlighter-rouge').forEach(function (box) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'copy'; b.textContent = 'Sao chép';
    b.addEventListener('click', function () {
      navigator.clipboard.writeText($('code', box).textContent).then(
        function () { b.textContent = 'Đã chép'; }, function () { b.textContent = 'Không chép được'; }
      ).then(function () { setTimeout(function () { b.textContent = 'Sao chép'; }, 1500); });
    });
    box.appendChild(b);
  });

  // Tìm kiếm
  var form = $('#search');
  if (form) {
    var q = $('#q'), out = $('#results'), count = $('#count'), posts = null;
    var norm = function (s) {
      return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    };
    var run = function () {
      if (!posts) return;
      var words = norm(q.value).split(/\s+/).filter(Boolean);
      out.textContent = '';
      if (!words.length) { count.textContent = ''; return; }
      var hits = posts.map(function (p) {
        var ok = words.every(function (w) { return p.all.indexOf(w) >= 0; });
        return { p: p, s: ok ? 1 + words.filter(function (w) { return p.head.indexOf(w) >= 0; }).length : 0 };
      }).filter(function (h) { return h.s; }).sort(function (a, b) { return b.s - a.s; });
      count.textContent = hits.length ? hits.length + ' bài viết' : 'Không tìm thấy bài nào. Thử từ khóa ngắn hơn.';
      hits.forEach(function (h) {
        var li = document.createElement('li'), a = document.createElement('a'), d = document.createElement('p');
        a.href = h.p.url; a.textContent = (h.p.part ? 'Bài ' + h.p.part + ': ' : '') + h.p.title;
        d.textContent = h.p.desc || ''; li.appendChild(a); li.appendChild(d); out.appendChild(li);
      });
    };
    q.value = new URLSearchParams(location.search).get('q') || '';
    q.addEventListener('input', run);
    form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    fetch('/search.json').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (list) {
      posts = list.map(function (p) {
        p.head = norm(p.title + ' ' + (p.tags || []).join(' ')); p.all = p.head + ' ' + norm(p.desc + ' ' + p.text); return p;
      });
      run();
    }).catch(function () { count.textContent = 'Không tải được dữ liệu tìm kiếm. Hãy tải lại trang.'; });
  }
})();
