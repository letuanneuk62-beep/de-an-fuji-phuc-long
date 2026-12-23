/* ==========================================================================
   COACH.JS — Bước 6: Coach-Mark Spotlight Tour (lưu localStorage, phím ? / ?coach)
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'fuji_amis_coach_v1';

  const RAW_STEPS = [
    {
      selector: '.chaps',
      fallback: '.menu-btn',
      title: 'Nhảy nhanh 7 chương chính',
      desc: 'Bấm thanh chương trên cùng hoặc nút “Các trang ☰” để nhảy thẳng tới phần Giải pháp, AI AVA hay Phương án đầu tư.'
    },
    {
      selector: '.pager',
      fallback: '.pager',
      title: 'Chuyển trang mượt bằng 1 chạm',
      desc: 'Dùng thanh điều hướng dưới đáy, cuộn chuột hoặc phím mũi tên ← / → để duyệt lần lượt 19 trang đề án.'
    },
    {
      selector: '.dots',
      fallback: null,
      title: 'Thanh tiến độ 19 trang bên phải',
      desc: 'Rê chuột vào từng chấm để xem tên trang và nhảy nhanh. Chấm hình thoi màu vàng là trang Mục lục tổng quan.'
    },
    {
      selector: '.tb-fs',
      fallback: '.tb-help',
      title: 'Toàn màn hình & Soi chi tiết 4K',
      desc: 'Nhấn phím F để trình chiếu toàn màn hình, nhấn ? bất cứ lúc nào để xem lại hướng dẫn này. Trên Trang 10–12, bấm thẳng vào khung Demo để soi chi tiết 4K.'
    }
  ];

  // Tạo DOM Coach-Mark Spotlight
  const layer = document.createElement('div');
  layer.className = 'coach-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `
    <div class="coach-ring" id="coachRing"><span class="coach-hand" aria-hidden="true">👆</span></div>
    <div class="coach-card" id="coachCard" role="dialog" aria-modal="true" aria-label="Hướng dẫn xem đề án">
      <div class="coach-top">
        <span class="coach-step" id="coachStep">Bước 1 / 4</span>
        <button class="coach-skip" id="coachSkip" type="button">Bỏ qua ×</button>
      </div>
      <h4 id="coachTitle"></h4>
      <p id="coachDesc"></p>
      <div class="coach-foot">
        <div class="coach-dots" id="coachDots"></div>
        <div class="coach-btns">
          <button class="coach-btn" id="coachPrev" type="button">Trước</button>
          <button class="coach-btn pri" id="coachNext" type="button">Tiếp theo →</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(layer);

  const ring = document.getElementById('coachRing');
  const card = document.getElementById('coachCard');
  const stepEl = document.getElementById('coachStep');
  const titleEl = document.getElementById('coachTitle');
  const descEl = document.getElementById('coachDesc');
  const dotsEl = document.getElementById('coachDots');
  const prevBtn = document.getElementById('coachPrev');
  const nextBtn = document.getElementById('coachNext');
  const skipBtn = document.getElementById('coachSkip');

  let activeSteps = [];
  let cur = 0;

  function isVisible(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden';
  }

  function resolveSteps() {
    return RAW_STEPS.map(s => {
      let el = document.querySelector(s.selector);
      if (!isVisible(el) && s.fallback) el = document.querySelector(s.fallback);
      return isVisible(el) ? { ...s, el } : null;
    }).filter(Boolean);
  }

  function positionCoach(step) {
    const pad = 8;
    const r = step.el.getBoundingClientRect();
    const rx = Math.max(4, r.left - pad);
    const ry = Math.max(4, r.top - pad);
    const rw = Math.min(window.innerWidth - rx - 4, r.width + pad * 2);
    const rh = Math.min(window.innerHeight - ry - 4, r.height + pad * 2);

    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    ring.style.width = `${rw}px`;
    ring.style.height = `${rh}px`;

    const cw = Math.min(350, window.innerWidth - 28);
    const ch = card.offsetHeight || 195;
    let cx = rx + rw / 2 - cw / 2;
    let cy = ry + rh + 18;

    // Nếu target nằm gần đáy (như .pager), đặt card lên trên
    if (cy + ch > window.innerHeight - 16) {
      cy = ry - ch - 18;
    }
    // Nếu target nằm sát cạnh phải cao dọc (như .dots), đặt card sang trái
    if (rh > 220 && rx > window.innerWidth * 0.65) {
      cx = rx - cw - 20;
      cy = Math.max(80, Math.min(window.innerHeight - ch - 24, ry + rh / 2 - ch / 2));
    }

    cx = Math.max(14, Math.min(window.innerWidth - cw - 14, cx));
    cy = Math.max(14, Math.min(window.innerHeight - ch - 14, cy));
    card.style.left = `${cx}px`;
    card.style.top = `${cy}px`;
  }

  function renderStep() {
    const step = activeSteps[cur];
    if (!step) return closeTour();

    stepEl.textContent = `Hướng dẫn ${cur + 1} / ${activeSteps.length}`;
    titleEl.textContent = step.title;
    descEl.textContent = step.desc;
    dotsEl.innerHTML = activeSteps.map((_, i) => `<i class="${i === cur ? 'on' : ''}"></i>`).join('');
    prevBtn.style.display = cur === 0 ? 'none' : '';
    nextBtn.textContent = cur === activeSteps.length - 1 ? 'Bắt đầu xem đề án ✓' : 'Tiếp theo →';

    positionCoach(step);
  }

  function openTour() {
    activeSteps = resolveSteps();
    if (!activeSteps.length) return;
    cur = 0;
    layer.classList.add('open');
    layer.setAttribute('aria-hidden', 'false');
    renderStep();
  }

  function closeTour() {
    layer.classList.remove('open');
    layer.setAttribute('aria-hidden', 'true');
    try { localStorage.setItem(STORAGE_KEY, 'done'); } catch (_) {}
  }

  prevBtn.addEventListener('click', () => {
    if (cur > 0) { cur--; renderStep(); }
  });
  nextBtn.addEventListener('click', () => {
    if (cur + 1 < activeSteps.length) { cur++; renderStep(); }
    else closeTour();
  });
  skipBtn.addEventListener('click', closeTour);
  layer.addEventListener('click', (e) => {
    if (e.target === layer) closeTour();
  });

  // Gắn vào nút ? trên Topbar & phím ? / Esc
  document.querySelector('.tb-help')?.addEventListener('click', openTour);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && layer.classList.contains('open')) {
      closeTour();
    } else if (e.key === '?' && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) {
      e.preventDefault();
      openTour();
    }
  });
  window.addEventListener('resize', () => {
    if (layer.classList.contains('open') && activeSteps[cur]) positionCoach(activeSteps[cur]);
  });

  // Tự động chạy lần đầu mở hoặc khi URL có ?coach
  const forceCoach = new URLSearchParams(window.location.search).has('coach');
  let seen = false;
  try { seen = localStorage.getItem(STORAGE_KEY) === 'done'; } catch (_) {}

  if (forceCoach || (!seen && (!window.location.hash || window.location.hash === '#bia'))) {
    setTimeout(openTour, 850);
  }
})();
