// [TAG: TOAN-12-DATA] Dữ liệu câu hỏi ôn tập môn Toán 12 (đủ 3 tầng g -> u -> s và 4 dạng m/t/n/s)
(() => {
  const SUBJ = 'Toán 12';
  const Q = window.Q || (window.Q = []);

  // Tầng 1 (Mục lớn): đặt phần trọng tâm lên đầu
  const G_CORE = '★ Trọng tâm · Hàm số & Hình học Oxyz';
  const G_PRACTICE = 'Luyện tập & Dạng tự gõ / Đúng-Sai';

  let curG = G_CORE;
  let curU = '';

  // Mỗi câu lưu đủ 3 tầng: g (Mục lớn) -> u (Mục con) -> s (Mục con của mục con)
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG, u: item.u || curU });

  // Hàm rút gọn tạo câu hỏi theo từng dạng:
  // m = trắc nghiệm 4 lựa chọn | t = đúng/sai | n = nhập số | s = tự gõ
  const m = (s, q, o, a, e, img = '', u = curU) => push({ t: 'm', s, q, o, a, e, img, u });
  const t = (s, q, st, e, img = '', u = curU) => push({ t: 't', s, q, st, e, img, u });
  const n = (s, q, a, e, img = '', u = curU) => push({ t: 'n', s, q, a: String(a), e, img, u });
  const s = (s, q, a, e, img = '', u = curU) => push({ t: 's', s, q, a, e, img, u });

  // =========================================================================
  // TẦNG 1 TRỌNG TÂM: HÀM SỐ & HÌNH HỌC OXYZ
  // =========================================================================
  curG = G_CORE;
  curU = 'Chương 1 · Hàm số & Tiệm cận';

  m(
    'Trắc nghiệm · Tiệm cận đứng',
    'Hàm số y = f(x) liên tục trên R \\ {1}, có lim(x → 1⁻) y = +∞ và lim(x → 1⁺) y = -∞. Đường tiệm cận đứng của đồ thị hàm số là:',
    ['x = 1', 'y = 1', 'x = -1', 'y = -1'],
    0,
    'Khi x tiến tới 1 (bên trái hoặc bên phải) mà y tiến tới ±∞ thì x = 1 là tiệm cận đứng.'
  );

  t(
    'Đúng / Sai · Tính đơn điệu & Tiệm cận',
    'Cho hàm số y = f(x) xác định và liên tục trên R \\ {1}. Xét tính đúng/sai của các nhận định sau:',
    [
      ['Nếu f\'(x) > 0 trên khoảng (a; b) thì hàm số đồng biến trên (a; b).', true],
      ['Nếu lim(x → +∞) y = 2 thì đường thẳng x = 2 là tiệm cận ngang.', false],
      ['Đồ thị hàm số có thể có nhiều hơn một tiệm cận đứng.', true],
      ['Hàm số đồng biến trên R thì không có cực trị.', true]
    ],
    'Tiệm cận ngang gắn với giới hạn khi x → ±∞ và có dạng y = y₀ (không phải x = y₀).'
  );

  n(
    'Nhập số · Tiệm cận đứng',
    'Cho hàm số y = f(x) liên tục trên R \\ {1} có tiệm cận đứng là đường thẳng x = a. Biết từ bảng biến thiên đọc được a = 1, nhập giá trị của a:',
    1,
    'Từ bảng biến thiên tại x = 1 cho giới hạn vô cực nên tiệm cận đứng là x = 1 ⇒ a = 1.'
  );

  curU = 'Chương 2 · Hệ tọa độ Oxyz';

  n(
    'Nhập số · Tọa độ điểm trong Oxyz',
    'Trong không gian Oxyz, H là hình chiếu vuông góc của M(a; b; c) lên (Oxy). Cho OM = 30, (i, OH) = 62°, (OH, OM) = 48°. Tính a + b + c (làm tròn đến hàng phần chục):',
    49.4,
    'c = 30·sin(48°) ≈ 22,2943; OH = 30·cos(48°) ≈ 20,0739; a = OH·cos(62°) ≈ 9,4242; b = OH·sin(62°) ≈ 17,7243 ⇒ tổng ≈ 49,4428 → 49,4.'
  );

  m(
    'Trắc nghiệm · Hình chiếu & Tọa độ',
    'Trong không gian Oxyz, hình chiếu vuông góc của điểm M(2; -3; 5) lên mặt phẳng (Oxy) có tọa độ là:',
    ['(2; -3; 0)', '(2; 0; 5)', '(0; -3; 5)', '(0; 0; 5)'],
    0,
    'Hình chiếu vuông góc lên mặt phẳng (Oxy) giữ nguyên hoành độ x, tung độ y và cho cao độ z = 0.'
  );

  // =========================================================================
  // TẦNG 1: LUYỆN TẬP & DẠNG TỰ GÕ / ĐÚNG-SAI
  // =========================================================================
  curG = G_PRACTICE;
  curU = 'Ôn tập tổng hợp · Tự gõ nhanh';

  s(
    'Tự gõ · Phương trình tiệm cận',
    'Nhập phương trình đường tiệm cận đứng của đồ thị hàm số trong trường hợp tiệm cận đứng là x = 1:',
    ['x = 1', 'x=1'],
    'Phương trình đường thẳng đứng có dạng x = hằng số, ở đây là x = 1.'
  );
})();
// [TAG: TOAN-12-DATA] Dữ liệu câu hỏi ôn tập môn Toán 12 (đủ 3 tầng g -> u -> s và 4 dạng m/t/n/s)
(() => {
  const SUBJ = 'Toán 12';
  const Q = window.Q || (window.Q = []);

  // Tầng 1 (Mục lớn): đặt phần trọng tâm lên đầu
  const G_CORE = '★ Trọng tâm · Hàm số & Hình học Oxyz';
  const G_PRACTICE = 'Luyện tập & Dạng tự gõ / Đúng-Sai';

  let curG = G_CORE;
  let curU = '';

  // Mỗi câu lưu đủ 3 tầng: g (Mục lớn) -> u (Mục con) -> s (Mục con của mục con)
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG, u: item.u || curU });

  // Hàm rút gọn tạo câu hỏi theo từng dạng:
  // m = trắc nghiệm 4 lựa chọn | t = đúng/sai | n = nhập số | s = tự gõ
  const m = (s, q, o, a, e, img = '', u = curU) => push({ t: 'm', s, q, o, a, e, img, u });
  const t = (s, q, st, e, img = '', u = curU) => push({ t: 't', s, q, st, e, img, u });
  const n = (s, q, a, e, img = '', u = curU) => push({ t: 'n', s, q, a: String(a), e, img, u });
  const s = (s, q, a, e, img = '', u = curU) => push({ t: 's', s, q, a, e, img, u });

  // =========================================================================
  // TẦNG 1 TRỌNG TÂM: HÀM SỐ & HÌNH HỌC OXYZ
  // =========================================================================
  curG = G_CORE;
  curU = 'Chương 1 · Hàm số & Tiệm cận';

  m(
    'Trắc nghiệm · Tiệm cận đứng',
    'Hàm số y = f(x) liên tục trên R \\ {1}, có lim(x → 1⁻) y = +∞ và lim(x → 1⁺) y = -∞. Đường tiệm cận đứng của đồ thị hàm số là:',
    ['x = 1', 'y = 1', 'x = -1', 'y = -1'],
    0,
    'Khi x tiến tới 1 (bên trái hoặc bên phải) mà y tiến tới ±∞ thì x = 1 là tiệm cận đứng.'
  );

  t(
    'Đúng / Sai · Tính đơn điệu & Tiệm cận',
    'Cho hàm số y = f(x) xác định và liên tục trên R \\ {1}. Xét tính đúng/sai của các nhận định sau:',
    [
      ['Nếu f\'(x) > 0 trên khoảng (a; b) thì hàm số đồng biến trên (a; b).', true],
      ['Nếu lim(x → +∞) y = 2 thì đường thẳng x = 2 là tiệm cận ngang.', false],
      ['Đồ thị hàm số có thể có nhiều hơn một tiệm cận đứng.', true],
      ['Hàm số đồng biến trên R thì không có cực trị.', true]
    ],
    'Tiệm cận ngang gắn với giới hạn khi x → ±∞ và có dạng y = y₀ (không phải x = y₀).'
  );

  n(
    'Nhập số · Tiệm cận đứng',
    'Cho hàm số y = f(x) liên tục trên R \\ {1} có tiệm cận đứng là đường thẳng x = a. Biết từ bảng biến thiên đọc được a = 1, nhập giá trị của a:',
    1,
    'Từ bảng biến thiên tại x = 1 cho giới hạn vô cực nên tiệm cận đứng là x = 1 ⇒ a = 1.'
  );

  curU = 'Chương 2 · Hệ tọa độ Oxyz';

  n(
    'Nhập số · Tọa độ điểm trong Oxyz',
    'Trong không gian Oxyz, H là hình chiếu vuông góc của M(a; b; c) lên (Oxy). Cho OM = 30, (i, OH) = 62°, (OH, OM) = 48°. Tính a + b + c (làm tròn đến hàng phần chục):',
    49.4,
    'c = 30·sin(48°) ≈ 22,2943; OH = 30·cos(48°) ≈ 20,0739; a = OH·cos(62°) ≈ 9,4242; b = OH·sin(62°) ≈ 17,7243 ⇒ tổng ≈ 49,4428 → 49,4.'
  );

  m(
    'Trắc nghiệm · Hình chiếu & Tọa độ',
    'Trong không gian Oxyz, hình chiếu vuông góc của điểm M(2; -3; 5) lên mặt phẳng (Oxy) có tọa độ là:',
    ['(2; -3; 0)', '(2; 0; 5)', '(0; -3; 5)', '(0; 0; 5)'],
    0,
    'Hình chiếu vuông góc lên mặt phẳng (Oxy) giữ nguyên hoành độ x, tung độ y và cho cao độ z = 0.'
  );

  // =========================================================================
  // TẦNG 1: LUYỆN TẬP & DẠNG TỰ GÕ / ĐÚNG-SAI
  // =========================================================================
  curG = G_PRACTICE;
  curU = 'Ôn tập tổng hợp · Tự gõ nhanh';

  s(
    'Tự gõ · Phương trình tiệm cận',
    'Nhập phương trình đường tiệm cận đứng của đồ thị hàm số trong trường hợp tiệm cận đứng là x = 1:',
    ['x = 1', 'x=1'],
    'Phương trình đường thẳng đứng có dạng x = hằng số, ở đây là x = 1.'
  );

  // =========================================================================
  // BỔ SUNG ĐỀ KIỂM TRA VECTƠ & TỌA ĐỘ OXYZ (PHẦN I, II, III)
  // =========================================================================
  curG = G_CORE;
  curU = 'Đề kiểm tra · Vectơ & Tọa độ Oxyz';

  // --- Phần I: Trắc nghiệm 4 lựa chọn (Câu 1 - Câu 12) ---
  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 1. Trong không gian Oxyz, hình chiếu vuông góc của điểm M(3; -1; 1) trên trục Oyz có tọa độ là:',
    ['(0; -1; 0)', '(3; 0; 0)', '(3; -1; 0)', '(0; -1; 1)'],
    3,
    'Hình chiếu vuông góc của M(3; -1; 1) lên mặt phẳng (Oyz) có hoành độ x = 0, giữ nguyên y, z nên tọa độ là (0; -1; 1).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 2. Trong không gian Oxyz, góc giữa hai vectơ i và u = (-√3; 0; 1) là:',
    ['30°', '120°', '150°', '60°'],
    2,
    'Ta có i = (1; 0; 0) ⇒ cos(i, u) = (-√3·1 + 0 + 0) / (1 · √(3 + 0 + 1)) = -√3 / 2 ⇒ (i, u) = 150°.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 3. Cho tứ diện ABCD. Gọi M, N lần lượt là trung điểm của AD và BC. Khẳng định nào sau đây sai?',
    ['2MN = AB + DC (vectơ)', 'AB + CD = CB + AD (vectơ)', 'AD + 2MN = AB + AC (vectơ)', '2MN = AB + AC + AD (vectơ)'],
    3,
    'Ta có 2MN = AB + DC (theo quy tắc trung điểm), còn AB + AC + AD = 3AG (với G là trọng tâm tam giác BCD) nên D sai.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 4. Trong không gian Oxyz, cho hình hộp ABCD.A\'B\'C\'D\' có A(1; 0; 1), B(2; 1; 2), D(1; -1; 1). Tính tọa độ đỉnh C của hình hộp.',
    ['C(2; 0; 2)', 'C(3; 5; -6)', 'C(4; 6; -5)', 'C(3; 4; -6)'],
    0,
    'Đáy ABCD là hình bình hành nên AC = AB + AD (vectơ). Ta có AB = (1; 1; 1), AD = (0; -1; 0) ⇒ AC = (1; 0; 1) ⇒ C(2; 0; 2).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 5. Trong không gian Oxyz, cho a = (-3; 4; 0), b = (5; 0; 12). Côsin của góc giữa a và b bằng:',
    ['-5/6', '-3/13', '5/6', '3/13'],
    1,
    'cos(a, b) = (-3·5 + 4·0 + 0·12) / (√(9 + 16) · √(25 + 144)) = -15 / (5 · 13) = -3/13.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 6. Trong không gian với hệ tọa độ Oxyz, cho OM = (1; 5; 2), ON = (3; 7; -4), K(-1; 3; 1). Gọi P là điểm đối xứng với M qua N. Tìm tọa độ vectơ KP.',
    ['KP = (6; 6; -4)', 'KP = (6; 6; -11)', 'KP = (8; 6; -11)', 'KP = (3; 3; -2)'],
    1,
    'M(1; 5; 2), N(3; 7; -4) là trung điểm MP ⇒ P = 2N - M = (5; 9; -10). Khi đó KP = (5 - (-1); 9 - 3; -10 - 1) = (6; 6; -11).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 7. Trong không gian Oxyz, hình chiếu vuông góc của điểm M(3; 1; -1) trên trục Oy có tọa độ là:',
    ['(0; 0; -1)', '(3; 0; -1)', '(0; 1; 0)', '(3; 0; 0)'],
    2,
    'Hình chiếu vuông góc của M(3; 1; -1) lên trục Oy giữ nguyên tung độ y = 1 và cho x = z = 0 ⇒ (0; 1; 0).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 8. Cho hình hộp ABCD.A\'B\'C\'D\'. Biểu thức vectơ nào sau đây đúng?',
    ['AD\' = AB + AD + AC\'', 'AB\' = AB + AA\' + AD', 'A\'D = A\'B\' + A\'C', 'AC\' = AB + AA\' + AD'],
    3,
    'Theo quy tắc hình hộp, đường chéo AC\' = AB + AD + AA\' (vectơ).'
  );

   m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 9. Trong không gian Oxyz, cho a = (2; -3; 3), b = (0; 2; -1), c = (3; -1; 5). Tìm tọa độ của vectơ u = 2a + 3b - 2c.',
    ['(-2; -2; 7)', '(-2; 2; 7)', '(-2; 2; -7)', '(10; -2; 13)'],
    2,
    '2a = (4; -6; 6), 3b = (0; 6; -3), -2c = (-6; 2; -10) ⇒ u = (4 + 0 - 6; -6 + 6 + 2; 6 - 3 - 10) = (-2; 2; -7).'
  );


  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 10. Trong hệ tọa độ Oxy, cho u = i + 3j và v = (2; -1). Tính tích vô hướng u·v.',
    ['u·v = -1', 'u·v = (2; -3)', 'u·v = 5√2', 'u·v = 1'],
    0,
    'u = (1; 3), v = (2; -1) ⇒ u·v = 1·2 + 3·(-1) = -1.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 11. Trong không gian Oxyz, cho đoạn thẳng AB có A(3; 1; -1) và B(-1; 5; 7). Tọa độ trung điểm M của AB là:',
    ['M(1; 3; 3)', 'M(2; 6; 6)', 'M(-1; 3; -3)', 'a(-2; -6; -6)'],
    0,
    'M((3 - 1)/2; (1 + 5)/2; (-1 + 7)/2) = M(1; 3; 3).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 12. Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Khẳng định vectơ nào sau đây đúng?',
    ['SA + SB + SC + SD = 0', 'SA + SD = SB + SC', 'SA + SB = SC + SD', 'SA + SC = SB + SD'],
    3,
    'Gọi O là tâm hình bình hành ABCD: SA + SC = 2SO và SB + SD = 2SO ⇒ SA + SC = SB + SD (vectơ).'
  );

  // --- Phần II: Trắc nghiệm Đúng / Sai (Câu 1 - Câu 2) ---
  t(
    'Phần II · Trắc nghiệm Đúng / Sai',
    'Câu 1. Cho tứ diện ABCD. Gọi M, N, G lần lượt là trung điểm của AB, CD, MN. Xét tính đúng/sai của các đẳng thức vectơ sau:',
    [
      ['MC + MD = 2MN', true],
      ['AD + BC = MN', false],
      ['MA + MB = 0 (số 0)', false],
      ['GA + GB + GC + GD = 0 (vectơ 0)', true]
    ],
    'a) N là trung điểm CD nên MC + MD = 2MN (Đúng). b) AD + BC = 2MN (Sai). c) Tổng hai vectơ phải bằng vectơ 0, không phải số 0 (Sai). d) G là trọng tâm tứ diện nên GA + GB + GC + GD = 0 (Đúng).'
  );

  t(
    'Phần II · Trắc nghiệm Đúng / Sai',
    'Câu 2. Trong không gian với hệ tọa độ Oxyz, cho các vectơ a = (-1; 1; 0), b = (1; 1; 0) và c = (1; 1; 1). Xét tính đúng/sai của các mệnh đề sau:',
    [
      ['cos(a, c) = 1', false],
      ['a ⊥ b', true],
      ['c ⊥ b', false],
      ['|c| = √3', true]
    ],
    'a) a·c = -1 + 1 + 0 = 0 ⇒ cos(a, c) = 0 (Sai). b) a·b = -1 + 1 + 0 = 0 ⇒ a ⊥ b (Đúng). c) c·b = 1 + 1 + 0 = 2 ≠ 0 (Sai). d) |c| = √(1² + 1² + 1²) = √3 (Đúng).'
  );

  // --- Phần III: Trắc nghiệm trả lời ngắn (Câu 1 - Câu 2) ---
  n(
    'Phần III · Trả lời ngắn',
    'Câu 1. Trong không gian với hệ tọa độ Oxyz, cho các điểm M(0; 1; 2), N(2; 0; 1), P(0; 0; -1), Q(2; 1; 0). Điểm thuộc mặt phẳng (Oxy) trong 4 điểm đó có dạng H(a; b; c). Hãy tính tổng T = 2a + 3b + 4c:',
    7,
    'Điểm thuộc (Oxy) có cao độ z = 0 nên đó là điểm Q(2; 1; 0) ⇒ a = 2, b = 1, c = 0. Khi đó T = 2·2 + 3·1 + 4·0 = 7.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 2. Ở một sân bay, vị trí của máy bay được xác định bởi điểm M(a; b; c) trong không gian Oxyz. Gọi H là hình chiếu vuông góc của M xuống mặt phẳng (Oxy). Cho biết OM = 50, (i, OH) = 64°, (OH, OM) = 48°. Tìm S = a + b + c (kết quả làm tròn đến 1 chữ số sau dấu phẩy):',
    81.9,
    'c = 50·sin(48°) ≈ 37,1572; OH = 50·cos(48°) ≈ 33,4565; a = OH·cos(64°) ≈ 14,6664; b = OH·sin(64°) ≈ 30,0705 ⇒ S = a + b + c ≈ 81,894 → 81,9.'
  );
})();
