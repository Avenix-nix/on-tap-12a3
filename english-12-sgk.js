// [TAG: SGK-ENGLISH-12] Kho nội dung kiến thức kiểu SGK cho môn Tiếng Anh 12
(() => {
  const SUBJ = 'Tiếng Anh 12';
  const SGK = window.SGK || (window.SGK = []);

  // Hàm rút gọn thêm 1 bài học vào window.SGK
  // u: tên Unit/Bài (khớp với q.u bên english-12.js để tự liên kết nút xem SGK)
  const addBook = (u, data) => SGK.push({ sub: SUBJ, u, ...data });

  // =========================================================================
  // UNIT 3: GREEN LIVING
  // =========================================================================
  addBook('Unit 3 · Green living', {
    title: 'Unit 3: Green Living (Sống xanh)',
    overview: 'Chủ đề xoay quanh bảo vệ môi trường, giảm dấu chân carbon, thói quen sống xanh và các động từ đi với giới từ (verbs with prepositions).',
    vocab: [
      { word: 'notice', pos: 'n / v', mean: '(n) bảng thông báo, sự chú ý; (v) chú ý, nhận thấy', ex: 'Did you notice the new recycling bins at school?' },
      { word: 'ecotour', pos: 'n', mean: 'chuyến du lịch sinh thái', ex: 'We joined an ecotour to learn about local wildlife.' },
      { word: 'raise awareness', pos: 'v phr', mean: 'nâng cao nhận thức, ý thức', ex: 'The campaign aims to raise awareness of plastic waste.' },
      { word: 'carbon footprint', pos: 'n phr', mean: 'lượng khí thải carbon (dấu chân carbon)', ex: 'Walking or cycling helps reduce your carbon footprint.' },
      { word: 'resource', pos: 'n', mean: 'tài nguyên, nguồn lực', ex: 'Water is a precious natural resource.' },
      { word: 'efficiently', pos: 'adv', mean: 'một cách hiệu quả, tiết kiệm', ex: 'Modern appliances use energy more efficiently.' },
      { word: 'decompose', pos: 'v', mean: 'phân hủy', ex: 'Plastic bags take hundreds of years to decompose.' },
      { word: 'reusable bottle', pos: 'n phr', mean: 'chai tái sử dụng', ex: 'Bring a reusable bottle instead of buying bottled water.' },
      { word: 'work out', pos: 'vp', mean: 'tập thể dục; giải quyết, tìm ra cách', ex: 'She works out every morning to stay healthy.' },
      { word: 'carry out', pos: 'vp', mean: 'thực hiện, tiến hành (kế hoạch/nghiên cứu)', ex: 'Students carried out a survey on green habits.' },
      { word: 'turn on / turn off', pos: 'vp', mean: 'bật, mở / tắt (thiết bị, đèn, nước)', ex: 'Remember to turn off the lights before leaving.' },
      { word: 'look after / look up / look for', pos: 'vp', mean: 'chăm sóc / tra cứu / tìm kiếm', ex: 'We should look after our local environment.' }
    ],
    grammar: [
      {
        name: '1. Động từ đi kèm giới từ (Verbs with prepositions)',
        rule: 'Một số động từ luôn đi với giới từ cố định để tạo nghĩa hoàn chỉnh:\n• Nhóm với ABOUT: ask about (hỏi về), care about (quan tâm), talk about (nói về), think about (nghĩ về), learn about (tìm hiểu về).\n• Nhóm với FOR: ask for (xin), apply for (nộp đơn xin), apologise for (xin lỗi vì), wait for (chờ), prepare for (chuẩn bị cho).\n• Nhóm với ON: agree on (đồng ý về), base on (dựa trên), depend on / rely on (phụ thuộc, dựa vào).\n• Nhóm với TO: introduce to (giới thiệu cho), refer to (đề cập đến), respond to (phản hồi), listen to (lắng nghe), explain to (giải thích cho).',
        example: '• Many species depend on clean forests to survive.\n• He apologised for throwing trash on the ground.',
        note: 'Sau giới từ (about, for, on, to...) nếu là động từ thì luôn chia ở dạng V-ing (ví dụ: think about recycling).'
      },
      {
        name: '2. Mệnh đề quan hệ thay thế cả mệnh đề trước (Which)',
        rule: 'Dùng đại từ quan hệ “which” (có dấu phẩy phía trước) để thay thế cho toàn bộ ý của cả mệnh đề đứng trước nó.',
        example: '• More students are cycling to school, which helps reduce air pollution.',
        note: 'Bắt buộc có dấu phẩy trước “which” trong dạng này; không dùng “that” thay thế.'
      }
    ],
    tips: [
      'Phân biệt look for (tìm kiếm đồ/người bị mất) và look up (tra cứu từ điển, thông tin).',
      'Khi gặp cụm “explain sth to sb”: luôn có “to” trước người nghe (không nói explain me).'
    ]
  });

  // =========================================================================
  // UNIT 4: URBANISATION
  // =========================================================================
  addBook('Unit 4 · Urbanisation', {
    title: 'Unit 4: Urbanisation (Đô thị hóa)',
    overview: 'Chủ đề về quá trình mở rộng đô thị, hạ tầng thành phố, đời sống cư dân địa phương và thì Hiện tại hoàn thành / So sánh kép.',
    vocab: [
      { word: 'urbanisation', pos: 'n', mean: 'sự đô thị hóa', ex: 'Rapid urbanisation has changed the face of the city.' },
      { word: 'neighbourhood', pos: 'n', mean: 'khu phố, vùng lân cận', ex: 'There is a new park in our neighbourhood.' },
      { word: 'urban', pos: 'adj', mean: 'thuộc đô thị, thành thị (trái nghĩa: rural)', ex: 'Urban areas often have better public transport.' },
      { word: 'convenience store', pos: 'n phr', mean: 'cửa hàng tiện lợi', ex: 'You can buy snacks at the convenience store on the corner.' },
      { word: 'local residents', pos: 'n phr', mean: 'cư dân địa phương', ex: 'Local residents welcomed the new subway line.' },
      { word: 'rush hour', pos: 'n phr', mean: 'giờ cao điểm', ex: 'Traffic jams happen every day during rush hour.' },
      { word: 'exhibition', pos: 'n', mean: 'cuộc triển lãm, buổi trưng bày', ex: 'We visited an exhibition on modern city design.' },
      { word: 'bring back', pos: 'vp', mean: 'mang lại, gợi lại, khôi phục', ex: 'Old photos bring back memories of the town.' },
      { word: 'date back (to)', pos: 'vp', mean: 'có từ xa xưa, bắt nguồn từ', ex: 'This ancient pagoda dates back to the 17th century.' },
      { word: 'focus on', pos: 'vp', mean: 'tập trung vào', ex: 'The city plans to focus on building green spaces.' },
      { word: 'get around', pos: 'vp', mean: 'đi lại, di chuyển (quanh khu vực)', ex: 'Buses make it easy to get around the city.' },
      { word: 'architecture', pos: 'n', mean: 'kiến trúc', ex: 'The city is famous for its mix of old and new architecture.' },
      { word: 'modernize', pos: 'v', mean: 'hiện đại hóa', ex: 'They are working to modernize the railway system.' },
      { word: 'infrastructure', pos: 'n', mean: 'cơ sở hạ tầng (đường sá, điện, nước...)', ex: 'Good infrastructure attracts more investment.' },
      { word: 'craft', pos: 'n', mean: 'nghề thủ công, đồ thủ công mỹ nghệ', ex: 'Traditional crafts are still preserved in nearby villages.' }
    ],
    grammar: [
      {
        name: '1. Thì Hiện tại hoàn thành (Present Perfect)',
        rule: 'Công thức: S + have / has + V3/ed\nDùng để diễn tả sự thay đổi từ quá khứ kéo dài đến hiện tại (rất hay gặp trong chủ đề đô thị hóa) hoặc hành động đã xảy ra nhưng không rõ thời điểm.',
        example: '• The town has grown rapidly over the past ten years.\n• Many high-rise buildings have been built in this area.',
        note: 'Dấu hiệu nhận biết: since, for, so far, recently, over the past/last + thời gian.'
      },
      {
        name: '2. So sánh kép (Double comparatives)',
        rule: 'Cấu trúc “Càng... càng...”: The + so sánh hơn + S + V, the + so sánh hơn + S + V.',
        example: '• The bigger the city gets, the more crowded the streets become.\n• The more modern the infrastructure is, the easier it is to get around.',
        note: 'Tính từ/trạng từ ngắn thêm -er; tính từ/trạng từ dài dùng more + adj/adv.'
      }
    ],
    tips: [
      'Chú ý chính tả dễ nhầm: architecture (chữ u trước re), infrastructure (chữ u trước re), urbanisation (có thể viết urbanization).',
      'Cụm “date back” thường đi với giới từ “to” + mốc thời gian.'
    ]
  });
})();
