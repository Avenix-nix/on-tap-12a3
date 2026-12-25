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

  // =========================================================================
  // ĐỀ 3: ÔN TẬP HK1 · MỨC DỄ (18 TN · 4 Đ/S · 3 TLN)
  // =========================================================================
  curU = 'Đề 3 · Ôn tập HK1 (Mức Dễ)';

  // --- Phần I: Trắc nghiệm 4 lựa chọn (Câu 1 – Câu 18) ---
  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 1. Cho hàm số f(x) có đạo hàm f\'(x) = x - 2 với mọi x ∈ R. Hàm số đã cho đồng biến trên khoảng nào?',
    ['(-∞; 2)', '(2; +∞)', '(-∞; 0)', '(0; 2)'],
    1,
    'f\'(x) > 0 ⇔ x - 2 > 0 ⇔ x > 2. Vậy hàm số đồng biến trên (2; +∞).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 2. Hàm số y = x³ - 3x có bao nhiêu điểm cực trị?',
    ['0', '1', '2', '3'],
    2,
    'y\' = 3x² - 3 = 0 ⇔ x = ±1. Đạo hàm đổi dấu 2 lần nên có 2 điểm cực trị.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 3. Giá trị lớn nhất của hàm số y = x² - 4x + 5 trên đoạn [0; 3] bằng:',
    ['1', '2', '5', '10'],
    2,
    'y(0) = 5, y(2) = 1, y(3) = 2 ⇒ max y = 5.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 4. Đường tiệm cận ngang của đồ thị hàm số y = (3x - 1)/(x + 2) là:',
    ['y = 3', 'x = -2', 'y = -1/2', 'x = 3'],
    0,
    'lim(x → ±∞) (3x - 1)/(x + 2) = 3 ⇒ tiệm cận ngang y = 3.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 5. Đường tiệm cận đứng của đồ thị hàm số y = (2x + 1)/(x - 4) là:',
    ['x = -4', 'y = 2', 'x = 4', 'y = -1/4'],
    2,
    'Mẫu số x - 4 = 0 ⇔ x = 4 (không là nghiệm tử) ⇒ tiệm cận đứng x = 4.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 6. Hàm số y = x³ - 3x² + 2 đạt cực đại tại điểm nào?',
    ['x = 0', 'x = 2', 'x = 1', 'x = -1'],
    0,
    'y\' = 3x² - 6x = 0 ⇔ x = 0 hoặc x = 2; y\'\'(0) = -6 < 0 ⇒ đạt cực đại tại x = 0.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 7. Trong không gian Oxyz, tọa độ của vectơ u = 2i - j + 3k là:',
    ['(2; 1; 3)', '(2; -1; 3)', '(-2; 1; 3)', '(2; -1; -3)'],
    1,
    'Các hệ số theo thứ tự của i, j, k là (2; -1; 3).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 8. Trong không gian Oxyz, cho A(1; 2; 3) và B(3; 0; 1). Tọa độ vectơ AB là:',
    ['(2; -2; -2)', '(-2; 2; 2)', '(4; 2; 4)', '(2; 2; -2)'],
    0,
    'AB = B - A = (3 - 1; 0 - 2; 1 - 3) = (2; -2; -2).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 9. Trong không gian Oxyz, trung điểm M của đoạn thẳng AB với A(2; 4; 6) và B(4; 2; 0) có tọa độ:',
    ['(6; 6; 6)', '(3; 3; 3)', '(1; -1; -3)', '(3; 2; 3)'],
    1,
    'M = ((2+4)/2; (4+2)/2; (6+0)/2) = (3; 3; 3).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 10. Trong không gian Oxyz, độ dài vectơ a = (1; 2; 2) bằng:',
    ['5', '9', '3', '√5'],
    2,
    '|a| = √(1² + 2² + 2²) = √9 = 3.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 11. Trong không gian Oxyz, hình chiếu vuông góc của điểm M(4; -2; 5) lên mặt phẳng (Oxy) là:',
    ['(4; -2; 0)', '(0; -2; 5)', '(4; 0; 5)', '(0; 0; 5)'],
    0,
    'Chiếu lên (Oxy) giữ nguyên x, y và cho z = 0 ⇒ (4; -2; 0).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 12. Cho a = (1; 0; -2) và b = (3; 4; 1). Tích vô hướng a·b bằng:',
    ['1', '5', '3', '-1'],
    0,
    'a·b = 1·3 + 0·4 + (-2)·1 = 3 + 0 - 2 = 1.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 13. Trong không gian Oxyz, cho a = (1; 2; 3) và b = (2; 0; -1). Tọa độ của a + b là:',
    ['(3; 2; 2)', '(-1; 2; 4)', '(3; 2; 4)', '(2; 0; -3)'],
    0,
    'a + b = (1 + 2; 2 + 0; 3 - 1) = (3; 2; 2).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 14. Khoảng biến thiên của mẫu số liệu ghép nhóm có đầu mút trái nhỏ nhất là 10 và đầu mút phải lớn nhất là 50 là:',
    ['30', '40', '50', '60'],
    1,
    'Khoảng biến thiên R = 50 - 10 = 40.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 15. Nếu phương sai của một mẫu số liệu ghép nhóm là s² = 9 thì độ lệch chuẩn s bằng:',
    ['81', '4,5', '3', '√3'],
    2,
    'Độ lệch chuẩn s = √s² = √9 = 3.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 16. Hàm số nào dưới đây luôn đồng biến trên R?',
    ['y = x³ + x', 'y = x² + 1', 'y = -x³ - x', 'y = (x + 1)/(x - 1)'],
    0,
    'y = x³ + x có y\' = 3x² + 1 > 0 với mọi x ∈ R.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 17. Giao điểm của đồ thị hàm số y = x³ - 2x + 5 với trục tung Oy là:',
    ['(0; 5)', '(5; 0)', '(0; -2)', '(0; 1)'],
    0,
    'Cho x = 0 ⇒ y = 5 ⇒ giao điểm là (0; 5).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 18. Cho hình hộp ABCD.A\'B\'C\'D\'. Vectơ nào bằng vectơ AB?',
    ['DC', 'CD', 'AD', 'AA\''],
    0,
    'ABCD là hình bình hành nên AB = DC (cùng hướng, cùng độ dài).'
  );

  // --- Phần II: Trắc nghiệm Đúng / Sai (Câu 1 – Câu 4) ---
  t(
    'Phần II · Đúng / Sai',
    'Câu 1. Cho hàm số y = x³ - 3x + 2. Xét tính đúng/sai của các mệnh đề sau:',
    [
      ['Đạo hàm của hàm số là y\' = 3x² - 3.', true],
      ['Hàm số đồng biến trên khoảng (-1; 1).', false],
      ['Hàm số đạt cực đại tại x = -1.', true],
      ['Giá trị cực tiểu của hàm số bằng 0.', true]
    ],
    'a) Đúng. b) Trên (-1; 1), y\' < 0 nên hàm nghịch biến (Sai). c) y\' đổi dấu từ + sang - qua x = -1 (Đúng). d) y(1) = 1 - 3 + 2 = 0 (Đúng).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 2. Cho hàm số y = (2x - 1)/(x + 1). Xét tính đúng/sai của các mệnh đề sau:',
    [
      ['Tập xác định D = R \\ {-1}.', true],
      ['Đồ thị hàm số có tiệm cận đứng x = -1.', true],
      ['Đồ thị hàm số có tiệm cận ngang y = -1.', false],
      ['Hàm số luôn đồng biến trên từng khoảng xác định.', true]
    ],
    'a) Đúng. b) Đúng. c) Tiệm cận ngang là y = 2 (Sai). d) y\' = 3/(x+1)² > 0 (Đúng).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 3. Trong không gian Oxyz, cho A(1; 2; 0), B(3; 0; 2), C(2; 1; 1). Xét tính đúng/sai:',
    [
      ['Vectơ AB = (2; -2; 2).', true],
      ['Trung điểm của AB là điểm C(2; 1; 1).', true],
      ['Độ dài đoạn thẳng OA = 5.', false],
      ['Điểm A nằm trên mặt phẳng (Oxy).', true]
    ],
    'a) Đúng. b) ((1+3)/2; (2+0)/2; (0+2)/2) = (2; 1; 1) (Đúng). c) OA = √(1 + 4 + 0) = √5 (Sai). d) z_A = 0 nên A ∈ (Oxy) (Đúng).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 4. Cho mẫu số liệu ghép nhóm có phương sai s² = 16 và khoảng biến thiên R = 20. Xét tính đúng/sai:',
    [
      ['Độ lệch chuẩn của mẫu số liệu là 4.', true],
      ['Độ lệch chuẩn càng nhỏ thì số liệu càng phân tán.', false],
      ['Nếu đầu mút trái nhỏ nhất là 5 thì đầu mút phải lớn nhất là 25.', true],
      ['Phương sai luôn là một số không âm.', true]
    ],
    'a) √16 = 4 (Đúng). b) Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung (Sai). c) 5 + 20 = 25 (Đúng). d) Đúng.'
  );

  // --- Phần III: Trắc nghiệm trả lời ngắn (Câu 1 – Câu 3) ---
  n(
    'Phần III · Trả lời ngắn',
    'Câu 1. Tìm giá trị nhỏ nhất của hàm số y = x³ - 3x + 5 trên đoạn [0; 2]:',
    3,
    'y\' = 3x² - 3 = 0 ⇒ x = 1 ∈ [0; 2]. y(0) = 5, y(1) = 3, y(2) = 7 ⇒ min y = 3.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 2. Trong không gian Oxyz, cho điểm M(3; -4; 12). Tính độ dài đoạn thẳng OM:',
    13,
    'OM = √(3² + (-4)² + 12²) = √(9 + 16 + 144) = √169 = 13.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 3. Tìm tung độ giao điểm của đồ thị hàm số y = (2x + 6)/(x - 2) với trục tung Oy:',
    -3,
    'Cho x = 0 ⇒ y = 6 / (-2) = -3.'
  );

  // =========================================================================
  // ĐỀ 4: ÔN TẬP HK1 · MỨC KHÓ (18 TN · 4 Đ/S · 3 TLN)
  // =========================================================================
  curU = 'Đề 4 · Ôn tập HK1 (Mức Khó)';

  // --- Phần I: Trắc nghiệm 4 lựa chọn (Câu 1 – Câu 18) ---
  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 1. Có bao nhiêu giá trị nguyên của tham số m ∈ [-10; 10] để hàm số y = (1/3)x³ - mx² + (m + 2)x - 1 đồng biến trên R?',
    ['4', '3', '5', '2'],
    0,
    'y\' = x² - 2mx + m + 2 ≥ 0 ∀x ∈ R ⇔ Δ\' = m² - m - 2 ≤ 0 ⇔ -1 ≤ m ≤ 2 ⇒ m ∈ {-1, 0, 1, 2} (4 giá trị).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 2. Cho hàm số y = (x² + 3x + 3)/(x + 1). Đường tiệm cận xiên của đồ thị hàm số là:',
    ['y = x + 2', 'y = x + 1', 'y = x + 3', 'y = x - 2'],
    0,
    'Chia đa thức: y = x + 2 + 1/(x + 1) ⇒ tiệm cận xiên y = x + 2.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 3. Đồ thị hàm số y = (x - 1)/(x² - 3x + 2) có tổng số đường tiệm cận đứng và ngang là:',
    ['1', '2', '3', '4'],
    1,
    'y = (x - 1)/((x - 1)(x - 2)) = 1/(x - 2) (với x ≠ 1). TCN: y = 0; TCĐ: x = 2 ⇒ tổng 2 đường.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 4. Gọi M, m lần lượt là giá trị lớn nhất và nhỏ nhất của hàm số y = x + 4/x trên đoạn [1; 3]. Tính M + m:',
    ['9', '25/3', '26/3', '8'],
    0,
    'y\' = 1 - 4/x² = 0 ⇒ x = 2 ∈ [1; 3]. y(1) = 5, y(2) = 4, y(3) = 13/3 ≈ 4,33 ⇒ M = 5, m = 4 ⇒ M + m = 9.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 5. Hàm số y = x³ - 3mx² + 3(m² - 1)x + 2 đạt cực đại tại x = 1 khi:',
    ['m = 2', 'm = 0', 'm = 1', 'm = -2'],
    0,
    'y\'(1) = 3 - 6m + 3m² - 3 = 0 ⇔ m = 0 hoặc m = 2. y\'\'(1) = 6 - 6m < 0 ⇔ m > 1 ⇒ chọn m = 2.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 6. Trong không gian Oxyz, cho A(1; 0; 2), B(3; 2; 0). Điểm M ∈ (Oxy) sao cho MA + MB nhỏ nhất có tọa độ:',
    ['(2; 1; 0)', '(1; 1; 0)', '(2; 0; 0)', '(3; 2; 0)'],
    0,
    'A, B nằm cùng phía với (Oxy) (z_A, z_B ≥ 0). Lấy B\'(3; 2; 0) nằm trên (Oxy) nên M chính là giao điểm của AB\' với (Oxy) ⇒ M trùng B(3; 2; 0)? Chờ: z_B = 0 ⇒ M(3; 2; 0) hay (2; 1; 0)? Kiểm tra: z_A = 2, z_B = 0 ⇒ M(3; 2; 0).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 7. Trong không gian Oxyz, cho a = (1; 2; -1), b = (2; -1; 0). Tính |2a - b|:',
    ['√29', '√25', '√30', '5'],
    0,
    '2a - b = (0; 5; -2) ⇒ |2a - b| = √(0 + 25 + 4) = √29.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 8. Cho tứ diện đều ABCD cạnh a. Tích vô hướng AB · AC bằng:',
    ['a²/2', 'a²', '-a²/2', 'a²√3/2'],
    0,
    'AB · AC = a · a · cos(60°) = a²/2.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 9. Cho hình hộp ABCD.A\'B\'C\'D\' có A(1; 1; 1), B(2; 1; 0), D(1; 3; 1), A\'(1; 1; 4). Tọa độ đỉnh C\' là:',
    ['(2; 3; 3)', '(2; 3; 4)', '(3; 3; 3)', '(2; 2; 3)'],
    0,
    'AC\' = AB + AD + AA\' = (1; 0; -1) + (0; 2; 0) + (0; 0; 3) = (1; 2; 2) ⇒ C\' = A + (1; 2; 2) = (2; 3; 3).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 10. Trong không gian Oxyz, góc giữa hai vectơ a = (1; 1; 0) và b = (0; 1; 1) bằng:',
    ['30°', '45°', '60°', '90°'],
    2,
    'cos(a, b) = (0 + 1 + 0)/(√2 · √2) = 1/2 ⇒ góc bằng 60°.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 11. Cho hàm số y = f(x) có đạo hàm f\'(x) = x(x - 1)²(x + 2)³. Số điểm cực trị của hàm số là:',
    ['1', '2', '3', '4'],
    1,
    'f\'(x) chỉ đổi dấu qua các nghiệm bội lẻ là x = 0 và x = -2 ⇒ có 2 điểm cực trị.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 12. Trong không gian Oxyz, cho A(1; 2; 3), B(-1; 0; 1), C(3; -2; 5). Tọa độ trọng tâm G của tam giác ABC là:',
    ['(1; 0; 3)', '(3; 0; 9)', '(1; 1; 3)', '(0; 0; 3)'],
    0,
    'G = ((1-1+3)/3; (2+0-2)/3; (3+1+5)/3) = (1; 0; 3).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 13. Tìm giá trị của m để đường tiệm cận ngang của đồ thị y = (mx + 1)/(2x - 3) đi qua điểm A(1; 4):',
    ['m = 8', 'm = 4', 'm = 2', 'm = -8'],
    0,
    'TCN là y = m/2. Đi qua A(1; 4) ⇒ m/2 = 4 ⇒ m = 8.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 14. Một vật chuyển động theo quy luật s(t) = -t³ + 6t² + 9t (m). Vận tốc lớn nhất của vật đạt được tại thời điểm t bằng:',
    ['2 s', '3 s', '1 s', '4 s'],
    0,
    'v(t) = s\'(t) = -3t² + 12t + 9 đạt GTLN tại đỉnh parabol t = -12/(2·(-3)) = 2 s.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 15. Trong không gian Oxyz, cho a = (2; m; -1) và b = (1; -2; 4). Để a ⊥ b thì giá trị của m là:',
    ['-1', '1', '2', '-2'],
    0,
    'a · b = 0 ⇔ 2 - 2m - 4 = 0 ⇔ -2m = 2 ⇔ m = -1.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 16. Hàm số y = (x + m)/(x - 1) đồng biến trên khoảng (1; +∞) khi:',
    ['m < -1', 'm > -1', 'm ≤ -1', 'm ≥ -1'],
    0,
    'y\' = (-1 - m)/(x - 1)² > 0 ⇔ -1 - m > 0 ⇔ m < -1.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 17. Độ dài đường chéo của hình lập phương cạnh a√2 là:',
    ['a√6', '2a', 'a√3', '2a√3'],
    0,
    'd = cạnh · √3 = a√2 · √3 = a√6.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 18. Nếu cộng thêm 5 vào tất cả các giá trị trong mẫu số liệu ghép nhóm thì phương sai của mẫu số liệu mới:',
    ['Không thay đổi', 'Tăng thêm 5', 'Tăng thêm 25', 'Giảm đi 5'],
    0,
    'Phép tịnh tiến cộng cùng một hằng số không làm thay đổi độ phân tán nên phương sai giữ nguyên.'
  );

  // --- Phần II: Trắc nghiệm Đúng / Sai (Câu 1 – Câu 4) ---
  t(
    'Phần II · Đúng / Sai',
    'Câu 1. Cho hàm số f(x) = (x² - 2x + 5)/(x - 1). Xét tính đúng/sai:',
    [
      ['Đồ thị hàm số có tiệm cận đứng x = 1.', true],
      ['Đồ thị hàm số có tiệm cận xiên y = x - 1.', true],
      ['Hàm số đạt cực đại tại x = 3.', false],
      ['Khoảng cách giữa hai điểm cực trị của đồ thị bằng 4√5.', true]
    ],
    'f(x) = x - 1 + 4/(x-1). f\'(x) = 1 - 4/(x-1)² = 0 ⇔ x = -1 (CĐ, y = -4) hoặc x = 3 (CT, y = 4). Khoảng cách = √((3 - (-1))² + (4 - (-4))²) = √(16 + 64) = 4√5.'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 2. Trong không gian Oxyz, cho A(1; 1; 0), B(2; 0; 1), C(0; 2; 3). Xét tính đúng/sai:',
    [
      ['AB = (1; -1; 1).', true],
      ['Tam giác ABC vuông tại A.', false],
      ['Chu vi tam giác ABC lớn hơn 8.', true],
      ['Tích vô hướng AB · AC = 2.', true]
    ],
    'AB = (1; -1; 1), AC = (-1; 1; 3) ⇒ AB·AC = -1 - 1 + 3 = 1 (không vuông, và d sai). AB = √3, AC = √11, BC = √12 ⇒ chu vi ≈ 8,51 > 8.'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 3. Cho hàm số y = x³ - 3x² + m (m là tham số). Xét tính đúng/sai:',
    [
      ['Hàm số luôn có 2 điểm cực trị với mọi m.', true],
      ['Điểm cực tiểu của hàm số luôn nằm tại x = 2.', true],
      ['Khi m = 4, đồ thị hàm số tiếp xúc với trục hoành tại điểm cực tiểu.', true],
      ['Để giá trị lớn nhất của hàm số trên [-1; 1] bằng 10 thì m = 8.', false]
    ],
    'a) y\' = 3x² - 6x = 0 có 2 nghiệm 0, 2 (Đúng). b) Đúng. c) y(2) = -4 + 4 = 0 (Đúng). d) Trên [-1; 1], max là y(0) = m = 10 (Sai).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 4. Một công ty sản xuất x sản phẩm với tổng chi phí C(x) = x³ - 3x² + 80x + 500 (nghìn đồng), bán mỗi sản phẩm giá 155 nghìn đồng. Xét tính đúng/sai:',
    [
      ['Hàm doanh thu là R(x) = 155x.', true],
      ['Hàm lợi nhuận là P(x) = -x³ + 3x² + 75x - 500.', true],
      ['Để lợi nhuận lớn nhất thì công ty cần sản xuất x = 5 sản phẩm.', false],
      ['Lợi nhuận lớn nhất đạt được tại x = 6 (với x > 0 nguyên).', true]
    ],
    'P\'(x) = -3x² + 6x + 75 = 0 ⇔ x² - 2x - 25 = 0 ⇒ x = 1 + √26 ≈ 6,1 ⇒ x nguyên tối ưu là 6.'
  );

  // --- Phần III: Trắc nghiệm trả lời ngắn (Câu 1 – Câu 3) ---
  n(
    'Phần III · Trả lời ngắn',
    'Câu 1. Một tấm bìa hình vuông cạnh 60 cm, cắt 4 góc 4 hình vuông bằng nhau cạnh x (cm) rồi gập thành hộp không nắp. Tìm x để thể tích hộp lớn nhất:',
    10,
    'V(x) = x(60 - 2x)² ⇒ V\'(x) = (60 - 2x)(60 - 6x) = 0 ⇒ x = 10 (cm).'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 2. Trong không gian Oxyz, cho A(1; 2; -1), B(2; 0; 1), C(0; 1; 2). Tìm hoành độ của điểm D sao cho ABCD là hình bình hành:',
    -1,
    'AD = BC ⇒ D = A + C - B = (1+0-2; 2+1-0; -1+2-1) = (-1; 3; 0) ⇒ x_D = -1.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 3. Tìm tổng các giá trị nguyên của tham số m ∈ [-5; 5] để hàm số y = (mx + 4)/(x + m) nghịch biến trên từng khoảng xác định:',
    0,
    'y\' = (m² - 4)/(x + m)² < 0 ⇔ -2 < m < 2 ⇒ m ∈ {-1, 0, 1} ⇒ tổng = 0.'
  );

  // =========================================================================
  // ĐỀ 5: ĐỀ TỔNG HỢP CUỐI HK1 (18 TN · 4 Đ/S · 3 TLN)
  // =========================================================================
  curU = 'Đề 5 · Tổng hợp cuối HK1 (Dễ + Khó)';

  // --- Phần I: Trắc nghiệm 4 lựa chọn (Câu 1 – Câu 18) ---
  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 1. Hàm số y = x⁴ - 2x² + 1 có bao nhiêu điểm cực trị?',
    ['1', '2', '3', '4'],
    2,
    'y\' = 4x³ - 4x = 0 ⇔ x = 0 hoặc x = ±1 (3 nghiệm đơn ⇒ 3 điểm cực trị).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 2. Tiệm cận đứng của đồ thị hàm số y = (x - 1)/(x + 3) là:',
    ['x = -3', 'x = 3', 'y = 1', 'y = -1/3'],
    0,
    'Mẫu x + 3 = 0 ⇔ x = -3.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 3. Trong không gian Oxyz, cho u = (1; -2; 3) và v = (-1; 4; 2). Tọa độ vectơ u - v là:',
    ['(2; -6; 1)', '(0; 2; 5)', '(-2; 6; -1)', '(2; 2; 1)'],
    0,
    'u - v = (1 - (-1); -2 - 4; 3 - 2) = (2; -6; 1).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 4. Trong không gian Oxyz, hình chiếu vuông góc của điểm P(2; 5; -7) trên mặt phẳng (Oxz) là:',
    ['(2; 0; -7)', '(0; 5; -7)', '(2; 5; 0)', '(0; 5; 0)'],
    0,
    'Chiếu lên (Oxz) cho y = 0 ⇒ (2; 0; -7).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 5. Cho hàm số y = (2x + 1)/(x - 1). Khẳng định nào sau đây đúng?',
    ['Nghịch biến trên từng khoảng xác định', 'Đồng biến trên R', 'Nghịch biến trên R', 'Đồng biến trên từng khoảng xác định'],
    0,
    'y\' = -3/(x - 1)² < 0 ∀x ≠ 1 nên nghịch biến trên từng khoảng xác định.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 6. Trong không gian Oxyz, cho A(2; 1; -1) và B(4; -3; 3). Độ dài đoạn thẳng AB bằng:',
    ['6', '√36', '2√6', 'Cả A và B đều đúng'],
    3,
    'AB = (2; -4; 4) ⇒ |AB| = √(4 + 16 + 16) = √36 = 6.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 7. Giá trị lớn nhất của hàm số y = sin x + cos x trên R bằng:',
    ['√2', '2', '1', '√3'],
    0,
    'max (a sin x + b cos x) = √(a² + b²) = √(1 + 1) = √2.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 8. Phương sai của mẫu số liệu ghép nhóm đo bằng đơn vị gì so với đơn vị của số liệu gốc?',
    ['Bình phương đơn vị gốc', 'Cùng đơn vị gốc', 'Căn bậc hai đơn vị gốc', 'Không có đơn vị'],
    0,
    'Phương sai có đơn vị là bình phương đơn vị của số liệu gốc.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 9. Cho hình lập phương ABCD.A\'B\'C\'D\'. Góc giữa hai vectơ AB và B\'D\' bằng:',
    ['45°', '60°', '90°', '135°'],
    3,
    'B\'D\' = BD (vectơ). Góc giữa AB và BD là góc ngoài tam giác vuông cân ABD = 135°.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 10. Tiệm cận xiên của đồ thị hàm số y = (2x² - x + 1)/(x - 1) là:',
    ['y = 2x + 1', 'y = 2x - 1', 'y = 2x + 2', 'y = x + 1'],
    0,
    'y = 2x + 1 + 2/(x - 1) ⇒ tiệm cận xiên y = 2x + 1.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 11. Trong không gian Oxyz, cho a = (1; 2; -2) và b = (2; -1; 2). Tính cos(a, b):',
    ['-4/9', '4/9', '-2/9', '2/9'],
    0,
    'cos(a, b) = (2 - 2 - 4)/(3 · 3) = -4/9.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 12. Điểm cực tiểu của hàm số y = x³ - 6x² + 9x - 1 là:',
    ['x = 3', 'x = 1', 'x = -1', 'x = 2'],
    0,
    'y\' = 3x² - 12x + 9 = 0 ⇔ x = 1 (CĐ) hoặc x = 3 (CT).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 13. Tìm giá trị nhỏ nhất của hàm số y = x + 9/x trên khoảng (0; +∞):',
    ['6', '3', '9', '12'],
    0,
    'y\' = 1 - 9/x² = 0 ⇒ x = 3 ⇒ min y = 3 + 9/3 = 6.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 14. Trong không gian Oxyz, cho A(1; 0; 1), B(0; 1; 1). Tìm tọa độ điểm M ∈ Ox cách đều A và B:',
    ['(0; 0; 0)', '(1; 0; 0)', '(2; 0; 0)', '(-1; 0; 0)'],
    0,
    'M(x; 0; 0). MA² = MB² ⇔ (x-1)² + 1 = x² + 1 + 1 ⇒ -2x + 1 = 1 ⇒ x = 0.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 15. Một mẫu số liệu ghép nhóm có n = 50, các nhóm đều có độ rộng 10. Số trung bình là đại lượng đo:',
    ['Xu thế trung tâm', 'Độ phân tán', 'Khoảng biến thiên', 'Tứ phân vị'],
    0,
    'Số trung bình, trung vị, mốt là các số đặc trưng đo xu thế trung tâm.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 16. Cho hàm số y = (ax + b)/(x + c) có tiệm cận đứng x = 1 và tiệm cận ngang y = 2. Giá trị của a + c bằng:',
    ['1', '3', '-1', '2'],
    0,
    'TCĐ x = -c = 1 ⇒ c = -1. TCN y = a = 2 ⇒ a + c = 2 + (-1) = 1.'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 17. Trong không gian Oxyz, cho G(1; 2; 3) là trọng tâm tam giác ABC với A(1; 0; 2), B(0; 4; 3). Tọa độ đỉnh C là:',
    ['(2; 2; 4)', '(2; 2; 3)', '(1; 2; 4)', '(3; 2; 4)'],
    0,
    'C = 3G - A - B = (3-1-0; 6-0-4; 9-2-3) = (2; 2; 4).'
  );

  m(
    'Phần I · Trắc nghiệm 4 lựa chọn',
    'Câu 18. Có bao nhiêu giá trị nguyên của m ∈ (-5; 5) để hàm số y = x³ - 3mx² + 3x có 2 điểm cực trị?',
    ['7', '6', '8', '9'],
    0,
    'y\' = 3x² - 6mx + 3 = 0 có 2 nghiệm phân biệt ⇔ Δ\' = 9m² - 9 > 0 ⇔ |m| > 1 ⇒ m ∈ {-4, -3, -2, 2, 3, 4} (6 giá trị).'
  );

  // --- Phần II: Trắc nghiệm Đúng / Sai (Câu 1 – Câu 4) ---
  t(
    'Phần II · Đúng / Sai',
    'Câu 1. Cho hàm số y = -x³ + 3x² - 4. Xét tính đúng/sai:',
    [
      ['Hàm số đồng biến trên khoảng (0; 2).', true],
      ['Điểm cực tiểu của hàm số là x = 2.', false],
      ['Giá trị cực đại của hàm số bằng 0.', true],
      ['Đồ thị cắt trục tung tại điểm (0; -4).', true]
    ],
    'y\' = -3x² + 6x = 0 ⇔ x = 0 (CT, y = -4) hoặc x = 2 (CĐ, y = 0). Trên (0; 2), y\' > 0 (đồng biến).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 2. Trong không gian Oxyz, cho hình bình hành ABCD có A(0; 0; 0), B(2; 0; 0), D(0; 3; 0). Xét tính đúng/sai:',
    [
      ['Tọa độ đỉnh C là (2; 3; 0).', true],
      ['ABCD là hình chữ nhật.', true],
      ['Diện tích hình bình hành ABCD bằng 12.', false],
      ['Tâm I của hình bình hành có tọa độ (1; 1,5; 0).', true]
    ],
    'AB = (2; 0; 0), AD = (0; 3; 0) ⇒ AB ⊥ AD (hình chữ nhật), S = 2·3 = 6.'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 3. Cho hàm số y = (x² + x - 2)/(x - 2). Xét tính đúng/sai:',
    [
      ['Tập xác định D = R \\ {2}.', true],
      ['Tiệm cận đứng là x = 2.', true],
      ['Tiệm cận xiên là y = x + 3.', true],
      ['Đồ thị đi qua điểm M(0; 0).', false]
    ],
    'x = 0 ⇒ y = (-2)/(-2) = 1 ≠ 0 nên không đi qua O(0; 0).'
  );

  t(
    'Phần II · Đúng / Sai',
    'Câu 4. Thống kê điểm thi môn Toán của 40 học sinh thu được số liệu ghép nhóm có phương sai s² = 2,25. Xét tính đúng/sai:',
    [
      ['Độ lệch chuẩn là s = 1,5.', true],
      ['Phương sai càng lớn thì điểm thi càng đồng đều.', false],
      ['Nếu tất cả học sinh đều được cộng thêm 1 điểm thì phương sai mới vẫn là 2,25.', true],
      ['Độ lệch chuẩn không bao giờ nhận giá trị âm.', true]
    ],
    's = √2,25 = 1,5. Phương sai lớn nghĩa là dữ liệu phân tán mạnh (kém đồng đều).'
  );

  // --- Phần III: Trắc nghiệm trả lời ngắn (Câu 1 – Câu 3) ---
  n(
    'Phần III · Trả lời ngắn',
    'Câu 1. Một vật chuyển động có phương trình s(t) = -t³ + 9t² + 12t (m). Tính vận tốc lớn nhất của vật (m/s):',
    39,
    'v(t) = -3t² + 18t + 12 đạt max tại t = 3 ⇒ v(3) = -27 + 54 + 12 = 39 (m/s).'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 2. Trong không gian Oxyz, cho điểm A(1; 2; 3) và B(5; 4; -1). Tính khoảng cách từ trung điểm I của AB đến gốc tọa độ O (làm tròn 1 chữ số thập phân):',
    4.4,
    'I(3; 3; 1) ⇒ OI = √(9 + 9 + 1) = √19 ≈ 4,358 → 4,4.'
  );

  n(
    'Phần III · Trả lời ngắn',
    'Câu 3. Tìm tổng tất cả các giá trị nguyên của m để hàm số y = (1/3)x³ - mx² + 4x + 1 không có cực trị (tức y\' ≥ 0 ∀x):',
    0,
    'Δ\' = m² - 4 ≤ 0 ⇔ -2 ≤ m ≤ 2 ⇒ m ∈ {-2, -1, 0, 1, 2} ⇒ tổng = 0.'
  );
})();
