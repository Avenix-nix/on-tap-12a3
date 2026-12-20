// [TAG: TOAN-12-FULL-DE] Gộp đủ 2 đề: (1) Vectơ & Oxyz + (2) HK1 2025-2026 THPT Hiếu Tử
(() => {
  const SUBJ = 'Toán 12';
  const Q = window.Q || (window.Q = []);

  // Tầng 1 (Mục lớn)
  const G_NAME = 'Đề thi & Kiểm tra';
  let curU = '';

  const push = item => Q.push({ ...item, sub: SUBJ, g: G_NAME, u: item.u || curU });

  // Hàm rút gọn tạo câu hỏi:
  // m = trắc nghiệm 4 lựa chọn | t = đúng/sai | n = nhập số | s = tự gõ
  const m = (s, q, o, a, e, img = '', u = curU) => push({ t: 'm', s, q, o, a, e, img, u });
  const t = (s, q, st, e, img = '', u = curU) => push({ t: 't', s, q, st, e, img, u });
  const n = (s, q, a, e, img = '', u = curU) => push({ t: 'n', s, q, a: String(a), e, img, u });
  const s = (s, q, a, e, img = '', u = curU) => push({ t: 's', s, q, a, e, img, u });

  // =========================================================================
  // ĐỀ 1: ĐỀ KIỂM TRA VECTƠ & HỆ TRỤC TỌA ĐỘ OXYZ
  // =========================================================================
  curU = 'Đề 1 · Vectơ & Hệ trục tọa độ Oxyz';

  // --- Phần I: Trắc nghiệm 4 lựa chọn (Câu 1 – Câu 12) ---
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
    ['M(1; 3; 3)', 'M(2; 6; 6)', 'M(-1; 3; -3)', 'M(-2; -6; -6)'],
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

  // --- Phần II: Trắc nghiệm Đúng / Sai (Câu 1 – Câu 2) ---
  t(
    'Phần II · Đúng / Sai',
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
    'Phần II · Đúng / Sai',
    'Câu 2. Trong không gian với hệ tọa độ Oxyz, cho các vectơ a = (-1; 1; 0), b = (1; 1; 0) và c = (1; 1; 1). Xét tính đúng/sai của các mệnh đề sau:',
    [
      ['cos(a, c) = 1', false],
      ['a ⊥ b', true],
      ['c ⊥ b', false],
      ['|c| = √3', true]
    ],
    'a) a·c = -1 + 1 + 0 = 0 ⇒ cos(a, c) = 0 (Sai). b) a·b = -1 + 1 + 0 = 0 ⇒ a ⊥ b (Đúng). c) c·b = 1 + 1 + 0 = 2 ≠ 0 (Sai). d) |c| = √(1² + 1² + 1²) = √3 (Đúng).'
  );

  // --- Phần III: Trắc nghiệm trả lời ngắn (Câu 1 – Câu 2) ---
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

  // =========================================================================
  // ĐỀ 2: KIỂM TRA HK1 2025–2026 · THPT HIẾU TỬ (MÃ ĐỀ 000 - De_goc.pdf)
  // =========================================================================
  curU = 'Đề 2 · HK1 2025–2026 · THPT Hiếu Tử (Mã 000)';

  // --- Phần I: Trắc nghiệm nhiều lựa chọn (Câu 1 – Câu 12) ---
  m(
    'Phần I · Trắc nghiệm',
    'Câu 1. Cho hàm số f(x) có bảng biến thiên (f\'(x) > 0 trên (-1; 0) và (1; +∞)). Hàm số đã cho đồng biến trên khoảng nào dưới đây?',
    ['(-∞; -1)', '(-1; 0)', '(0; 1)', '(-1; 1)'],
    1,
    'Dựa vào bảng biến thiên, f\'(x) > 0 trên khoảng (-1; 0) nên hàm số đồng biến trên (-1; 0).'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 2. Cho hàm số f(x), bảng xét dấu của f\'(x) qua các điểm -1, 0, 1. Số điểm cực trị của hàm số đã cho là:',
    ['2', '3', '4', '1'],
    1,
    'Số điểm cực trị bằng số lần f\'(x) đổi dấu (đối chiếu lại bảng xét dấu gốc trong PDF).'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 3. Cho hàm số y = f(x) liên tục trên [-2; 2] có đồ thị đạt giá trị thấp nhất là -5 (tại x = -2, x = 1) và cao nhất là -1 (tại x = -1, x = 2). Giá trị nhỏ nhất m và lớn nhất M là:',
    ['m = -5, M = 0', 'm = -5, M = -1', 'm = -1, M = 0', 'm = -2, M = 2'],
    1,
    'Trên đoạn [-2; 2], nhìn đồ thị ta có m = -5 và M = -1.'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 4. Tiệm cận ngang của đồ thị hàm số y = (2x + 1)/(x - 2) là đường thẳng:',
    ['y = 3', 'x = 1', 'x = -2', 'y = 2'],
    3,
    'lim(x → ±∞) (2x + 1)/(x - 2) = 2 ⇒ đường tiệm cận ngang là y = 2.'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 5. Đường cong bậc ba đi qua (0; -2), có cực đại tại x = -2 và cực tiểu tại (0; -2) là đồ thị của hàm số:',
    ['y = -x³ + 3x² - 2', 'y = x³ + 3x² - 2', 'y = -x³ - 3x² - 2', 'y = x³ + 3x² + 2'],
    1,
    'y = x³ + 3x² - 2 có y\' = 3x² + 6x = 0 ⇔ x = -2 (CĐ) hoặc x = 0 (CT).'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 6. Cho hình hộp ABCD.A\'B\'C\'D\'. Phát biểu nào sau đây là đúng?',
    ['AB + BB\' + B\'A\' = AC\'', 'AB + BC\' + C\'D\' = AC', 'AB + AC + AA\' = AC\'', 'AB + AA\' + AD = AC\''],
    3,
    'Theo quy tắc hình hộp: AB + AA\' + AD = AC\' (vectơ).'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 7. Trong không gian Oxyz, cho a = (1; -2; -2) và b = (-2; 0; 3). Tọa độ của vectơ 2a + b là:',
    ['(-3; -2; 4)', '(-1; -2; 1)', '(0; -4; -1)', '(-3; -2; 1)'],
    2,
    '2a = (2; -4; -4) ⇒ 2a + b = (2 - 2; -4 + 0; -4 + 3) = (0; -4; -1).'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 8. Cho hình lập phương ABCD.EFGH. Góc giữa cặp vectơ AB và EG là:',
    ['60°', '45°', '90°', '120°'],
    1,
    'EG = AC (vectơ), nên góc giữa AB và EG bằng góc giữa AB và AC trong hình vuông ABCD là 45°.'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 9. Trong không gian Oxyz, hình chiếu vuông góc của điểm A(1; -2; 3) trên trục Oz có tọa độ là:',
    ['(0; -2; 0)', '(0; 0; 3)', '(0; -2; 3)', '(0; 0; -3)'],
    1,
    'Hình chiếu vuông góc lên trục Oz giữ nguyên cao độ z = 3 và cho x = y = 0 ⇒ (0; 0; 3).'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 10. Trong không gian Oxyz, cho điểm M(2; 3; 6). Độ dài đoạn thẳng OM bằng:',
    ['17', '49', '7', '√7'],
    2,
    'OM = √(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7.'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 11. Xét mẫu số liệu ghép nhóm có phương sai bằng 4. Độ lệch chuẩn của mẫu số liệu đó bằng:',
    ['16', '8', '6', '2'],
    3,
    'Độ lệch chuẩn bằng căn bậc hai của phương sai: √4 = 2.'
  );

  m(
    'Phần I · Trắc nghiệm',
    'Câu 12. Thời gian chơi thể thao (phút) trong một ngày của 42 học sinh: [0;20): 5, [20;40): 9, [40;60): 12, [60;80): 10, [80;100): 6. Số trung bình (làm tròn đến chữ số thập phân thứ nhất) là:',
    ['598', '51,5', '51,4', '24,5'],
    2,
    '(10·5 + 30·9 + 50·12 + 70·10 + 90·6) / 42 = 2160 / 42 ≈ 51,4.'
  );

  // --- Phần II: Trắc nghiệm Đúng / Sai (Câu 1 – Câu 2) ---
  t(
    'Phần II · Đúng / Sai',
    'Câu 1. Cho hàm số f(x) = (2x² + 128x + 127)/(x + 1). Xét tính đúng/sai của các mệnh đề sau:',
    [
      ['Tập xác định của hàm số f(x) là D = R \\ {1}.', false],
      ['Tọa độ giao điểm của đồ thị hàm số với trục tung là điểm M(0; 127).', true],
      ['Đồ thị hàm số có tiệm cận xiên là đường thẳng y = 2x + 126.', true],
      ['Đường tiệm cận xiên của đồ thị cắt các trục tọa độ tại A, B. Diện tích tam giác OAB bằng 3996.', false]
    ],
    'a) TXĐ là R \\ {-1} (Sai). b) f(0) = 127 (Đúng). c) Chia đa thức được y = 2x + 126 + 1/(x+1) (Đúng). d) A(-63; 0), B(0; 126) ⇒ S = 1/2·63·126 = 3969 (Sai).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 2. Trong không gian Oxyz, cho hình bình hành ABCD có OA = -3i + 4j + 2k, B(-5; 6; 2), C(-10; 17; -7). Xét tính đúng/sai:',
    [
      ['Điểm A(-3; 4; 2).', true],
      ['Tọa độ trung điểm của AB là I(-4; 5; 2).', true],
      ['Tọa độ vectơ AB = (2; -2; 0).', false],
      ['AB · AD = 30.', false]
    ],
    'a) A(-3; 4; 2) (Đúng). b) I(-4; 5; 2) (Đúng). c) AB = (-2; 2; 0) (Sai). d) AD = BC = (-5; 11; -9) ⇒ AB·AD = 10 + 22 = 32 (Sai).'
  );

  // --- Phần III: Trắc nghiệm trả lời ngắn (Câu 1 – Câu 4) ---
  n(
    'Phần III · Trả lời ngắn',
    'Câu 1. Cho hàm số y = f(x) liên tục trên R \\ {1} có bảng biến thiên (giới hạn vô cực tại x = 1). Phương trình đường tiệm cận đứng là x = a. Tìm giá trị của a:',
    1,
    'Từ bảng biến thiên tại x = 1 cho giới hạn vô cực nên tiệm cận đứng là x = 1 ⇒ a = 1.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 2. Trong không gian Oxyz, cho A(2; 0; 1), B(-1; 3; 0). Đường thẳng AB cắt mp(Oyz) tại điểm M. Tính BM (làm tròn đến hàng phần trăm):',
    1.45,
    'AB = (-3; 3; -1), AB = √19. M ∈ (Oyz) ⇒ x = 0 ⇒ t = 2/3 (từ A) ⇒ BM = (1/3)√19 ≈ 1,45.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 3. Ở một sân bay, máy bay ở điểm M(a; b; c) trong Oxyz, H là hình chiếu vuông góc của M xuống (Oxy). Biết OM = 30, (i, OH) = 62°, (OH, OM) = 48°. Tính a + b + c (làm tròn đến hàng phần chục):',
    49.4,
    'c = 30·sin(48°) ≈ 22,2943; OH = 30·cos(48°) ≈ 20,0739; a = OH·cos(62°) ≈ 9,4242; b = OH·sin(62°) ≈ 17,7243 ⇒ tổng ≈ 49,4.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 4. Một tấm nhôm hình vuông cạnh 40 cm cắt ở 4 góc 4 hình vuông bằng nhau cạnh x (cm) rồi gập lại thành hộp không nắp. Tìm x để thể tích hộp lớn nhất (làm tròn đến hàng phần trăm):',
    6.67,
    'V(x) = x(40 - 2x)² với x ∈ (0; 20). V\'(x) = (40 - 2x)(40 - 6x) = 0 ⇒ x = 20/3 ≈ 6,67 (cm).'
  );
})();
