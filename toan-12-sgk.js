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
})();
