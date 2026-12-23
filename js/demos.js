/* ==========================================================================
   DEMOS.JS — Engine Camera Auto-Zoom cho 3 màn Demo thực tế (Trang 10–12)
   Mỗi Demo tự zoom mượt vào từng vùng [data-focus] khi trang nằm trên màn hình.
   ========================================================================== */
(function () {
  const shells = Array.from(document.querySelectorAll('.demo-shell[data-demo]'));
  if (!shells.length) return;

  shells.forEach(shell => {
    const board = shell.closest('section.board');
    const viewport = shell.querySelector('.demo-viewport');
    const cam = shell.querySelector('.demo-cam');
    const capStep = shell.querySelector('.demo-caption b');
    const capText = shell.querySelector('.demo-caption span');
    const stepBtns = Array.from(shell.querySelectorAll('.d-step'));
    const resetBtn = shell.querySelector('.demo-reset');
    const targets = Array.from(shell.querySelectorAll('[data-focus]'));

    let idx = -1; // -1 = toàn cảnh
    let timer = null;
    let paused = false;

    function resetCamera(msg) {
      viewport.classList.remove('zooming');
      targets.forEach(t => t.classList.remove('lit'));
      stepBtns.forEach(b => b.classList.remove('on'));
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

      // Highlight nút bước đang chạy (reset animation thanh tiến độ)
      stepBtns.forEach((b, k) => {
        b.classList.remove('on');
        if (k === idx) {
          void b.offsetWidth;
          b.classList.add('on');
        }
      });

      const key = btn.dataset.target;
      const el = shell.querySelector(`[data-focus="${key}"]`);
      targets.forEach(t => t.classList.toggle('lit', t === el));
      viewport.classList.add('zooming');

      if (capStep) capStep.textContent = `Bước ${idx + 1}/${stepBtns.length}`;
      if (capText) capText.textContent = btn.dataset.note || btn.querySelector('small')?.textContent || '';

      // Tính toán tọa độ zoom camera trên desktop (màn nhỏ <= 640px chỉ rọi sáng, không zoom quá sát)
      if (el && window.innerWidth > 640) {
        cam.style.transform = 'translate(0px, 0px) scale(1)';
        const vpRect = viewport.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();

        const cx = (elRect.left - vpRect.left) + elRect.width / 2;
        const cy = (elRect.top - vpRect.top) + elRect.height / 2;
        const scale = Math.min(1.26, Math.max(1.12, Math.min(vpRect.width / (elRect.width * 1.35), vpRect.height / (elRect.height * 1.65))));

        let tx = vpRect.width / 2 - cx * scale;
        let ty = (vpRect.height - 54) / 2 - cy * scale;

        // Kẹp biên để không lộ khoảng trống ngoài sân khấu
        const minTx = vpRect.width - vpRect.width * scale;
        const minTy = vpRect.height - vpRect.height * scale - 24;
        tx = Math.min(12, Math.max(minTx - 12, tx));
        ty = Math.min(12, Math.max(minTy - 12, ty));

        cam.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      } else {
        cam.style.transform = 'translate(0px, 0px) scale(1)';
      }

      scheduleNext(manual ? 8500 : 4600);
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

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        paused = !paused;
        if (paused) {
          clearTimeout(timer);
          idx = -1;
          resetCamera('Đang xem toàn cảnh — bấm bước bất kỳ để phóng to lại.');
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
