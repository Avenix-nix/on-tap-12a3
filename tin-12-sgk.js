// [TAG: SGK-TIN-12] Tóm tắt trọng tâm + Hỏi & Đáp toàn bộ 10 bài Tin học 12 (Phương án 3)
(() => {
  const SUBJ = 'Tin học 12';
  const SGK = window.SGK || (window.SGK = []);
  const Q = window.Q || [];

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  const formatAnswer = item => {
    if (item.t === 'm') {
      const idx = Number(item.a);
      const letter = LETTERS[idx] ?? '';
      const text = Array.isArray(item.o) ? item.o[idx] : item.a;
      return letter ? `${letter}. ${text}` : `${text}`;
    }
    if (item.t === 't' && Array.isArray(item.st)) {
      return item.st
        .map((stItem, k) => `${'abcd'[k]}) ${stItem[1] ? 'Đúng' : 'Sai'}`)
        .join(' | ');
    }
    return Array.isArray(item.a) ? item.a.join(' / ') : `${item.a ?? ''}`;
  };

  // Gom câu hỏi theo từng bài (s) của môn Tin học 12
  const qaByUnit = new Map();
  for (const item of Q) {
    if (!item || item.sub !== SUBJ) continue;
    const unit = item.s || 'Nội dung ôn tập';
    if (!qaByUnit.has(unit)) qaByUnit.set(unit, []);
    qaByUnit.get(unit).push(item);
  }

  const LESSONS = [
    {
      u: 'Bài 1 · Làm quen với trí tuệ nhân tạo',
      title: 'Bài 1 · Làm quen với trí tuệ nhân tạo (SGK + Hỏi & Đáp)',
      overview: 'Khái niệm AI, các đặc trưng cốt lõi, phân loại AI hẹp/AI tổng quát và các lĩnh vực ứng dụng tiêu biểu.',
      vocab: [
        { word: 'Trí tuệ nhân tạo (AI)', mean: 'Khả năng của máy tính thực hiện những nhiệm vụ mang tính trí tuệ của con người (học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề).' },
        { word: 'AI hẹp (Narrow/Weak AI)', mean: 'Hệ thống AI chuyên biệt giải quyết tốt các nhiệm vụ cụ thể đã được huấn luyện.' },
        { word: 'AI tổng quát (AGI)', mean: 'Mục tiêu dài hạn của AI: tự học, thích nghi và làm đa dạng công việc linh hoạt như con người.' },
        { word: 'Xử lý ngôn ngữ tự nhiên (NLP) & Thị giác máy tính', mean: 'NLP giúp hiểu/tạo ngôn ngữ (chatbot, trợ lý ảo); Thị giác máy tính nhận diện hình ảnh/khuôn mặt/ảnh y khoa.' }
      ],
      grammar: [
        {
          name: 'Đặc trưng cốt lõi của hệ thống AI',
          rule: 'Gồm khả năng học từ dữ liệu, suy luận/ra quyết định, nhận thức môi trường, hiểu ngôn ngữ và giải quyết vấn đề.',
          example: 'Hệ chuyên gia MYCIN (~600 luật suy diễn Nếu triệu chứng -> Kết luận y tế) hỗ trợ chẩn đoán và điều trị nhiễm trùng.'
        },
        {
          name: 'Ứng dụng AI trong đời sống và các ngành',
          rule: 'Y tế (chẩn đoán ảnh CT/MRI, robot phẫu thuật), giao thông (điều phối đèn, xe tự lái), giáo dục (cá thể hóa học tập), dịch vụ (chatbot, trợ lý ảo).',
          example: 'Deep Blue (IBM, 1997) thắng cờ vua nhờ tốc độ tính toán và đánh giá nước đi mạnh mẽ.'
        }
      ],
      tips: [
        'Hội thảo Dartmouth diễn ra năm 1956 (không phải 1965).',
        'Khi dùng AI cần kiểm chứng thông tin và bảo vệ dữ liệu cá nhân, không chia sẻ thông tin nhạy cảm bừa bãi.'
      ]
    },
    {
      u: 'Bài 2 · Trí tuệ nhân tạo và cuộc sống',
      title: 'Bài 2 · Trí tuệ nhân tạo và cuộc sống (SGK + Hỏi & Đáp)',
      overview: 'Tác động tích cực của AI tới khoa học – đời sống và các cảnh báo về đạo đức, quyền riêng tư, an ninh mạng.',
      vocab: [
        { word: 'AI tạo sinh / Xử lý ngôn ngữ', mean: 'Hỗ trợ soạn thảo, tóm tắt, dịch thuật, hỏi đáp theo ngữ cảnh (ví dụ trợ lý ngôn ngữ/ChatGPT).' },
        { word: 'Robot phẫu thuật & Ảnh y khoa', mean: 'Hỗ trợ phân tích ảnh CT scan/X-quang và phẫu thuật ít xâm lấn (như robot Da Vinci).' },
        { word: 'Nguy cơ quyền riêng tư & An ninh mạng', mean: 'Dữ liệu giọng nói, hình ảnh, clip cá nhân dễ bị lạm dụng giả mạo; kẻ xấu có thể dùng AI tạo tấn công/lừa đảo tinh vi.' }
      ],
      grammar: [
        {
          name: 'Lợi ích nổi bật của AI trong cuộc sống',
          rule: 'Tăng năng suất, hỗ trợ chẩn đoán y tế, cá nhân hóa học tập/gợi ý dịch vụ, tự động hóa tác vụ phức tạp.',
          example: 'Phần mềm nhận dạng phát âm giúp người học tiếng Anh sửa lỗi ngay; AI làm nổi bật vùng bất thường trên phim X-quang.'
        },
        {
          name: 'Rủi ro và nguyên tắc sử dụng AI có trách nhiệm',
          rule: 'AI có thể sai lệch/ảo giác thông tin hoặc bị thiên lệch dữ liệu; cần giữ tư duy độc lập và tuân thủ đạo đức, pháp luật.',
          example: 'Không sao chép nguyên văn kết quả AI làm bài mà không kiểm chứng; cảnh giác cuộc gọi giả giọng nói lừa đảo.'
        }
      ],
      tips: [
        'Cửa tự động mở bằng cảm biến thông thường không phải là hệ thống AI.',
        'Công nghệ là công cụ — rủi ro đến từ cách con người khai thác dữ liệu và mục đích sử dụng.'
      ]
    },
    {
      u: 'Bài 3 · Giao tiếp và tính nhân văn trong ứng xử trên không gian mạng',
      title: 'Bài 3 · Giao tiếp và tính nhân văn trên không gian mạng (SGK + Hỏi & Đáp)',
      overview: 'Đặc điểm giao tiếp trực tuyến, chuẩn mực ứng xử tôn trọng – nhân văn và bảo vệ thông tin, xác thực tin tức.',
      vocab: [
        { word: 'Không gian mạng', mean: 'Môi trường tạo ra nhờ mạng máy tính, trong đó Internet là không gian mạng lớn nhất.' },
        { word: 'Xác thực thông tin', mean: 'Kiểm chứng tính chính xác từ nguồn đáng tin cậy trước khi tin hoặc chia sẻ.' },
        { word: 'Tính nhân văn trong giao tiếp số', mean: 'Tôn trọng, thấu cảm, hỗ trợ lẫn nhau, không xúc phạm, bạo lực mạng hay tiết lộ trái phép thông tin người khác.' }
      ],
      grammar: [
        {
          name: 'Nguyên tắc ứng xử văn minh và an toàn trên mạng',
          rule: 'Suy nghĩ kỹ trước khi đăng/gửi; tranh luận lịch sự khi bất đồng; không lan truyền tin giả; bảo vệ dữ liệu cá nhân.',
          example: 'Nhắc riêng nhẹ nhàng bạn gửi link rác trong nhóm học tập; báo người lớn/thầy cô khi gặp nội dung xấu hoặc bị làm phiền.'
        },
        {
          name: 'Biện pháp hỗ trợ bảo vệ an toàn thông tin',
          rule: 'Dùng trình quản lý mật khẩu (Password Manager), bật tường lửa (Firewall) và tuân thủ quy tắc ứng xử mạng xã hội.',
          example: 'Không cung cấp địa chỉ nhà, trường lớp hoặc thông tin riêng tư cho tài khoản lạ trên mạng.'
        }
      ],
      tips: [
        'Luôn kiểm chứng nguồn chính thống trước khi chia sẻ thông tin nóng hoặc chưa rõ thực hư.',
        'Giao tiếp trực tuyến tiện lợi nhưng dễ gây hiểu lầm về sắc thái cảm xúc nếu diễn đạt thiếu rõ ràng.'
      ]
    },
    {
      u: 'Bài 4 · HTML và cấu trúc trang web',
      title: 'Bài 4 · HTML và cấu trúc trang web (SGK + Hỏi & Đáp)',
      overview: 'Khái niệm HTML, thẻ và phần tử HTML, cấu trúc tệp .html/.htm và cây phân cấp cha – con.',
      vocab: [
        { word: 'HTML', mean: 'HyperText Markup Language — ngôn ngữ đánh dấu siêu văn bản dùng để xây dựng cấu trúc và hiển thị nội dung trang web.' },
        { word: 'Phần tử HTML', mean: 'Gồm thẻ đánh dấu và nội dung chịu tác động của thẻ; có thể lồng nhau tạo quan hệ cha – con (dạng cây bất kỳ).' },
        { word: 'Thẻ mở / Thẻ đóng / Thẻ đơn', mean: 'Thẻ mở <tên>, thẻ đóng </tên>, thẻ đơn như <hr>, <br>, <img>, <meta>.' }
      ],
      grammar: [
        {
          name: 'Cấu trúc cơ bản của một tệp HTML',
          rule: '<!DOCTYPE html> khai báo kiểu tài liệu; <html> là phần tử gốc chứa <head> (siêu dữ liệu như <meta charset="UTF-8">, <title>) và <body> (nội dung hiển thị).',
          example: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <title>Học HTML</title>\n  </head>\n  <body>\n    <p>Xin chào</p>\n  </body>\n</html>'
        },
        {
          name: 'Cú pháp thuộc tính trong thẻ HTML',
          rule: 'Viết trong thẻ mở/thẻ đơn theo dạng ten_thuoc_tinh="gia_tri", nhiều thuộc tính cách nhau bởi dấu cách.',
          example: '<meta charset="UTF-8">'
        }
      ],
      tips: [
        'Trình duyệt tự gộp nhiều dấu cách liên tiếp và xuống dòng trong mã nguồn thành một khoảng trắng.',
        'Các thẻ lồng nhau phải đóng đúng thứ tự ngược chiều mở (ví dụ trong <div> có <p> thì đóng </p> rồi mới </div>).'
      ]
    },
    {
      u: 'Bài 5 · Định dạng văn bản trong HTML',
      title: 'Bài 5 · Định dạng văn bản trong HTML (SGK + Hỏi & Đáp)',
      overview: 'Tiêu đề h1–h6, đoạn văn p, ngắt dòng br, kẻ ngang hr, thẻ định dạng chữ và thuộc tính style.',
      vocab: [
        { word: '<h1> đến <h6>', mean: 'Các thẻ tiêu đề mục; cỡ chữ giảm dần từ <h1> (lớn nhất) đến <h6> (nhỏ nhất).' },
        { word: '<p>, <br>, <hr>', mean: '<p> tạo đoạn văn; <br> ngắt xuống dòng; <hr> tạo đường kẻ ngang.' },
        { word: '<strong> / <b>, <em> / <i>, <u>, <sub>, <sup>', mean: 'In đậm, in nghiêng, gạch chân, chỉ số dưới (ví dụ H₂O), chỉ số trên/số mũ (ví dụ x²).' }
      ],
      grammar: [
        {
          name: 'Định dạng trực tiếp với thuộc tính style',
          rule: 'Dùng cú pháp CSS bên trong style: style="thuoc-tinh: gia-tri; thuoc-tinh-2: gia-tri-2;"',
          example: '<h1 style="color: red; text-align: center;">Tiêu đề</h1>\n<p style="font-family: Arial; font-size: 18px;">Đoạn văn</p>'
        },
        {
          name: 'Chỉ số trên và chỉ số dưới',
          rule: 'Dùng <sub> cho chỉ số dưới và <sup> cho chỉ số trên.',
          example: '<p>H<sub>2</sub>SO<sub>4</sub> và 3x<sup>2</sup></p>'
        }
      ],
      tips: [
        'Trong style dùng dấu hai chấm và dấu chấm phẩy (color: red; text-align: center;), không viết color = "red".',
        'Thẻ <br> dùng để xuống dòng, còn <hr> dùng để vẽ đường kẻ ngang.'
      ]
    },
    {
      u: 'Bài 6 · Tạo danh sách, bảng',
      title: 'Bài 6 · Tạo danh sách, bảng (SGK + Hỏi & Đáp)',
      overview: 'Ba loại danh sách (<ul>, <ol>, <dl>) và cấu trúc bảng (<table>, <caption>, <tr>, <th>, <td>) cùng gộp ô.',
      vocab: [
        { word: '<ul> và <ol>', mean: '<ul> tạo danh sách không có thứ tự; <ol> tạo danh sách có thứ tự; từng mục dùng <li>.' },
        { word: '<dl>, <dt>, <dd>', mean: 'Danh sách mô tả: <dl> bao ngoài, <dt> là thuật ngữ/mục, <dd> là nội dung mô tả.' },
        { word: '<table>, <caption>, <tr>, <th>, <td>', mean: 'Tạo bảng, tiêu đề bảng, hàng (row), ô tiêu đề (header), ô dữ liệu (data).' }
      ],
      grammar: [
        {
          name: 'Thuộc tính danh sách và gộp ô bảng',
          rule: '<ol> có type ("1", "A", "a", "I", "i") và start; danh sách có thể lồng nhau; bảng dùng colspan (gộp cột) và rowspan (gộp hàng).',
          example: '<td colspan="2"><b>MENU</b></td>\n<ul style="list-style-type: square;"><li>Mục 1</li></ul>'
        },
        {
          name: 'Kích thước và viền bằng style',
          rule: 'Điều chỉnh kích thước qua width, height và đường viền qua border (ví dụ 1px solid black).',
          example: '<table style="width: 100%; border-collapse: collapse;">...</table>'
        }
      ],
      tips: [
        'colspan gộp theo cột, rowspan gộp theo hàng — dễ nhầm lẫn khi đọc đề trắc nghiệm Đúng/Sai.',
        'Kiểu đánh số chữ cái/La Mã của <ol> đặt ở thuộc tính type.'
      ]
    },
    {
      u: 'Bài 7 · Tạo liên kết',
      title: 'Bài 7 · Tạo liên kết (SGK + Hỏi & Đáp)',
      overview: 'Siêu văn bản, thẻ <a> với href và target, đường dẫn tuyệt đối/tương đối và liên kết nội bộ #id.',
      vocab: [
        { word: 'Siêu văn bản (Hypertext)', mean: 'Văn bản tích hợp đa phương tiện (hình ảnh, âm thanh...) và các siêu liên kết tới tài nguyên khác.' },
        { word: '<a href="...">', mean: 'Thẻ đôi tạo liên kết; href xác định địa chỉ đích.' },
        { word: 'Liên kết ngoài & Liên kết nội bộ', mean: 'Liên kết ngoài trỏ tới trang khác trên Internet; liên kết nội bộ trỏ tới vị trí #id trong trang hoặc trang cùng site.' }
      ],
      grammar: [
        {
          name: 'Đường dẫn tuyệt đối và đường dẫn tương đối',
          rule: 'Đường dẫn tuyệt đối có đầy đủ giao thức + tên miền (https://...); đường dẫn tương đối tính theo vị trí tệp hiện tại (dùng ../ để lên thư mục cha).',
          example: '<a href="https://www.google.com" target="_blank">Google</a>\n<a href="#footer">Xuống chân trang</a>\n<a href="info.html"><img src="images/eiffel.jpg" alt="Tháp Eiffel"></a>'
        },
        {
          name: 'Mở liên kết ở tab/cửa sổ mới',
          rule: 'Mặc định mở tại cửa sổ/tab hiện tại; thêm target="_blank" để mở tab/cửa sổ mới.',
          example: '<a href="mailto:ttvpgs@ntt.edu.vn">Gửi email</a>'
        }
      ],
      tips: [
        'Liên kết tới phần tử có id="footer" viết là href="#footer" (có dấu #).',
        'Muốn bấm vào ảnh để mở liên kết thì đặt <img> bên trong cặp thẻ <a>...</a>.'
      ]
    },
    {
      u: 'Bài 8 · Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web',
      title: 'Bài 8 · Chèn đa phương tiện & khung nội tuyến (SGK + Hỏi & Đáp)',
      overview: 'Chèn ảnh <img>, âm thanh <audio>, video <video>, nhiều nguồn <source> và khung nội tuyến <iframe>.',
      vocab: [
        { word: '<img src="..." alt="...">', mean: 'Thẻ đơn chèn ảnh; src bắt buộc, alt cung cấp chữ thay thế khi ảnh lỗi hoặc cho trình đọc màn hình.' },
        { word: '<audio> và <video>', mean: 'Thẻ đôi nhúng âm thanh và video; controls bật bộ nút điều khiển, autoplay tự phát, <source> khai báo nhiều định dạng.' },
        { word: '<iframe src="...">', mean: 'Nhúng khung nội tuyến chứa trang web khác hoặc nội dung như bản đồ, video nhúng.' }
      ],
      grammar: [
        {
          name: 'Giữ tỉ lệ ảnh khi chỉ đặt một kích thước',
          rule: 'Kích thước trên thuộc tính HTML mặc định tính bằng px; nếu chỉ khai báo width (hoặc height), chiều còn lại tự tính theo tỉ lệ gốc.',
          example: '<img src="images/daisy.png" alt="Daisy" width="800">\n<video width="320" height="240" src="ncr.mp4" controls></video>\n<iframe src="thong_tin.html" width="720" height="450"></iframe>'
        }
      ],
      tips: [
        '<img> là thẻ đơn, không có thẻ đóng </img>; <audio> không có thuộc tính width/height như <video> hay <iframe>.',
        'Đơn vị kích thước mặc định trên thuộc tính width/height của HTML là px.'
      ]
    },
    {
      u: 'Tạo biểu mẫu (HTML)',
      title: 'Tạo biểu mẫu HTML (SGK + Hỏi & Đáp)',
      overview: 'Khung <form>, nhãn <label>, các kiểu <input>, vùng nhập nhiều dòng <textarea> và danh sách chọn <select>.',
      vocab: [
        { word: '<form> và <label>', mean: '<form> bao chứa biểu mẫu nhập dữ liệu; <label> gán nhãn mô tả cho ô nhập.' },
        { word: '<input type="...">', mean: 'Ô nhập/điều khiển: text (văn bản 1 dòng), password (ẩn ký tự), email, tel, url, radio (chọn 1 trong nhóm cùng name), checkbox (chọn nhiều), submit (gửi), button (nút thường).' },
        { word: '<textarea> và <select>', mean: '<textarea> nhập nhiều dòng (góp ý, bình luận); <select> tạo danh sách chọn.' }
      ],
      grammar: [
        {
          name: 'Nhóm nút radio và kiểm tra bắt buộc nhập',
          rule: 'Các <input type="radio"> có cùng thuộc tính name tạo thành nhóm chỉ chọn được 1; thuộc tính required yêu cầu nhập trước khi gửi form.',
          example: '<form>\n  <label for="hoten">Họ tên:</label>\n  <input id="hoten" name="hoten" type="text" required>\n  <input type="radio" name="monthi" value="Toan"> Toán\n  <textarea name="feedback"></textarea>\n  <input type="submit" value="Gửi">\n</form>'
        }
      ],
      tips: [
        'Muốn chỉ chọn 1 trong nhiều lựa chọn thì dùng radio cùng name; muốn chọn nhiều mục thì dùng checkbox.',
        '<input type="button"> không tự gửi biểu mẫu như <input type="submit">.'
      ]
    },
    {
      u: 'Bài 13 · Khái niệm, vai trò của CSS',
      title: 'Bài 13 · Khái niệm, vai trò của CSS (SGK + Hỏi & Đáp)',
      overview: 'Vai trò tách biệt nội dung và định dạng, cú pháp bộ chọn – vùng mô tả, đơn vị đo và độ ưu tiên CSS.',
      vocab: [
        { word: 'CSS', mean: 'Cascading Style Sheets — ngôn ngữ thiết lập định dạng trình bày cho các phần tử trang web.' },
        { word: 'Bộ chọn (Selector) & Vùng mô tả', mean: 'Bộ chọn xác định phần tử áp dụng; vùng mô tả { thuộc_tính: giá_trị; } chứa các quy tắc định dạng.' },
        { word: 'Đơn vị đo & !important', mean: 'Gồm đơn vị tương đối (em, rem, ex, %) và tuyệt đối/vật lý (px, pt, cm, in); !important tăng mức ưu tiên cao nhất.' }
      ],
      grammar: [
        {
          name: 'Các cách viết CSS và quy tắc ưu tiên',
          rule: 'Có thể viết nội tuyến (style="..."), trong thẻ <style> ở <head>, hoặc tệp CSS ngoài liên kết qua <link>. Quy tắc viết sau cùng ghi đè quy tắc viết trước cùng độ ưu tiên; bộ chọn * có ưu tiên thấp nhất.',
          example: 'h1, h2, h3 {\n  font-weight: bold;\n  text-align: center;\n}\np {\n  font-size: 2rem;\n  line-height: 1.5em;\n  text-indent: 3em;\n}'
        }
      ],
      tips: [
        'rem tính theo cỡ chữ phần tử gốc <html>; em tính theo phần tử cha/hiện tại.',
        'CSS chỉ định dạng hiển thị, không thay đổi nội dung văn bản gốc của HTML.'
      ]
    }
  ];

  for (const lesson of LESSONS) {
    const items = qaByUnit.get(lesson.u) || [];
    const qaEntries = items.map((item, idx) => ({
      name: `Câu ${idx + 1}. ${item.q}`,
      rule: `Đáp án: ${formatAnswer(item)}`
    }));

    SGK.push({
      sub: SUBJ,
      u: lesson.u,
      title: lesson.title,
      overview: lesson.overview,
      vocab: lesson.vocab,
      grammar: [...lesson.grammar, ...qaEntries],
      tips: lesson.tips
    });
  }
})();
