// Bọc trong IIFE để tránh đụng tên biến cục bộ giữa các file dữ liệu môn
(() => {
  const SUBJ = 'Tiếng Anh 12';
  const Q = window.Q || (window.Q = []);

  // Tầng 1 (Mục lớn): đặt phần Từ vựng trọng tâm lên đầu, sau đó tới Bài tập & Ngữ pháp
  const G_VOCAB = '★ Trọng tâm · Học Từ vựng (Anh ↔ Việt)';
  const G_PRACTICE = 'Bài tập & Ngữ pháp';

  let curG = G_VOCAB;
  let curU = '';

  // Mỗi câu lưu đủ 3 tầng: g (Mục lớn) -> u (Mục con / Unit) -> s (Mục con của mục con / Chế độ luyện)
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG, u: item.u || curU });

  const m = (s, q, o, a, e, img = '', u = curU) => push({ t: 'm', s, q, o, a, e, img, u });
  const t = (s, q, st, e, img = '', u = curU) => push({ t: 't', s, q, st, e, img, u });
  const n = (s, q, a, e, img = '', u = curU) => push({ t: 'n', s, q, a: String(a), e, img, u });
  const s = (s, q, a, e, img = '', u = curU) => push({ t: 's', s, q, a, e, img, u });

  // =========================================================================
  // TẦNG 1 TRỌNG TÂM: TỪ VỰNG
  // Tầng 2: Unit/Bài | Tầng 3: 4 đáp án (Anh->Việt, Việt->Anh) & Tự gõ (Anh->Việt, Việt->Anh)
  // =========================================================================
  curG = G_VOCAB;

  // Cấu trúc: [Tầng 2 (Unit/Bài), Tiếng Anh, Tiếng Việt, Giải thích]
  const VOCAB = [
    // --- UNIT 3: GREEN LIVING ---
    ['Unit 3 · Green living', 'notice', '(n) bảng thông báo, sự chú ý; (v) chú ý, nhận thấy', 'notice: danh từ là bảng thông báo/sự chú ý; động từ là chú ý, nhận thấy.'],
    ['Unit 3 · Green living', 'ecotour', 'chuyến du lịch sinh thái', 'ecotour (n): chuyến du lịch sinh thái gắn với bảo vệ môi trường.'],
    ['Unit 3 · Green living', 'raise awareness', 'nâng cao nhận thức, ý thức', 'raise awareness: nâng cao nhận thức/ý thức của cộng đồng.'],
    ['Unit 3 · Green living', 'carbon footprint', 'lượng khí thải carbon', 'carbon footprint (np): tổng lượng khí thải nhà kính/carbon tạo ra từ hoạt động.'],
    ['Unit 3 · Green living', 'resource', 'tài nguyên, nguồn lực', 'resource (n): tài nguyên thiên nhiên hoặc nguồn lực.'],
    ['Unit 3 · Green living', 'efficiently', 'một cách hiệu quả', 'efficiently (adv): sử dụng nguồn lực tiết kiệm và đạt hiệu quả cao.'],
    ['Unit 3 · Green living', 'decompose', 'phân hủy', 'decompose (v): phân hủy (rác thải, chất hữu cơ...).'],
    ['Unit 3 · Green living', 'reusable bottle', 'chai tái sử dụng', 'reusable bottle (np): chai dùng lại nhiều lần để giảm rác thải.'],

    ['Unit 3 · Green living', 'ask about', 'hỏi về', 'ask about + sth: hỏi thông tin về điều gì.'],
    ['Unit 3 · Green living', 'care about', 'quan tâm đến', 'care about + sb/sth: quan tâm, để tâm tới ai/điều gì.'],
    ['Unit 3 · Green living', 'talk about', 'nói về', 'talk about + sth: nói chuyện, thảo luận về điều gì.'],
    ['Unit 3 · Green living', 'think about', 'nghĩ về', 'think about + sth/V-ing: suy nghĩ, cân nhắc về điều gì.'],
    ['Unit 3 · Green living', 'learn about', 'học về, tìm hiểu về', 'learn about + sth: tìm hiểu, học hỏi về một chủ đề.'],
    ['Unit 3 · Green living', 'ask for', 'xin, hỏi xin', 'ask for + sth: hỏi xin, yêu cầu điều gì.'],
    ['Unit 3 · Green living', 'apply for', 'nộp đơn xin', 'apply for + sth: nộp đơn xin việc, vị trí, học bổng.'],
    ['Unit 3 · Green living', 'apologise for', 'xin lỗi vì', 'apologise for + sth/V-ing: xin lỗi ai vì điều gì.'],
    ['Unit 3 · Green living', 'wait for', 'chờ đợi', 'wait for + sb/sth: chờ đợi ai hoặc điều gì.'],
    ['Unit 3 · Green living', 'prepare for', 'chuẩn bị cho', 'prepare for + sth: chuẩn bị trước cho một sự kiện/kỳ thi.'],
    ['Unit 3 · Green living', 'agree on', 'đồng ý về', 'agree on + sth: thống nhất, đồng ý về một ý kiến/kế hoạch.'],
    ['Unit 3 · Green living', 'base on', 'dựa trên', 'base on / be based on + sth: dựa trên cơ sở nào đó.'],
    ['Unit 3 · Green living', 'depend on', 'phụ thuộc vào', 'depend on + sb/sth: phụ thuộc vào ai/điều gì.'],
    ['Unit 3 · Green living', 'rely on', 'dựa vào, phụ thuộc vào', 'rely on + sb/sth: tin cậy, dựa vào ai/điều gì.'],
    ['Unit 3 · Green living', 'introduce to', 'giới thiệu cho', 'introduce sb/sth to sb: giới thiệu ai/cái gì cho ai.'],
    ['Unit 3 · Green living', 'refer to', 'đề cập đến, tham chiếu', 'refer to + sb/sth: nhắc đến, đề cập tới ai/điều gì.'],
    ['Unit 3 · Green living', 'respond to', 'hồi đáp, phản hồi', 'respond to + sb/sth: trả lời, phản hồi lại ai/điều gì.'],
    ['Unit 3 · Green living', 'listen to', 'lắng nghe', 'listen to + sb/sth: lắng nghe ai/điều gì.'],
    ['Unit 3 · Green living', 'explain to', 'giải thích cho', 'explain sth to sb: giải thích điều gì cho ai.'],
    ['Unit 3 · Green living', 'work out', 'tập thể dục, giải quyết', 'work out: tập thể dục/rèn luyện thể chất (hoặc tìm ra giải pháp).'],
    ['Unit 3 · Green living', 'carry out', 'thực hiện, tiến hành', 'carry out + sth: tiến hành, thực hiện kế hoạch/nhiệm vụ.'],
    ['Unit 3 · Green living', 'turn off', 'tắt', 'turn off + sth: tắt thiết bị, đèn, vòi nước...'],
    ['Unit 3 · Green living', 'turn on', 'bật, mở', 'turn on + sth: bật, mở thiết bị, đèn...'],
    ['Unit 3 · Green living', 'look after', 'chăm sóc', 'look after + sb/sth: chăm sóc, trông nom.'],
    ['Unit 3 · Green living', 'look up', 'tra cứu', 'look up + sth: tra cứu từ vựng, thông tin.'],
    ['Unit 3 · Green living', 'look for', 'tìm kiếm', 'look for + sb/sth: tìm kiếm ai/điều gì.'],

    // --- UNIT 4: URBANISATION ---
    ['Unit 4 · Urbanisation', 'urbanisation', 'sự đô thị hóa', 'urbanisation (n): quá trình mở rộng và phát triển của đô thị.'],
    ['Unit 4 · Urbanisation', 'neighbourhood', 'khu phố, vùng lân cận', 'neighbourhood (n): khu vực dân cư xung quanh nơi bạn sống.'],
    ['Unit 4 · Urbanisation', 'urban', 'thuộc đô thị, thành thị', 'urban (adj): liên quan đến thành phố, đô thị (trái với rural).'],
    ['Unit 4 · Urbanisation', 'convenience store', 'cửa hàng tiện lợi', 'convenience store (np): cửa hàng nhỏ mở cửa thuận tiện, bán đồ thiết yếu.'],
    ['Unit 4 · Urbanisation', 'local residents', 'cư dân địa phương', 'local residents (np): những người sinh sống tại địa phương đó.'],
    ['Unit 4 · Urbanisation', 'rush hour', 'giờ cao điểm', 'rush hour (np): khung giờ đông người và phương tiện di chuyển nhất trong ngày.'],
    ['Unit 4 · Urbanisation', 'exhibition', 'cuộc triển lãm, buổi trưng bày', 'exhibition (n): sự kiện trưng bày tranh ảnh, hiện vật, tác phẩm...'],
    ['Unit 4 · Urbanisation', 'bring back', 'mang lại, gợi lại, khôi phục', 'bring back (vp): mang trở lại, gợi lại ký ức hoặc khôi phục điều gì.'],
    ['Unit 4 · Urbanisation', 'date back', 'có từ xưa, bắt nguồn từ', 'date back (vp): tồn tại từ một thời điểm trong quá khứ (thường kèm "to").'],
    ['Unit 4 · Urbanisation', 'focus on', 'tập trung vào', 'focus on (vp): dồn sự chú ý hoặc nguồn lực vào điều gì.'],
    ['Unit 4 · Urbanisation', 'get around', 'đi lại, di chuyển', 'get around (vp): đi lại quanh khu vực hoặc di chuyển từ nơi này sang nơi khác.'],
    ['Unit 4 · Urbanisation', 'architecture', 'kiến trúc', 'architecture (n): nghệ thuật và kỹ thuật thiết kế, xây dựng công trình.'],
    ['Unit 4 · Urbanisation', 'modernize', 'hiện đại hóa', 'modernize / modernise (v): làm cho trở nên hiện đại, cập nhật hơn.'],
    ['Unit 4 · Urbanisation', 'infrastructure', 'cơ sở hạ tầng', 'infrastructure (n): hệ thống đường sá, cầu cống, điện, nước, viễn thông...'],
    ['Unit 4 · Urbanisation', 'craft', 'nghề thủ công, đồ thủ công mỹ nghệ', 'craft (n): sản phẩm hoặc kỹ năng làm bằng tay khéo léo.']
  ];

  // Lấy 1 đáp án đúng ở vị trí 0 + 3 đáp án nhiễu ngẫu nhiên khác đáp án đúng
  const build4Options = (correct, allItems) => {
    const distractors = allItems.filter(x => x !== correct);
    for (let i = distractors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
    }
    return [correct, ...distractors.slice(0, 3)];
  };

  // Tách nghĩa tiếng Việt thành các biến thể hợp lệ khi tự gõ
  const viVariants = vi => {
    const clean = vi.replace(/\([^)]*\)/g, '').trim();
    const parts = clean.split(/[,;/]/).map(x => x.trim()).filter(Boolean);
    return [...new Set([vi, clean, ...parts])];
  };

  const allEn = VOCAB.map(v => v[1]);
  const allVi = VOCAB.map(v => v[2]);

  // Tầng 3.1: 4 đáp án · Anh -> Việt
  VOCAB.forEach(([unitName, en, vi, exp]) => {
    m(
      '4 đáp án · Anh → Việt',
      'Chọn nghĩa tiếng Việt đúng của:\n“' + en + '”',
      build4Options(vi, allVi),
      0,
      exp || (en + ' = ' + vi),
      '',
      unitName
    );
  });

  // Tầng 3.2: 4 đáp án · Việt -> Anh
  VOCAB.forEach(([unitName, en, vi, exp]) => {
    m(
      '4 đáp án · Việt → Anh',
      'Chọn đáp án tiếng Anh tương ứng với nghĩa:\n“' + vi + '”',
      build4Options(en, allEn),
      0,
      exp || (vi + ' = ' + en),
      '',
      unitName
    );
  });

  // Tầng 3.3: Tự gõ · Anh -> Việt
  VOCAB.forEach(([unitName, en, vi, exp]) => {
    s(
      'Tự gõ · Anh → Việt',
      'Nhập nghĩa tiếng Việt của:\n“' + en + '”',
      viVariants(vi),
      exp || (en + ' = ' + vi),
      '',
      unitName
    );
  });

  // Tầng 3.4: Tự gõ · Việt -> Anh
  VOCAB.forEach(([unitName, en, vi, exp]) => {
    s(
      'Tự gõ · Việt → Anh',
      'Nhập từ/cụm từ tiếng Anh tương ứng với nghĩa:\n“' + vi + '”',
      en,
      exp || (vi + ' = ' + en),
      '',
      unitName
    );
  });

  // =========================================================================
  // TẦNG 1: BÀI TẬP & NGỮ PHÁP
  // =========================================================================
  curG = G_PRACTICE;
  curU = 'Unit 1 · Life stories we admire';

  m(
    'Ngữ pháp · Thì quá khứ',
    'While I ______ TV last night, the phone rang.',
    ['was watching', 'watched', 'am watching', 'have watched'],
    0,
    'Hành động đang diễn ra trong quá khứ (was watching) thì hành động khác xen vào (rang).'
  );
})();
