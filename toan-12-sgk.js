// [TAG: SGK-TOAN-12] Bổ sung 2 câu hỏi + lời giải chi tiết vào mục SGK
(() => {
  const SUBJ = 'Toán 12';
  const SGK = window.SGK || (window.SGK = []);

  const addBook = (u, data) => SGK.push({ sub: SUBJ, u, ...data });

  addBook('Chương 1 & 2 · Tiệm cận & Tọa độ Oxyz', {
    title: 'Bài tập SGK & Lời giải chi tiết (Câu 16 - Câu 17)',
    overview: 'Tổng hợp đề bài và hướng dẫn giải chi tiết cho bài toán tiệm cận đứng và tọa độ trong không gian Oxyz.',
    vocab: [],
    grammar: [
      {
        name: 'Câu 16. Tìm đường tiệm cận đứng từ bảng biến thiên',
        rule: 'Đề bài: Cho hàm số y = f(x) liên tục trên R \\ {1} có bảng biến thiên. Phương trình đường tiệm cận đứng của đồ thị hàm số là x = a. Tìm giá trị của a.',
        example:
          'Lời giải:\n' +
          '• Dựa vào bảng biến thiên, tại x = 1 ta có: lim(x → 1⁻) y = +∞ và lim(x → 1⁺) y = -∞.\n' +
          '• Theo định nghĩa tiệm cận đứng, đường thẳng x = 1 là tiệm cận đứng của đồ thị hàm số.\n' +
          '• Suy ra a = 1.',
        note: 'Đáp án: a = 1.'
      },
      {
        name: 'Câu 17. Tính a + b + c của điểm M(a; b; c) trong Oxyz',
        rule: 'Đề bài: Trong không gian Oxyz, H là hình chiếu vuông góc của M lên (Oxy). Cho OM = 30, (i, OH) = 62°, (OH, OM) = 48°, M(a; b; c). Tính a + b + c (làm tròn kết quả cuối cùng đến hàng phần chục).',
        example:
          'Lời giải:\n' +
          '• Vì H là hình chiếu vuông góc của M lên (Oxy) nên tam giác OHM vuông tại H và H(a; b; 0), M(a; b; c).\n' +
          '• Góc giữa OH và OM là 48°:\n' +
          '  - c = HM = OM · sin(48°) = 30 · sin(48°) ≈ 22,2943\n' +
          '  - OH = OM · cos(48°) = 30 · cos(48°) ≈ 20,0739\n' +
          '• Trong mặt phẳng (Oxy), góc giữa vectơ i và OH là 62°:\n' +
          '  - a = OH · cos(62°) = 30 · cos(48°) · cos(62°) ≈ 9,4242\n' +
          '  - b = OH · sin(62°) = 30 · cos(48°) · sin(62°) ≈ 17,7243\n' +
          '• Tổng: a + b + c ≈ 9,4242 + 17,7243 + 22,2943 = 49,4428 → làm tròn đến hàng phần chục được 49,4.',
        note: 'Đáp án: 49,4.'
      }
    ],
    tips: [
      'Không làm tròn các giá trị sin, cos ở bước trung gian để tránh sai số ở kết quả cuối.',
      'Nhớ kiểm tra dấu tọa độ theo chiều các trục Ox, Oy, Oz trên hình vẽ.'
    ]
  });

  // =========================================================================
  // BỔ SUNG ĐỀ KIỂM TRA VECTƠ & TỌA ĐỘ OXYZ (PHẦN I, II, III)
  // =========================================================================
  addBook('Đề kiểm tra · Vectơ & Tọa độ Oxyz', {
    title: 'Đề kiểm tra Vectơ & Hệ tọa độ Oxyz (Đầy đủ 3 phần)',
    overview: 'Tổng hợp đề bài, đáp án chuẩn và lời giải chi tiết cho Phần I (12 câu trắc nghiệm), Phần II (2 câu đúng/sai) và Phần III (2 câu trả lời ngắn).',
    vocab: [
      { word: 'Hình chiếu lên (Oxy), (Oyz), (Oxz)', mean: 'Chiếu lên mặt phẳng nào thì giữ nguyên 2 tọa độ của mặt phẳng đó, tọa độ còn lại bằng 0.' },
      { word: 'Hình chiếu lên Ox, Oy, Oz', mean: 'Chiếu lên trục nào thì giữ nguyên tọa độ trục đó, 2 tọa độ còn lại bằng 0.' },
      { word: 'Quy tắc hình hộp ABCD.A\'B\'C\'D\'', mean: 'AC\' = AB + AD + AA\' (vectơ).' },
      { word: 'Trọng tâm tứ diện ABCD', mean: 'G là trung điểm đoạn nối hai trung điểm cạnh đối MN; GA + GB + GC + GD = 0 (vectơ).' }
    ],
    grammar: [
      {
        name: 'Phần I · Câu 1 – Câu 6 (Trắc nghiệm 4 lựa chọn)',
        rule: 'Đáp án chuẩn: 1.D | 2.C | 3.D | 4.A | 5.B | 6.B',
        example:
          '• Câu 1: Chiếu M(3; -1; 1) lên (Oyz) ⇒ (0; -1; 1) → Chọn D.\n' +
          '• Câu 2: cos(i, u) = -√3 / (1·2) = -√3/2 ⇒ góc 150° → Chọn C.\n' +
          '• Câu 3: 2MN = AB + DC nên D (2MN = AB + AC + AD) là khẳng định sai → Chọn D.\n' +
          '• Câu 4: C = B + D - A = (2+1-1; 1-1-0; 2+1-1) = (2; 0; 2) → Chọn A.\n' +
          '• Câu 5: cos(a, b) = (-15) / (5·13) = -3/13 → Chọn B.\n' +
          '• Câu 6: P = 2N - M = (5; 9; -10) ⇒ KP = (6; 6; -11) → Chọn B.'
      },
      {
        name: 'Phần I · Câu 7 – Câu 12 (Trắc nghiệm 4 lựa chọn)',
        rule: 'Đáp án chuẩn: 7.C | 8.D | 9.C | 10.A | 11.A | 12.D',
        example:
          '• Câu 7: Chiếu M(3; 1; -1) lên trục Oy ⇒ (0; 1; 0) → Chọn C.\n' +
          '• Câu 8: Quy tắc hình hộp AC\' = AB + AA\' + AD → Chọn D.\n' +
          '• Câu 9: u = 2(2; -3; 3) + 3(0; 2; -1) - 2(3; -1; 5) = (-2; 2; -7) → Chọn C.\n' +
          '• Câu 10: u = (1; 3), v = (2; -1) ⇒ u·v = 2 - 3 = -1 → Chọn A.\n' +
          '• Câu 11: Trung điểm M của AB có tọa độ ((3-1)/2; (1+5)/2; (-1+7)/2) = (1; 3; 3) → Chọn A.\n' +
          '• Câu 12: Tâm O của hình bình hành ABCD là trung điểm AC và BD ⇒ SA + SC = 2SO = SB + SD → Chọn D.'
      },
      {
        name: 'Phần II · Câu 1 & Câu 2 (Trắc nghiệm Đúng / Sai)',
        rule: 'Câu 1: a) Đúng | b) Sai | c) Sai | d) Đúng — Câu 2: a) Sai | b) Đúng | c) Sai | d) Đúng',
        example:
          '• Câu 1: N là trung điểm CD nên MC + MD = 2MN (a Đúng); AD + BC = 2MN ≠ MN (b Sai); MA + MB = vectơ 0 chứ không phải số 0 (c Sai); G là trọng tâm tứ diện nên GA + GB + GC + GD = vectơ 0 (d Đúng).\n' +
          '• Câu 2: a·c = 0 ⇒ cos(a, c) = 0 (a Sai); a·b = -1 + 1 + 0 = 0 ⇒ a ⊥ b (b Đúng); c·b = 2 ≠ 0 (c Sai); |c| = √(1² + 1² + 1²) = √3 (d Đúng).'
      },
      {
        name: 'Phần III · Câu 1 & Câu 2 (Trả lời ngắn)',
        rule: 'Đáp án chuẩn: Câu 1 = 7 | Câu 2 = 81,9',
        example:
          '• Câu 1: Điểm thuộc (Oxy) có z = 0 là Q(2; 1; 0) ⇒ a = 2, b = 1, c = 0 ⇒ T = 2(2) + 3(1) + 4(0) = 7.\n' +
          '• Câu 2: c = 50·sin(48°) ≈ 37,1572; OH = 50·cos(48°) ≈ 33,4565; a = OH·cos(64°) ≈ 14,6664; b = OH·sin(64°) ≈ 30,0705 ⇒ S = a + b + c ≈ 81,894 → làm tròn 81,9.'
      }
    ],
    tips: [
      'Cẩn thận phân biệt vectơ 0 và số 0 trong các câu hỏi trắc nghiệm Đúng/Sai.',
      'Với bài toán tọa độ máy bay trong không gian Oxyz, tính chính xác a, b, c rồi mới cộng tổng và làm tròn ở bước cuối.'
    ]
  });

  // =========================================================================
  // BỔ SUNG ĐỀ KIỂM TRA HK1 2025–2026 · THPT HIẾU TỬ (MÃ 000 - De_goc.pdf)
  // =========================================================================
  addBook('Đề HK1 2025–2026 · THPT Hiếu Tử (Mã 000)', {
    title: 'Đề kiểm tra Học kì I Toán 12 (2025–2026) · Lời giải chi tiết',
    overview: 'Tổng hợp đáp án và hướng dẫn giải chi tiết cho Phần I (12 câu), Phần II (2 câu Đúng/Sai) và Phần III (4 câu trả lời ngắn) từ De_goc.pdf.',
    vocab: [
      { word: 'Tiệm cận ngang y = y₀', mean: 'lim(x → ±∞) f(x) = y₀. Với phân thức bậc nhất/bậc nhất, y₀ = hệ số x trên tử / hệ số x dưới mẫu.' },
      { word: 'Tiệm cận xiên y = ax + b', mean: 'Chia đa thức f(x) = ax + b + r(x)/(mx + n) với lim r(x)/(mx + n) = 0.' },
      { word: 'Độ lệch chuẩn s', mean: 's = √(s²), là căn bậc hai của phương sai.' },
      { word: 'Hộp không nắp từ tấm nhôm vuông cạnh a', mean: 'V(x) = x(a - 2x)² trên (0; a/2), đạt cực đại tại x = a/6.' }
    ],
    grammar: [
      {
        name: 'Phần I · Câu 1 – Câu 6 (Trắc nghiệm nhiều lựa chọn)',
        rule: 'Đáp án chuẩn: 1.B | 2.C | 3.B | 4.D | 5.B | 6.D',
        example:
          '• Câu 1: Bảng biến thiên có f\'(x) > 0 trên (-1; 0) và (1; +∞) ⇒ đồng biến trên (-1; 0) → Chọn B.\n' +
          '• Câu 2: Đếm số lần f\'(x) đổi dấu qua các điểm cực trị (đối chiếu lại bảng gốc trên PDF) → Chọn C.\n' +
          '• Câu 3: Trên [-2; 2], min f(x) = -5 (tại x = -2, 1) và max f(x) = -1 (tại x = -1, 2) → Chọn B.\n' +
          '• Câu 4: y = (2x + 1)/(x - 2) có lim(x → ±∞) y = 2 ⇒ TCN y = 2 → Chọn D.\n' +
          '• Câu 5: y = x³ + 3x² - 2 có y\' = 3x² + 6x = 0 tại x = -2 (y = 2) và x = 0 (y = -2) → Chọn B.\n' +
          '• Câu 6: Quy tắc hình hộp: AB + AA\' + AD = AC\' → Chọn D.'
      },
      {
        name: 'Phần I · Câu 7 – Câu 12 (Trắc nghiệm nhiều lựa chọn)',
        rule: 'Đáp án chuẩn: 7.C | 8.B | 9.B | 10.C | 11.D | 12.C',
        example:
          '• Câu 7: 2a + b = (2 - 2; -4 + 0; -4 + 3) = (0; -4; -1) → Chọn C.\n' +
          '• Câu 8: EG = AC nên (AB, EG) = (AB, AC) = 45° → Chọn B.\n' +
          '• Câu 9: Hình chiếu của A(1; -2; 3) lên Oz là (0; 0; 3) → Chọn B.\n' +
          '• Câu 10: OM = √(2² + 3² + 6²) = √49 = 7 → Chọn C.\n' +
          '• Câu 11: Phương sai s² = 4 ⇒ độ lệch chuẩn s = √4 = 2 → Chọn D.\n' +
          '• Câu 12: Giá trị đại diện 10, 30, 50, 70, 90 ⇒ TB = (10·5 + 30·9 + 50·12 + 70·10 + 90·6) / 42 = 2160/42 ≈ 51,4 → Chọn C.'
      },
      {
        name: 'Phần II · Câu 1 & Câu 2 (Trắc nghiệm Đúng / Sai)',
        rule: 'Câu 1: a) Sai | b) Đúng | c) Đúng | d) Sai — Câu 2: a) Đúng | b) Đúng | c) Sai | d) Sai',
        example:
          '• Câu 1: f(x) = (2x² + 128x + 127)/(x + 1):\n' +
          '  - a) TXĐ là R \\ {-1} (Sai).\n' +
          '  - b) f(0) = 127 ⇒ M(0; 127) (Đúng).\n' +
          '  - c) Chia đa thức được y = 2x + 126 + 1/(x+1) ⇒ TCX y = 2x + 126 (Đúng).\n' +
          '  - d) TCX cắt Ox tại A(-63; 0), Oy tại B(0; 126) ⇒ S = 1/2 · 63 · 126 = 3969 ≠ 3996 (Sai).\n' +
          '• Câu 2: OA = -3i + 4j + 2k ⇒ A(-3; 4; 2), B(-5; 6; 2), C(-10; 17; -7):\n' +
          '  - a) A(-3; 4; 2) (Đúng).\n' +
          '  - b) Trung điểm AB là I(-4; 5; 2) (Đúng).\n' +
          '  - c) AB = (-2; 2; 0) ≠ (2; -2; 0) (Sai).\n' +
          '  - d) AD = BC = (-5; 11; -9) ⇒ AB·AD = (-2)(-5) + 2·11 + 0 = 32 ≠ 30 (Sai).'
      },
      {
        name: 'Phần III · Câu 1 – Câu 4 (Trả lời ngắn)',
        rule: 'Đáp án chuẩn: Câu 1: a = 1 | Câu 2: BM ≈ 1,45 | Câu 3: 49,4 | Câu 4: x ≈ 6,67 (V_max ≈ 4740,74)',
        example:
          '• Câu 1: BBT có giới hạn vô cực tại x = 1 ⇒ TCD x = 1 ⇒ a = 1.\n' +
          '• Câu 2: AB = (-3; 3; -1), AB = √19. M ∈ (Oyz) ⇒ x = 0 ⇒ t = 2/3 ⇒ BM = (1/3)√19 ≈ 1,45.\n' +
          '• Câu 3: c = 30·sin(48°), a = 30·cos(48°)·cos(62°), b = 30·cos(48°)·sin(62°) ⇒ a + b + c ≈ 49,4.\n' +
          '• Câu 4: V(x) = x(40 - 2x)² trên (0; 20) đạt GTLN tại x = 20/3 ≈ 6,67 cm (khi đó V_max = 128000/27 ≈ 4740,74 cm³).'
      }
    ],
    tips: [
      'Đọc kỹ câu hỏi ở Câu 4 Phần III: đề yêu cầu tìm x để thể tích lớn nhất (6,67 cm), nhưng nếu giao diện quiz chấm theo giá trị thể tích thì đối chiếu lại 4740,74.',
      'Với bài tiệm cận xiên, luôn tính diện tích tam giác OAB bằng 1/2 · |x_A| · |y_B| sau khi tìm giao điểm với Ox và Oy.'
    ]
  });
})();
