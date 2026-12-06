(() => {
  const SUBJ = 'Tiếng Anh 12';
  const Q = window.Q || (window.Q = []);

  // Hai mục lớn tách biệt hoàn toàn trong môn Tiếng Anh
  const G_PRACTICE = 'Phần 1 · Bài tập & Ngữ pháp';
  const G_VOCAB = 'Phần 2 · Học Từ vựng (Anh ↔ Việt)';

  let curG = G_PRACTICE;
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG });

  const m = (s, q, o, a, e, img = '') => push({ t: 'm', s, q, o, a, e, img });
  const t = (s, q, st, e, img = '') => push({ t: 't', s, q, st, e, img });
  const n = (s, q, a, e, img = '') => push({ t: 'n', s, q, a: String(a), e, img });

  // =========================================================================
  // PHẦN 1: BÀI TẬP / NGỮ PHÁP (Thêm các bài Unit 1, Unit 2... vào đây)
  // =========================================================================
  curG = G_PRACTICE;
  const U1 = 'Unit 1 · Life stories we admire';
  m(
    U1,
    'While I ______ TV last night, the phone rang.',
    ['was watching', 'watched', 'am watching', 'have watched'],
    0,
    'Hành động đang diễn ra trong quá khứ (was watching) thì hành động khác xen vào (rang).'
  );

  // =========================================================================
  // PHẦN 2: TỪ VỰNG (Tự động tạo 2 mục riêng: Anh -> Việt và Việt -> Anh, mỗi câu 4 đáp án)
  // =========================================================================
  curG = G_VOCAB;

  // Khai báo cặp từ: [Từ tiếng Anh, Nghĩa tiếng Việt, Giải thích/Ví dụ]
  // Lưu ý: Cần ít nhất 4 từ để hệ thống lấy đủ 4 đáp án khác nhau cho mỗi câu
  const VOCAB = [
    ['admire', 'ngưỡng mộ, khâm phục', 'admire (v): ngưỡng mộ ai đó vì tài năng hoặc phẩm chất tốt đẹp.'],
    ['achievement', 'thành tựu, thành tích', 'achievement (n): kết quả đạt được sau quá trình nỗ lực.'],
    ['dedicate', 'cống hiến, tận tụy', 'dedicate (v): dành toàn bộ thời gian, công sức cho một mục tiêu.'],
    ['inspire', 'truyền cảm hứng', 'inspire (v): tạo động lực, khơi gợi ý tưởng cho người khác.'],
    ['perseverance', 'sự kiên trì, bền bỉ', 'perseverance (n): tiếp tục cố gắng dù gặp khó khăn.'],
    ['generous', 'hào phóng, rộng lượng', 'generous (adj): sẵn sàng chia sẻ, giúp đỡ người khác.']
  ];

  // Hàm chọn ngẫu nhiên 3 đáp án nhiễu khác đáp án đúng và ghép thành 4 lựa chọn
  const build4Options = (correct, allItems) => {
    const distractors = allItems.filter(x => x !== correct);
    for (let i = distractors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
    }
    return [correct, ...distractors.slice(0, 3)]; // Đáp án đúng ở vị trí 0 (sẽ được xáo trộn tiếp khi start())
  };

  const allEn = VOCAB.map(v => v[0]);
  const allVi = VOCAB.map(v => v[1]);

  // 1) Mục riêng: Hỏi Tiếng Anh -> Chọn đáp án Tiếng Việt (4 đáp án)
  const S_EN_VI = 'Từ vựng · Tiếng Anh → Tiếng Việt';
  VOCAB.forEach(([en, vi, exp]) => {
    m(
      S_EN_VI,
      'Chọn nghĩa tiếng Việt đúng của từ:\n“' + en + '”',
      build4Options(vi, allVi),
      0,
      exp || (en + ' = ' + vi)
    );
  });

  // 2) Mục riêng: Hỏi Tiếng Việt -> Chọn đáp án Tiếng Anh (4 đáp án)
  const S_VI_EN = 'Từ vựng · Tiếng Việt → Tiếng Anh';
  VOCAB.forEach(([en, vi, exp]) => {
    m(
      S_VI_EN,
      'Chọn từ tiếng Anh tương ứng với nghĩa:\n“' + vi + '”',
      build4Options(en, allEn),
      0,
      exp || (vi + ' = ' + en)
    );
  });
})();
