/* ==========================================================================
   DEMOS.JS — Camera Auto-Zoom + Accordion Stepper + Pulse Hotspot + Vector Lightbox
   ========================================================================== */
(function () {
  const shells = Array.from(document.querySelectorAll('.demo-shell[data-demo]'));
  if (!shells.length) return;

  // ---------- CLICK-TO-ZOOM VECTOR LIGHTBOX ----------
  const lb = document.getElementById('demoLightbox');
  const lbTitle = lb?.querySelector('#lbTitle');
  const lbStage = lb?.querySelector('.lb-stage');
  const lbZoomBtns = lb ? Array.from(lb.querySelectorAll('[data-lb-zoom]')) : [];

  function setLbZoom(mode) {
    if (!lbStage) return;
    lbStage.classList.remove('z15', 'z20');
    if (mode === '1.5') lbStage.classList.add('z15');
    if (mode === '2') lbStage.classList.add('z20');
    lbZoomBtns.forEach(b => b.classList.toggle('on', b.dataset.lbZoom === mode));
  }

  function openLightbox(sourceEl, title) {
    if (!lb || !lbStage || !sourceEl) return;
    lbStage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'lb-vector-wrap';
    const clone = sourceEl.cloneNode(true);
    clone.querySelectorAll('[data-focus]').forEach(el => el.classList.remove('lit'));
    wrap.appendChild(clone);
    lbStage.appendChild(wrap);
    if (lbTitle) lbTitle.textContent = title || 'Soi chi tiết giao diện MISA AMIS';
    setLbZoom('1');
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lb?.querySelector('.lb-close')?.addEventListener('click', closeLightbox);
  lb?.addEventListener('click', (e) => {
    if (e.target === lb || e.target === lbStage) closeLightbox();
  });
  lbZoomBtns.forEach(btn => {
    btn.addEventListener('click', () => setLbZoom(btn.dataset.lbZoom));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb?.classList.contains('open')) closeLightbox();
  });

  // ---------- DEMO SHELLS ----------
  shells.forEach(shell => {
    const board = shell.closest('section.board');
    const viewport = shell.querySelector('.demo-viewport');
    const cam = shell.querySelector('.demo-cam');
    const appNode = shell.querySelector('.amis-app');
    const capStep = shell.querySelector('.demo-caption b');
    const capText = shell.querySelector('.demo-caption span');
    const stepBtns = Array.from(shell.querySelectorAll('.d-step'));
    const pins = Array.from(shell.querySelectorAll('.hs-pin'));
    const resetBtn = shell.querySelector('.demo-reset');
    const zoomBtn = shell.querySelector('.win-zoom-btn');
    const targets = Array.from(shell.querySelectorAll('[data-focus]'));

    let idx = -1;
    let timer = null;
    let paused = false;

    function resetCamera(msg) {
      viewport.classList.remove('zooming');
      targets.forEach(t => t.classList.remove('lit'));
      stepBtns.forEach(b => b.classList.remove('on'));
      pins.forEach(p => p.classList.remove('on'));
      cam.style.transform = 'translate(0px, 0px) scale(1)';
      if (capStep) capStep.textContent = 'Toàn cảnh';
      if (capText) capText.textContent = msg || shell.dataset.overview || 'Bấm từng bước bên cạnh để phóng to từng điểm nghiệp vụ.';
    }

    function focusStep(i, manual) {
      idx = i;
      const btn = stepBtns[idx];
      if (!btn) {
        resetCamera();
        return;
      }

      stepBtns.forEach((b, k) => {
        b.classList.remove('on');
        if (k === idx) {
          void b.offsetWidth;
          b.classList.add('on');
        }
      });
      pins.forEach((p, k) => p.classList.toggle('on', k === idx));

      const key = btn.dataset.target;
      const el = shell.querySelector(`[data-focus="${key}"]`);
      targets.forEach(t => t.classList.toggle('lit', t === el));
      viewport.classList.add('zooming');

      if (capStep) capStep.textContent = `Bước ${idx + 1}/${stepBtns.length}`;
      if (capText) capText.textContent = btn.dataset.note || btn.querySelector('small')?.textContent || '';

      if (el && window.innerWidth > 640) {
        cam.style.transform = 'translate(0px, 0px) scale(1)';
        const vpRect = viewport.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();

        const cx = (elRect.left - vpRect.left) + elRect.width / 2;
        const cy = (elRect.top - vpRect.top) + elRect.height / 2;
        const scale = Math.min(1.24, Math.max(1.1, Math.min(vpRect.width / (elRect.width * 1.3), vpRect.height / (elRect.height * 1.4))));

        let tx = vpRect.width / 2 - cx * scale;
        let ty = vpRect.height / 2 - cy * scale;

        const minTx = vpRect.width - vpRect.width * scale;
        const minTy = vpRect.height - vpRect.height * scale;
        tx = Math.min(0, Math.max(minTx, tx));
        ty = Math.min(0, Math.max(minTy, ty));

        cam.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      } else {
        cam.style.transform = 'translate(0px, 0px) scale(1)';
      }

      scheduleNext(manual ? 8500 : 5000);
    }

    function scheduleNext(ms) {
      clearTimeout(timer);
      if (paused) return;
      timer = setTimeout(() => {
        if (board && !board.classList.contains('live')) {
          scheduleNext(1400);
          return;
        }
        if (idx + 1 < stepBtns.length) {
          focusStep(idx + 1, false);
        } else {
          idx = -1;
          resetCamera();
          scheduleNext(2600);
        }
      }, ms);
    }

    stepBtns.forEach((b, i) => {
      b.addEventListener('click', () => {
        paused = false;
        if (resetBtn) resetBtn.textContent = 'Toàn cảnh';
        focusStep(i, true);
      });
    });

    pins.forEach((p) => {
      p.addEventListener('click', (e) => {
        e.stopPropagation();
        const stepIdx = Number(p.dataset.step);
        if (!Number.isNaN(stepIdx)) {
          paused = false;
          if (resetBtn) resetBtn.textContent = 'Toàn cảnh';
          focusStep(stepIdx, true);
        }
      });
    });

    if (appNode) {
      const lbLabel = shell.dataset.lbTitle || 'Soi chi tiết giao diện MISA AMIS';
      viewport.addEventListener('click', (e) => {
        if (e.target.closest('.hs-pin')) return;
        openLightbox(appNode, lbLabel);
      });
      zoomBtn?.addEventListener('click', () => openLightbox(appNode, lbLabel));
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        paused = !paused;
        if (paused) {
          clearTimeout(timer);
          idx = -1;
          resetCamera('Đang xem toàn cảnh — bấm bước bất kỳ hoặc chấm số để phóng to.');
          resetBtn.textContent = '▶ Chạy tự động';
        } else {
          resetBtn.textContent = 'Toàn cảnh';
          focusStep(0, false);
        }
      });
    }

    resetCamera();
    scheduleNext(1800);
  });
})();
