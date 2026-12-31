
(function () {
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function () {
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mainNav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && window.innerWidth < 1024) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 导航当前项高亮 ---------- */
  var navLinks = Array.prototype.slice.call(mainNav.querySelectorAll('a'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function updateActive() {
    var pos = window.scrollY + 120;
    var index = 0;
    sections.forEach(function (sec, i) {
      if (sec && sec.offsetTop <= pos) index = i;
    });
    navLinks.forEach(function (a, i) {
      if (i === index) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();

  /* ---------- 标签筛选 + 关键词搜索 ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cardGrid .card'));
  var searchInput = document.getElementById('searchInput');
  var emptyTip = document.getElementById('emptyTip');
  var currentTag = 'all';

  function applyFilter() {
    var kw = (searchInput.value || '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var tag = card.getAttribute('data-tag');
      var text = (card.getAttribute('data-text') || '') + ' ' + card.textContent.toLowerCase();
      var matchTag = currentTag === 'all' || tag === currentTag;
      var matchKw = kw === '' || text.toLowerCase().indexOf(kw) > -1;
      var show = matchTag && matchKw;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (visible === 0) emptyTip.classList.add('show');
    else emptyTip.classList.remove('show');
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      currentTag = chip.getAttribute('data-tag');
      applyFilter();
    });
  });

  searchInput.addEventListener('input', applyFilter);

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  /* ---------- 点赞 ---------- */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  likeBtn.addEventListener('click', function () {
    var n = parseInt(likeCount.textContent, 10) || 0;
    liked = !liked;
    likeCount.textContent = liked ? n + 1 : n - 1;
    likeBtn.classList.toggle('on', liked);
    showToast(liked ? '感谢你的点赞，已记录态度' : '已取消点赞');
  });

  /* ---------- 收藏 ---------- */
  var favBtn = document.getElementById('favBtn');
  var favText = document.getElementById('favText');
  var faved = false;
  favBtn.addEventListener('click', function () {
    faved = !faved;
    favBtn.classList.toggle('on', faved);
    favText.textContent = faved ? '已收藏' : '收藏';
    showToast(faved ? '已收藏本页，可在浏览器收藏夹查看' : '已取消收藏');
  });

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function () {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('页面链接已复制');
      }).catch(function () {
        showToast('复制失败，请手动复制地址栏链接');
      });
    } else {
      showToast('当前浏览器不支持自动复制，请手动复制地址栏链接');
    }
  });

  /* ---------- 分享提示 ---------- */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function () {
    showToast('可在浏览器菜单中转发本页给好友');
  });

  /* ---------- 作者信息弹窗 ---------- */
  var authorBtn = document.getElementById('authorBtn');
  var modalMask = document.getElementById('modalMask');
  var modalClose = document.getElementById('modalClose');
  function openModal() {
    modalMask.classList.add('show');
    modalClose.focus();
  }
  function closeModal() {
    modalMask.classList.remove('show');
    authorBtn.focus();
  }
  authorBtn.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modalMask.addEventListener('click', function (e) {
    if (e.target === modalMask) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalMask.classList.contains('show')) closeModal();
  });

  /* ---------- FAQ 折叠 ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 320) toTop.classList.add('show');
    else toTop.classList.remove('show');
  }, { passive: true });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
