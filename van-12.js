// [TAG: VAN-12-FULL-PDF] Trọn bộ câu hỏi từ file "Ôn tập cuối kì 1.pdf"
(() => {
  const SUBJ = 'Văn 12';
  const Q = window.Q || (window.Q = []);
  const G_NAME = 'Ôn tập cuối kì 1';
  let curU = '';
  let curPassage = '';

  const push = item => Q.push({
    ...item,
    sub: SUBJ,
    g: G_NAME,
    u: item.u || curU,
    passage: item.passage !== undefined ? item.passage : curPassage
  });

  const m = (s, q, o, a, e, u = curU) => push({ t: 'm', s, q, o, a, e, u });
  const t = (s, q, st, e, u = curU) => push({ t: 't', s, q, st, e, u });
  const e = (s, q, guide, ex = '', u = curU) => push({ t: 'e', s, q, guide, e: ex, u });

  // =========================================================================
  // ĐỌC HIỂU 1: VĂN BẢN NGHỊ LUẬN — "GIÁ TRỊ CỦA SỰ KIÊN TRÌ"
  // =========================================================================
  curU = 'Đọc hiểu 1 · Nghị luận (Giá trị của sự kiên trì)';
  curPassage =
    'Thành công không phải lúc nào cũng đến từ những tài năng xuất chúng hay những cơ hội đặc biệt. Đôi khi, thành công được tạo nên từ những nỗ lực nhỏ bé nhưng bền bỉ mỗi ngày.\n' +
    'Kiên trì là khả năng theo đuổi mục tiêu dù gặp khó khăn, thử thách. Người kiên trì không dễ dàng bỏ cuộc trước thất bại mà biết nhìn nhận sai lầm, rút ra kinh nghiệm và tiếp tục cố gắng. Mỗi lần vấp ngã là một lần con người có thêm cơ hội để trưởng thành.\n' +
    'Tuy nhiên, kiên trì không có nghĩa là cố chấp. Chúng ta cần biết điều chỉnh phương pháp, thay đổi cách làm khi nhận ra hướng đi chưa phù hợp. Sự kiên trì chỉ thực sự có ý nghĩa khi đi cùng với nhận thức đúng đắn và hành động tích cực.\n' +
    'Vì vậy, mỗi người trẻ cần rèn luyện tính kiên trì từ những việc nhỏ nhất: hoàn thành nhiệm vụ học tập, giữ lời hứa, vượt qua sự lười biếng và không ngừng hoàn thiện bản thân.';

  e('Tự luận ngắn', '1. Xác định vấn đề nghị luận chính của văn bản.',
    ['Bàn về giá trị và ý nghĩa của sự kiên trì trong cuộc sống.'], 'Gợi ý theo đề cương PDF.');
  e('Tự luận ngắn', '2. Theo văn bản, kiên trì là gì?',
    ['Kiên trì là khả năng theo đuổi mục tiêu dù gặp khó khăn, thử thách.'], '');
  e('Tự luận ngắn', '3. Chỉ ra hai biểu hiện của người có tính kiên trì.',
    ['Không dễ dàng bỏ cuộc; biết nhìn nhận sai lầm, rút ra kinh nghiệm và tiếp tục cố gắng.'], '');
  e('Tự luận ngắn', '4. Vì sao tác giả cho rằng kiên trì không có nghĩa là cố chấp?',
    ['Vì con người cần biết thay đổi phương pháp, điều chỉnh hướng đi khi cách làm chưa phù hợp.'], '');
  m('Nhận biết', '5. Thao tác lập luận được sử dụng chủ yếu trong đoạn văn thứ hai là:',
    ['Giải thích kết hợp phân tích', 'Bác bỏ kết hợp so sánh', 'Chứng minh kết hợp bình luận', 'So sánh kết hợp giải thích'],
    0, 'Đoạn 2 giải thích khái niệm kiên trì rồi phân tích biểu hiện.');
  e('Vận dụng', '6. Anh/chị có đồng tình với ý kiến: “Sự kiên trì chỉ thực sự có ý nghĩa khi đi cùng với nhận thức đúng đắn và hành động tích cực” không?',
    ['Đồng tình.', 'Vì kiên trì cần gắn với mục tiêu đúng đắn và phương pháp phù hợp; nếu cố chấp theo đuổi điều sai trái thì không thể đem lại kết quả tốt.'],
    'Cần đủ quan điểm, lí giải và dẫn chứng phù hợp.');
  e('Vận dụng', '7. Rút ra một thông điệp có ý nghĩa nhất đối với bản thân.',
    ['Cần kiên trì, nỗ lực mỗi ngày, không nản lòng trước khó khăn nhưng cũng phải biết thay đổi để tiến bộ.'], '');

  // =========================================================================
  // ĐỌC HIỂU 2: VĂN BẢN THƠ — "MÙA XUÂN TRONG MẮT MẸ"
  // =========================================================================
  curU = 'Đọc hiểu 2 · Thơ (Mùa xuân trong mắt mẹ)';
  curPassage =
    'Mẹ ngồi vá áo bên hiên,\nNắng nghiêng qua cửa, dịu hiền tháng năm.\n' +
    'Ngoài sân hoa nở âm thầm,\nBàn tay mẹ giữ mùa xuân cho đời.\n' +
    'Con đi qua những phương trời,\nVẫn nghe tiếng mẹ ru hời trong tim.\n' +
    'Dẫu cho năm tháng lặng im,\nTình thương của mẹ mãi tìm bước con.';

  m('Nhận biết', '1. Xác định thể thơ của đoạn thơ.',
    ['Lục bát', 'Năm chữ', 'Bảy chữ', 'Tự do'], 0, 'Thể thơ lục bát.');
  e('Nhận biết', '2. Chỉ ra nhân vật trữ tình và đối tượng được hướng đến trong đoạn thơ.',
    ['Nhân vật trữ tình: người con.', 'Đối tượng hướng đến: người mẹ.'], '');
  e('Nhận biết', '3. Tìm hai hình ảnh thể hiện tình yêu thương, sự hi sinh của người mẹ.',
    ['“Mẹ ngồi vá áo bên hiên”', '“Bàn tay mẹ giữ mùa xuân cho đời”'], '');
  e('Phân tích BPTT', '4. Phân tích tác dụng của biện pháp tu từ trong câu thơ: “Bàn tay mẹ giữ mùa xuân cho đời”.',
    [
      'Biện pháp ẩn dụ: “mùa xuân”.',
      'Hình thức: tăng sức gợi hình, gợi cảm cho câu thơ, đoạn thơ.',
      'Nội dung: làm nổi bật sự chăm sóc, hi sinh và tình yêu thương của mẹ dành cho con (tượng trưng cho hạnh phúc, sự sống, điều tốt đẹp).',
      'Thể hiện sự yêu thương, trân trọng, ngợi ca tình cảm mẹ con thiêng liêng.'
    ], '');
  e('Thông hiểu', '5. Nêu nội dung chính của đoạn thơ.',
    ['Đoạn thơ thể hiện tình yêu thương, lòng biết ơn và sự trân trọng của người con đối với mẹ.'], '');
  e('Thông hiểu', '6. Anh/chị hiểu như thế nào về hai câu: “Con đi qua những phương trời, / Vẫn nghe tiếng mẹ ru hời trong tim.”?',
    ['Dù người con đi đến bất cứ nơi đâu, tình yêu thương, lời ru và sự chở che của mẹ vẫn luôn hiện diện trong tâm hồn.'], '');
  e('Vận dụng', '7. Từ đoạn thơ, nêu một bài học có ý nghĩa đối với bản thân.',
    ['Cần biết yêu thương, kính trọng, quan tâm và báo đáp công ơn cha mẹ bằng những hành động thiết thực.'], '');

  // =========================================================================
  // ĐỌC HIỂU 3: VĂN BẢN TRUYỆN — "CHIẾC ĐÈN CŨ"
  // =========================================================================
  curU = 'Đọc hiểu 3 · Truyện (Chiếc đèn cũ)';
  curPassage =
    'Chiều cuối năm, Nam trở về nhà sau một thời gian dài học tập xa quê. Trên chiếc bàn gỗ cũ, cậu nhìn thấy chiếc đèn học đã bạc màu mà cha vẫn giữ từ ngày cậu còn nhỏ.\n' +
    'Nam cầm chiếc đèn lên, khẽ lau lớp bụi bám trên chụp đèn. Cậu nhớ những đêm mất điện, cha thường ngồi bên cạnh, dùng chiếc đèn nhỏ soi sáng trang vở cho con học bài.\n' +
    'Ngày ấy, Nam từng nghĩ chiếc đèn thật cũ kĩ và chẳng có gì đặc biệt. Cậu đã nhiều lần xin cha mua một chiếc đèn mới. Nhưng cha chỉ cười: “Có những thứ không cần mới, chỉ cần còn giữ được hơi ấm của những ngày yêu thương”.\n' +
    'Bây giờ, đứng trước chiếc đèn, Nam chợt hiểu rằng điều quý giá nhất không nằm ở vẻ ngoài của một món đồ, mà nằm trong những kỉ niệm và tình cảm mà nó lưu giữ.\n' +
    'Cậu nhẹ nhàng đặt chiếc đèn vào vị trí cũ. Ngoài sân, cha đang tưới những chậu hoa. Nam bước đến bên cha, lòng bỗng thấy bình yên.';

  m('Nhận biết', '1. Xác định ngôi kể của văn bản.',
    ['Ngôi thứ nhất', 'Ngôi thứ ba'], 1, 'Người kể giấu mình, gọi tên nhân vật là "Nam", "cậu", "cha".');
  e('Nhận biết', '2. Những sự kiện chính nào đã diễn ra trong văn bản?',
    ['Nam trở về nhà; nhìn thấy chiếc đèn cũ; nhớ lại những kỉ niệm với cha; nhận ra giá trị của chiếc đèn; đến bên cha trong cảm giác bình yên.'], '');
  e('Thông hiểu', '3. Chi tiết chiếc đèn cũ có ý nghĩa gì?',
    ['Là kỉ vật lưu giữ những kỉ niệm tuổi thơ, tình yêu thương và sự chăm sóc âm thầm của người cha.'], '');
  e('Thông hiểu', '4. Nhận xét sự thay đổi trong nhận thức, tình cảm của nhân vật Nam.',
    ['Trước đây, Nam chỉ nhìn chiếc đèn ở vẻ ngoài cũ kĩ.', 'Hiện tại, Nam nhận ra giá trị tinh thần và tình cảm gia đình ẩn chứa trong đó.'], '');
  e('Thông hiểu', '5. Phân tích ý nghĩa lời nói của người cha: “Có những thứ không cần mới, chỉ cần còn giữ được hơi ấm của những ngày yêu thương”.',
    ['Giá trị của một sự vật không chỉ nằm ở hình thức mà còn ở những kỉ niệm, tình yêu thương mà nó lưu giữ.'], '');
  e('Thông hiểu', '6. Xác định chủ đề của văn bản.',
    ['Ca ngợi tình cảm gia đình, đặc biệt là tình yêu thương âm thầm của cha dành cho con.'], '');
  e('Vận dụng', '7. Từ câu chuyện, anh/chị rút ra bài học gì?',
    ['Cần trân trọng những kỉ niệm, yêu thương cha mẹ và biết nhận ra giá trị tinh thần của những điều bình dị trong cuộc sống.'], '');

  // =========================================================================
  // LÀM VĂN: DÀN Ý NGHỊ LUẬN XÃ HỘI & NGHỊ LUẬN VĂN HỌC
  // =========================================================================
  curU = 'Làm văn · Dàn ý (NLXH & NLVH)';
  curPassage = '';

  e('Nghị luận xã hội', 'Đề 1. Vai trò của sự kiên trì đối với tuổi trẻ hiện nay.',
    [
      'Mở bài: Giới thiệu vấn đề (thành công cần cả tài năng, ý chí và sự kiên trì).',
      'Giải thích: Bền bỉ theo đuổi mục tiêu, không nản lòng; phải đi đôi với phương pháp đúng.',
      'Biểu hiện: Chăm chỉ học tập, không bỏ cuộc khi gặp khó, đứng lên sau thất bại, sửa khuyết điểm.',
      'Vai trò: Vượt thử thách, tích lũy kiến thức/kĩ năng, rèn bản lĩnh, tạo tiền đề thành công.',
      'Dẫn chứng: Thầy giáo Nguyễn Ngọc Ký kiên trì tập viết bằng chân.',
      'Mở rộng: Phê phán lười biếng, dễ bỏ cuộc; kiên trì không phải cố chấp.',
      'Bài học & Kết bài: Đặt mục tiêu, lập kế hoạch, rèn từng việc nhỏ.'
    ], '');

  e('Nghị luận văn học', 'Đề 2. Phân tích nhân vật Tràng trong truyện ngắn “Vợ nhặt” (Kim Lân).',
    [
      'Mở bài: Giới thiệu Kim Lân, truyện “Vợ nhặt” (bối cảnh nạn đói 1945) và nhân vật Tràng.',
      'Hoàn cảnh: Lao động nghèo, sống với mẹ già, ngoại hình thô kệch.',
      'Nhân hậu: Chia sẻ thức ăn, cưu mang người đàn bà xa lạ.',
      'Khát vọng hạnh phúc & thay đổi nhận thức: Vui mừng, trưởng thành, có trách nhiệm với vợ và mẹ; cuối truyện hướng về đoàn người phá kho thóc Nhật và lá cờ đỏ.',
      'Nghệ thuật: Tình huống độc đáo, miêu tả tâm lí tinh tế, ngôn ngữ mộc mạc, kết hợp hiện thực và nhân đạo.',
      'Kết bài: Khẳng định vẻ đẹp nhân vật Tràng và giá trị nhân đạo.'
    ], '');

  e('Luyện tập thơ 1', 'Phân tích vẻ đẹp tình yêu quê hương trong đoạn thơ “Quê hương” (Đỗ Trung Quân).',
    [
      'Hình ảnh bình dị: chùm khế ngọt, đường đi học, bướm vàng bay.',
      'Tình cảm: Yêu quê hương tha thiết, gắn liền kỉ niệm tuổi thơ.',
      'Nghệ thuật: Điệp ngữ “Quê hương là”, hình ảnh giản dị, giọng thơ nhẹ nhàng.'
    ], 'Quê hương là chùm khế ngọt / Cho con trèo hái mỗi ngày / Quê hương là đường đi học / Con về rợp bướm vàng bay.');

  e('Luyện tập thơ 2', 'Phân tích vẻ đẹp tâm hồn người lính trong đoạn thơ “Bài thơ về tiểu đội xe không kính” (Phạm Tiến Duật).',
    [
      'Hoàn cảnh: Xe bị bom đạn tàn phá (“kính vỡ”).',
      'Vẻ đẹp người lính: Tư thế “ung dung”, điệp từ “nhìn” (chủ động), “nhìn thẳng” (kiên cường, dũng cảm).',
      'Nghệ thuật: Ngôn ngữ tự nhiên, giọng ngang tàng trẻ trung, nhịp thơ linh hoạt.'
    ], 'Không có kính không phải vì xe không có kính / Bom giật, bom rung kính vỡ đi rồi. / Ung dung buồng lái ta ngồi, / Nhìn đất, nhìn trời, nhìn thẳng.');

  e('Luyện tập thơ 3', 'Phân tích tình cảm của người cháu dành cho bà (đoạn thơ tự biên soạn).',
    [
      'Tình yêu thương, sự kính trọng dành cho bà.',
      'Mong muốn bà không phải chịu vất vả.',
      'Nghệ thuật: Điệp cấu trúc, ngôn ngữ giản dị, giọng thơ chân thành.'
    ], 'Bà ơi thương mấy là thương / Mong đừng ai vất vả / Bà là người thương nhất / Bà là người đẹp nhất.');
})();
