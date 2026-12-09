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
