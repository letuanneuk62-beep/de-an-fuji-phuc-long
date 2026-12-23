/* ==========================================================================
   NAV.JS — Động cơ ScrollSpy 6 Tầng Điều hướng, Adaptive Topbar & Phím tắt
   ========================================================================== */
(function () {
  const boards = Array.from(document.querySelectorAll('section.board[id]'));
  const total = boards.length;
  if (!total) return;

  const topbar = document.querySelector('.topbar');
  const progressBar = document.querySelector('.topbar .progress');
  const chapLinks = Array.from(document.querySelectorAll('.chaps a'));
  const dotsWrap = document.querySelector('.dots');
  const dotLinks = Array.from(document.querySelectorAll('.dots a'));
  const dotsFill = document.querySelector('.dots-fill');
  const dotsNum = document.querySelector('.dots-n b');
  const pagerCnt = document.querySelector('.pager .cnt');
  const btnPrev = document.querySelector('.pager .pg-prev');
  const btnNext = document.querySelector('.pager .pg-next');
  const drawer = document.querySelector('.drawer');
  const drawerLinks = Array.from(document.querySelectorAll('.drawer nav a'));
  const btnMenu = document.querySelector('.menu-btn');
  const btnDrawerClose = document.querySelector('.drawer .close');
  const drawerScrim = document.querySelector('.drawer .scrim');
  const btnFs = document.querySelector('.tb-fs');

  let curIdx = 0;
  let userScrolled = false;

  const pad2 = n => String(n).padStart(2, '0');

  /* 1. Cập nhật đồng bộ toàn bộ 6 tầng điều hướng theo chỉ số trang idx */
  function syncUI(idx) {
    curIdx = Math.max(0, Math.min(total - 1, idx));
    const sec = boards[curIdx];
    const id = sec.id;
    const ch = sec.dataset.ch || 'c1';

    // Adaptive Topbar: nền sáng (.light / .white) -> bật .topbar.light
    const isLight = sec.classList.contains('light') || sec.classList.contains('white');
    if (topbar) topbar.classList.toggle('light', isLight);

    // Tầng 1: Active chương trên Topbar
    chapLinks.forEach(a => a.classList.toggle('on', a.dataset.ch === ch));

    // Tầng 2: Thanh chấm tiến độ cạnh phải
    dotLinks.forEach((a, i) => {
      a.classList.toggle('on', i === curIdx);
      a.classList.toggle('done', i < curIdx);
    });
    if (dotsNum) dotsNum.textContent = pad2(curIdx + 1);
    if (dotsFill && dotLinks.length > 1) {
      const first = dotLinks[0].offsetTop;
      const active = dotLinks[curIdx].offsetTop;
      dotsFill.style.height = Math.max(0, active - first) + 'px';
    }

    // Tầng 3: Thanh chuyển trang Pager dưới đáy
    if (pagerCnt) pagerCnt.textContent = `${pad2(curIdx + 1)} / ${pad2(total)}`;
    if (btnPrev) btnPrev.disabled = curIdx === 0;
    if (btnNext) btnNext.disabled = curIdx === total - 1;

    // Tầng 4: Ngăn kéo Drawer
    drawerLinks.forEach(a => {
      a.classList.toggle('on', a.getAttribute('href') === '#' + id);
    });
  }

  /* 2. Thanh Progress Bar ngang đáy Topbar + xác định trang đang ở giữa màn */
  let rafPending = false;
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      if (progressBar) progressBar.style.width = pct.toFixed(2) + '%';

      const mid = window.scrollY + window.innerHeight * 0.42;
      let activeIdx = 0;
      for (let i = 0; i < boards.length; i++) {
        if (boards[i].offsetTop <= mid) activeIdx = i;
        else break;
      }
      if (activeIdx !== curIdx) syncUI(activeIdx);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', () => { userScrolled = true; }, { passive: true, once: true });
  window.addEventListener('touchstart', () => { userScrolled = true; }, { passive: true, once: true });

  /* 3. Chuyển trang mượt bằng Pager */
  function goTo(idx) {
    const target = boards[Math.max(0, Math.min(total - 1, idx))];
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (btnPrev) btnPrev.addEventListener('click', () => goTo(curIdx - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(curIdx + 1));

  /* 4. Đóng / mở Ngăn kéo Mục lục (.drawer) */
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
  }
  if (btnMenu) btnMenu.addEventListener('click', () => setDrawer(true));
  if (btnDrawerClose) btnDrawerClose.addEventListener('click', () => setDrawer(false));
  if (drawerScrim) drawerScrim.addEventListener('click', () => setDrawer(false));
  drawerLinks.forEach(a => a.addEventListener('click', () => setDrawer(false)));

  /* 5. Toàn màn hình (tự ẩn trên iPhone Safari không hỗ trợ Fullscreen API) */
  const fsSupported = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  if (btnFs) {
    if (!fsSupported) {
      btnFs.style.display = 'none';
    } else {
      btnFs.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement);
        } else {
          (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        }
      });
      document.addEventListener('fullscreenchange', () => {
        btnFs.classList.toggle('is-fs', !!document.fullscreenElement);
      });
    }
  }

  /* 6. Phím tắt bàn phím (F: Fullscreen, Esc: đóng Drawer, PageDown/PageUp) */
  window.addEventListener('keydown', e => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'Escape') {
      setDrawer(false);
    } else if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && fsSupported) {
      btnFs && btnFs.click();
    } else if (e.key === 'PageDown' || (e.key === 'ArrowRight' && !e.altKey)) {
      e.preventDefault();
      goTo(curIdx + 1);
    } else if (e.key === 'PageUp' || (e.key === 'ArrowLeft' && !e.altKey)) {
      e.preventDefault();
      goTo(curIdx - 1);
    }
  });

  /* 7. Scroll Reveal (.rv) & gắn class .live cho section đang trên màn */
  const ioReveal = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        ioReveal.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(el => ioReveal.observe(el));

  const ioLive = new IntersectionObserver(entries => {
    entries.forEach(en => en.target.classList.toggle('live', en.isIntersecting));
  }, { threshold: 0.15 });
  boards.forEach(b => ioLive.observe(b));

  /* 8. Khóa neo #hash sau khi ảnh/font tải xong để deep-link không bị trượt */
  window.addEventListener('load', () => {
    if (location.hash && !userScrolled) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    syncUI(curIdx);
    onScroll();
  });

  syncUI(0);
  onScroll();

  /* Xuất API nhỏ để các module Bước 4-6 dùng chung */
  window.DeckNav = { boards, goTo, syncUI, setDrawer };
})();
