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
    // bÀI 3 GREEN LIVING
        ['notice', '(n) bảng thông báo, sự chú ý; (v) chú ý, nhận thấy', 'notice: danh từ là bảng thông báo/sự chú ý; động từ là chú ý, nhận thấy.'],
    ['ecotour', 'chuyến du lịch sinh thái', 'ecotour (n): chuyến du lịch sinh thái gắn với bảo vệ môi trường.'],
    ['raise awareness', 'nâng cao nhận thức, ý thức', 'raise awareness: nâng cao nhận thức/ý thức của cộng đồng.'],
    ['carbon footprint', 'lượng khí thải carbon', 'carbon footprint (np): tổng lượng khí thải nhà kính/carbon tạo ra từ hoạt động.'],
    ['resource', 'tài nguyên, nguồn lực', 'resource (n): tài nguyên thiên nhiên hoặc nguồn lực.'],
    ['efficiently', 'một cách hiệu quả', 'efficiently (adv): sử dụng nguồn lực tiết kiệm và đạt hiệu quả cao.'],
    ['decompose', 'phân hủy', 'decompose (v): phân hủy (rác thải, chất hữu cơ...).'],
    ['reusable bottle', 'chai tái sử dụng', 'reusable bottle (np): chai dùng lại nhiều lần để giảm rác thải.'],

    ['ask about', 'hỏi về', 'ask about + sth: hỏi thông tin về điều gì.'],
    ['care about', 'quan tâm đến', 'care about + sb/sth: quan tâm, để tâm tới ai/điều gì.'],
    ['talk about', 'nói về', 'talk about + sth: nói chuyện, thảo luận về điều gì.'],
    ['think about', 'nghĩ về', 'think about + sth/V-ing: suy nghĩ, cân nhắc về điều gì.'],
    ['learn about', 'học về, tìm hiểu về', 'learn about + sth: tìm hiểu, học hỏi về một chủ đề.'],
    ['ask for', 'xin, hỏi xin', 'ask for + sth: hỏi xin, yêu cầu điều gì.'],
    ['apply for', 'nộp đơn xin', 'apply for + sth: nộp đơn xin việc, vị trí, học bổng.'],
    ['apologise for', 'xin lỗi vì', 'apologise for + sth/V-ing: xin lỗi ai vì điều gì.'],
    ['wait for', 'chờ đợi', 'wait for + sb/sth: chờ đợi ai hoặc điều gì.'],
    ['prepare for', 'chuẩn bị cho', 'prepare for + sth: chuẩn bị trước cho một sự kiện/kỳ thi.'],
    ['agree on', 'đồng ý về', 'agree on + sth: thống nhất, đồng ý về một ý kiến/kế hoạch.'],
    ['base on', 'dựa trên', 'base on / be based on + sth: dựa trên cơ sở nào đó.'],
    ['depend on', 'phụ thuộc vào', 'depend on + sb/sth: phụ thuộc vào ai/điều gì.'],
    ['rely on', 'dựa vào, phụ thuộc vào', 'rely on + sb/sth: tin cậy, dựa vào ai/điều gì.'],
    ['introduce to', 'giới thiệu cho', 'introduce sb/sth to sb: giới thiệu ai/cái gì cho ai.'],
    ['refer to', 'đề cập đến, tham chiếu', 'refer to + sb/sth: nhắc đến, đề cập tới ai/điều gì.'],
    ['respond to', 'hồi đáp, phản hồi', 'respond to + sb/sth: trả lời, phản hồi lại ai/điều gì.'],
    ['listen to', 'lắng nghe', 'listen to + sb/sth: lắng nghe ai/điều gì.'],
    ['explain to', 'giải thích cho', 'explain sth to sb: giải thích điều gì cho ai.'],
    ['work out', 'tập thể dục, giải quyết', 'work out: tập thể dục/rèn luyện thể chất (hoặc tìm ra giải pháp).'],
    ['carry out', 'thực hiện, tiến hành', 'carry out + sth: tiến hành, thực hiện kế hoạch/nhiệm vụ.'],
    ['turn off', 'tắt', 'turn off + sth: tắt thiết bị, đèn, vòi nước...'],
    ['turn on', 'bật, mở', 'turn on + sth: bật, mở thiết bị, đèn...'],
    ['look after', 'chăm sóc', 'look after + sb/sth: chăm sóc, trông nom.'],
    ['look up', 'tra cứu', 'look up + sth: tra cứu từ vựng, thông tin.'],
    ['look for', 'tìm kiếm', 'look for + sb/sth: tìm kiếm ai/điều gì.'],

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
