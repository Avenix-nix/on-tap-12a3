// [TAG: SGK-SU-12] Tổng hợp câu hỏi, đáp án đúng và giải thích Lịch sử 12
(() => {
  const SUBJ = 'Sử 12';
  const SGK = window.SGK || (window.SGK = []);
  const Q = window.Q || [];
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Kiến thức cốt lõi theo bài (khung trọng tâm Lịch sử 12 — bổ sung/chỉnh theo tên item.u thực tế)
  const SU12_CORE = {
    'Bài 1': {
      summary: 'Liên Hợp Quốc ra đời (1945) nhằm duy trì hòa bình, an ninh quốc tế và thúc đẩy hợp tác.',
      keyPoints: [
        'Hiến chương LHQ thông qua tại Xan Phran-xi-xcô (1945), 3 mục tiêu và nguyên tắc hoạt động.',
        'Cơ quan chính: Đại hội đồng, Hội đồng Bảo an (5 ủy viên thường trực có quyền phủ quyết), Ban Thư ký.',
        'Vai trò với Việt Nam: hỗ trợ phát triển, y tế, giáo dục, gìn giữ hòa bình.'
      ],
      traps: ['Nhầm mốc thành lập với ngày Hiến chương có hiệu lực', 'Nhầm quyền phủ quyết thuộc Đại hội đồng']
    },
    'Bài 2': {
      summary: 'Trật tự thế giới hai cực I-an-ta hình thành sau Thế chiến II và sụp đổ (1991).',
      keyPoints: [
        'Hội nghị I-an-ta (2/1945) phân chia phạm vi ảnh hưởng giữa Mỹ và Liên Xô.',
        'Chiến tranh lạnh: đối đầu về quân sự, kinh tế, ý thức hệ nhưng tránh xung đột trực tiếp.',
        'Xu thế đa cực nổi lên sau khi Liên Xô tan rã (12/1991).'
      ],
      traps: ['Nhầm Chiến tranh lạnh là chiến tranh nóng toàn cầu', 'Nhầm thời điểm kết thúc trật tự hai cực']
    },
    'Bài 3': {
      summary: 'Cách mạng tháng Tám 1945: thời cơ ngàn năm có một, giành chính quyền nhanh và ít đổ máu.',
      keyPoints: [
        'Tiền đề: Mặt trận Việt Minh, Cao trào kháng Nhật cứu nước, Chỉ thị Nhật - Pháp bắn nhau.',
        'Diễn biến chính: khởi nghĩa từng phần -> Tổng khởi nghĩa (8/1945), thắng lợi đầu tiên ở Hà Nội/Hải Dương/Bắc Giang/Hà Tĩnh.',
        'Ý nghĩa: phá ách thống trị thực dân - phong kiến, lập nước VNDCCH.'
      ],
      traps: ['Nhầm địa phương giành chính quyền sớm nhất', 'Nhầm tính chất là cách mạng tư sản']
    },
    'Bài 4': {
      summary: 'Kháng chiến chống thực dân Pháp (1945–1954): từ thế bị bao vây đến thắng lợi Điện Biên Phủ.',
      keyPoints: [
        'Việt Bắc thu - đông 1947: phá tan kế hoạch đánh nhanh thắng nhanh.',
        'Biên giới thu - đông 1950: khai thông biên giới, giành thế chủ động chiến lược.',
        'Điện Biên Phủ (1954) & Hiệp định Giơ-ne-vơ: kết thúc chiến tranh xâm lược của Pháp.'
      ],
      traps: ['Nhầm chiến dịch mở đầu thế chủ động', 'Nhầm mốc ký Hiệp định Giơ-ne-vơ']
    },
    'Bài 5': {
      summary: 'Kháng chiến chống Mỹ, cứu nước (1954–1975): kết hợp đấu tranh chính trị, quân sự và ngoại giao.',
      keyPoints: [
        'Đồng Khởi (1959–1960): chuyển sang thế tiến công, Mặt trận Dân tộc giải phóng miền Nam ra đời.',
        'Các chiến lược chiến tranh của Mỹ: Chiến tranh đặc biệt, Cục bộ, Việt Nam hóa chiến tranh.',
        'Mậu Thân 1968, Điện Biên Phủ trên không 1972, Hiệp định Pa-ri 1973, Đại thắng mùa Xuân 1975.'
      ],
      traps: ['Nhầm mốc kết thúc từng chiến lược chiến tranh', 'Nhầm vai trò của Hiệp định Pa-ri với việc rút quân Mỹ']
    },
    'Bài 6': {
      summary: 'Đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 đến nay: giữ vững chủ quyền và hội nhập.',
      keyPoints: [
        'Bảo vệ biên giới Tây Nam và biên giới phía Bắc (1975–1979).',
        'Đấu tranh bảo vệ chủ quyền biển, đảo (Hoàng Sa, Trường Sa) gắn với luật pháp quốc tế.',
        'Bài học: kết hợp sức mạnh dân tộc với sức mạnh thời đại, giữ vững độc lập tự chủ.'
      ],
      traps: ['Nhầm mốc thời gian các cuộc chiến tranh biên giới']
    },
    'Bài 7': {
      summary: 'Công cuộc Đổi mới từ năm 1986: chuyển từ kinh tế tập trung bao cấp sang thị trường định hướng XHCN.',
      keyPoints: [
        'Đại hội VI (12/1986) khởi xướng Đổi mới, trọng tâm ban đầu là đổi mới kinh tế.',
        'Ba chương trình kinh tế lớn: lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu.',
        'Thành tựu: thoát khủng hoảng, hội nhập quốc tế sâu rộng, nâng cao vị thế.'
      ],
      traps: ['Nhầm Đổi mới bắt đầu từ Đại hội V', 'Nhầm trọng tâm ban đầu là đổi mới thể chế chính trị']
    },
    'Bài 8': {
      summary: 'Lịch sử đối ngoại Việt Nam thời cận - hiện đại: thích ứng linh hoạt để giữ nước và phát triển.',
      keyPoints: [
        'Giai đoạn 1945–1975: tranh thủ sự ủng hộ quốc tế, kết hợp đánh và đàm.',
        'Giai đoạn 1975–1985: mở rộng quan hệ trong khối XHCN, vượt qua bao vây cấm vận.',
        'Từ 1986 đến nay: đa phương hóa, đa dạng hóa, chủ động hội nhập quốc tế.'
      ],
      traps: ['Nhầm mốc Việt Nam gia nhập ASEAN hoặc WTO']
    },
    'Bài 9': {
      summary: 'Hồ Chí Minh trong lịch sử Việt Nam: tư tưởng, đạo đức và nghệ thuật lãnh đạo cách mạng.',
      keyPoints: [
        'Hành trình tìm đường cứu nước gắn chủ nghĩa yêu nước với chủ nghĩa Mác - Lênin.',
        'Vai trò quyết định trong chuẩn bị tư tưởng, tổ chức và thành lập Đảng (1930).',
        'Di sản: độc lập dân tộc gắn liền với chủ nghĩa xã hội, đại đoàn kết toàn dân.'
      ],
      traps: ['Nhầm mốc sự kiện gắn với các văn kiện hoặc tổ chức do Người sáng lập']
    }
  };

  const normalizeText = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

  const TOPIC_HINTS = [
    { key: 'Bài 1', terms: ['lien hop quoc', 'un', 'hien chuong'] },
    { key: 'Bài 2', terms: ['trat tu', 'hai cuc', 'ian ta', 'chien tranh lanh', 'da cuc'] },
    { key: 'Bài 3', terms: ['cach mang thang tam', 'thang 8', 'viet minh', 'tong khoi nghia'] },
    { key: 'Bài 4', terms: ['khang chien chong phap', 'dien bien phu', 'gio ne vo', 'viet bac', 'bien gioi'] },
    { key: 'Bài 5', terms: ['khang chien chong my', 'dong khoi', 'pa ri', 'mua xuan 1975', 'viet nam hoa'] },
    { key: 'Bài 6', terms: ['bao ve to quoc', 'bien gioi tay nam', 'bien dao', 'hoang sa', 'truong sa'] },
    { key: 'Bài 7', terms: ['doi moi', 'dai hoi vi', 'bao cap', 'thi truong'] },
    { key: 'Bài 8', terms: ['doi ngoai', 'hoi nhap', 'asean', 'wto'] },
    { key: 'Bài 9', terms: ['ho chi minh', 'ai quoc', 'tu tuong'] }
  ];

  const resolveCore = (unit) => {
    if (SU12_CORE[unit]) return SU12_CORE[unit];

    const normUnit = normalizeText(unit);
    const numMatch = normUnit.match(/\b(?:bai|chu de|chuyen de|unit)\s*(\d+)\b/);
    if (numMatch) {
      const candidate = `Bài ${numMatch[1]}`;
      if (SU12_CORE[candidate]) return SU12_CORE[candidate];
    }

    let bestKey = null;
    let bestScore = 0;
    for (const hint of TOPIC_HINTS) {
      const score = hint.terms.reduce((acc, term) => acc + (normUnit.includes(term) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        bestKey = hint.key;
      }
    }
    return bestKey && bestScore > 0 ? SU12_CORE[bestKey] : {};
  };

  const buildAutoCore = (items) => {
    const notes = [];
    for (const item of items) {
      if (item && typeof item.e === 'string' && item.e.trim()) {
        notes.push(item.e.trim());
      }
    }
    return [...new Set(notes)];
  };

  // Xóa bản cũ của môn này nếu nạp lại module
  for (let i = SGK.length - 1; i >= 0; i--) {
    if (SGK[i] && SGK[i].sub === SUBJ) SGK.splice(i, 1);
  }

  const byUnit = new Map();
  for (const item of Q) {
    if (!item || item.sub !== SUBJ) continue;
    const unit = item.u || 'Nội dung ôn tập';
    if (!byUnit.has(unit)) byUnit.set(unit, []);
    byUnit.get(unit).push(item);
  }

  for (const [unit, items] of byUnit.entries()) {
    const grammar = items.map((item, idx) => {
      const hasOpts = Array.isArray(item.o);
      const validIdx = hasOpts && Number.isInteger(item.a) && item.a >= 0 && item.a < item.o.length;
      const letter = validIdx ? (LETTERS[item.a] ?? String(item.a)) : '';
      const ansText = validIdx ? item.o[item.a] : '(Thiếu/sai chỉ số đáp án)';
      const formattedAns = letter ? `${letter}. ${ansText}` : ansText;
      const explain = item.e ? `\nGiải thích: ${item.e}` : '';
      const img = typeof item.img === 'string' && item.img.trim() ? item.img.trim() : '';

      return {
        isCore: false,
        name: `${idx + 1}. ${item.q}`,
        rule: `Đáp án: ${formattedAns}${explain}`,
        example: item.e || '',
        img
      };
    });

    const manualCore = resolveCore(unit);
    const autoKeyPoints = buildAutoCore(items);
    const corePoints = manualCore.keyPoints?.length ? manualCore.keyPoints : autoKeyPoints;

    const coreBlocks = [];
    const romanLines = [];
    if (manualCore.summary) {
      romanLines.push(`Tóm tắt cốt lõi: ${manualCore.summary}`);
    }
    if (corePoints.length) {
      romanLines.push(
        `Ý trọng tâm cần nhớ:\n${corePoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}`
      );
    }
    if (manualCore.traps?.length) {
      romanLines.push(`Bẫy hay gặp:\n${manualCore.traps.map((t) => `- ${t}`).join('\n')}`);
    }
    if (romanLines.length) {
      coreBlocks.push({
        isCore: true,
        name: '1. KIẾN THỨC CỐT LÕI TRỌNG TÂM',
        rule: romanLines.join('\n\n'),
        example: '',
        img: ''
      });
    }

    // Giữ nguyên tên từng câu hỏi; gắn cờ isCore để phần đếm câu hỏi không cộng dồn mục I
    const qaBlocks = grammar.map((entry) => ({ ...entry, isCore: false }));

    SGK.push({
      sub: SUBJ,
      u: unit,
      title: `${unit} — Hỏi & Đáp (${items.length} câu)`,
      overview: `Danh sách câu hỏi, đáp án đúng và giải thích lý do chọn của ${unit}.`,
      questionCount: items.length,
      qaSectionTitle: `II. Câu hỏi & Đáp án (${items.length})`,
      grammar: [...coreBlocks, ...qaBlocks],
      core: {
        summary: manualCore.summary || '',
        keyPoints: corePoints,
        traps: manualCore.traps || []
      }
    });
  }
})();
