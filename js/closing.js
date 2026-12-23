/* ==========================================================================
   CLOSING.JS — Tương tác Bước 5: AI AVA Typing, Carousel 30 ngày, 64 QT & Báo giá
   ========================================================================== */
(function () {
  /* ---------- 1. TRANG 13: AI MISA AVA (BEFORE vs. AFTER + TYPING EFFECT) ---------- */
  const AI_CASES = [
    {
      q: '“Cho anh biết tuần này 9 dự án có việc nào đang quá hạn và phiếu tạm ứng nào đang chờ anh duyệt?”',
      before: '❌ Không đọc được dữ liệu vì tiến độ nằm rải rác trong 30 nhóm Zalo & file Excel rời rạc.<br><br>→ Giám đốc vẫn phải gọi điện hỏi từng Trưởng ban và chờ thư ký tổng hợp đến chiều mới có số liệu.',
      after: [
        '<strong>02 đầu việc quá hạn cần ưu tiên tháo gỡ:</strong>',
        '1. <em>Xin cấp phép đấu nối hạ tầng &amp; PCCC (KCN Việt Hàn)</em> — Ban Đầu tư — Trễ 2 ngày.',
        '2. <em>Nghiệm thu tuyến thoát nước khu B (CCN Tăng Tiến)</em> — Ban XD &amp; ME — Trễ 1 ngày.',
        '<strong>03 phiếu đang chờ Giám đốc duyệt (tổng 158.500.000 VNĐ):</strong>',
        '• Mua hóa chất Trạm XLNT Việt Hàn (<strong>85.000.000 VNĐ</strong>) — Tài chính đã thẩm định ✓',
        '• Tạm ứng đo đạc thực địa GPMB (<strong>48.500.000 VNĐ</strong>) · Bảo dưỡng xe (<strong>25.000.000 VNĐ</strong>)',
        '<em>→ Bấm trực tiếp từng phiếu để duyệt &amp; ký số WeSign ngay trên điện thoại.</em>'
      ]
    },
    {
      q: '“Tóm tắt nhanh công văn số 84/BQLKCN-MT và các điểm cần lưu ý trước khi anh bút phê.”',
      before: '❌ Ban Hành chính phải chụp 6 trang giấy mờ gửi qua Zalo; Giám đốc đang đi công tác phải zoom từng ảnh đọc thủ công.<br><br>→ Dễ sót hạn phúc đáp và không lưu được lịch sử chỉ đạo.',
      after: [
        '<strong>Tóm tắt 3 ý cốt lõi từ Công văn 84/BQLKCN-MT:</strong>',
        '• <strong>Nội dung:</strong> Ban QL các KCN thông báo kiểm tra định kỳ hệ thống quan trắc tự động tại Trạm XLNT KCN Việt Hàn.',
        '• <strong>03 hồ sơ bắt buộc:</strong> Nhật ký vận hành Q3–Q4 · Kết quả phân tích mẫu 3 tháng gần nhất · Giấy phép môi trường.',
        '• <strong>Hạn phúc đáp:</strong> Trước <strong>16:00 ngày 26/12/2026</strong> (còn 3 ngày).',
        '<em>→ Gợi ý bút phê: Giao Ban Đầu tư (VP HN) chủ trì + Ban QL Trạm XLNT (VP Bắc Ninh) phối hợp.</em>'
      ]
    },
    {
      q: '“Tạo nhanh kế hoạch đầu việc chuẩn cho hạng mục bàn giao mặt bằng & đấu nối hạ tầng nhà đầu tư mới tại KCN Việt Hàn.”',
      before: '❌ Mỗi dự án mới Trưởng ban phải tự kẻ lại bảng Excel từ đầu, dễ bỏ sót bước phối hợp giữa GPMB, Hạ tầng và Ban Khách hàng.',
      after: [
        '<strong>Cây công việc chuẩn đề xuất (chỉ cần duyệt để giao ngay):</strong>',
        '1. <strong>Khảo sát & cắm mốc ranh giới lô đất</strong> (Bộ phận GPMB · 3 ngày)',
        '2. <strong>Kiểm tra thiết kế đấu nối điện – nước – nước thải</strong> (Ban QL Hạ tầng · 5 ngày)',
        '3. <strong>Lập biên bản bàn giao mặt bằng & hồ sơ pháp lý</strong> (Ban Khách hàng + Đầu tư · 2 ngày)',
        '4. <strong>Nghiệm thu đấu nối & kích hoạt thu phí hạ tầng</strong> (Ban QL Hạ tầng + Tài chính · 3 ngày)',
        '<em>→ Bấm “Tạo dự án” để giao việc hàng loạt — tiết kiệm 70% thời gian lập kế hoạch.</em>'
      ]
    },
    {
      q: '“Tổng hợp nhanh hiệu suất hoàn thành công việc tuần này theo 8 bộ phận để họp giao ban thứ Hai.”',
      before: '❌ Sáng thứ Hai nhân sự 8 ban mất 1–2 giờ chép tay báo cáo lên Excel, số liệu chủ quan và không đo được điểm nghẽn phê duyệt.',
      after: [
        '<strong>Báo cáo giao ban tuần tự động (từ dữ liệu thật 60 nhân sự):</strong>',
        '• <strong>Tổng việc phát sinh:</strong> 86 việc — Hoàn thành đúng hạn 76 việc (đạt <strong>88,4%</strong>).',
        '• <strong>Nhóm dẫn đầu:</strong> Ban Tài chính (96%) · Ban QL Trạm XLNT (94%) · Ban Hành chính (92%).',
        '• <strong>Điểm nghẽn cần gỡ:</strong> Duyệt mua vật tư ngoài HĐ khung trung bình mất 2,8 ngày — đề xuất bật rẽ nhánh tự động trên AMIS Quy trình.',
        '<em>→ Sẵn sàng trình chiếu ngay trong cuộc họp giao ban đầu tuần.</em>'
      ]
    }
  ];

  const aiTabs = Array.from(document.querySelectorAll('#aiTabs .ai-tab'));
  const aiQ = document.getElementById('aiQuestion');
  const aiBefore = document.getElementById('aiBefore');
  const aiAfter = document.getElementById('aiAfter');
  let aiTimer = null;

  function renderAI(idx) {
    const item = AI_CASES[idx] || AI_CASES[0];
    aiTabs.forEach((b, i) => b.classList.toggle('on', i === idx));
    if (aiQ) aiQ.textContent = item.q;
    if (aiBefore) aiBefore.innerHTML = item.before;
    if (!aiAfter) return;

    clearInterval(aiTimer);
    const lines = item.after;
    let lineIdx = 0;
    aiAfter.innerHTML = '<span class="ai-cursor"></span>';

    aiTimer = setInterval(() => {
      if (lineIdx < lines.length) {
        const htmlSoFar = lines.slice(0, lineIdx + 1).join('<br>');
        const isLast = lineIdx === lines.length - 1;
        aiAfter.innerHTML = htmlSoFar + (isLast ? '' : '<span class="ai-cursor"></span>');
        lineIdx++;
      } else {
        clearInterval(aiTimer);
      }
    }, 260);
  }

  aiTabs.forEach((btn, i) => btn.addEventListener('click', () => renderAI(i)));
  if (aiTabs.length) renderAI(0);

  /* ---------- 2. TRANG 15: CAROUSEL 05 BƯỚC TRIỂN KHAI 30 NGÀY ---------- */
  const rmPills = Array.from(document.querySelectorAll('.rm-pill'));
  const rmCards = Array.from(document.querySelectorAll('.rm-card'));
  const rmFill = document.getElementById('rmProgFill');
  let rmIdx = 0;

  function setRoadmap(i) {
    rmIdx = (i + rmCards.length) % rmCards.length;
    rmPills.forEach((p, k) => p.classList.toggle('on', k === rmIdx));
    rmCards.forEach((c, k) => c.classList.toggle('on', k === rmIdx));
    if (rmFill) rmFill.style.width = `${((rmIdx + 1) / rmCards.length) * 100}%`;
    if (window.innerWidth <= 980 && rmCards[rmIdx]) {
      rmCards[rmIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  rmPills.forEach((p, i) => p.addEventListener('click', () => setRoadmap(i)));
  rmCards.forEach((c, i) => c.addEventListener('click', () => setRoadmap(i)));
  document.getElementById('rmPrev')?.addEventListener('click', () => setRoadmap(rmIdx - 1));
  document.getElementById('rmNext')?.addEventListener('click', () => setRoadmap(rmIdx + 1));
  if (rmCards.length) setRoadmap(0);

  /* ---------- 3. TRANG 17: BỘ LỌC 64 QUY TRÌNH THỰC TẾ ---------- */
  const fBtns = Array.from(document.querySelectorAll('[data-proc-filter]'));
  const pRows = Array.from(document.querySelectorAll('#procTable tbody tr'));
  const fCount = document.getElementById('procCount');

  fBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.procFilter;
      fBtns.forEach(b => b.classList.toggle('on', b === btn));
      let visible = 0;
      pRows.forEach(tr => {
        const show = mode === 'all' || tr.dataset.gd === mode;
        tr.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (fCount) {
        const label = mode === 'all' ? '8/8 nhóm · 64 quy trình' : (mode === 'gd1' ? '5 nhóm GĐ 1 · Triển khai ngay' : '3 nhóm GĐ 2 · Mở rộng 2027–28');
        fCount.textContent = label;
      }
    });
  });

  /* ---------- 4. TRANG 18: PHƯƠNG ÁN ĐẦU TƯ (CHUẨN KHÔNG VAT) ---------- */
  const PLANS = [
    {
      title: 'Phương án 1 · Bộ Văn phòng số Standard (60u) + AMIS Văn thư (20u)',
      anchor: '<span>Quy đổi theo nhân sự (gói 2 năm): <strong>~66.600 VNĐ / nhân sự / tháng</strong></span><span>0% VAT · Bao gồm 03 ngày đào tạo 1-1 trực tiếp</span>',
      desc: 'Đáp ứng đúng cấu hình FUJI yêu cầu: <strong>AMIS Công việc (60u)</strong> + <strong>AMIS Quy trình (60u)</strong> + <strong>AMIS WeSign (100 TL)</strong> = <strong>46.800.000 VNĐ/năm</strong>; <strong>AMIS Văn thư (20u)</strong> = <strong>3.000.000 VNĐ/năm</strong> → Phần mềm: <strong>49.800.000 VNĐ/năm</strong>. Đào tạo 1-1 Offline (03 ngày, thu 1 lần năm đầu): <strong>17.925.000 VNĐ</strong>.',
      note: '<strong>Mẹo tối ưu cho Giám đốc:</strong> Chuyển sang <strong>Phương án 2</strong> bên cạnh — chỉ chênh đúng <strong>40.800 VNĐ/tháng</strong> nhưng mở khóa <strong>AMIS Văn thư cho đủ 60 user</strong> (thay vì 20 user) và có thêm trọn bộ <strong>AMIS Phòng họp</strong>!',
      tiers: [
        { name: 'Gói 1 năm', dur: '12 tháng', gross: '67.725.000 VNĐ', disc: '0 VNĐ', net: '67.725.000 VNĐ', mo: 5643750, save: 'Tiêu chuẩn năm đầu', best: false },
        { name: 'Gói 2 năm', dur: '25 tháng (Tặng 01 tháng)', gross: '117.525.000 VNĐ', disc: '-17.628.750 VNĐ', net: '99.896.250 VNĐ', mo: 3995850, save: 'Tiết kiệm 17.628.750 VNĐ (CK 15%)', best: true },
        { name: 'Gói 3 năm', dur: '38 tháng (Tặng 02 tháng)', gross: '167.325.000 VNĐ', disc: '-25.098.750 VNĐ', net: '142.226.250 VNĐ', mo: 3742796, save: 'Tiết kiệm 25.098.750 VNĐ (CK 15%)', best: false }
      ]
    },
    {
      title: 'Phương án 2 · Bộ Văn phòng số Professional (Trọn bộ 05 app — 60 user)',
      anchor: '<span>Quy đổi theo nhân sự (gói 2 năm): <strong>~67.300 VNĐ / nhân sự / tháng</strong> (chưa bằng 2 ly cà phê)</span><span>0% VAT · Trọn bộ 05 app 60u + 03 ngày đào tạo 1-1</span>',
      desc: 'Đủ 60 user cho cả <strong>05 phân hệ</strong>: <strong>AMIS Công việc</strong> + <strong>AMIS Quy trình</strong> + <strong>AMIS WeSign (100 TL)</strong> + <strong>AMIS Văn thư (60u)</strong> + <strong>AMIS Phòng họp (60u)</strong> = <strong>50.400.000 VNĐ/năm</strong> (chỉ chênh 600.000 VNĐ/năm so với PA1). Đào tạo 1-1 Offline (03 ngày, thu 1 lần năm đầu): <strong>17.925.000 VNĐ</strong>.',
      note: '<strong>Vì sao nên chọn Phương án 2?</strong> Toàn bộ 60 nhân sự VP Hà Nội & VP Bắc Ninh đều nhận/tra cứu công văn trên <strong>AMIS Văn thư</strong> (không giới hạn 20 user), đồng thời có sẵn <strong>AMIS Phòng họp</strong> đáp ứng luôn quy trình họp giao ban tuần (B4, B22).',
      tiers: [
        { name: 'Gói 1 năm', dur: '12 tháng', gross: '68.325.000 VNĐ', disc: '0 VNĐ', net: '68.325.000 VNĐ', mo: 5693750, save: 'Tiêu chuẩn năm đầu', best: false },
        { name: 'Gói 2 năm', dur: '25 tháng (Tặng 01 tháng)', gross: '118.725.000 VNĐ', disc: '-17.808.750 VNĐ', net: '100.916.250 VNĐ', mo: 4036650, save: 'Tiết kiệm 17.808.750 VNĐ (CK 15%)', best: true },
        { name: 'Gói 3 năm', dur: '38 tháng (Tặng 02 tháng)', gross: '169.125.000 VNĐ', disc: '-25.368.750 VNĐ', net: '143.756.250 VNĐ', mo: 3783059, save: 'Tiết kiệm 25.368.750 VNĐ (CK 15%)', best: false }
      ]
    }
  ];

  const optBtns = Array.from(document.querySelectorAll('[data-plan]'));
  const planDesc = document.getElementById('planDesc');
  const planAnchor = document.getElementById('planAnchor');
  const tierGrid = document.getElementById('tierGrid');
  const planTableBody = document.getElementById('planTableBody');
  const planNote = document.getElementById('planNote');

  function fmtVnd(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function animateValue(el, to) {
    const from = Math.round(to * 1.18);
    const start = performance.now();
    const dur = 420;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmtVnd(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderPlan(idx) {
    const plan = PLANS[idx] || PLANS[0];
    optBtns.forEach((b, i) => b.classList.toggle('on', i === idx));
    if (planDesc) planDesc.innerHTML = plan.desc;
    if (planAnchor) planAnchor.innerHTML = plan.anchor;
    if (planNote) planNote.innerHTML = plan.note;

    if (tierGrid) {
      tierGrid.innerHTML = plan.tiers.map(t => `
        <article class="tier-card ${t.best ? 'best' : ''}">
          ${t.best ? '<span class="tier-badge">★ Khuyên dùng · Tối ưu nhất</span>' : ''}
          <div class="tier-head">${t.name}</div>
          <div class="tier-sub">${t.dur}</div>
          <div class="tier-mo"><span class="mo-num" data-val="${t.mo}">${fmtVnd(t.mo)}</span> <small>VNĐ/tháng</small></div>
          <div class="tier-save">${t.save}</div>
          <div class="tier-total"><span>Tổng thanh toán (Không VAT)</span><strong>${t.net}</strong></div>
        </article>
      `).join('');
      tierGrid.querySelectorAll('.mo-num').forEach(el => animateValue(el, Number(el.dataset.val)));
    }

    if (planTableBody) {
      planTableBody.innerHTML = plan.tiers.map(t => `
        <tr class="${t.best ? 'hi' : ''}">
          <td><strong>${t.name}${t.best ? ' (Khuyên dùng)' : ''}</strong></td>
          <td>${t.dur}</td>
          <td class="num">${t.gross}</td>
          <td class="num" style="color:${t.disc === '0 VNĐ' ? 'inherit' : 'var(--red)'};font-weight:700">${t.disc}</td>
          <td class="num" style="color:var(--misa-blue)"><strong>${t.net}</strong></td>
          <td class="num"><strong>${fmtVnd(t.mo)} VNĐ</strong></td>
        </tr>
      `).join('');
    }
  }

  optBtns.forEach((b, i) => b.addEventListener('click', () => renderPlan(i)));
  if (optBtns.length) renderPlan(1); // Mặc định mở Phương án 2 Tối ưu nhất
})();
