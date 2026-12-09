// [TAG: SGK-SINH-12] Mẹo làm nhanh & phương án giải Bài 12.1 - 12.3
(() => {
  // Đổi 'Sinh 12' cho trùng chính xác với giá trị sub trong sinh-12.js (VD: 'Sinh học 12')
  const SUBJ = 'Sinh học 12';
  const SGK = window.SGK || (window.SGK = []);

  const addBook = (u, data) => SGK.push({ sub: SUBJ, u, ...data });

  addBook('Bài 12.1 · Đột biến cấu trúc NST', {
    title: 'Mẹo nhận diện & phương án giải nhanh · Đột biến cấu trúc NST',
    overview: 'Tóm tắt 4 dạng đột biến cấu trúc NST, mẹo nhìn trình tự/hình vẽ và cách tránh bẫy câu hỏi lý thuyết.',
    vocab: [],
    grammar: [
      {
        name: '1. Mất đoạn & Lặp đoạn',
        rule: 'Mất đoạn: mất đi 1 đoạn NST (NST ngắn lại, giảm số gen, thường giảm sức sống/gây chết). Lặp đoạn: lặp lại 1 đoạn NST (NST dài hơn, tăng số gen).',
        example:
          'Phương án làm nhanh:\n' +
          '• Thấy NST ngắn hơn hoặc thiếu chữ cái/đoạn → Mất đoạn.\n' +
          '• Thấy đoạn/gen xuất hiện lặp lại → Lặp đoạn.\n' +
          '• Trao đổi chéo không cân ở kì đầu giảm phân I tạo ra đồng thời mất đoạn và lặp đoạn.',
        note: 'Bẫy: Lặp đoạn không luôn làm tăng khả năng sinh sản; trên NST mang gen dị hợp có thể làm 2 alen của cùng 1 gen nằm trên 1 NST đơn.'
      },
      {
        name: '2. Đảo đoạn & Chuyển đoạn',
        rule: 'Đảo đoạn: đứt 1 đoạn, quay 180° rồi gắn lại (đổi trật tự gen, không mất/thêm gen). Chuyển đoạn: đổi đoạn giữa 2 NST không tương đồng hoặc trong 1 NST.',
        example:
          'Phương án làm nhanh:\n' +
          '• Câu hỏi "không làm thay đổi số lượng và thành phần gen trên 1 NST" → Chọn đảo đoạn và chuyển đoạn trên cùng 1 NST.\n' +
          '• Đảo đoạn quanh tâm là đảo đoạn có kẹp tâm động (thường ký hiệu dấu chấm).',
        note: 'Bẫy: Đột biến cấu trúc NST xảy ra ở cả NST thường và NST giới tính; không phải nguồn nguyên liệu chủ yếu của tiến hóa.'
      }
    ],
    tips: [
      'So sánh trực tiếp trình tự gen trước và sau đột biến để khoanh nhanh dạng biến đổi.',
      'Đảo đoạn giữ nguyên số lượng gen nhưng làm thay đổi vị trí gen nên vẫn có thể làm gen ngừng hoạt động.'
    ]
  });

  addBook('Bài 12.2 · Đột biến lệch bội', {
    title: 'Mẹo nhận diện & phương án giải nhanh · Đột biến lệch bội',
    overview: 'Công thức bộ NST lệch bội, cách quy đổi từ nhóm gen liên kết và các hội chứng/bẫy hay gặp.',
    vocab: [],
    grammar: [
      {
        name: '1. Công thức số NST lệch bội',
        rule: 'Gọi n là số nhóm gen liên kết (bộ đơn bội). Lưỡng bội: 2n | Thể không: 2n - 2 | Thể một: 2n - 1 | Thể ba: 2n + 1 | Thể bốn: 2n + 2.',
        example:
          'Phương án làm nhanh:\n' +
          '• Đề cho k nhóm gen liên kết → n = k → tính 2n rồi mới cộng/trừ.\n' +
          '• 1 NST không phân li ở kì sau nguyên phân → tạo 2 tế bào con (2n + 1) và (2n - 1).\n' +
          '• Kì sau nguyên phân của thể ba (2n + 1 NST kép) → có 2 × (2n + 1) NST đơn.',
        note: 'Thể một và thể ba có số NST lệch nhau 2 đơn vị (2n - 1 và 2n + 1).'
      },
      {
        name: '2. Hội chứng ở người & bẫy đề',
        rule: 'Thể ba ở người: Down (3 NST 21, 47 NST), Klinefelter (XXY, 47 NST), Edwards (3 NST 18). Thể một ở người: Turner (XO, 45 NST).',
        example:
          'Phương án làm nhanh:\n' +
          '• Hội chứng Down và Klinefelter đều thuộc dạng thể ba (2n + 1).\n' +
          '• Châu chấu đực có cặp giới tính XO → 23 NST là 2n - 1, suy ra 2n = 24.',
        note: 'Bẫy: AIDS là do virus HIV gây ra, không phải đột biến lệch bội.'
      }
    ],
    tips: [
      'Đọc kỹ đề hỏi "số lượng NST" hay "số loại đột biến thể ba" (số loại thể ba tối đa bằng n).',
      'Lệch bội xảy ra ở cả NST thường và NST giới tính, trong nguyên phân hoặc giảm phân.'
    ]
  });

  addBook('Bài 12.3 · Đột biến đa bội', {
    title: 'Mẹo nhận diện & phương án giải nhanh · Đột biến đa bội',
    overview: 'Phân biệt tự đa bội và dị đa bội, mẹo tính số NST và cách tránh bẫy về quả không hạt / sinh sản.',
    vocab: [],
    grammar: [
      {
        name: '1. Tự đa bội (3n, 4n, 5n, 6n...)',
        rule: 'Tăng nguyên lần bộ NST đơn bội của cùng 1 loài. Đa bội chẵn (4n, 6n...) thường hữu thụ; đa bội lẻ (3n, 5n...) thường bất thụ.',
        example:
          'Phương án làm nhanh:\n' +
          '• Dùng colchicin ức chế thoi vô sắc gây gấp đôi bộ NST.\n' +
          '• Đa bội hóa hợp tử AA, Aa, aa chỉ tạo kiểu gen tứ bội đồng đều (AAAA, AAaa, aaaa), không tạo AAAa.\n' +
          '• Quả không hạt chủ yếu ứng dụng từ đột biến đa bội lẻ (như tam bội 3n).',
        note: 'Bẫy: Tứ bội (4n) vẫn hữu thụ và vẫn cho hạt; đa bội ít gặp ở động vật vì gây rối loạn xác định giới tính/chết ở phôi.'
      },
      {
        name: '2. Dị đa bội / Song nhị bội (2nA + 2nB)',
        rule: 'Mang bộ NST lưỡng bội của 2 loài khác nhau (hình thành do lai xa + đa bội hóa hoặc lai tế bào), thường hữu thụ.',
        example:
          'Phương án làm nhanh:\n' +
          '• Thể song nhị bội có bộ NST 2nA + 2nB → giao tử bình thường có nA + nB.\n' +
          '• Cải củ (2n = 18) × cải bắp (2n = 18) → con lai 18 NST (bất thụ) → đa bội hóa tạo thể song nhị bội 36 NST (hữu thụ).',
        note: 'Bẫy: Không phải mọi đột biến số lượng NST đều làm tăng ADN (lệch bội mất NST làm giảm ADN).'
      }
    ],
    tips: [
      'Phân biệt nhanh: cùng 1 loài (3n, 4n...) là tự đa bội; ghép 2 loài khác nhau (2nA + 2nB) là dị đa bội.',
      'Đột biến số lượng NST làm thay đổi số NST trong tế bào, không làm đổi số lượng gen trên mỗi NST.'
    ]
  });
})();
