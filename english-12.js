// Bọc trong IIFE để tránh đụng tên biến cục bộ giữa các file dữ liệu môn
(() => {
  const SUBJ = 'Tiếng Anh 12';
  const Q = window.Q || (window.Q = []);

  // Hai mục lớn tách biệt trên trang chọn của môn Tiếng Anh
  const G_PRACTICE = 'Phần 1 · Bài tập & Ngữ pháp';
  const G_VOCAB = 'Phần 2 · Học Từ vựng (Anh ↔ Việt)';

  let curG = G_PRACTICE;
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG });

  // Hàm rút gọn tạo câu hỏi theo từng dạng:
  // m = trắc nghiệm 4 lựa chọn | t = đúng/sai | n = nhập số | s = tự gõ chữ/nghĩa
  const m = (s, q, o, a, e, img = '') => push({ t: 'm', s, q, o, a, e, img });
  const t = (s, q, st, e, img = '') => push({ t: 't', s, q, st, e, img });
  const n = (s, q, a, e, img = '') => push({ t: 'n', s, q, a: String(a), e, img });
  const s = (s, q, a, e, img = '') => push({ t: 's', s, q, a, e, img });

  // =========================================================================
  // PHẦN 1: BÀI TẬP / NGỮ PHÁP
  // Mỗi hằng số U1, U2, U3... sẽ tự thành một mục con riêng trong Phần 1
  // =========================================================================
  curG = G_PRACTICE;
  const U1 = 'Unit 1 · Life stories we admire';
  const U2 = 'Unit 2 · A multicultural world';
  const U3 = 'Unit 3 · Green living';

  m(
    U1,
    'While I ______ TV last night, the phone rang.',
    ['was watching', 'watched', 'am watching', 'have watched'],
    0,
    'Hành động đang diễn ra trong quá khứ (was watching) thì hành động khác xen vào (rang).'
  );

  // =========================================================================
  // PHẦN 2: TỪ VỰNG
  // Tự tách mục con theo Bài + Loại ('w' / 'p') + Chế độ (4 đáp án / Tự gõ 2 chiều)
  // =========================================================================
  curG = G_VOCAB;

  // Cấu trúc mỗi dòng: [Bài/Unit, Loại ('w' = Từ vựng | 'p' = Cụm động từ), Tiếng Anh, Tiếng Việt, Giải thích]
  const VOCAB = [
    // --- BÀI 3: GREEN LIVING ---
    ['Unit 3 · Green living', 'w', 'notice', '(n) bảng thông báo, sự chú ý; (v) chú ý, nhận thấy', 'notice: danh từ là bảng thông báo/sự chú ý; động từ là chú ý, nhận thấy.'],
    ['Unit 3 · Green living', 'w', 'ecotour', 'chuyến du lịch sinh thái', 'ecotour (n): chuyến du lịch sinh thái gắn với bảo vệ môi trường.'],
    ['Unit 3 · Green living', 'w', 'raise awareness', 'nâng cao nhận thức, ý thức', 'raise awareness: nâng cao nhận thức/ý thức của cộng đồng.'],
    ['Unit 3 · Green living', 'w', 'carbon footprint', 'lượng khí thải carbon', 'carbon footprint (np): tổng lượng khí thải nhà kính/carbon tạo ra từ hoạt động.'],
    ['Unit 3 · Green living', 'w', 'resource', 'tài nguyên, nguồn lực', 'resource (n): tài nguyên thiên nhiên hoặc nguồn lực.'],
    ['Unit 3 · Green living', 'w', 'efficiently', 'một cách hiệu quả', 'efficiently (adv): sử dụng nguồn lực tiết kiệm và đạt hiệu quả cao.'],
    ['Unit 3 · Green living', 'w', 'decompose', 'phân hủy', 'decompose (v): phân hủy (rác thải, chất hữu cơ...).'],
    ['Unit 3 · Green living', 'w', 'reusable bottle', 'chai tái sử dụng', 'reusable bottle (np): chai dùng lại nhiều lần để giảm rác thải.'],

    ['Unit 3 · Green living', 'p', 'ask about', 'hỏi về', 'ask about + sth: hỏi thông tin về điều gì.'],
    ['Unit 3 · Green living', 'p', 'care about', 'quan tâm đến', 'care about + sb/sth: quan tâm, để tâm tới ai/điều gì.'],
    ['Unit 3 · Green living', 'p', 'talk about', 'nói về', 'talk about + sth: nói chuyện, thảo luận về điều gì.'],
    ['Unit 3 · Green living', 'p', 'think about', 'nghĩ về', 'think about + sth/V-ing: suy nghĩ, cân nhắc về điều gì.'],
    ['Unit 3 · Green living', 'p', 'learn about', 'học về, tìm hiểu về', 'learn about + sth: tìm hiểu, học hỏi về một chủ đề.'],
    ['Unit 3 · Green living', 'p', 'ask for', 'xin, hỏi xin', 'ask for + sth: hỏi xin, yêu cầu điều gì.'],
    ['Unit 3 · Green living', 'p', 'apply for', 'nộp đơn xin', 'apply for + sth: nộp đơn xin việc, vị trí, học bổng.'],
    ['Unit 3 · Green living', 'p', 'apologise for', 'xin lỗi vì', 'apologise for + sth/V-ing: xin lỗi ai vì điều gì.'],
    ['Unit 3 · Green living', 'p', 'wait for', 'chờ đợi', 'wait for + sb/sth: chờ đợi ai hoặc điều gì.'],
    ['Unit 3 · Green living', 'p', 'prepare for', 'chuẩn bị cho', 'prepare for + sth: chuẩn bị trước cho một sự kiện/kỳ thi.'],
    ['Unit 3 · Green living', 'p', 'agree on', 'đồng ý về', 'agree on + sth: thống nhất, đồng ý về một ý kiến/kế hoạch.'],
    ['Unit 3 · Green living', 'p', 'base on', 'dựa trên', 'base on / be based on + sth: dựa trên cơ sở nào đó.'],
    ['Unit 3 · Green living', 'p', 'depend on', 'phụ thuộc vào', 'depend on + sb/sth: phụ thuộc vào ai/điều gì.'],
    ['Unit 3 · Green living', 'p', 'rely on', 'dựa vào, phụ thuộc vào', 'rely on + sb/sth: tin cậy, dựa vào ai/điều gì.'],
    ['Unit 3 · Green living', 'p', 'introduce to', 'giới thiệu cho', 'introduce sb/sth to sb: giới thiệu ai/cái gì cho ai.'],
    ['Unit 3 · Green living', 'p', 'refer to', 'đề cập đến, tham chiếu', 'refer to + sb/sth: nhắc đến, đề cập tới ai/điều gì.'],
    ['Unit 3 · Green living', 'p', 'respond to', 'hồi đáp, phản hồi', 'respond to + sb/sth: trả lời, phản hồi lại ai/điều gì.'],
    ['Unit 3 · Green living', 'p', 'listen to', 'lắng nghe', 'listen to + sb/sth: lắng nghe ai/điều gì.'],
    ['Unit 3 · Green living', 'p', 'explain to', 'giải thích cho', 'explain sth to sb: giải thích điều gì cho ai.'],
    ['Unit 3 · Green living', 'p', 'work out', 'tập thể dục, giải quyết', 'work out: tập thể dục/rèn luyện thể chất (hoặc tìm ra giải pháp).'],
    ['Unit 3 · Green living', 'p', 'carry out', 'thực hiện, tiến hành', 'carry out + sth: tiến hành, thực hiện kế hoạch/nhiệm vụ.'],
    ['Unit 3 · Green living', 'p', 'turn off', 'tắt', 'turn off + sth: tắt thiết bị, đèn, vòi nước...'],
    ['Unit 3 · Green living', 'p', 'turn on', 'bật, mở', 'turn on + sth: bật, mở thiết bị, đèn...'],
    ['Unit 3 · Green living', 'p', 'look after', 'chăm sóc', 'look after + sb/sth: chăm sóc, trông nom.'],
    ['Unit 3 · Green living', 'p', 'look up', 'tra cứu', 'look up + sth: tra cứu từ vựng, thông tin.'],
    ['Unit 3 · Green living', 'p', 'look for', 'tìm kiếm', 'look for + sb/sth: tìm kiếm ai/điều gì.']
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

  // Tách nghĩa tiếng Việt thành các biến thể hợp lệ (bỏ ngoặc từ loại, tách dấu phẩy/chấm phẩy)
  const viVariants = vi => {
    const clean = vi.replace(/\([^)]*\)/g, '').trim();
    const parts = clean.split(/[,;/]/).map(x => x.trim()).filter(Boolean);
    return [...new Set([vi, clean, ...parts])];
  };

  const allEn = VOCAB.map(v => v[2]);
  const allVi = VOCAB.map(v => v[3]);
  const kindLabel = k => k === 'p' ? 'Cụm động từ' : 'Từ vựng';

  // 1) Trắc nghiệm 4 đáp án: Anh -> Việt
  VOCAB.forEach(([lesson, kind, en, vi, exp]) => {
    m(
      lesson + ' · ' + kindLabel(kind) + ' · Anh → Việt',
      'Chọn nghĩa tiếng Việt đúng của:\n“' + en + '”',
      build4Options(vi, allVi),
      0,
      exp || (en + ' = ' + vi)
    );
  });

  // 2) Trắc nghiệm 4 đáp án: Việt -> Anh
  VOCAB.forEach(([lesson, kind, en, vi, exp]) => {
    m(
      lesson + ' · ' + kindLabel(kind) + ' · Việt → Anh',
      'Chọn đáp án tiếng Anh tương ứng với nghĩa:\n“' + vi + '”',
      build4Options(en, allEn),
      0,
      exp || (vi + ' = ' + en)
    );
  });

  // 3) Tự gõ đáp án: Tiếng Anh -> Gõ nghĩa Tiếng Việt
  VOCAB.forEach(([lesson, kind, en, vi, exp]) => {
    s(
      lesson + ' · ' + kindLabel(kind) + ' · Tự gõ (Anh → Việt)',
      'Nhập nghĩa tiếng Việt của:\n“' + en + '”',
      viVariants(vi),
      exp || (en + ' = ' + vi)
    );
  });

  // 4) Tự gõ đáp án: Tiếng Việt -> Gõ từ Tiếng Anh
  VOCAB.forEach(([lesson, kind, en, vi, exp]) => {
    s(
      lesson + ' · ' + kindLabel(kind) + ' · Tự gõ (Việt → Anh)',
      'Nhập từ/cụm từ tiếng Anh tương ứng với nghĩa:\n“' + vi + '”',
      en,
      exp || (vi + ' = ' + en)
    );
  });
})();
