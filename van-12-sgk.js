// [TAG: VAN-12-SGK-HK1] Tóm tắt SGK & đề cương Ngữ văn 12 (từ Ôn tập cuối kì 1.pdf)
(() => {
  const SUBJ = 'Văn 12';
  const SGK = window.SGK || (window.SGK = []);

  const pushBook = book => SGK.push({
    sub: SUBJ,
    labels: {
      vocab: 'I. Khái niệm & Dạng câu hỏi',
      grammar: 'II. Phương pháp & Dàn ý',
      tips: 'III. Lưu ý & Câu văn gợi ý'
    },
    ...book
  });

  // 1. Đọc hiểu 1 — Nghị luận
  pushBook({
    u: 'Đọc hiểu 1 · Nghị luận (Giá trị của sự kiên trì)',
    title: 'Đọc hiểu: Văn bản nghị luận',
    overview: 'Thuyết phục người đọc về một vấn đề, quan điểm hoặc tư tưởng bằng lí lẽ và bằng chứng.',
    vocab: [
      { word: 'Luận đề', pos: 'khái niệm', mean: 'Vấn đề chính được bàn luận.' },
      { word: 'Luận điểm', pos: 'khái niệm', mean: 'Ý kiến cụ thể làm sáng tỏ luận đề.' },
      { word: 'Lí lẽ & Bằng chứng', pos: 'thành tố', mean: 'Phân tích giải thích để bảo vệ luận điểm; dẫn chứng thực tế, lịch sử, đời sống, sách báo.' },
      { word: 'Thao tác lập luận', pos: '6 dạng', mean: 'Giải thích, phân tích, chứng minh, bình luận, so sánh, bác bỏ.' }
    ],
    grammar: [
      { name: 'Xác định luận đề / luận điểm', rule: 'Nêu vấn đề trung tâm hoặc chỉ ra ý chính được triển khai.' },
      { name: 'Nhận xét quan điểm / Thông điệp', rule: 'Đánh giá tính đúng đắn, sức thuyết phục; nêu bài học nhận thức và hành động.' }
    ],
    tips: [
      'Câu hỏi nêu quan điểm cá nhân cần đủ quan điểm, lí giải và dẫn chứng phù hợp.',
      'Trả lời đúng trọng tâm, không viết lan man.'
    ]
  });

  // 2. Đọc hiểu 2 — Thơ
  pushBook({
    u: 'Đọc hiểu 2 · Thơ (Mùa xuân trong mắt mẹ)',
    title: 'Đọc hiểu: Văn bản thơ',
    overview: 'Nắm thể thơ, nhân vật/chủ thể trữ tình, hình ảnh, từ ngữ, mạch cảm xúc, chủ đề và biện pháp tu từ.',
    vocab: [
      { word: 'So sánh / Nhân hóa', pos: 'BPTT', mean: 'Cụ thể, sinh động; làm sự vật có hồn, gần gũi.' },
      { word: 'Ẩn dụ / Hoán dụ', pos: 'BPTT', mean: 'Tăng sức gợi hình, gợi cảm, hàm súc; tạo liên tưởng.' },
      { word: 'Điệp từ, điệp ngữ / Đối lập / Liệt kê', pos: 'BPTT', mean: 'Nhấn mạnh cảm xúc; làm nổi bật mâu thuẫn; nhấn mạnh sự phong phú.' },
      { word: 'Câu hỏi tu từ / Nói mỉa / Nghịch ngữ', pos: 'BPTT', mean: 'Bộc lộ cảm xúc, tạo suy ngẫm.' }
    ],
    grammar: [
      { name: 'Công thức 3 bước phân tích BPTT', rule: '1) Gọi tên BPTT → 2) Chỉ từ ngữ, hình ảnh → 3) Nêu tác dụng nội dung, tư tưởng và hình thức nghệ thuật.' }
    ],
    tips: [
      'Đọc kĩ văn bản trước khi trả lời; câu phân tích phải có dẫn chứng và tác dụng.'
    ]
  });

  // 3. Đọc hiểu 3 — Truyện
  pushBook({
    u: 'Đọc hiểu 3 · Truyện (Chiếc đèn cũ)',
    title: 'Đọc hiểu: Văn bản truyện',
    overview: 'Chú ý cốt truyện, tình huống truyện, nhân vật, ngôi kể, điểm nhìn, lời kể/lời nhân vật và chi tiết nghệ thuật.',
    vocab: [
      { word: 'Ngôi kể & Điểm nhìn', pos: 'kĩ thuật', mean: 'Ngôi thứ nhất hoặc thứ ba; vị trí, góc độ quan sát và kể chuyện.' },
      { word: 'Chi tiết nghệ thuật', pos: 'kĩ thuật', mean: 'Chi tiết có ý nghĩa quan trọng trong việc thể hiện chủ đề.' }
    ],
    grammar: [
      { name: 'Các dạng câu hỏi thường gặp', rule: 'Ngôi kể/điểm nhìn, tóm tắt sự việc, tâm trạng/tính cách nhân vật, tình huống truyện, ý nghĩa chi tiết, chủ đề, bài học.' }
    ],
    tips: [
      'Câu hỏi vận dụng cần suy nghĩ riêng và lí giải hợp lí.'
    ]
  });

  // 4. Làm văn — NLXH & NLVH
  pushBook({
    u: 'Làm văn · Dàn ý (NLXH & NLVH)',
    title: 'Làm bài văn: NLXH & NLVH',
    overview: 'Cấu trúc bài nghị luận xã hội, nghị luận văn học và câu văn gợi ý theo đề cương.',
    grammar: [
      {
        name: 'Cấu trúc Nghị luận xã hội',
        rule: 'Mở bài → Giải thích → Bàn luận → Dẫn chứng → Mở rộng (phản đề/đa chiều) → Bài học → Kết bài.'
      },
      {
        name: 'Cấu trúc Nghị luận văn học',
        rule: 'Mở bài → Khái quát (hoàn cảnh, vị trí, nội dung chung) → Phân tích (nội dung & nghệ thuật) → Đánh giá → Kết bài.'
      },
      {
        name: 'Chủ đề NLXH & Đề luyện tập trọng tâm',
        rule: 'Kiên trì, lòng nhân ái, trách nhiệm tuổi trẻ, khát vọng sống, tự học, ứng xử MXH; NLVH: nhân vật Tràng (Vợ nhặt - Kim Lân), Quê hương, Bài thơ về tiểu đội xe không kính.'
      }
    ],
    tips: [
      'NLXH: không chỉ kể dẫn chứng mà phải phân tích; có phản đề/mở rộng và bài học gắn với bản thân.',
      'NLVH: không kể lại toàn bộ cốt truyện; kết hợp hài hòa nội dung và nghệ thuật.',
      'Mở bài gợi ý: "Thơ ca là tiếng nói của tâm hồn, nơi con người gửi gắm những tình cảm và suy tư sâu sắc."',
      'Kết bài gợi ý: "Đoạn thơ khép lại nhưng dư âm cảm xúc vẫn còn đọng mãi trong lòng người đọc."'
    ]
  });
})();
