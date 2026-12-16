// [TAG: SGK-SINH-12] Mẹo làm nhanh & phương án giải Bài 12.1 - 12.3
(() => {
  // Đổi 'Sinh 12' cho trùng chính xác với giá trị sub trong sinh-12.js (VD: 'Sinh học 12')
  const SUBJ = 'Sinh học 12';
  const SGK = window.SGK || (window.SGK = []);

  const addBook = (u, data) => SGK.push({ sub: SUBJ, u, ...data });

    addBook('Bài 1 · DNA và cơ chế tái bản DNA (Phần 1)', {
    title: 'Mẹo nhận diện & phương án giải nhanh · Cấu tạo DNA',
    overview: 'Nắm nhanh cấu trúc mạch kép, nguyên tắc bổ sung và công thức quy đổi chiều dài – số nu – liên kết hydrogen.',
    vocab: [],
    grammar: [
      {
        name: '1. Cấu tạo & Nguyên tắc bổ sung (NTBS)',
        rule: 'DNA mạch kép gồm 2 mạch song song, ngược chiều (3\'→5\' và 5\'→3\'). Đơn phân là 4 loại nu (A, T, G, C). NTBS: A = T (2 liên kết H), G = C (3 liên kết H) → A + G = T + C = 50% N.',
        example:
          'Phương án làm nhanh:\n' +
          '• Đọc mạch bổ sung: đổi A↔T, G↔C rồi đảo chiều (3\'↔5\').\n' +
          '• %G = 50% - %A (hoặc 50% - %T).\n' +
          '• RNA dùng Uracil (U), không có Thymine (T).',
        note: 'Bẫy: Liên kết cộng hóa trị nằm dọc theo mạch đơn; liên kết hydrogen nối giữa 2 mạch bổ sung.'
      },
      {
        name: '2. Công thức L, N, chu kì xoắn (C) & liên kết H',
        rule: '1 nu ≈ 3,4 Å = 0,34 nm. 1 chu kì xoắn = 10 cặp nu = 20 nu, cao 34 Å = 3,4 nm. Tổng nu: N = 2 × (L / 3,4) = 20 × C. Liên kết hydrogen: H = 2A + 3G.',
        example:
          'Phương án làm nhanh:\n' +
          '• Đổi đơn vị trước khi tính: 1 nm = 10 Å; 1 µm = 10.000 Å.\n' +
          '• Biết L (Å) → số nu trên 1 mạch = L / 3,4 → nhân 2 ra N.\n' +
          '• Biết số cặp A-T và G-C → H = 2×(số cặp A-T) + 3×(số cặp G-C).',
        note: 'Bẫy: Nhầm chiều cao 1 chu kì xoắn (3,4 nm = 34 Å) với khoảng cách 2 nu (0,34 nm = 3,4 Å).'
      }
    ],
    tips: [
      'Luôn đổi về cùng đơn vị (thường là Å) trước khi áp dụng công thức L và N.',
      'Tính A, G theo số lượng hoặc % trước rồi mới thế vào H = 2A + 3G.'
    ]
  });

  addBook('Bài 1 · DNA và cơ chế tái bản DNA (Phần 2)', {
    title: 'Mẹo nhận diện & phương án giải nhanh · Cơ chế tái bản DNA',
    overview: 'Tóm tắt chiều tổng hợp 5\'→3\', vai trò enzyme, nguyên tắc bán bảo tồn và công thức nhân đôi k lần.',
    vocab: [],
    grammar: [
      {
        name: '1. Chiều tổng hợp, enzyme & nguyên tắc nhân đôi',
        rule: 'Diễn ra ở pha S (kì trung gian). DNA polymerase chỉ tổng hợp mạch mới theo chiều 5\'→3\'. Mạch khuôn 3\'→5\' tổng hợp liên tục; mạch khuôn 5\'→3\' tổng hợp gián đoạn (đoạn Okazaki). Nguyên tắc bổ sung + bán bảo tồn (mỗi DNA con có 1 mạch cũ, 1 mạch mới).',
        example:
          'Phương án làm nhanh:\n' +
          '• RNA polymerase tổng hợp đoạn mồi (tạo đầu 3\'-OH tự do).\n' +
          '• DNA polymerase kéo dài mạch mới (5\'→3\').\n' +
          '• Ligase nối các đoạn Okazaki thành mạch hoàn chỉnh.',
        note: 'Bẫy: Mạch mới luôn kéo dài theo chiều 5\'→3\', không bao giờ theo chiều 3\'→5\'.'
      },
      {
        name: '2. Công thức nhân đôi DNA liên tiếp k lần',
        rule: 'Từ 1 DNA mẹ nhân đôi k lần: số DNA con = 2^k; số nu môi trường cung cấp = N × (2^k - 1); số mạch đơn mới = 2^(k+1) - 2.',
        example:
          'Phương án làm nhanh:\n' +
          '• Mỗi loại nu môi trường cung cấp: A_mt = T_mt = A × (2^k - 1); G_mt = C_mt = G × (2^k - 1).\n' +
          '• Biết số nu trên 1 mạch (A1, T1, G1, C1) → A = T = A1 + T1; G = C = G1 + C1.',
        note: 'Bẫy: Câu hỏi có DNA con bị hỏng/mất ở lần nhân đôi trước thì chỉ lấy số DNA còn sống nhân 2 ở lần sau.'
      }
    ],
    tips: [
      'Gặp câu hỏi chạc chữ Y: xác định chiều 5\'→3\' của mạch mới trước rồi suy ra mạch liên tục hay Okazaki.',
      'Nhân đôi 1 lần thì (2^1 - 1) = 1 nên lượng nu môi trường cung cấp bằng đúng số nu của DNA ban đầu.'
    ]
  });

     addBook('Bài 2 · Gene, hệ gene và quá trình truyền đạt thông tin di truyền', {
    title: 'Mẹo nhận diện & phương án giải nhanh · Gene, Phiên mã & Dịch mã',
    overview: 'Tổng hợp cấu trúc gene phân mảnh/không phân mảnh, chiều phiên mã – dịch mã, quy tắc đọc bộ ba và công thức tính nhanh.',
    vocab: [],
    grammar: [
      {
        name: '1. Cấu trúc gene & Phiên mã',
        rule: 'Gene gồm vùng điều hòa (đầu 3\' mạch gốc, khởi động phiên mã), vùng mã hóa và vùng kết thúc. Nhân thực có gene phân mảnh (exon mã hóa xen kẽ intron không mã hóa); cắt intron, nối exon tạo mRNA trưởng thành. RNA polymerase trượt trên mạch gốc 3\'→5\' tổng hợp RNA theo chiều 5\'→3\' (NTBS: A-U, T-A, G-C, C-G).',
        example:
          'Phương án làm nhanh:\n' +
          '• Có exon xen kẽ intron → gene phân mảnh (sinh vật nhân thực), không có ở vi khuẩn E. coli.\n' +
          '• Có phiên mã ngược (RNA → DNA) → virus có hệ gen RNA.\n' +
          '• Viết trình tự mRNA từ mạch gốc: đổi chiều 3\'↔5\' và đổi A→U, T→A, G→C, C→G.',
        note: 'Bẫy: Nhân sơ dịch mã trực tiếp mRNA sau phiên mã; nhân thực phải hoàn thiện mRNA trong nhân trước khi ra tế bào chất.'
      },
      {
        name: '2. Mã di truyền, Dịch mã & Công thức nhanh',
        rule: 'Mã di truyền đọc theo chiều 5\'→3\', bộ ba (3 nu liên tiếp), có tính phổ biến, đặc hiệu và thoái hóa (nhiều bộ ba mã hóa 1 aa). Dịch mã gồm mở đầu (AUG → fMet ở nhân sơ, Met ở nhân thực), kéo dài (tRNA mang anticodon khớp codon 5\'→3\', gắn aa tạo liên kết peptide), kết thúc (gặp UAA, UAG, UGA).',
        example:
          'Phương án làm nhanh:\n' +
          '• Tính chiều dài gene mã hóa protein hoàn chỉnh có k aa: số bộ ba mã hóa = k + 2 (gồm k aa + 1 aa mở đầu + 1 bộ ba kết thúc) → L = (k + 2) × 3 × 3,4 (Å).\n' +
          '• 1 ribosome trượt qua 1 lần tạo 1 chuỗi polypeptide; nhiều ribosome cùng trượt (polysome) tăng năng suất protein cùng loại.',
        note: 'Bẫy: Protein hoàn chỉnh thường đã cắt bỏ amino acid mở đầu; đọc kỹ đề hỏi "protein hoàn chỉnh" hay "số bộ ba".'
      }
    ],
    tips: [
      'Luôn xác định đầu 5\' và 3\' trước khi suy mạch gốc, mRNA hoặc dịch bộ ba.',
      'Phân biệt nhanh: codon nằm trên mRNA (5\'→3\'), anticodon nằm trên tRNA, mã bộ ba gốc trên DNA.'
    ]
  });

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
