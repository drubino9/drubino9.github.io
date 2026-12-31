
(function(){
  'use strict';

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){
      toast.classList.remove('show');
    }, 2200);
  }

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.textContent = open ? '收起' : '菜单';
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 860){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.textContent = '菜单';
    }
  });

  /* ---------- 搜索 + 标签筛选 ---------- */
  var searchInput = document.getElementById('searchInput');
  var clearBtn = document.getElementById('clearBtn');
  var chipGroup = document.getElementById('chipGroup');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cardList .card'));
  var emptyState = document.getElementById('emptyState');
  var filterStatus = document.getElementById('filterStatus');
  var activeTag = '全部';

  function applyFilter(){
    var q = (searchInput.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function(card){
      var tag = card.getAttribute('data-tag') || '';
      var keys = (card.getAttribute('data-keyword') || '').toLowerCase();
      var text = (card.textContent || '').toLowerCase();
      var tagOk = (activeTag === '全部') || (tag === activeTag);
      var kwOk = (q === '') || keys.indexOf(q) !== -1 || text.indexOf(q) !== -1;
      var visible = tagOk && kwOk;
      card.style.display = visible ? '' : 'none';
      if(visible) { shown++; }
    });
    emptyState.classList.toggle('show', shown === 0);
    filterStatus.textContent = '当前显示 ' + shown + ' 项内容';
  }

  searchInput.addEventListener('input', applyFilter);
  clearBtn.addEventListener('click', function(){
    searchInput.value = '';
    activeTag = '全部';
    Array.prototype.forEach.call(chipGroup.querySelectorAll('.chip'), function(c){
      c.setAttribute('aria-pressed', c.getAttribute('data-tag') === '全部' ? 'true' : 'false');
    });
    applyFilter();
    searchInput.focus();
    showToast('已清空筛选条件');
  });

  chipGroup.addEventListener('click', function(e){
    var btn = e.target.closest('.chip');
    if(!btn) return;
    activeTag = btn.getAttribute('data-tag');
    Array.prototype.forEach.call(chipGroup.querySelectorAll('.chip'), function(c){
      c.setAttribute('aria-pressed', c === btn ? 'true' : 'false');
    });
    applyFilter();
  });

  /* ---------- 点赞 ---------- */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    var n = parseInt(likeCount.textContent, 10) || 0;
    likeCount.textContent = (liked ? n + 1 : n - 1).toString();
    likeBtn.classList.toggle('active', liked);
    showToast(liked ? '感谢反馈，已记录你的认可' : '已取消认可');
  });

  /* ---------- 收藏 ---------- */
  var favBtn = document.getElementById('favBtn');
  var favLabel = document.getElementById('favLabel');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favBtn.classList.toggle('active', faved);
    favBtn.setAttribute('aria-pressed', faved ? 'true' : 'false');
    favLabel.textContent = faved ? '已收藏本页' : '收藏本页';
    showToast(faved ? '已收藏，可在浏览器书签中查看' : '已取消收藏');
  });

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制到剪贴板');
      }, function(){
        showToast('复制失败，请手动复制地址栏链接');
      });
    } else {
      showToast('当前环境不支持自动复制，请手动复制地址栏链接');
    }
  });

  /* ---------- 分享提示 ---------- */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function(){
    var data = {
      title: document.title,
      text: '十八勿入网站免费网站视频的理性使用指南',
      url: window.location.href
    };
    if(navigator.share){
      navigator.share(data).then(function(){
        showToast('分享已完成');
      }, function(){
        showToast('分享已取消');
      });
    } else {
      showToast('可复制本页链接后分享给朋友');
    }
  });

  /* ---------- FAQ 展开折叠 ---------- */
  var faqList = document.getElementById('faqList');
  faqList.addEventListener('click', function(e){
    var q = e.target.closest('.faq-q');
    if(!q) return;
    var item = q.parentElement;
    var panel = item.querySelector('.faq-a');
    var open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', open ? 'true' : 'false');
    if(open){
      panel.style.maxHeight = panel.scrollHeight + 'px';
    } else {
      panel.style.maxHeight = '0px';
    }
  });
  window.addEventListener('resize', function(){
    Array.prototype.forEach.call(document.querySelectorAll('.faq-item.open .faq-a'), function(p){
      p.style.maxHeight = p.scrollHeight + 'px';
    });
  });

  /* ---------- 回到顶部 ---------- */
  var topBtn = document.getElementById('topBtn');
  var ticking = false;
  function onScroll(){
    if(ticking) return;
    ticking = true;
    window.requestAnimationFrame(function(){
      if(window.scrollY > 400){
        topBtn.classList.add('show');
      } else {
        topBtn.classList.remove('show');
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  topBtn.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

  /* ---------- 初始渲染 ---------- */
  applyFilter();
})();
