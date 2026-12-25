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
  addBook('Đề 1 · Vectơ & Hệ trục tọa độ Oxyz', {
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
  addBook('Đề 2 · HK1 2025–2026 · THPT Hiếu Tử (Mã 000)', {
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

  // =========================================================================
  // ĐỀ 3: ÔN TẬP HK1 · MỨC DỄ + CÁCH BẤM MÁY CASIO 570VN & 580VN X
  // =========================================================================
  addBook('Đề 3 · Ôn tập HK1 (Mức Dễ)', {
    title: 'Đề 3 (Mức Dễ) · Cách làm & Mẹo bấm máy Casio 570VN / 580VN X',
    overview: 'Tổng hợp lời giải nhanh và hướng dẫn bấm máy tính cầm tay Casio fx-570VN PLUS & fx-580VN X cho các dạng bài cơ bản trong Đề 3.',
    vocab: [
      { word: 'Tìm GTLN/GTNN trên [a; b]', mean: '570VN: MODE 7 (Table) | 580VN X: MENU 8 (Table). Nhập f(x), Start = a, End = b, Step = (b-a)/19 (570) hoặc (b-a)/29 (580).' },
      { word: 'Tìm giới hạn vô cực (TCN)', mean: 'Nhập hàm f(x) → CALC x = 10^6 (ra số nào thì TCN là số đó) và x = -10^6.' },
      { word: 'Tính đạo hàm tại 1 điểm', mean: 'Dùng phím d/dx (SHIFT + phím tích phân ∫) để kiểm tra dấu y\' > 0 (đồng biến) hay y\' < 0 (nghịch biến).' },
      { word: 'Tính tích vô hướng & độ dài vectơ', mean: '570VN: MODE 8 (VECTOR) → SHIFT 5 | 580VN X: MENU 5 (VECTOR) → OPTN.' }
    ],
    grammar: [
      {
        name: '1. Dạng Hàm số (Đơn điệu, Cực trị, Min/Max, Tiệm cận)',
        rule: 'Áp dụng cho Câu 1–6, 16–17 (TN), Câu 1–2 (Đ/S), Câu 1 & 3 (TLN).',
        example:
          '• Tìm cực trị hàm bậc 3 (VD: y = x³ - 3x² + 2):\n' +
          '  - Casio 570VN: MODE 5 → 4 → nhập hệ số (1, -3, 0, 2) → ấn = đến khi hiện x-value (CĐ/CT).\n' +
          '  - Casio 580VN X: MENU 9 → 2 → 3 → nhập (1, -3, 0, 2) → tự động báo Local Max (CĐ) và Local Min (CT).\n' +
          '• Kiểm tra đơn điệu (VD: y = x³ + x):\n' +
          '  - Nhấn SHIFT + ∫ (d/dx) nhập x³ + x tại x = 10 hoặc x = -10 → kết quả dương ⇒ đồng biến.\n' +
          '• Tìm TCN (VD: y = (3x - 1)/(x + 2)):\n' +
          '  - Nhập (3X - 1)/(X + 2) → CALC 10^6 = 3 ⇒ y = 3.\n' +
          '• Tìm giao điểm trục tung Oy (Câu 3 TLN):\n' +
          '  - Nhập hàm → CALC 0 = -3.'
      },
      {
        name: '2. Dạng Tọa độ Oxyz & Vectơ',
        rule: 'Áp dụng cho Câu 7–13, 18 (TN), Câu 3 (Đ/S), Câu 2 (TLN).',
        example:
          '• Nhập vectơ a = (1; 0; -2), b = (3; 4; 1):\n' +
          '  - 570VN: MODE 8 → 1 → 1 (3 chiều) nhập a; SHIFT 5 → 1 → 2 nhập b.\n' +
          '  - 580VN X: MENU 5 → 1 → 3 nhập a; OPTN → 1 → 2 → 3 nhập b.\n' +
          '• Tính tích vô hướng a · b:\n' +
          '  - 570VN: SHIFT 5 → 3 (VctA) → SHIFT 5 → 7 (Dot) → SHIFT 5 → 4 (VctB) = 1.\n' +
          '  - 580VN X: OPTN → 3 (VctA) → OPTN → xuống → 2 (Dot Product) → OPTN → 4 (VctB) = 1.\n' +
          '• Tính độ dài |a| (hoặc OM với M(3; -4; 12)):\n' +
          '  - Bấm Abs(VctA): SHIFT + hyp (Abs) → gọi VctA = 13.'
      },
      {
        name: '3. Dạng Thống kê (Khoảng biến thiên, Phương sai, Độ lệch chuẩn)',
        rule: 'Áp dụng cho Câu 14–15 (TN), Câu 4 (Đ/S).',
        example:
          '• Khoảng biến thiên: R = max - min (lấy đầu mút phải lớn nhất trừ đầu mút trái nhỏ nhất).\n' +
          '• Độ lệch chuẩn: s = √(phương sai). Bấm √16 = 4 (nhớ s không bao giờ âm).'
      }
    ],
    tips: [
      'Với máy Casio 580VN X, tính năng giải phương trình bậc 3 tự động xuất ra tọa độ điểm Cực đại / Cực tiểu giúp làm câu hỏi cực trị chỉ mất 5 giây.',
      'Khi bấm tìm Min/Max bằng Table, nếu bị báo "Memory Error" trên 570VN hãy tắt chế độ g(x) bằng cách bỏ trống hàm g(x) hoặc giảm số bước (Step).'
    ]
  });

  // =========================================================================
  // ĐỀ 4: ÔN TẬP HK1 · MỨC KHÓ + CÁCH BẤM MÁY CASIO 570VN & 580VN X
  // =========================================================================
  addBook('Đề 4 · Ôn tập HK1 (Mức Khó)', {
    title: 'Đề 4 (Mức Khó) · Cách làm & Mẹo bấm máy Casio 570VN / 580VN X',
    overview: 'Tổng hợp lời giải bản chất và mẹo bấm máy tính để xử lý nhanh câu hỏi tham số m, tiệm cận xiên, bài toán thực tế tối ưu và Oxyz.',
    vocab: [
      { word: 'Tiệm cận xiên y = ax + b', mean: 'a = lim(x→∞) f(x)/x (CALC 10^6); b = lim(x→∞) [f(x) - ax] (CALC 10^6).' },
      { word: 'Bất phương trình bậc 2 (tìm m)', mean: '570VN: MODE xuống → 1 (INEQ) | 580VN X: MENU A (Inequality) → chọn bậc 2.' },
      { word: 'Góc giữa 2 vectơ', mean: '570VN: SHIFT 5 → tính cos = (a·b)/(|a||b|) rồi SHIFT cos | 580VN X: OPTN → xuống → 3 (Angle) → VctA, VctB.' }
    ],
    grammar: [
      {
        name: '1. Dạng Tham số m & Tiệm cận xiên',
        rule: 'Áp dụng cho Câu 1–5, 11, 13, 16 (TN), Câu 1 & 3 (Đ/S), Câu 3 (TLN).',
        example:
          '• Tìm m để bậc 3 đồng biến trên R (Câu 1):\n' +
          '  - Lập Δ\' = m² - m - 2 ≤ 0 → bấm bất phương trình:\n' +
          '    + 570VN: MODE xuống → 1 → 1 → 4 (≤ 0) → nhập (1, -1, -2) ⇒ -1 ≤ m ≤ 2.\n' +
          '    + 580VN X: MENU A → 2 → 4 (≤ 0) → nhập (1, -1, -2) ⇒ -1 ≤ m ≤ 2 (4 giá trị nguyên).\n' +
          '• Tìm Tiệm cận xiên y = ax + b nhanh (Câu 2: y = (x²+3x+3)/(x+1)):\n' +
          '  - Bước 1: Nhập f(x)/X → CALC 10^6 ≈ 1 ⇒ a = 1.\n' +
          '  - Bước 2: Nhập f(x) - 1·X → CALC 10^6 ≈ 2 ⇒ b = 2. Vậy TCX: y = x + 2.'
      },
      {
        name: '2. Dạng Tối ưu thực tế & Vận tốc lớn nhất',
        rule: 'Áp dụng cho Câu 14 (TN), Câu 4 (Đ/S), Câu 1 (TLN).',
        example:
          '• Vận tốc lớn nhất từ s(t) = -t³ + 6t² + 9t (Câu 14):\n' +
          '  - Nhập hàm đạo hàm v(t) = -3X² + 12X + 9 vào phương trình bậc 2:\n' +
          '    + 580VN X: MENU 9 → 2 → 2 nhập (-3, 12, 9) → máy tự báo Local Max tại X = 2.\n' +
          '    + 570VN: Nhớ công thức đỉnh parabol t = -b/(2a) = -12/(-6) = 2.\n' +
          '• Hộp không nắp cạnh 60cm (Câu 1 TLN):\n' +
          '  - Mẹo nhớ nhanh: x = cạnh / 6 = 60 / 6 = 10 cm.\n' +
          '  - Kiểm tra lại bằng Table: nhập X(60 - 2X)² với Start = 0, End = 30, Step = 1 ⇒ max tại X = 10.'
      },
      {
        name: '3. Dạng Góc & Tọa độ nâng cao Oxyz',
        rule: 'Áp dụng cho Câu 6–10, 12, 15, 17 (TN), Câu 2 (Đ/S), Câu 2 (TLN).',
        example:
          '• Tìm góc giữa hai vectơ a = (1; 1; 0), b = (0; 1; 1):\n' +
          '  - 580VN X (cực nhanh): MENU 5 nhập VctA, VctB → OPTN → xuống → 3 (Angle) → VctA , VctB ) = 60°.\n' +
          '  - 570VN: SHIFT cos ( (VctA Dot VctB) / (Abs(VctA) · Abs(VctB)) ) = 60°.\n' +
          '• Tìm D để ABCD là hình bình hành (Câu 2 TLN):\n' +
          '  - Công thức nhanh: D = A + C - B (tính thẳng trên máy: hoành = 1+0-2 = -1).'
      }
    ],
    tips: [
      'Khi tính góc trên Casio 570/580, luôn kiểm tra góc trên màn hình có chữ D (Degree) chưa trước khi bấm để tránh ra Radian.',
      'Với bài toán khoảng cách giữa 2 điểm cực trị hàm phân thức bậc 2/bậc 1, lấy tọa độ 2 điểm cực trị rồi tính độ dài bằng công thức √((x₂-x₁)² + (y₂-y₁)²).'
    ]
  });

  // =========================================================================
  // ĐỀ 5: ĐỀ TỔNG HỢP HK1 + CÁCH BẤM MÁY CASIO 570VN & 580VN X
  // =========================================================================
  addBook('Đề 5 · Tổng hợp cuối HK1 (Dễ + Khó)', {
    title: 'Đề 5 (Tổng hợp) · Cách làm & Mẹo bấm máy Casio 570VN / 580VN X',
    overview: 'Tổng hợp phương pháp giải nhanh và thao tác máy tính Casio fx-570VN PLUS / fx-580VN X để tối ưu tốc độ làm đề thi cuối HK1.',
    vocab: [
      { word: 'Số điểm cực trị bậc 4 trùng phương', mean: 'y = ax⁴ + bx² + c có 3 cực trị khi ab < 0; có 1 cực trị khi ab ≥ 0.' },
      { word: 'Max a sin x + b cos x', mean: 'Luôn bằng √(a² + b²), min bằng -√(a² + b²).' },
      { word: 'Tâm & Trọng tâm', mean: 'Trọng tâm G = (A+B+C)/3 ⇒ tìm C = 3G - A - B.' }
    ],
    grammar: [
      {
        name: '1. Xử lý nhanh Hàm số & Tiệm cận (Phần I & II)',
        rule: 'Áp dụng cho Câu 1–2, 5, 7, 10, 12–13, 16, 18 (TN), Câu 1 & 3 (Đ/S).',
        example:
          '• Min y = x + 9/x trên (0; +∞) (Câu 13):\n' +
          '  - Bấm Table (570: MODE 7 | 580: MENU 8) nhập X + 9/X, Start = 0.5, End = 10, Step = 0.5 ⇒ thấy nhỏ nhất tại X = 3, f(X) = 6.\n' +
          '• Tìm a + c từ TCĐ và TCN (Câu 16):\n' +
          '  - TCĐ x = -c = 1 ⇒ c = -1; TCN y = a = 2 ⇒ a + c = 1.\n' +
          '• Tìm m để bậc 3 có 2 cực trị (Câu 18):\n' +
          '  - y\' = 3x² - 6mx + 3 = 0 có 2 nghiệm phân biệt ⇔ Δ\' = 9m² - 9 > 0 ⇔ |m| > 1.'
      },
      {
        name: '2. Xử lý nhanh Vectơ, Oxyz & Thống kê',
        rule: 'Áp dụng cho Câu 3–4, 6, 8–9, 11, 14–15, 17 (TN), Câu 2 & 4 (Đ/S).',
        example:
          '• Tìm M ∈ Ox cách đều A(1; 0; 1) và B(0; 1; 1) (Câu 14):\n' +
          '  - Giải phương trình MA² - MB² = 0 bằng SHIFT CALC (SOLVE) trên cả 570VN & 580VN X:\n' +
          '    Nhập (X-1)² + 1 - (X² + 1 + 1) → SHIFT CALC → = ⇒ X = 0.\n' +
          '• Thống kê (Câu 8, 15 TN & Câu 4 Đ/S):\n' +
          '  - Cộng/trừ cùng 1 hằng số cho toàn bộ dữ liệu KHÔNG làm đổi phương sai và độ lệch chuẩn.'
      },
      {
        name: '3. Lời giải & Bấm máy Phần III (Trả lời ngắn)',
        rule: 'Đáp án chuẩn: Câu 1 = 39 | Câu 2 = 4,4 | Câu 3 = 0',
        example:
          '• Câu 1: v(t) = -3t² + 18t + 12. Nhập vào MENU 9 → 2 → 2 (580VN X) ra Max = 39 tại t = 3 (570VN: tính v(3) với t = -18/(-6) = 3).\n' +
          '• Câu 2: I = ((1+5)/2; (2+4)/2; (3-1)/2) = (3; 3; 1). Bấm √(3² + 3² + 1²) = √19 ≈ 4,358 → làm tròn 4,4.\n' +
          '• Câu 3: Δ\' = m² - 4 ≤ 0 ⇒ bấm bất phương trình bậc 2 ra -2 ≤ m ≤ 2 ⇒ m ∈ {-2, -1, 0, 1, 2} ⇒ tổng = 0.'
      }
    ],
    tips: [
      'Luôn ưu tiên giải bằng máy tính đối với câu hỏi tìm giá trị cụ thể (Min/Max, vận tốc, góc, độ dài, phương trình) và chỉ giải tay với câu hỏi tham số hoặc lý thuyết.',
      'Trong phòng thi, nếu dùng máy 580VN X hãy bật chế độ Table 1 hàm f(x) (MENU → SETUP → xuống → Table → f(x)) để mở rộng bảng lên tới 45 dòng.'
    ]
  });
})();
