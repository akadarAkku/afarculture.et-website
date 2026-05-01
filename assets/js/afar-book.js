(function(){
  'use strict';
  const modal = document.getElementById('readerModal');
  if (!modal) return;

  const openButtons = Array.from(document.querySelectorAll('#openReader, #openReader2, [data-open-reader]'));
  const closeReader = document.getElementById('closeReader');
  const sidebar = document.getElementById('sidebar');
  const openSidebar = document.getElementById('openSidebar');
  const closeSidebar = document.getElementById('closeSidebar');
  const bookPages = document.getElementById('bookPages');
  const progress = document.getElementById('readingProgress');
  const searchInput = document.getElementById('searchInput');
  const resultCount = document.getElementById('resultCount');
  const themeToggle = document.getElementById('themeToggle');
  const increaseFont = document.getElementById('increaseFont');
  const decreaseFont = document.getElementById('decreaseFont');
  const scrollPreview = document.getElementById('scrollPreview');
  const tocNav = document.getElementById('tocNav') || document.querySelector('.toc-nav');
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  const backdrop = modal.querySelector('.modal-backdrop');
  let fontSize = 18;
  const originalHTML = bookPages ? bookPages.innerHTML : '';

  function openBookModal(){
    modal.classList.add('open','is-open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (bookPages) bookPages.focus({preventScroll:true});
    }, 50);
  }

  function closeBookModal(){
    modal.classList.remove('open','is-open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    if (sidebar) sidebar.classList.remove('open');
  }

  openButtons.forEach(btn => btn.addEventListener('click', openBookModal));
  if (closeReader) closeReader.addEventListener('click', closeBookModal);
  if (backdrop) backdrop.addEventListener('click', closeBookModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeBookModal();
  });

  if (openSidebar && sidebar) openSidebar.addEventListener('click', () => sidebar.classList.add('open'));
  if (closeSidebar && sidebar) closeSidebar.addEventListener('click', () => sidebar.classList.remove('open'));

  if (scrollPreview) {
    scrollPreview.addEventListener('click', () => {
      const preview = document.getElementById('preview') || document.getElementById('qafar-book-reader');
      if (preview) preview.scrollIntoView({behavior:'smooth', block:'start'});
    });
  }

  function scrollBookToTarget(targetId){
    if (!bookPages) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    const top = target.offsetTop - 22;
    bookPages.scrollTo({top: Math.max(0, top), behavior:'smooth'});
  }

  tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openBookModal();
      scrollBookToTarget(link.dataset.target || (link.getAttribute('href') || '').replace('#',''));
      if (sidebar) sidebar.classList.remove('open');
    });
  });

  function updateActiveToc(){
    if (!bookPages || !tocLinks.length) return;
    let current = null;
    tocLinks.forEach(link => {
      const id = link.dataset.target || (link.getAttribute('href') || '').replace('#','');
      const el = document.getElementById(id);
      if (el && el.offsetTop - bookPages.scrollTop < 190) current = link;
    });
    tocLinks.forEach(l => l.classList.toggle('active', l === current));
  }

  if (bookPages) {
    bookPages.addEventListener('scroll', () => {
      if (progress) {
        const max = bookPages.scrollHeight - bookPages.clientHeight;
        const pct = max > 0 ? (bookPages.scrollTop / max) * 100 : 0;
        progress.style.width = pct + '%';
      }
      updateActiveToc();
    });
  }

  if (increaseFont) increaseFont.addEventListener('click', () => {
    fontSize = Math.min(28, fontSize + 1);
    document.documentElement.style.setProperty('--reader-font', fontSize + 'px');
    if (bookPages) bookPages.style.fontSize = fontSize + 'px';
  });

  if (decreaseFont) decreaseFont.addEventListener('click', () => {
    fontSize = Math.max(14, fontSize - 1);
    document.documentElement.style.setProperty('--reader-font', fontSize + 'px');
    if (bookPages) bookPages.style.fontSize = fontSize + 'px';
  });

  if (themeToggle) themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? 'Light' : 'Dark';
  });

  function escapeRegExp(str){ return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  if (searchInput && bookPages) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim();
      bookPages.innerHTML = originalHTML;
      if (!q) { if (resultCount) resultCount.textContent = '0'; return; }
      const re = new RegExp(escapeRegExp(q), 'gi');
      let count = 0;
      bookPages.innerHTML = bookPages.innerHTML.replace(re, (match) => {
        count++;
        return '<mark class="mark">' + match + '</mark>';
      });
      if (resultCount) resultCount.textContent = String(count);
      const first = bookPages.querySelector('mark');
      if (first) first.scrollIntoView({behavior:'smooth', block:'center'});
    });
  }

  // Make the left content tab scroll reliably on trackpads/mouse wheels.
  if (tocNav) {
    tocNav.addEventListener('wheel', (e) => {
      if (!modal.classList.contains('open')) return;
      tocNav.scrollTop += e.deltaY;
      e.preventDefault();
      e.stopPropagation();
    }, {passive:false});
  }

  // Keep reader body scrolling when pointer is over toolbar edges.
  const readerShell = document.querySelector('.reader-shell');
  if (readerShell && bookPages) {
    readerShell.addEventListener('wheel', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.target.closest('.sidebar')) return;
      if (!e.target.closest('#bookPages')) {
        bookPages.scrollTop += e.deltaY;
        e.preventDefault();
      }
    }, {passive:false});
  }
})();
