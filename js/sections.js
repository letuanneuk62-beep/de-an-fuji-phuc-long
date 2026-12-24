/* ==========================================================================
   SECTIONS.JS — Tương tác trang 01-06: Timeline, Đếm số, Carousel & Popup
   ========================================================================== */
(function () {
  /* 0. CHUYỂN TAB VIDEO CHỦ TỊCH MISA ↔ MINI-DASHBOARD FUJI (#bia) */
  const hmTabs = Array.from(document.querySelectorAll('.hm-tab'));
  const hmPanes = Array.from(document.querySelectorAll('.hm-pane'));
  hmTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      hmTabs.forEach((b, k) => b.classList.toggle('on', k === idx));
      hmPanes.forEach((p, k) => p.classList.toggle('on', k === idx));
    });
  });

  /* 1. TIMELINE 30+ NĂM MISA (#misa-30-nam) — Tự chạy vòng lặp, bấm để dừng xem */
  const tlBtns = Array.from(document.querySelectorAll('.tl-btn'));
  const tlPanes = Array.from(document.querySelectorAll('.tl-pane'));
  const secTen = document.getElementById('misa-30-nam');
  if (tlBtns.length && tlPanes.length) {
    let tlIdx = 0;
    let tlTimer = null;

    function showTl(i, pauseMs) {
      tlIdx = (i + tlBtns.length) % tlBtns.length;
      tlBtns.forEach((b, k) => {
        b.classList.remove('on');
        if (k === tlIdx) {
          void b.offsetWidth; // reset progress bar animation
          b.classList.add('on');
        }
      });
      tlPanes.forEach((p, k) => p.classList.toggle('on', k === tlIdx));
      const activePane = tlPanes[tlIdx];
      const tlPhoto = document.getElementById('tlPhoto');
      const tlCap = document.getElementById('tlCap');
      if (tlPhoto && activePane?.dataset.img) {
        tlPhoto.classList.add('fade');
        setTimeout(() => {
          tlPhoto.src = activePane.dataset.img;
          tlPhoto.alt = activePane.dataset.cap || 'Cột mốc MISA';
          tlPhoto.classList.remove('fade');
        }, 120);
      }
      if (tlCap && activePane?.dataset.cap) {
        tlCap.textContent = activePane.dataset.cap;
      }
      clearTimeout(tlTimer);
      tlTimer = setTimeout(() => {
        if (secTen && secTen.classList.contains('live')) showTl(tlIdx + 1, 5000);
        else tlTimer = setTimeout(() => showTl(tlIdx, 5000), 1500);
      }, pauseMs || 5000);
    }

    tlBtns.forEach((b, i) => b.addEventListener('click', () => showTl(i, 8500)));
    showTl(0, 5000);
  }

  /* 2. ĐẾM SỐ KPI TĂNG DẦN KHI CUỘN TỚI ([data-count]) */
  const counters = Array.from(document.querySelectorAll('[data-count]'));
  if (counters.length) {
    const ioCnt = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        ioCnt.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1100;
        const t0 = performance.now();
        function step(now) {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.round(target * eased);
          el.textContent = val.toLocaleString('vi-VN') + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.3 });
    counters.forEach(c => ioCnt.observe(c));
  }

  /* 3. CAROUSEL 3 THẺ LÃNH ĐẠO (#khach-hang) — Thẻ giữa phóng to + tự xoay */
  const qtCards = Array.from(document.querySelectorAll('.qt-card'));
  const secKh = document.getElementById('khach-hang');
  if (qtCards.length) {
    let qIdx = 1; // mặc định nổi bật thẻ giữa
    let qTimer = null;

    function showQt(i, delay) {
      qIdx = (i + qtCards.length) % qtCards.length;
      qtCards.forEach((c, k) => {
        c.classList.remove('q0');
        if (k === qIdx) {
          void c.offsetWidth;
          c.classList.add('q0');
        }
      });
      clearTimeout(qTimer);
      qTimer = setTimeout(() => {
        if (secKh && secKh.classList.contains('live')) showQt(qIdx + 1, 6500);
        else qTimer = setTimeout(() => showQt(qIdx, 6500), 1800);
      }, delay || 6500);
    }

    qtCards.forEach((c, i) => c.addEventListener('click', () => showQt(i, 9000)));
    showQt(1, 6500);
  }

  /* 4. POPUP CHI TIẾT CASE STUDY (#cung-phan-khuc) */
  const popup = document.getElementById('casePopup');
  if (popup) {
    const pTag = popup.querySelector('.p-tag');
    const pTitle = popup.querySelector('.p-title');
    const pPain = popup.querySelector('.p-pain');
    const pSol = popup.querySelector('.p-sol');
    const pRes = popup.querySelector('.p-res');

    function closePop() {
      popup.classList.remove('open');
      popup.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.peer-card').forEach(card => {
      card.addEventListener('click', () => {
        pTag.textContent = card.dataset.tag || '';
        pTitle.textContent = card.dataset.title || '';
        pPain.textContent = card.dataset.pain || '';
        pSol.textContent = card.dataset.sol || '';
        pRes.textContent = card.dataset.res || '';
        popup.classList.add('open');
        popup.setAttribute('aria-hidden', 'false');
      });
    });

    popup.querySelector('.popup-close').addEventListener('click', closePop);
    popup.querySelector('.popup-scrim').addEventListener('click', closePop);
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && popup.classList.contains('open')) closePop();
    });
  }

  /* 5. SƠ ĐỒ VẬN HÀNH LIÊN PHÒNG BAN (#hien-tai) — Chuyển AMIS ↔ Zalo & soi điểm chạm ①–⑤ */
  const swSec = document.getElementById('hien-tai');
  if (swSec) {
    const swTabs = Array.from(swSec.querySelectorAll('.sw-tab'));
    const swPanes = Array.from(swSec.querySelectorAll('.sw-pane'));
    const swFoots = Array.from(swSec.querySelectorAll('.sw-foot'));
    const swBoard = swSec.querySelector('.sw-board');
    const swTitle = swSec.querySelector('.sw-title');
    const swLegend = swSec.querySelector('.sw-legend-bar');
    let lockedStep = null;

    function clearHighlight() {
      if (!swBoard) return;
      swBoard.classList.remove('has-hi');
      swSec.querySelectorAll('.hi').forEach(el => el.classList.remove('hi'));
    }

    function applyHighlight(step) {
      if (!swBoard || !step) { clearHighlight(); return; }
      swBoard.classList.add('has-hi');
      swSec.querySelectorAll('.sw-node, .sw-badge, .sw-pill').forEach(el => {
        el.classList.toggle('hi', el.dataset.step === step);
      });
    }

    function setSwMode(mode) {
      lockedStep = null;
      clearHighlight();
      swTabs.forEach(btn => {
        const on = btn.dataset.swMode === mode;
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-selected', String(on));
      });
      swPanes.forEach(p => p.classList.toggle('on', p.dataset.swPane === mode));
      swFoots.forEach(f => f.classList.toggle('on', f.dataset.swFoot === mode));
      if (swBoard) swBoard.dataset.swActive = mode;
      if (swLegend) swLegend.classList.toggle('is-pain', mode === 'pain');
      if (swTitle) {
        const html = mode === 'pain' ? swTitle.dataset.titlePain : swTitle.dataset.titleAmis;
        if (html) swTitle.innerHTML = html;
      }
    }

    swTabs.forEach(btn => btn.addEventListener('click', () => setSwMode(btn.dataset.swMode)));

    swSec.querySelectorAll('.sw-pill, .sw-node, .sw-badge').forEach(el => {
      const step = el.dataset.step;
      if (!step) return;
      el.addEventListener('mouseenter', () => { if (!lockedStep) applyHighlight(step); });
      el.addEventListener('mouseleave', () => { if (!lockedStep) clearHighlight(); });
      el.addEventListener('click', () => {
        if (lockedStep === step) {
          lockedStep = null;
          clearHighlight();
        } else {
          lockedStep = step;
          applyHighlight(step);
        }
      });
    });
  }
})();

