(() => {
  const SUBJ = 'Tin học 12';
  const Q = window.Q || (window.Q = []);

  // Các mục lớn mở/thu gọn trong trang chọn bài của Tin học 12
  const G1 = 'Chủ đề 1 · Máy tính và xã hội tri thức';
  const G2 = 'Chủ đề 2 · Mạng máy tính và Internet';
  const G3 = 'Chủ đề 3 · Đạo Đức, Pháp luật và văn hoá trong môi trường số ';
  const G4 = 'Chủ đề 4 · Giải quyết vấn đề với sự trợ giúp của máy tính ';
  
  let curG = G1;
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG, u: item.s });

  const m = (s, q, o, a, e, img = '') => push({ t: 'm', s, q, o, a, e, img });
  const t = (s, q, st, e, img = '') => push({ t: 't', s, q, st, e, img });
  const n = (s, q, a, e, img = '') => push({ t: 'n', s, q, a: String(a), e, img });

  const B1 = 'Bài 1 · Làm quen với trí tuệ nhân tạo';
  const B2 = 'Bài 2 · Trí tuệ nhân tạo và cuộc sống';
  const B3 = 'Bài 3 · Giao tiếp và tính nhân văn trong ứng xử trên không gian mạng';
  const B4 = 'Bài 4 · HTML và cấu trúc trang web';
  const B5 = 'Bài 5 · Định dạng văn bản trong HTML';
  const B6 = 'Bài 6 · Tạo danh sách, bảng';
  const B7 = 'Bài 7 · Tạo liên kết';
  const B8 = 'Bài 8 · Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web';
  const B9 = 'Tạo biểu mẫu (HTML)';
  const B10 = 'Bài 13 · Khái niệm, vai trò của CSS';

   // --- Nhóm 1: ---
  curG = G1;
  // --- BÀI 1 ---
  m(B1, 'Công nghệ nhận dạng khuôn mặt trên điện thoại thuộc lĩnh vực nào của AI?', ['Xử lý ngôn ngữ tự nhiên', 'Thị giác máy tính (Computer Vision)', 'Học sâu (Deep Learning)', 'Xử lý dữ liệu số'], 1, 'Phân tích và nhận diện hình ảnh/khuôn mặt là đặc trưng của Thị giác máy tính.');
  m(B1, 'Chatbot hỗ trợ khách hàng trên website là ứng dụng của lĩnh vực nào trong AI?', ['Thị giác máy tính', 'Học máy', 'Xử lý ngôn ngữ tự nhiên (NLP)', 'Mạng nơ-ron nhân tạo'], 2, 'Chatbot hiểu và phản hồi ngôn ngữ con người nhờ Xử lý ngôn ngữ tự nhiên (NLP).');
  m(B1, 'Một lợi ích quan trọng của trí tuệ nhân tạo là gì?', ['Giúp máy tính tiêu thụ ít điện hơn', 'Giúp con người làm việc nhanh và chính xác hơn', 'Giúp con người ít sử dụng Internet', 'Giúp tăng dung lượng bộ nhớ'], 1, 'AI hỗ trợ tự động hóa, phân tích nhanh và giảm sai sót trong công việc.');
  m(B1, 'Một trong những đặc điểm nổi bật của trí tuệ nhân tạo là:', ['Chỉ hoạt động khi có kết nối mạng', 'Có khả năng học từ dữ liệu và cải thiện hiệu suất', 'Chỉ áp dụng trong ngành giải trí', 'Không thay đổi theo thời gian'], 1, 'Khả năng học từ dữ liệu giúp mô hình AI cải thiện dần độ chính xác qua thời gian.');
  m(B1, 'Chức năng nào sau đây của điện thoại thông minh thể hiện việc ứng dụng trí tuệ nhân tạo?', ['Tính năng gọi điện', 'Nghe nhạc ngoại tuyến', 'Nhận diện khuôn mặt để mở khóa', 'Xem ảnh trong thư viện'], 2, 'Mở khóa bằng khuôn mặt sử dụng nhận diện sinh trắc học/hình ảnh ứng dụng AI.');
  m(B1, 'Học sinh có thể gặp AI ở đâu trong cuộc sống hằng ngày?', ['Trong sách giáo khoa', 'Trong các bài hát truyền thống', 'Trong chatbot hỗ trợ khách hàng', 'Trong vở ghi chép'], 2, 'Chatbot hỗ trợ khách hàng là ứng dụng AI phổ biến người dùng gặp thường xuyên.');
  m(B1, 'Thuật ngữ Trí tuệ nhân tạo (AI) là gì?', ['Hệ thống máy tính có khả năng tự động hoá các tác vụ lặp đi lặp lại.', 'Khả năng của máy tính thực hiện các nhiệm vụ đòi hỏi trí tuệ của con người.', 'Phần mềm máy tính có thể lưu trữ và xử lí dữ liệu lớn.', 'Công nghệ giúp máy tính kết nối và trao đổi dữ liệu với nhau'], 1, 'AI là khả năng của máy tính thực hiện những công việc mang tính trí tuệ của con người.');
  m(B1, 'Trong lĩnh vực điều khiển tự động, AI có thể được sử dụng để làm gì?', ['Điều khiển xe tự lái để giảm thiểu tai nạn giao thông.', 'Chẩn đoán bệnh dựa trên hình ảnh y khoa.', 'Nhận dạng chữ viết tay trong các tài liệu số hoá.', 'Phân tích dữ liệu tài chính cá nhân để tư vấn đầu tư'], 0, 'Xe tự lái kết hợp cảm biến, nhận thức môi trường và điều khiển tự động.');
  m(B1, 'Khả năng suy luận của AI được thể hiện ở đặc điểm nào sau đây?', ['AI có thể tự động hoá các tác vụ lặp đi lặp lại.', 'AI có thể đưa ra quyết định dựa trên dữ liệu và quy tắc logic.', 'AI có thể lưu trữ và xử lí dữ liệu lớn', 'AI có thể kết nối và trao đổi dữ liệu với nhau.'], 1, 'Suy luận là dùng dữ liệu và quy tắc/mô hình logic để rút ra kết luận hoặc quyết định.');
  m(B1, 'Ứng dụng Siri của Apple, Google Assistant của Google là một ví dụ minh chứng về khả năng nào sau đây của AI?', ['Học máy.', 'Xử lí ngôn ngữ tự nhiên.', 'Ngành robot.', 'Thị giác máy tính.'], 1, 'Trợ lý ảo nghe hiểu khẩu lệnh và trả lời bằng ngôn ngữ tự nhiên là nhờ NLP.');
  m(B1, 'Khả năng nào của trí tuệ nhân tạo (AI) cho phép máy tính nắm bắt thông tin từ dữ liệu và điều chỉnh hành vi dựa trên những thông tin mới thu được?', ['Khả năng suy luận.', 'Khả năng học.', 'Khả năng nhận thức.', 'Khả năng giải quyết vấn đề.'], 1, 'Nắm bắt thông tin từ dữ liệu để cập nhật và cải thiện hành vi chính là khả năng học.');
  m(B1, 'Khái niệm về AI được định nghĩa như thế nào?', ['Khả năng của con người thực hiện công việc thông minh.', 'Khả năng của máy tính thực hiện các công việc không đòi hỏi trí tuệ.', 'Khả năng của máy tính có thể làm những công việc mang tính trí tuệ của con người.', 'Khả năng của máy tính tự sửa chữa.'], 2, 'AI gắn với năng lực của máy tính thực hiện các tác vụ trí tuệ như học, suy luận, nhận thức.');
  m(B1, 'Phát biểu nào dưới đây phù hợp nhất khi nói về khả năng của Trí tuệ nhân tạo hẹp?', ['Giải quyết nhiệm vụ cụ thể theo những gì đã được học.', 'Suy luận và giải quyết các vấn đề phức tạp như con người.', 'Tự chuyển đổi để giải quyết các nhiệm vụ khác nhau.', 'Hiểu ngôn ngữ tự nhiên và tạo ra văn bản giống con người.'], 0, 'AI hẹp (Weak/Narrow AI) chuyên biệt cho từng bài toán/nhiệm vụ cụ thể.');
  m(B1, 'Trong lĩnh vực y tế, ứng dụng nào sau đây thể hiện rõ nhất vai trò của trí tuệ nhân tạo (AI)?', ['Quản lí hồ sơ bệnh nhân và lịch sử khám bệnh bằng phần mềm.', 'Bệnh nhân đặt lịch khám thông qua ứng dụng của bệnh viện.', 'Thu phí thông qua các ứng dụng như ví điện tử, thẻ tín dụng, quét mã vạch thanh toán.', 'Sử dụng robot thông minh hỗ trợ phẫu thuật nội soi.'], 3, 'Robot hỗ trợ phẫu thuật thể hiện ứng dụng AI trong y tế (quản lý hồ sơ/đặt lịch/thanh toán là tin học văn phòng/giao dịch thường).');
  m(B1, 'Công nghệ nhận dạng vân tay và khuôn mặt trên điện thoại di động là ví dụ về ứng dụng của trí tuệ nhân tạo (AI) trong lĩnh vực nào sau đây?', ['Tiện ích thông minh.', 'Điều khiển tự động.', 'Thiết kế đồ họa.', 'Dịch vụ khách hàng.'], 0, 'Nhận diện sinh trắc học mở khóa thiết bị nằm trong nhóm tiện ích thông minh.');
  m(B1, 'Một công ty sử dụng hệ thống AI để tự động nhận diện khuôn mặt nhân viên khi vào cổng. Ứng dụng này của AI thuộc lĩnh vực nào?', ['Xử lý ngôn ngữ tự nhiên', 'Nhận dạng hình ảnh', 'Học máy giám sát', 'Tối ưu hóa dữ liệu'], 1, 'Phân tích khuôn mặt từ khung hình camera thuộc nhận dạng hình ảnh / thị giác máy tính.');
  m(B1, 'Một hệ thống AI đề xuất bài học phù hợp cho từng học sinh dựa trên điểm số và tốc độ học trước đó. Đây là ví dụ của:', ['Ứng dụng AI trong giáo dục cá thể hóa học tập', 'Ứng dụng AI trong an ninh mạng', 'Ứng dụng AI trong y tế', 'Ứng dụng AI trong giao thông thông minh'], 0, 'Gợi ý lộ trình/bài học riêng theo năng lực từng người là cá thể hóa học tập trong giáo dục.');
  m(B1, 'Trong các yếu tố sau, yếu tố nào không phải là thành phần cơ bản của một hệ thống trí tuệ nhân tạo?', ['Dữ liệu đầu vào', 'Mô hình học máy', 'Phản hồi của người dùng', 'Bộ vi xử lý đồ họa (GPU)'], 3, 'GPU là phần cứng tăng tốc tính toán, không phải thành phần cốt lõi của bản thân hệ thống AI như dữ liệu hay mô hình.');
  m(B1, 'Khi sử dụng công cụ AI để viết bài, học sinh cần chú ý điều gì để sử dụng AI một cách có trách nhiệm?', ['Chỉ sao chép nguyên văn nội dung AI tạo ra', 'Không cần kiểm chứng thông tin vì AI luôn đúng', 'Dùng AI để tham khảo và chỉnh sửa theo ý hiểu của bản thân', 'Tránh hoàn toàn không sử dụng AI'], 2, 'AI có thể sai lệch/ảo giác thông tin nên cần kiểm chứng, tham khảo và tự biên tập lại.');
  m(B1, 'Khi một chatbot tư vấn học tập có thể tự điều chỉnh câu trả lời dựa trên thói quen của người học, điều đó thể hiện đặc trưng nào của trí tuệ nhân tạo?', ['Khả năng ghi nhớ', 'Khả năng cảm xúc', 'Khả năng học hỏi từ dữ liệu', 'Khả năng kết nối mạng'], 2, 'Tự điều chỉnh cách phản hồi dựa trên dữ liệu tương tác/thói quen là khả năng học.');

  t(B1, 'Hệ chuyên gia MYCIN đã được phát triển bởi Đại học Stanford của Mỹ từ năm 1972, em biết gì về hệ chuyên gia này?', [
    ['Các tri thức cơ bản của hệ chuyên gia MYCIN khoảng 200 luật suy diễn và nói về lĩnh vực giao thông.', 0],
    ['Các tri thức cơ bản của hệ chuyên gia MYCIN khoảng 600 luật suy diễn và nói về lĩnh vực Y tế.', 1],
    ['Các luật suy diễn này thực chất là các mệnh đề có dạng "nếu phát hiện có vật cản phía trước hoặc đèn đỏ thì xử lý dừng lại".', 0],
    ['Các luật suy diễn này thực chất là các mệnh đề có dạng "nếu có triệu chứng A1, A2,... thì có kết luận B", người dùng nhập các câu trả lời cho một loạt các câu hỏi dạng "có" hoặc "không" và các câu hỏi trả lời ngắn gọn.', 1]
  ], 'MYCIN là hệ chuyên gia y tế (khoảng 600 luật suy diễn dạng Nếu triệu chứng -> Kết luận chẩn đoán/điều trị), không phải giao thông.');
  t(B1, 'Thành phố bạn đang sinh sống triển khai hệ thống AI để điều phối giao thông thông minh, giúp giảm ùn tắc vào giờ cao điểm. Là một kỹ sư công nghệ, bạn được mời tư vấn. Bạn sẽ đưa ra ý kiến:', [
    ['AI có thể phân tích dữ liệu từ camera và cảm biến để điều chỉnh đèn giao thông tự động.', 1],
    ['AI có thể giúp dự đoán và ngăn chặn tai nạn giao thông trước khi xảy ra với độ chính xác tuyệt đối.', 0],
    ['AI có thể hỗ trợ đề xuất tuyến đường tối ưu cho xe buýt công cộng.', 1],
    ['Một hệ thống AI giao thông hoạt động hiệu quả ngay cả khi không có dữ liệu thực tế.', 0]
  ], 'AI cần dữ liệu thực tế để học/vận hành và không thể đảm bảo chính xác tuyệt đối 100%, nhưng hỗ trợ điều phối đèn và tối ưu tuyến rất tốt.');
  t(B1, 'AI là các hệ thống do con người xây dựng nhằm giúp máy tính có thể thực hiện các hành vi thông minh như con người.', [
    ['Hội thảo Dartmouth (1965) được coi là điểm mốc đánh dấu sự khởi đầu của lĩnh vực AI.', 0],
    ['Robot Valkyrie là robot hình người đầu tiên trên thế giới được tích hợp một loạt ứng dụng AI như tự động điều khiển (có khả năng di chuyển bằng hai chân), nhận dạng hình ảnh (có thị giác máy để "nhìn thấy"), nhận dạng tiếng nói (biết chào hỏi bằng ngôn ngữ tự nhiên).', 0],
    ['Xác định các bất thường trên hình ảnh CT/MRI sọ não là ứng dụng của AI trong lĩnh vực y học.', 1],
    ['AI có thể hỗ trợ các nhà thiết kế và nghệ sĩ trong việc tạo ra các tác phẩm độc đáo và sáng tạo, mở ra những khả năng mới trong lĩnh vực nghệ thuật và thiết kế.', 1]
  ], 'Hội thảo Dartmouth diễn ra năm 1956 (không phải 1965); phân tích ảnh CT/MRI và hỗ trợ sáng tạo là ứng dụng thực tế của AI.');
  t(B1, 'Phương án dưới đây đúng hay sai khi nói về trí tuệ nhân tạo (AI) và các đặc trưng của AI?', [
    ['AI là các hệ thống được xây dựng và lập trình bởi con người để máy tính có khả năng thực hiện những công việc mang tính trí tuệ con người.', 1],
    ['Khả năng hiểu ngôn ngữ của AI nghĩa là AI hiểu được rất nhiều ngôn ngữ khác nhau.', 0],
    ['Khả năng giải quyết vấn đề của AI nghĩa là hệ thống AI có thể giải quyết mọi vấn đề trong cuộc sống.', 0],
    ['Robot là ví dụ về AI có khả năng nhận thức được môi trường xung quanh.', 1]
  ], 'AI không giải quyết được mọi vấn đề cuộc sống; đặc trưng hiểu ngôn ngữ tập trung vào xử lý/hiểu ngữ nghĩa ngôn ngữ tự nhiên.');
  t(B1, 'Chatbot ngày càng được sử dụng trong nhiều lĩnh vực khác nhau, bao gồm hỗ trợ khách hàng, tiếp thị, bán hàng, làm bạn với con người. Dưới đây là một số nhận định về Chatbot và việc sử dụng Chatbot:', [
    ['Ngày càng nhiều Chatbot hiện đại được trang bị AI để xử lý ngôn ngữ tự nhiên, hiểu câu hỏi của con người và tự động trả lời.', 1],
    ['Để sử dụng được Chatbot trên các thiết bị di động cần kết nối thiết bị vào Internet thông qua Access Point và/hoặc Modem.', 1],
    ['Để sử dụng được Chatbot trên máy tính để bàn cần kết nối thiết bị và mạng Internet và lựa chọn 1 trong 28 địa chỉ IPv4 để cấu hình IP cho máy tính.', 0],
    ['Chatbot là một giải pháp công nghệ thông tin có tính bảo mật cao và cực kỳ an toàn người dùng. Người dùng hoàn toàn có thể chia sẻ mọi thông tin cá nhân, suy nghĩ, tâm tư cho các Chatbot để Chatbot hiểu và phục vụ người dùng được tốt hơn.', 0]
  ], 'Không cấu hình thủ công 1 trong 28 IPv4 như vậy, và không nên chia sẻ mọi thông tin cá nhân nhạy cảm cho chatbot.');
  t(B1, 'Trợ lí ảo (Personal Virtual Assistant) là phần mềm được phát triển dựa trên trí tuệ nhân tạo, hỗ trợ người dùng qua văn bản hay giọng nói. Các bạn học sinh có những nhận định sau:', [
    ['Các trợ lí ảo sử dụng trí tuệ nhân tạo được trang bị sẵn trên thiết bị để xử lý ngôn ngữ tự nhiên trong giao tiếp với con người.', 0],
    ['Để sử dụng được trợ lí ảo trên thiết bị di động, chỉ cần kết nối thiết bị vào mạng Internet thông qua Switch.', 0],
    ['Để sử dụng được trợ lí ảo trên máy tính để bàn, cần kết nối thiết bị vào mạng LAN và để hệ thống tự cấu hình địa chỉ IPv4 cho máy tính.', 1],
    ['Trợ lí ảo là một giải pháp công nghệ thông tin có tính bảo mật cao và cực kì an toàn. Tuy nhiên, người dùng cũng không nên chia sẻ toàn bộ các thông tin cá nhân cho trợ lí ảo vì việc xử lí thông tin của trợ lí ảo được thực hiện tại các máy chủ tập trung, không phải trên thiết bị.', 1]
  ], 'Trợ lý ảo thường xử lý trên máy chủ đám mây (cần kết nối mạng) và không nên chia sẻ toàn bộ thông tin riêng tư.');
  t(B1, 'Hệ chuyên gia MYCIN đã được phát triển bởi Đại học Stanford và nổi bật với khả năng hỗ trợ bác sĩ trong chẩn đoán và điều trị bệnh. Sau đây là một số khả năng của hệ thống này:', [
    ['Hệ thống này chỉ áp dụng cho một số loại bệnh nhiễm trùng nhất định.', 1],
    ['Hệ chuyên gia MYCIN có thể tự động cập nhật quy tắc chẩn đoán mà không cần sự can thiệp của con người.', 0],
    ['Hệ thống này chỉ có khả năng chẩn đoán, không có khả năng đưa ra khuyến nghị điều trị.', 0],
    ['MYCIN đã giúp nâng cao độ chính xác trong chẩn đoán bệnh của bác sĩ.', 1]
  ], 'MYCIN hỗ trợ cả chẩn đoán và gợi ý thuốc/điều trị cho một số bệnh nhiễm trùng, nhưng luật tri thức do chuyên gia xây dựng/cập nhật.');
  t(B1, 'Phát biểu dưới đây đúng hay sai khi nói về các loại và ứng dụng của AI:', [
    ['Trí tuệ nhân tạo tổng quát là mục tiêu dài hạn, có khả năng tự học và thực hiện nhiều công việc giống con người.', 1],
    ['Hệ chuyên gia MYCIN được sử dụng để dự báo thời tiết.', 0],
    ['Trí tuệ nhân tạo hẹp được thiết kế để thực hiện nhiều nhiệm vụ phức tạp giống con người.', 0],
    ['Robot Asimo của Honda là một ví dụ về ứng dụng AI trong điều khiển robot.', 1]
  ], 'AI hẹp chỉ chuyên cho từng nhiệm vụ cụ thể; AI tổng quát (AGI) mới hướng tới đa nhiệm linh hoạt như con người.');
  t(B1, 'Google có tích hợp AI trong chẩn đoán bệnh của ngành y, ví dụ dự án ARDA hỗ trợ tầm soát bệnh võng mạc tiểu đường từ xa. Một số người đưa ra ý kiến:', [
    ['Gmail là một dịch vụ thư điện tử miễn phí do Google phát triển.', 1],
    ['Ta có thể lưu trữ dữ liệu trên không gian lưu trữ đám mây không giới hạn.', 0],
    ['Máy tìm kiếm Google có thể chẩn đoán được tất cả các bệnh tật của con người.', 0],
    ['Google có thể hỗ trợ bác sĩ tầm soát và phát hiện bệnh võng mạc tiểu đường thông qua camera điện thoại.', 1]
  ], 'Lưu trữ đám mây có hạn mức gói/dung lượng, và công cụ tìm kiếm/AI không chẩn đoán được mọi bệnh tật.');
  t(B1, 'Năm 1997, máy tính Deep Blue của IBM đánh bại đại kiện tướng cờ vua Garry Kasparov. Một số học sinh đưa ra ý kiến:', [
    ['Máy tính Deep Blue của IBM chỉ có thể hoạt động vào ban ngày.', 0],
    ['Cách thức đánh cờ của con người và máy tính là giống nhau.', 0],
    ['Việc máy tính đánh bại con người chứng tỏ khả năng máy móc thực hiện được nhiệm vụ đòi hỏi trí thông minh cao.', 1],
    ['Trận đấu là cuộc đọ sức giữa một bên là trực giác, kì diệu của con người và bên kia là tốc độ tính toán siêu phàm của máy tính.', 1]
  ], 'Deep Blue thắng nhờ sức mạnh tính toán/duyệt nước đi nhanh kết hợp đánh giá thế cờ, khác cách tư duy trực giác của con người.');

  // --- BÀI 2 ---
  m(B2, 'Thành tựu nào của Trí tuệ nhân tạo (AI) đã tác động mạnh mẽ đến hầu hết các lĩnh vực trong khoa học công nghệ và đời sống?', ['Phát minh ra điện thoại thông minh.', 'Xử lí ngôn ngữ và phát sinh văn bản.', 'Lập trình ngôn ngữ máy Assembly.', 'Sản xuất chất dẻo (plastic).'], 1, 'Xử lý ngôn ngữ và phát sinh văn bản tạo bước ngoặt lớn cho giao tiếp, tìm kiếm, học tập và sáng tạo nội dung.');
  m(B2, 'Lĩnh vực nào sau đây xác định là một trong những lĩnh vực phát triển mạnh mẽ dựa trên thành tựu to lớn của AI?', ['Chăm sóc sức khoẻ.', 'Nông nghiệp hữu cơ.', 'Sản xuất hàng tiêu dùng.', 'Khảo cổ học.'], 0, 'Chăm sóc sức khỏe là một trong các lĩnh vực tiêu biểu hưởng lợi mạnh từ AI (chẩn đoán ảnh, trợ lý y tế).');
  m(B2, 'Trong lĩnh vực y tế, các mô hình AI được áp dụng để phân tích loại hình ảnh y khoa nào?', ['Phim chụp phim truyền thống.', 'Hình ảnh siêu âm 2D.', 'Hình ảnh chụp cắt lớp vi tính (CT scan).', 'Hình ảnh chụp qua kính hiển vi thông thường.'], 2, 'AI phân tích ảnh y khoa số hóa như CT scan, MRI, X-quang để hỗ trợ phát hiện tổn thương.');
  m(B2, 'Khi nói về trí tuệ nhân tạo và cuộc sống, Robot hỗ trợ phẫu thuật được nhắc đến, nổi tiếng và được nhiều bệnh viện trên thế giới sử dụng có tên là gì?', ['Robot ASIMO.', 'Robot PUMA.', 'Robot ATLAS.', 'Robot Da Vinci.'], 3, 'Robot phẫu thuật Da Vinci được sử dụng rộng rãi trong phẫu thuật ít xâm lấn/nội soi.');
  m(B2, 'Ứng dụng nào dựa trên AI có khả năng tương tác với khách hàng, cung cấp thông tin dịch vụ và giải đáp câu hỏi một cách tự động?', ['Các chatbot.', 'Hệ thống bảo mật sinh trắc học.', 'Các thuật toán phân tích rủi ro.', 'Các mô hình dự báo thị trường.'], 0, 'Chatbot tự động trả lời và hỗ trợ khách hàng theo ngữ cảnh hội thoại.');
  m(B2, 'Hệ thống AI được xây dựng để thực hiện hành động tương tự con người bằng cách học và hình thành khả năng nào?', ['Khả năng hiểu, suy luận và giải thích các tri thức.', 'Khả năng tự nhân bản.', 'Khả năng sáng tạo vật chất.', 'Khả năng cảm thụ nghệ thuật.'], 0, 'Hệ thống AI hướng tới khả năng hiểu, suy luận và giải thích tri thức để hỗ trợ con người.');
  m(B2, 'Khi nói về trí tuệ nhân tạo và cuộc sống, ứng dụng nào được nêu ra là ví dụ về hệ thống AI có tri thức, khả năng suy luận và khả năng học?', ['Trình duyệt web Google Chrome.', 'Phần mềm Photoshop.', 'Ứng dụng ChatGPT.', 'Hệ điều hành Windows.'], 2, 'ChatGPT là ứng dụng AI tạo sinh có khả năng xử lý ngôn ngữ, suy luận ngữ cảnh và cải thiện qua dữ liệu.');
  m(B2, 'Khả năng nào của ChatGPT giúp hệ thống có thể hiểu ý định của người dùng dựa trên các từ khóa và ngữ cảnh trong câu?', ['Khả năng đọc.', 'Khả năng suy luận.', 'Khả năng nhớ.', 'Khả năng vẽ.'], 1, 'Suy luận ngữ cảnh giúp nắm bắt ý định từ câu chữ và bối cảnh hội thoại.');
  m(B2, 'Một trong những lo ngại về An ninh mạng do sự phát triển của AI là gì?', ['Tạo ra các cuộc tấn công mạng thông minh và khó bị phát hiện.', 'Làm tăng giá các mặt hàng công nghệ.', 'Gây ra tắc nghẽn giao thông.', 'Làm hỏng pin điện thoại.'], 0, 'Kẻ xấu có thể dùng AI tự động hóa dò quét, lừa đảo tinh vi hoặc tạo mã độc khó nhận diện hơn.');
  m(B2, 'Vấn đề quyền riêng tư nào liên quan đến AI nảy sinh từ việc các mô hình AI có thể sử dụng thông tin cá nhân nào vào mục đích xấu?', ['Tên và địa chỉ nhà.', 'Hình ảnh, âm thanh giọng nói hay các đoạn clip riêng tư.', 'Mật khẩu của tài khoản ngân hàng.', 'Thẻ thư viện và danh sách sách đã đọc.'], 1, 'Dữ liệu sinh trắc học/đa phương tiện như giọng nói, hình ảnh, clip cá nhân dễ bị lạm dụng giả mạo (deepfake).');
  m(B2, 'Nhiều ứng dụng AI miễn phí trên Internet nhưng không rõ cách chúng khai thác dữ liệu cá nhân người dùng. Đây là lời cảnh báo về nguy cơ gì?', ['Nguy cơ thiếu kiểm soát, xâm phạm quyền riêng tư.', 'Nguy cơ AI không hỗ trợ học tập.', 'Nguy cơ thiếu kiến thức khi dùng công nghệ.', 'Nguy cơ AI không dùng được ở Việt Nam.'], 0, 'Thiếu minh bạch trong thu thập/sử dụng dữ liệu dễ dẫn đến rò rỉ hoặc xâm phạm quyền riêng tư.');
  m(B2, 'Lan học tiếng Anh bằng ứng dụng thông minh, muốn phần mềm nghe phát âm của mình và chỉ ra lỗi sai để sửa ngay. Ứng dụng cần công nghệ nào?', ['Gợi ý video ngữ pháp cá nhân hóa.', 'AI tạo đoạn hội thoại mẫu.', 'Nhận dạng giọng nói, so sánh với chuẩn và đưa ra góp ý.', 'Dùng AI dịch văn bản dài.'], 2, 'Cần kết hợp nhận dạng giọng nói (ASR) và đối chiếu phát âm chuẩn để phản hồi lỗi.');
  m(B2, 'Ở một bệnh viện lớn tại TP.HCM, bác sĩ phải đọc hàng trăm phim X-quang mỗi ngày nên dễ mệt mỏi và bỏ sót chi tiết nhỏ. Giải pháp AI nào hỗ trợ hiệu quả nhất?', ['Robot thông minh thay bác sĩ mổ.', 'Chatbot tư vấn sức khỏe cho bệnh nhân.', 'Phần mềm AI xử lí hình ảnh, làm nổi bật điểm bất thường hỗ trợ chẩn đoán.', 'AI dự đoán nhu cầu thuốc men trong kho.'], 2, 'AI xử lý ảnh y khoa giúp đánh dấu vùng nghi ngờ để bác sĩ rà soát nhanh và giảm bỏ sót.');
  m(B2, 'Lan hỏi một phần mềm thông minh về sự kiện mới xảy ra. Lần đầu phần mềm trả lời sai do chưa có dữ liệu, nhưng sau khi Lan bổ sung thông tin thì lần sau đã trả lời đúng. Tình huống này thể hiện khả năng nào của AI?', ['Tổng hợp thông tin từ nhiều nguồn.', 'Tự học từ dữ liệu mới để cải thiện câu trả lời.', 'Suy luận để giải toán.', 'Làm việc với nhiều ngôn ngữ.'], 1, 'Tiếp nhận dữ liệu/thông tin mới và cải thiện câu trả lời ở lần sau thể hiện khả năng học.');
  m(B2, 'Ông Hai nhận cuộc gọi lừa đảo, kẻ xấu giả giọng con trai ông để hỏi mượn tiền gấp. Ông tin ngay vì giọng quá giống. Đây là ví dụ về nguy cơ nào của AI?', ['Ứng dụng AI thiếu minh bạch.', 'AI dễ bị lệch lạc do dữ liệu sai.', 'Thông tin AI tạo ra không chính xác.', 'Xâm phạm quyền riêng tư, khi giọng nói cá nhân bị lợi dụng để lừa đảo.'], 3, 'Giọng nói cá nhân bị sao chép/giả mạo để lừa đảo là nguy cơ xâm phạm quyền riêng tư và lạm dụng AI.');

  t(B2, 'Nhiều sản phẩm thông minh được tích hợp AI như loa thông minh, tivi nhận dạng giọng nói, đồng hồ theo dõi sức khỏe. Xác định mỗi nhận định là Đúng hay Sai:', [
    ['AI giúp thiết bị thông minh tự điều chỉnh theo hành vi, thói quen của người dùng.', 1],
    ['Các tiện ích thông minh sử dụng AI hoàn toàn không gây rủi ro về quyền riêng tư.', 0],
    ['AI giúp con người tiết kiệm thời gian, tăng sự tiện lợi trong sinh hoạt.', 1],
    ['Khi sử dụng thiết bị AI, người dùng cần chú ý đến việc bảo vệ dữ liệu cá nhân.', 1]
  ], 'Thiết bị thông minh mang lại tiện lợi và cá nhân hóa, nhưng vẫn tiềm ẩn rủi ro dữ liệu nên cần bảo mật.');
  t(B2, 'Một nhà bán lẻ trực tuyến lớn sử dụng hệ thống AI gợi ý sản phẩm dựa trên lịch sử mua sắm, sở thích và sản phẩm đã xem. Nhận định nào sau đây đúng/sai?', [
    ['AI trong hệ thống gợi ý của nhà bán lẻ có khả năng phân tích dữ liệu từ lịch sử mua sắm của khách hàng để đưa ra các gợi ý cá nhân hóa.', 1],
    ['AI sẽ luôn đưa ra các gợi ý sản phẩm chính xác và làm hài lòng mọi khách hàng.', 0],
    ['AI trong hệ thống gợi ý này có thể giúp tăng doanh số bán hàng nhờ vào khả năng gợi ý đúng sản phẩm mà khách hàng có khả năng mua.', 1],
    ['Nếu một khách hàng đã mua sản phẩm, AI sẽ không bao giờ gợi ý lại sản phẩm đó cho khách hàng nữa.', 0]
  ], 'Hệ thống gợi ý dựa trên xác suất/lịch sử nên không làm hài lòng tất cả mọi người và vẫn có thể gợi ý lại mặt hàng đã mua.');
  t(B2, 'Trường THPT X triển khai trợ lý học tập AI hỗ trợ tóm tắt bài, tạo câu hỏi và gợi ý giải bài tập. Xác định đúng – sai cho các phát biểu:', [
    ['AI có thể giúp học sinh ôn tập và củng cố kiến thức hiệu quả hơn.', 1],
    ['Sử dụng AI giúp học sinh phát triển khả năng tư duy sáng tạo và tự học tốt hơn trong mọi trường hợp.', 0],
    ['Nếu lạm dụng AI, học sinh có thể giảm khả năng tư duy độc lập.', 1],
    ['Kết hợp giữa tự học và sử dụng AI hợp lý sẽ mang lại hiệu quả học tập cao hơn.', 1]
  ], 'AI là công cụ hỗ trợ; lạm dụng sẽ làm giảm tư duy độc lập, chỉ hiệu quả khi kết hợp tự học chủ động.');
  t(B2, 'Hệ chuyên gia tư vấn danh xưng học thêm "Mx." khi gặp trường hợp mới chưa có trong cơ sở dữ liệu. Đánh giá các nhận định:', [
    ['Hệ chuyên gia là một chương trình máy tính được xây dựng dựa trên kiến thức của các chuyên gia trong một lĩnh vực nhất định.', 1],
    ['Khi gặp trường hợp chưa có trong kho tàng kiến thức, hệ chuyên gia trong tình huống trên đã yêu cầu người dùng nhập vào một gợi ý.', 1],
    ['Sau khi người dùng cung cấp thông tin mới, kho tàng tri thức của hệ chuyên gia trở nên phong phú hơn, giúp nó thông minh hơn.', 1],
    ['Tình huống trên thể hiện đặc trưng "khả năng tự học từ dữ liệu để hình thành tri thức mới" của Trí tuệ nhân tạo.', 1]
  ], 'Hệ thống tiếp nhận tri thức mới do người dùng cung cấp để mở rộng kho tri thức cho các lần sau.');
  t(B2, 'Kẻ xấu sử dụng AI giả mạo giọng nói người thân để gọi điện lừa đảo. Đánh giá các nhận định:', [
    ['AI có thể được sử dụng để giả mạo giọng nói của người khác cho các mục đích xấu như lừa đảo.', 1],
    ['Bản thân công nghệ Trí tuệ nhân tạo là xấu vì nó có thể bị sử dụng cho mục đích lừa đảo.', 0],
    ['Việc AI thu thập và sử dụng dữ liệu cá nhân như giọng nói của người dùng mà không được phép là một nguy cơ ảnh hưởng đến quyền riêng tư.', 1],
    ['Để hạn chế các nguy cơ trên, một trong những giải pháp quan trọng đối với người dùng AI là cần giáo dục về đạo đức, pháp luật và xây dựng văn hóa sử dụng AI.', 1]
  ], 'Công nghệ là công cụ trung tính; vấn đề nằm ở mục đích sử dụng của con người, quyền riêng tư và văn hóa/pháp luật.');
  t(B2, 'ChatGPT trả lời sai về nhân vật Thị Nở ở lần đầu rồi tiếp thu phản hồi của người dùng và sửa lại cho đúng. Đánh giá các nhận định:', [
    ['Trong lần trả lời đầu tiên, ChatGPT đã mô tả sai rằng Thị Nở là một nhân vật xinh đẹp về ngoại hình.', 1],
    ['ChatGPT có thể hiểu được câu hỏi và câu phản hồi của người dùng vì nó có khả năng xử lý ngôn ngữ tự nhiên.', 1],
    ['Việc tiếp thu thông tin từ người dùng và sửa lỗi sai giúp hệ thống ChatGPT ngày càng thông minh hơn.', 1],
    ['Tình huống trên là một ví dụ minh họa rõ nét cho "khả năng học" của ChatGPT, tức là nó có thể thu thập và học từ dữ liệu mới để cải thiện tri thức.', 1]
  ], 'Mô hình xử lý ngôn ngữ tự nhiên và điều chỉnh phản hồi theo thông tin mới được cung cấp.');
  t(B2, 'Cửa tự động mở khi có người đến gần và đóng lại khi người đi qua ở siêu thị. Chọn ý kiến đúng hoặc sai:', [
    ['Hệ thống trên là AI vì nó có khả năng nhận thức.', 0],
    ['Hệ thống trên là AI vì nó có khả năng tự ra quyết định.', 0],
    ['Hệ thống trên là AI vì nó có khả năng hiểu ngôn ngữ tự nhiên.', 0],
    ['Hệ thống trên không phải là AI vì nó không có đầy đủ các đặc trưng của một AI.', 1]
  ], 'Cửa tự động dùng cảm biến đóng/mở theo ngưỡng vật lý đơn giản, không phải hệ thống AI.');
  t(B2, 'Cho biết ý kiến nào đúng hoặc sai về việc thiết bị/hệ thống có phải là ứng dụng của AI hay không:', [
    ['Ấm đun nước tự động ngắt điện khi sôi.', 0],
    ['Hệ thống lái xe tự động trong xe không người lái.', 1],
    ['Các cánh tay robot trong các dây chuyền sản xuất.', 0],
    ['Bánh xe nước tự động quay ở các vùng quê.', 0]
  ], 'Ấm đun nước, tay máy dây chuyền lặp lại cơ học và cọn nước là điều khiển tự động/cơ học; xe tự lái tích hợp AI.');
  t(B2, 'Đâu là nhận định đúng hoặc sai khi nói về AI mạnh (AI tổng quát)?', [
    ['Google Dịch không phải là AI mạnh.', 1],
    ['AI mạnh là AI có thể tự học, tự thích nghi để thực hiện nhiều việc như con người.', 1],
    ['Robot Asimo có thể được xem là một AI mạnh.', 0],
    ['ChatGPT có thể được xem là một AI mạnh trong tương lai.', 1]
  ], 'Google Dịch và Asimo là ứng dụng/AI hẹp, chưa phải AI tổng quát (AGI).');
  t(B2, 'Cho biết ý kiến nào đúng hoặc sai khi nói về AI mạnh (AI tổng quát)?', [
    ['Trợ lý ảo Siri có thể trả lời câu hỏi và đặt báo thức, nên được xem là AI mạnh.', 0],
    ['AI mạnh là loại AI có khả năng tự học, tự thích nghi và thực hiện nhiều nhiệm vụ khác nhau như con người.', 1],
    ['Hệ thống nhận diện khuôn mặt trong điện thoại chỉ là AI yếu vì chỉ thực hiện một nhiệm vụ duy nhất.', 1],
    ['Một AI có khả năng suy nghĩ độc lập và hiểu cảm xúc con người sẽ được xem là AI mạnh.', 1]
  ], 'Siri và nhận diện khuôn mặt chỉ phục vụ tác vụ chuyên biệt nên thuộc AI yếu/hẹp.');

   // --- Nhóm 2: ---
  curG = G2;
  // --- BÀI 3 ---
  m(B3, 'Mạng xã hội được dùng phổ biến ở Việt Nam hiện nay là', ['Whatsapp.', 'Viber.', 'Facebook.', 'Telegram.'], 2, 'Facebook là một trong các nền tảng mạng xã hội phổ biến rộng rãi tại Việt Nam.');
  m(B3, 'Khái niệm nào dùng để chỉ việc nhận diện thông tin không chính xác hoặc giả mạo trên mạng?', ['Phân tích dữ liệu', 'Cập nhật dữ liệu', 'Xác thực thông tin', 'Tạo nội dung'], 2, 'Đối chiếu nguồn uy tín để kiểm chứng tính đúng sai là xác thực thông tin.');
  m(B3, 'Những hành vi nào sau đây là không phù hợp khi giao tiếp trong không gian mạng?', ['Tôn trọng quan điểm và ý kiến của người khác', 'Gửi tin nhắn xúc phạm hoặc đe dọa', 'Cung cấp thông tin hữu ích và có giá trị', 'Tôn trọng quyền riêng tư của người khác'], 1, 'Xúc phạm, đe dọa người khác vi phạm chuẩn mực ứng xử và pháp luật trên mạng.');
  m(B3, 'Hành vi nào là không phù hợp trong việc bình luận trên diễn đàn trực tuyến?', ['Tôn trọng các quan điểm khác nhau', 'Đưa ra nhận xét mang tính xây dựng', 'Sử dụng lời lẽ xúc phạm và công kích cá nhân', 'Cung cấp phản hồi hữu ích cho cuộc thảo luận'], 2, 'Bình luận công kích cá nhân hoặc xúc phạm gây xung đột và thiếu văn hóa mạng.');
  m(B3, 'Phần mềm nào dưới đây thường được sử dụng để tạo và quản lý mật khẩu an toàn?', ['Google Chrome', 'Password Manager', 'Adobe Reader', 'Microsoft Office'], 1, 'Trình quản lý mật khẩu (Password Manager) giúp tạo và lưu trữ mật khẩu an toàn.');
  m(B3, 'Để duy trì sự lịch sự và tôn trọng trong giao tiếp qua mạng, bạn nên làm gì?', ['Tham gia vào các cuộc tranh cãi không cần thiết', 'Phớt lờ cảm xúc của người khác', 'Chỉ gửi các tin nhắn ngắn gọn và không quan tâm đến ý nghĩa', 'Đọc kỹ và suy nghĩ trước khi gửi tin nhắn hoặc bình luận'], 3, 'Cân nhắc nội dung và sắc thái trước khi gửi giúp tránh hiểu lầm và giữ sự tôn trọng.');
  m(B3, 'Khi gửi tin nhắn trên các nền tảng nhắn tin tức thì, điều gì sau đây là quan trọng nhất?', ['Sử dụng các biểu tượng cảm xúc', 'Sử dụng ngôn ngữ không chính thức', 'Gửi tin nhắn dài và chi tiết', 'Truyền tải thông điệp rõ ràng và chính xác'], 3, 'Mục tiêu chính của tin nhắn là truyền đạt ý rõ ràng, chính xác để người nhận hiểu đúng.');
  m(B3, 'Khi giao tiếp trong nhóm trực tuyến, bạn nên làm gì để duy trì tính nhân văn?', ['Lời lẽ khiêu khích và gây căng thẳng', 'Giao tiếp một cách công bằng và tôn trọng tất cả các thành viên', 'Tôn trọng quan điểm cá nhân của mình mà không cần lắng nghe người khác', 'Lờ đi các ý kiến và cảm xúc của các thành viên khác'], 1, 'Tôn trọng và đối xử công bằng với mọi thành viên giúp giữ môi trường nhóm tích cực.');
  m(B3, 'Chức năng của tường lửa (Firewall) là gì?', ['Tăng tốc độ mạng', 'Ngăn chặn truy cập không mong muốn và bảo vệ hệ thống', 'Cập nhật phần mềm hệ thống', 'Quản lý băng thông mạng'], 1, 'Tường lửa kiểm soát lưu lượng mạng và ngăn chặn truy cập trái phép/không mong muốn.');
  m(B3, 'Khi gặp thông tin không chính xác hoặc giả mạo trên mạng, bạn nên làm gì?', ['Chia sẻ ngay lập tức để mọi người cùng biết', 'Xác thực thông tin từ các nguồn đáng tin cậy trước khi chia sẻ', 'Bỏ qua và không quan tâm', 'Gửi thông tin sai lệch đến nhiều người hơn'], 1, 'Cần kiểm chứng nguồn chính thống trước khi chia sẻ để tránh lan truyền tin giả.');
  m(B3, 'Không gian mạng (còn được gọi là thế giới ảo) là môi trường được tạo ra nhờ sử dụng mạng máy tính, trong đó ... có thể được coi là không gian mạng lớn nhất. Điền từ còn thiếu vào dấu ba chấm (...)', ['Internet', 'Facebook', 'LAN', 'Zalo'], 0, 'Internet kết nối toàn cầu nên là không gian mạng lớn nhất.');
  m(B3, 'Khi giao tiếp trong không gian mạng, nên dùng hành động nào sau đây?', ['Liên tục gửi các tin nhắn vô thưởng vô phạt cho người khác.', 'Chia sẻ các thông tin về thành công của bạn bè, các tấm gương sống đẹp,...', 'Nói xấu hoặc đe dọa người khác trên mạng xã hội.', 'Chia sẻ thông tin cá nhân của người khác mà không được phép.'], 1, 'Lan tỏa điều tích cực, gương tốt và thành công của người khác thể hiện tính nhân văn.');
  m(B3, 'Giao tiếp trong không gian mạng giúp mở rộng kết nối xã hội như thế nào?', ['Không gian mạng cung cấp nhiều công cụ giao tiếp trực tuyến như hội nghị truyền hình, nhắn tin nhanh, thư điện tử, mạng xã hội, ...', 'Những người sống xa nhau có thể giao tiếp với nhau mọi lúc, mọi nơi, miễn là có kết nối mạng.', 'Điện thoại video giúp con người gần nhau hơn khi không có điều kiện sống cùng nhau.', 'Giúp xây dựng thương hiệu cá nhân hoặc doanh nghiệp bằng cách thông qua các kênh truyền thông xã hội, tạo ấn tượng tốt để thu hút khách hàng và bạn bè.'], 3, 'Theo đáp án đề cương, mở rộng kết nối gắn với giao lưu/xây dựng hình ảnh, thương hiệu qua mạng xã hội.');
  m(B3, 'Vì sao lại nói giao tiếp trong không gian mạng ẩn chứa nhiều nguy cơ về bảo mật và quyền riêng tư?', ['Trong không gian mạng, người sử dụng có thể dễ dàng giấu mặt, tạo ra các bản sao không đầy đủ của bản thân hoặc giả mạo thông tin, làm cho người khác khó đánh giá được tính chân thật của thông tin và sự thật về người đối diện.', 'Mất kết nối mạng dẫn đến giao tiếp bị trì hoãn hoặc bị gián đoạn.', 'Dữ liệu bị xâm phạm khiến các thông tin riêng tư và nhạy cảm bị rò rỉ hoặc bị tấn công bởi những kẻ xấu.', 'Thư điện tử hay tin nhắn có thể gây khó khăn trong việc truyền đạt cảm xúc và dẫn đến những hiểu lầm không đáng có.'], 2, 'Nguy cơ bảo mật/quyền riêng tư trực tiếp nằm ở việc dữ liệu bị xâm phạm, rò rỉ hoặc tấn công.');
  m(B3, 'Cách làm nào dưới đây phù hợp với tính nhân văn khi giao tiếp trong không gian mạng?', ['Chê bai việc làm của người khác.', 'Chia sẻ thông tin cá nhân của người khác mà không được phép.', 'Tôn trọng ý kiến và quan điểm của người khác.', 'Sử dụng từ ngữ thô tục và xúc phạm để thể hiện sự bất bình.'], 2, 'Tôn trọng quan điểm khác biệt là biểu hiện cơ bản của ứng xử nhân văn.');
  m(B3, 'Giao tiếp trong không gian mạng giúp mở rộng kết nối xã hội như thế nào? (Câu 16)', ['Không gian mạng cung cấp nhiều công cụ giao tiếp trực tuyến như hội nghị truyền hình, nhắn tin nhanh, thư điện tử, mạng xã hội, ...', 'Những người sống xa nhau có thể giao tiếp với nhau mọi lúc, mọi nơi, miễn là có kết nối mạng.', 'Điện thoại video giúp con người gần nhau hơn khi không có điều kiện sống cùng nhau.', 'Giúp xây dựng thương hiệu cá nhân hoặc doanh nghiệp bằng cách thông qua các kênh truyền thông xã hội, tạo ấn tượng tốt để thu hút khách hàng và bạn bè.'], 3, 'Theo đáp án đề cương, phương án D được chọn.');
  m(B3, 'Vì sao lại nói giao tiếp trong không gian mạng ẩn chứa nhiều nguy cơ về bảo mật và quyền riêng tư? (Câu 17)', ['Trong không gian mạng, người sử dụng có thể dễ dàng giấu mặt, tạo ra các bản sao không đầy đủ của bản thân hoặc giả mạo thông tin, làm cho người khác khó đánh giá được tính chân thật của thông tin và sự thật về người đối diện.', 'Mất kết nối mạng dẫn đến giao tiếp bị trì hoãn hoặc bị gián đoạn.', 'Dữ liệu bị xâm phạm khiến các thông tin riêng tư và nhạy cảm bị rò rỉ hoặc bị tấn công bởi những kẻ xấu.', 'Thư điện tử hay tin nhắn có thể gây khó khăn trong việc truyền đạt cảm xúc và dẫn đến những hiểu lầm không đáng có.'], 2, 'Dữ liệu riêng tư bị rò rỉ hoặc tấn công là nguy cơ trực tiếp về bảo mật và quyền riêng tư.');
  m(B3, 'Em cần ứng xử như thế nào để thể hiện sự tôn trọng khi giao tiếp trong không gian mạng?', ['Cố gắng đặt mình vào hoàn cảnh của người khác để có thể hiểu được những suy nghĩ, tình cảm, vấn đề của họ.', 'Không sử dụng ngôn từ nhạy cảm, lăng mạ, châm chọc, phỉ báng hoặc phân biệt chủng tộc, giới tính, tôn giáo,…', 'Không châm chọc hoặc làm cho người khác cảm thấy bị tổn thương.', 'Gửi những lời động viên chân thành, những tin nhắn an ủi khi người khác đang gặp khó khăn.'], 2, 'Không châm chọc hay làm người khác tổn thương thể hiện sự tôn trọng trong giao tiếp.');
  m(B3, 'Khi tham gia một cuộc thảo luận trên mạng xã hội, em cần ứng xử như thế nào?', ['Tự ý trao đổi thông tin riêng tư trong thư điện tử giữa hai người với bên thứ ba.', 'Mặc quần áo lịch sự và không để lộ những vật dụng hoặc cảnh quan không phù hợp.', 'Sử dụng ngôn từ khiêu khích khi không đồng tình với ý kiến của người khác.', 'Nếu có ý kiến trái ngược, cần trao đổi một cách lịch sự trên tinh thần tôn trọng quan điểm của người khác.'], 3, 'Tranh luận văn minh, lịch sự và tôn trọng ý kiến trái chiều giúp thảo luận hiệu quả.');
  m(B3, 'Những cách ứng xử nào sau đây là hợp lí khi truy cập một trang web có nội dung xấu?', ['Tiếp tục truy cập trang web đó.', 'Đóng ngay trang web đó.', 'Đề nghị bố mẹ hoặc thầy cô hoặc người có trách nhiệm ngăn chặn truy cập trang web đó.', 'Gửi trang web đó cho bạn bè xem.'], 2, 'Nhờ người lớn, thầy cô hoặc cơ chế kiểm soát ngăn chặn là cách ứng xử an toàn và phù hợp.');

  t(B3, 'Trong nhóm học tập trực tuyến, bạn Đạt thường xuyên gửi các đường link quảng cáo. Nếu là thành viên nhóm, em nên làm gì?', [
    ['Bỏ qua vì không muốn tranh cãi.', 0],
    ['Phê bình Đạt công khai với lời lẽ gay gắt để bạn ấy sợ mà ngừng.', 0],
    ['Nhắn riêng cho Đạt, nhẹ nhàng nhắc rằng nhóm chỉ nên chia sẻ nội dung học tập.', 1],
    ['Báo cho quản trị nhóm hoặc giáo viên nếu bạn Đạt vẫn tiếp tục.', 1]
  ], 'Nhắc nhở nhẹ nhàng riêng tư trước và báo quản trị viên/giáo viên nếu tái diễn giữ được sự tôn trọng lẫn trật tự nhóm.');
  t(B3, 'Một người lạ gửi tin nhắn làm quen, hỏi tên trường và địa chỉ của em, ảnh đại diện là người nổi tiếng. Em sẽ xử lý thế nào?', [
    ['Kết bạn ngay vì người đó có vẻ thân thiện.', 0],
    ['Trò chuyện vui vẻ để tìm hiểu thêm.', 0],
    ['Không cung cấp thông tin cá nhân cho người lạ, dù họ có vẻ đáng tin.', 1],
    ['Báo người lớn hoặc giáo viên nếu người này tiếp tục nhắn tin.', 1]
  ], 'Ảnh đại diện không chứng minh được danh tính thật; cần giữ kín thông tin cá nhân và báo người lớn khi bị làm phiền.');
  t(B3, 'Tại sao cần "đối xử với người khác theo cách mà mình muốn được đối xử"?', [
    ['Vì điều đó giúp mình được nhiều lượt thích hơn trên mạng.', 0],
    ['Vì người khác sẽ đáp lại bằng lời khen ngợi.', 0],
    ['Vì đó là nguyên tắc cơ bản để xây dựng sự tôn trọng và nhân văn trong giao tiếp.', 1],
    ['Vì làm vậy giúp hình thành cộng đồng mạng tích cực, lan tỏa giá trị tốt đẹp.', 1]
  ], 'Nguyên tắc này hướng tới sự tôn trọng, nhân văn và xây dựng cộng đồng mạng tích cực.');
  t(B3, 'Một số học sinh chia sẻ ý kiến về phương thức giao tiếp trong không gian mạng:', [
    ['Không gian mạng cho phép con người giao tiếp với nhau thông qua các phần mềm và dịch vụ giao tiếp trực tuyến như mạng xã hội, thư giấy, ứng dụng nhắn tin, gọi điện thoại video,…', 0],
    ['Giao tiếp trực tuyến có thể được thực hiện mọi nơi, mọi lúc, miễn là có kết nối mạng.', 1],
    ['Giao tiếp trong không gian mạng có thể gây khó khăn trong việc truyền đạt cảm xúc và dẫn đến những hiểu lầm không đáng có.', 1],
    ['"Tránh gửi nội dung thư rác hoặc quảng cáo không liên quan đến nội dung chính của cuộc trò chuyện" thể hiện khía cạnh tôn trọng trong việc ứng xử nhân văn trong không gian mạng.', 0]
  ], 'Thư giấy không phải giao tiếp trực tuyến qua mạng; ý d theo đáp án đề cương đánh Sai.');
  t(B3, 'Dưới đây là một số nhận định về giao tiếp trong không gian mạng:', [
    ['Không gian mạng là môi trường nơi con người có thể giao tiếp với nhau mà không cần sự hiện diện vật lý, thông qua các phương tiện truyền thông trực tuyến.', 1],
    ['Ưu điểm của giao tiếp trong không gian mạng là giúp tiết kiệm thời gian và chi phí, nhưng một nhược điểm là có thể dẫn đến sự cô lập và thiếu tương tác xã hội thực.', 1],
    ['Trong không gian mạng, thông tin luôn được bảo mật và không có nguy cơ bị rò rỉ dữ liệu cá nhân.', 0],
    ['Nhờ có không gian mạng giúp chúng ta dễ dàng mở rộng kết nối xã hội. Đây cũng là cách thức giúp xây dựng thương hiệu cá nhân hoặc doanh nghiệp bằng cách thông qua các kênh truyền thông xã hội, tạo ấn tượng tốt để thu hút khách hàng và bạn bè.', 1]
  ], 'Thông tin trên không gian mạng không bao giờ an toàn tuyệt đối mà luôn có nguy cơ rò rỉ nếu thiếu bảo mật.');
  t(B3, 'Dưới đây là một số nhận định liên quan đến việc ứng xử nhân văn trong không gian mạng:', [
    ['Việc sử dụng ngôn từ thô tục và xúc phạm người khác trong các bình luận trực tuyến được coi là một phần của tự do ngôn luận và không vi phạm nguyên tắc ứng xử nhân văn.', 0],
    ['Tính nhân văn trong không gian mạng còn thể hiện qua việc hỗ trợ người khác, như chia sẻ thông tin hữu ích và giúp đỡ người gặp khó khăn.', 1],
    ['Khi đối diện với thông tin không chính xác hoặc gây hiểu lầm trên mạng, ứng xử nhân văn là chia sẻ ngay lập tức thông tin đó để cảnh báo người khác.', 0],
    ['Thực hành các quy tắc ứng xử trên mạng xã hội theo quy định của Bộ quy tắc ứng xử được Bộ Thông tin và Truyền thông ban hành tháng 6/2021.', 1]
  ], 'Xúc phạm người khác không phải tự do ngôn luận hợp pháp; không chia sẻ bừa bãi tin chưa kiểm chứng.');

  // --- BÀI 4 ---
  m(B4, 'Phần mở rộng của trang web được tạo bằng ngôn ngữ HTML là?', ['.hmt', '.htmt', '.hmtl', '.html'], 3, 'Tệp HTML có phần mở rộng chuẩn là .html (hoặc .htm).');
  m(B4, 'Mỗi trang web được tạo thành từ', ['Nhiều phần tử HTML gộp lại', 'Nhiều thẻ HTML gộp lại', 'Các thẻ đôi gộp lại', 'Các thẻ đơn gộp lại'], 0, 'Trang web được cấu tạo từ các phần tử HTML (gồm thẻ mở, nội dung, thẻ đóng hoặc thẻ đơn).');
  m(B4, 'Phát biểu nào sau đây là đúng về phần tử HTML', ['Phần tử HTML bao gồm cả thẻ và nội dung văn bản chịu tác động của thẻ', 'Phần tử HTML là các thẻ đôi', 'Phần tử HTML bao gồm các thẻ đôi và thẻ đơn trong mã nguồn HTML', 'Phần tử HTML là các thẻ đơn'], 0, 'Phần tử HTML gồm thẻ đánh dấu và nội dung nằm trong/chịu tác động của thẻ đó.');
  m(B4, 'Trong HTML, các phần tử HTML có thể lồng nhau tạo thành mối quan hệ?', ['Cha – con', 'Mẹ - con', 'Anh – em', 'Quan hệ lồng nhau'], 0, 'Phần tử bao bên ngoài là cha, phần tử nằm bên trong là con.');
  m(B4, 'Trong HTML, phần tử nào sau đây là phần tử gốc?', ['<html>', '<head>', '<body>', '<title>'], 0, 'Phần tử <html> là phần tử gốc (root) bao chứa toàn bộ nội dung tài liệu HTML.');
  m(B4, 'Định nghĩa nào sau đây là đúng về ngôn ngữ HTML?', ['HTML là ngôn ngữ đánh dấu siêu văn bản', 'HTML là ngôn ngữ đánh dấu trang web', 'HTML là phần mềm đánh dấu trang web', 'HTML là phần mềm đánh dấu siêu văn bản'], 0, 'HTML là viết tắt của HyperText Markup Language — ngôn ngữ đánh dấu siêu văn bản.');
  m(B4, 'Phương án nào sau đây là tên của một phần mềm soạn thảo HTML?', ['Mozilla Firefox.', 'w3schools.com.', 'Spotify.', 'Sublime Text.'], 3, 'Sublime Text là trình soạn thảo mã/văn bản; Firefox là trình duyệt.');
  m(B4, 'Trong HTML, tên trang web được đặt trong thẻ nào sau đây?', ['<title>.', '<body>.', '<p>.', '<meta>.'], 0, 'Thẻ <title> (trong <head>) xác định tiêu đề hiển thị trên tab/thanh tiêu đề trình duyệt.');
  m(B4, 'Trong HTML, thẻ có cú pháp </ tên thẻ> được gọi là thẻ?', ['Thẻ kết thúc', 'Thẻ bắt đầu', 'Thẻ đơn', 'Thẻ đôi'], 0, 'Cú pháp có dấu gạch chéo / trước tên thẻ là thẻ kết thúc (thẻ đóng).');
  m(B4, 'Phương án nào sau đây là tên của một trình duyệt hiển thị HTML?', ['Mozilla Firefox', 'w3schools.com.', 'Spotify.', 'Sublime Text.'], 0, 'Mozilla Firefox là trình duyệt web dùng để mở và hiển thị trang HTML.');
  m(B4, 'Cú pháp nào sau đây là đúng cho thẻ Doctype?', ['<!DOCTYPE/html>', '<!DOCTYPE html>', '<!DOCTYPE-html>', '<DOCTYPE html>'], 1, 'Khai báo chuẩn HTML5 là <!DOCTYPE html>.');
  m(B4, 'Thẻ nào sau đây có thể xuất hiện nhiều hơn một lần trong một trang web?', ['<html>', '<body>', '<p>', '<head>'], 2, 'Một trang web có thể có nhiều đoạn văn bản <p>, còn <html>, <head>, <body> chỉ có một.');
  m(B4, 'Cây thông tin các phần tử HTML của trang web có dạng?', ['Cây nhị phân', 'Cây tam phân', 'Cây tìm kiếm nhị phân', 'Cây bất kì'], 3, 'Một phần tử có thể có số lượng phần tử con bất kỳ nên tạo thành cây bất kỳ.');
  m(B4, 'Câu nào sau đây là sai?', ['Không thể đặt thẻ <p> bên trong thẻ <head> được vì thẻ <p> bắt buộc nằm trong thẻ <body>', 'Có thể đặt thẻ <p> bên trong thẻ <head> vì HTML không hạn chế', 'Có thể đặt thẻ <p> bên ngoài thẻ <head> chỉ trong một số trường hợp đặc biệt', 'Có thể đặt thẻ <p> bên trong thẻ <head> nhưng không nên áp dụng.'], 0, 'Nội dung hiển thị như <p> thuộc <body>; <head> chỉ chứa siêu dữ liệu.');
  m(B4, 'Thành phần nào sau đây bắt buộc phải có trong cấu trúc của một trang web?', ['title', 'body', 'html', 'head'], 2, 'Phần tử gốc <html> là thành phần cấu trúc cơ bản bắt buộc của tài liệu HTML.');
  m(B4, 'Để tạo một đường kẻ ngang trên trang web, đoạn mã HTML nào sau đây là đúng?', ['<hr>', '<br>', '<line>', '<hr> </hr>'], 0, '<hr> là thẻ đơn tạo đường kẻ ngang.');
  m(B4, 'Đoạn mã HTML nào sau đây tạo đoạn văn "Welcome to my website!" với chữ website được gạch chân?', ['<p>Welcome to my <i>website</i>!</p>', '<p>Welcome to my <b>website</b>!</p>', '<p>Welcome to my <u>website</u>!</p>', '<p>Welcome to my <em>website</em>!</p>'], 2, 'Thẻ <u> tạo chữ gạch chân.');
  m(B4, 'Trong HTML, muốn đặt tiêu đề hiển thị trên thanh tiêu đề của trình duyệt, ta viết như thế nào?', ['<title> Tiêu đề trang web </title> đặt bên trong thẻ <head>', '<h1> Tiêu đề trang web </h1> đặt bên trong thẻ', '<header> Tiêu đề trang web </header> đặt bên trong thẻ <head>', '<meta title="Tiêu đề trang web"> đặt bên trong thẻ <head>'], 0, 'Tiêu đề trang web nằm trong <title> bên trong phần <head>.');
  m(B4, 'Đâu là đoạn mã đúng khai báo mã hóa UTF-8 và tiêu đề trang "Học HTML" trong <head>?', ['<html><head><meta charset="UTF-8"><title>Học HTML</title></head></html>', '<html><head><meta encoding="UTF-8"><title>Học HTML</title></head></html>', '<html><head><title>Học HTML</title><meta ="UTF-8"></head></html>', '<html><head><meta charset="UTF-8"><h1>Học HTML</h1></head></html>'], 0, 'Mã hóa ký tự dùng <meta charset="UTF-8"> và tiêu đề dùng <title>Học HTML</title> trong <head>.');
  m(B4, 'Đoạn mã <p>Xin chào HTML thế giới!</p> với nhiều khoảng trắng/xuống dòng trong mã nguồn hiển thị trên trình duyệt như thế nào?', ['Xin chào HTML thế giới! (trên một dòng)', 'Xin chào HTML thế giới! (trên ba dòng)', 'Xin chàoHTMLthế giới! (không có khoảng trắng)', 'Xin chào HTML thế giới! (hiển thị danh sách)'], 0, 'Trình duyệt gộp nhiều dấu cách và ký tự xuống dòng trong mã nguồn thành một khoảng trắng đơn.');

  t(B4, 'Nhận xét các câu trả lời của 4 học sinh về HTML, thẻ đánh dấu, trang web và phần tử HTML:', [
    ['HTML là viết tắt của cụm từ Hypertext Markup Language (Ngôn ngữ đánh dấu siêu văn bản), là một bộ quy tắc dùng để thiết lập cấu trúc và hiển thị nội dung trang web.', 1],
    ['Thẻ đánh dấu HTML (tag) là các thành phần chính tạo thành ngôn ngữ HTML, mỗi loại thẻ có ý nghĩa nhất định, dùng điều khiển hoặc định dạng nội dung trang web.', 1],
    ['Trang web là tệp văn bản được soạn thảo theo các quy tắc của ngôn ngữ HTML, phần mở rộng là .html hoặc .htm, còn gọi là trang HTML. Phần mềm dùng để hiển thị trang web gọi là trình duyệt.', 1],
    ['Phần tử HTML đóng vai trò quan trọng trong việc xây dựng cấu trúc và nội dung trang web, thường gồm thẻ mở, thẻ đóng và nội dung của nó, các phần tử HTML có thể rời nhau hoặc lồng nhau. Ví dụ về hai phần tử lồng nhau: <div> <p> </div> </p>', 0]
  ], 'Ví dụ lồng nhau đúng phải đóng theo thứ tự ngược lại (<div><p></p></div>), không đóng chéo </div> trước </p>.');
  t(B4, 'Nhận xét các phát biểu sau đây về "CẤU TRÚC CƠ BẢN CỦA MỘT TỆP HTML":', [
    ['Mỗi tệp HTML bao gồm nhiều phần tử HTML, các phần tử HTML có thể lồng nhau tạo thành quan hệ cha - con.', 1],
    ['Dòng đầu tiên, <!DOCTYPE html> được coi là phần tử html đặc biệt.', 0],
    ['Phần tử <head> chứa "siêu dữ liệu" (metadata) là những thông tin không hiển thị trực tiếp trên trang web, mà dùng để mô tả tài liệu HTML, gồm các thẻ <title>, <meta>, <style>, <script>, ...', 1],
    ['Để tạo "đoạn văn" cần hiển thị, ta ghi <p> "đoạn văn" </p> và đặt trong phần tử <body>.', 1]
  ], '<!DOCTYPE html> là khai báo kiểu tài liệu, không phải phần tử HTML.');
  t(B4, 'Nhận xét các gợi ý về trình soạn thảo/thực hành HTML:', [
    ['Notepad của Microsoft Windows giúp soạn thảo tệp HTML nhanh chóng.', 0],
    ['Notepad++ là phần mềm miễn phí duy nhất giúp soạn thảo tệp HTML nhanh vì có định dạng màu các thẻ HTML tự động.', 0],
    ['Trang web w3schools.com giúp soạn thảo tệp HTML nhanh chóng vì có định dạng màu các thẻ và cung cấp sẵn một cấu trúc cơ bản của tệp HTML.', 1],
    ['Để thực hiện tốt phần thực hành về HTML, nên tìm các phần mềm có chức năng tự định dạng, tự thụt lề để thể hiện được cấu trúc tệp HTML, giúp cú pháp rõ ràng, dễ hiểu.', 1]
  ], 'Có nhiều trình soạn thảo miễn phí khác (như VS Code, Sublime Text...), không chỉ riêng Notepad++.');
  t(B4, 'Mỗi tệp HTML bao gồm nhiều phần tử HTML, các phần tử HTML có thể lồng nhau:', [
    ['Phần tử <meta> nằm trong phần tử <body> và được dùng để mô tả các thông tin bổ sung của trang web như cách mã hóa Unicode, từ khóa dùng để tìm kiếm trang, tên tác giả trang web.', 0],
    ['Trong sơ đồ hình cây HTML, phần tử <html> là phần tử gốc (root).', 1],
    ['Nhóm các thẻ định dạng văn bản thường dùng là các thẻ tiêu đề theo thứ tự tăng cấp dần của cỡ chữ là <h1>, <h2>, <h3>, <h4>, <h5>, <h6>.', 0],
    ['Phần tử <title> nằm trong phần tử <head> và được dùng để mô tả tên của trang web.', 1]
  ], '<meta> nằm trong <head>, và cỡ chữ tiêu đề giảm dần từ <h1> đến <h6>.');
  t(B4, 'Cho tệp HTML có <title>Trang web thử nghiệm</title>, <h1>Hello</h1>, <p><i>Chào mừng bạn ghé thăm trang web!</i></p>. Các nhận định:', [
    ['Phần tử <html> chứa phần tử <head> và <body>.', 1],
    ['Phần tử <body> chứa một phần tử con.', 0],
    ['Tiêu đề trang web hiển thị trên trình duyệt là Hello.', 0],
    ['Chỉ có một phần tử có thuộc tính.', 0]
  ], '<body> chứa 2 phần tử con (<h1> và <p>); tiêu đề trang là "Trang web thử nghiệm"; đoạn mã không khai báo thuộc tính nào.');
  t(B4, 'Các thẻ <h1>, <h2>, <h3>, <h4>, <h5>, <h6> khi không khai báo thêm thuộc tính có đặc điểm:', [
    ['Tiêu đề được định dạng bởi thẻ <h1> có cỡ chữ nhỏ nhất.', 0],
    ['Các tiêu đề có cùng phông chữ.', 1],
    ['Tiêu đề được định dạng bởi thẻ <h3> có cỡ chữ nhỏ hơn <h2> và lớn hơn <h4>.', 1],
    ['Các tiêu đề đều được định dạng cùng căn lề.', 1]
  ], '<h1> có cỡ chữ lớn nhất, <h6> nhỏ nhất; mặc định cùng họ phông và cùng căn lề.');
  t(B4, 'Nhận xét các ý về cấu trúc trang web, thẻ tiêu đề, <meta> và <title>:', [
    ['Phần tử <meta> nằm trong phần tử <body> và được dùng để mô tả các thông tin bổ sung của trang web như cách mã hoá Unicode, từ khoá dùng để tìm kiếm trang, tên tác giả trang web.', 0],
    ['Trong sơ đồ hình cây HTML, phần tử <html> là phần tử gốc (root).', 1],
    ['Nhóm các thẻ định dạng văn bản thường dùng là các thẻ tiêu đề theo thứ tự tăng cấp dần là <h1>, <h2>, <h3>, <h4>, <h5>, <h6>.', 0],
    ['Phần tử <title> nằm trong phần tử <head> và được dùng để mô tả tên của trang web.', 1]
  ], 'Kiểm tra vị trí <meta> trong <head> và chiều giảm cỡ chữ từ <h1> xuống <h6>.');
  t(B4, 'Nhận xét về thuộc tính HTML:', [
    ['Mỗi thẻ HTML đều phải có thuộc tính.', 0],
    ['Cú pháp để xác định thuộc tính: tên_thuộc_tính="giá trị".', 1],
    ['Thuộc tính có thể nằm trong thẻ kết thúc.', 0],
    ['Trong trường hợp thẻ có nhiều hơn một thuộc tính thì các thuộc tính được ngăn cách bởi dấu cách.', 1]
  ], 'Thuộc tính nằm ở thẻ mở (hoặc thẻ đơn), không bắt buộc phải có ở mọi thẻ.');
  t(B4, 'Nhận xét về cấu trúc tệp HTML trong câu 9:', [
    ['Phần tử <html> là bắt buộc, là phần tử gốc và chứa tất cả các phần tử HTML còn lại trong trang web. Phần tử <html> thường chứa hai phần tử con <head> và <body>.', 1],
    ['Dòng đầu tiên <!DOCTYPE html> được gọi là phần tử HTML và mang ý nghĩa đặc biệt, thông báo cho trình duyệt biết đây là tệp có định dạng HTML.', 0],
    ['Phần tử <meta> mô tả thông tin bổ sung của trang web và nằm ngoài phần tử <head>.', 0],
    ['Phần tử <title> nằm trong phần tử <head>, mô tả tên của trang web hiện thời và không chứa các phần tử con.', 1]
  ], '<!DOCTYPE html> không phải phần tử HTML; <meta> nằm trong <head>.');
  t(B4, 'Nhận xét về đoạn mã HTML giới thiệu trường ở câu 10:', [
    ['Thiếu thẻ đóng của thẻ meta.', 0],
    ['Trang web có tiêu đề là "Giới thiệu về trường".', 0],
    ['Cần đổi chỗ thẻ title và meta thì mới hiển thị được trang web.', 0],
    ['Theo cấu trúc trang web thẻ <p> được tạo ra trong trang web trên đặt sai vị trí.', 1]
  ], '<meta> không có thẻ đóng; tiêu đề trang là "Trường THPT chuyên Bến Tre"; thẻ <p> đặt ngoài <body> là sai vị trí.');

  // --- BÀI 5 ---
  m(B5, 'Thẻ HTML nào được sử dụng để tạo một đoạn văn bản?', ['<div>', '<p>', '<span>', '<text>'], 1, 'Thẻ <p> dùng để tạo một đoạn văn bản (paragraph).');
  m(B5, 'Thẻ nào sau đây dùng để tạo một khối nội dung mà trình duyệt sẽ tự động xuống dòng trước và sau nó?', ['<p>', '<strong>', '<text>', '<span>'], 0, '<p> là phần tử khối, tự động tách dòng trước và sau đoạn văn.');
  m(B5, 'Cú pháp nào sau đây là đúng khi sử dụng thuộc tính style để thay đổi màu chữ của một đoạn văn bản sang màu đỏ?', ['<p style = "color = red" >Nội dung </p>', '<p color = "red" >Nội dung </p>', '<p style = "red" >Nội dung </p>', '<p style= "color: red" > Nội dung </p>'], 3, 'Bên trong style dùng cú pháp CSS thuộc tính: giá trị (color: red).');
  m(B5, 'Thẻ HTML nào tạo một đường kẻ ngang trên trang web?', ['<line>', '<br>', '<hr>', '<span>'], 2, '<hr> tạo đường kẻ ngang phân tách nội dung.');
  m(B5, 'Thuộc tính nào của thẻ dùng để thiết lập định dạng văn bản trực tiếp trong HTML?', ['Class', 'format', 'style', 'src'], 2, 'Thuộc tính style dùng để viết định dạng CSS trực tiếp (inline) trên thẻ.');
  m(B5, 'Thẻ HTML nào được sử dụng để tạo tiêu đề quan trọng nhất trên trang web?', ['<h1>', '<head>', '<h6>', '<h7>'], 0, '<h1> là thẻ tiêu đề cấp cao nhất/quan trọng nhất (từ h1 đến h6).');
  m(B5, 'Để viết số mũ trong HTML, thẻ nào được sử dụng?', ['<sub>', '<sup>', '<s>', '<b>'], 1, '<sup> (superscript) tạo chỉ số trên/số mũ; <sub> tạo chỉ số dưới.');
  m(B5, 'Để thay đổi kiểu phông chữ trong một đoạn văn bản HTML, thuộc tính nào được sử dụng?', ['color', 'font-size', 'text-align', 'font-family'], 3, 'font-family thiết lập kiểu phông chữ.');
  m(B5, 'Cú pháp để xác định thuộc tính là:', ['tên_thuộc_tính = (giá trị)', 'tên_thuộc tính = {giá trị}', 'tên_thuộc_tính = "giá trị"', 'tên_thuộc_tính = giá trị'], 2, 'Thuộc tính HTML thường viết dạng ten_thuoc_tinh="gia_tri".');
  m(B5, 'Thuộc tính nào dùng để thiết lập định dạng văn bản như chọn màu sắc, phông chữ, cỡ chữ, kiểu chữ, căn lề, tạo khung,… cho một phần tử HTML?', ['format.', 'style.', 'design.', 'set.'], 1, 'Thuộc tính style chứa các quy tắc định dạng cho phần tử.');
  m(B5, 'Đâu là cú pháp đúng để in nghiêng văn bản "Xin chào"?', ['<italic>Xin chào</italic>', '<em>Xin chào</em>', '<style= "font-style: italic;">Xin chào</style>', 'Cả B và C'], 3, 'Cả <em> và cú pháp style="font-style: italic;" đều tạo chữ nghiêng.');
  m(B5, 'Cú pháp nào sau đây là đúng để tạo một đoạn văn bản có màu đỏ?', ['<p style="color: red;">Nội dung</p>', '<p style="text-color: red;">Nội dung</p>', '<p style="font-color: red;">Nội dung</p>', '<p color="red">Nội dung</p>'], 0, 'Thuộc tính màu chữ trong CSS là color: red.');
  m(B5, 'Đoạn văn bản nào sau đây được định dạng bằng thẻ <p> sẽ hiển thị trên một dòng mới?', ['<p>Đây là một đoạn văn bản.</p>', '<p>Đây là một đoạn văn bản.<br>', '<p>Đây là một đoạn văn bản.</span>', '<p>Đây là một đoạn văn bản.</div>'], 0, 'Thẻ đóng </p> đúng chuẩn tạo đoạn văn bản riêng biệt.');
  m(B5, 'Để định dạng kiểu chữ đậm và chữ màu đỏ cho tiêu đề "Lịch sử phát triển HTML", em cần viết mã HTML như thế nào?', ['<h1 style="color:red"><em>Lịch sử phát triển của HTML</em></h1>', '<h1 style="color:rgb(205, 0, 0)"><b>Lịch sử phát triển của HTML</b></h1>', '<p style="color:red"><strong>Lịch sử phát triển của HTML</strong></p>', '<h1 style="color:red"><strong>Lịch sử phát triển của HTML</strong></h1>'], 3, 'Dùng <h1> với style="color:red" và <strong> để nhấn mạnh chữ đậm.');
  m(B5, 'Để đưa tiêu đề "Lịch sử phát triển HTML" ra giữa trang, em cần viết mã HTML như thế nào?', ['<h1 style="text-align:center">Lịch sử phát triển của HTML</h1>', '<h1 style="text-position:center">Lịch sử phát triển của HTML</h1>', '<h1 style="vertical-align:center">Lịch sử phát triển của HTML</h1>', '<h1 style="text-decoration">Lịch sử phát triển của HTML</h1>'], 0, 'Căn lề ngang giữa văn bản dùng thuộc tính CSS text-align:center.');

  t(B5, 'Trang web giới thiệu bản thân có tiêu đề, đoạn giới thiệu ngắn và danh sách sở thích:', [
    ['Thẻ <h1> nên được sử dụng cho tiêu đề của trang web.', 1],
    ['Thẻ <break> nên được sử dụng để tạo các đoạn văn bản giới thiệu.', 0],
    ['Thuộc tính style có thể được sử dụng để thay đổi màu chữ của tiêu đề.', 1],
    ['Thẻ <hr> có thể được sử dụng để tạo một đường kẻ phân cách giữa phần giới thiệu và danh sách sở thích.', 1]
  ], 'Không có thẻ <break>; xuống dòng dùng <br>, đoạn văn dùng <p>, kẻ ngang dùng <hr>.');
  t(B5, 'Định dạng đoạn văn bản với chữ đậm, chữ nghiêng và gạch chân:', [
    ['Thẻ <b> được dùng để tạo chữ in đậm.', 1],
    ['Thẻ <i> được dùng để tạo chữ có kích thước nhỏ hơn.', 0],
    ['Thẻ <u> được dùng để tạo chữ gạch chân.', 1],
    ['Có thể kết hợp nhiều thẻ định dạng văn bản (ví dụ: <b> và <i>) trên cùng một đoạn văn bản.', 1]
  ], 'Thẻ <i> tạo chữ in nghiêng (italic), không phải làm chữ nhỏ hơn.');
  t(B5, 'Sử dụng CSS inline để định dạng đoạn văn bản:', [
    ['CSS inline được viết trực tiếp trong thẻ HTML bằng thuộc tính style.', 1],
    ['Để thay đổi màu sắc của văn bản, có thể sử dụng thuộc tính font-color.', 0],
    ['Để thay đổi phông chữ của văn bản, có thể sử dụng thuộc tính font-family.', 1],
    ['CSS inline chỉ có thể được sử dụng để định dạng văn bản, không thể được sử dụng để định dạng các phần tử HTML khác.', 0]
  ], 'Màu chữ dùng color (không phải font-color), và style áp dụng được cho nhiều loại phần tử HTML.');
  t(B5, 'Các thẻ <h1> đến <h6> khi không khai báo thêm thuộc tính có đặc điểm:', [
    ['Tiêu đề được định dạng bởi thẻ <h6> có cỡ chữ lớn nhất.', 0],
    ['Các tiêu đề có cùng phông chữ.', 1],
    ['Tiêu đề được định dạng bởi thẻ <h3> có cỡ chữ lớn hơn <h2> và nhỏ hơn <h4>.', 0],
    ['Các tiêu đề đều được định dạng chữ in đậm, màu đen và có cỡ chữ khác nhau.', 1]
  ], 'Cỡ chữ giảm dần từ h1 -> h6 nên h3 nhỏ hơn h2 và lớn hơn h4.');
  t(B5, 'Nhận xét về đoạn mã <p> và hiển thị trên trình duyệt ở câu 5:', [
    ['Hiển thị trên trình duyệt đúng.', 0],
    ['Không hiển thị đúng do sử dụng sai thẻ <Strong>.', 0],
    ['Không hiển thị đúng do sử dụng sai thẻ <sub>.', 0],
    ['Để hiển thị đúng cần thêm vào thẻ <p>.', 1]
  ], 'Theo đáp án đề cương, các dòng gạch đầu dòng trong đoạn văn cần tách đoạn/thẻ phù hợp để hiển thị đúng.');
  t(B5, 'Nhận xét về đoạn mã HTML giới thiệu Trường THPT Nguyễn Trãi ở câu 6:', [
    ['Ở dòng <meta charset = "UTF-8"> bị thiếu thẻ đóng </meta>.', 0],
    ['Cần đổi chỗ thẻ title và meta thì mới hiển thị đúng chữ tiếng việt trên thanh tiêu đề.', 0],
    ['Tiêu đề trang web sẽ được hiển thị trên trình duyệt là "Giới thiệu về trường".', 0],
    ['Đoạn văn "THPT Nguyễn Trãi" sẽ được in đậm và "T. Vĩnh Long" sẽ được in nghiêng.', 1]
  ], 'Tiêu đề trang là "Trường THPT Nguyễn Trãi"; <strong> in đậm, <em> in nghiêng.');
  t(B5, 'Cách xuống dòng trong đoạn văn bản HTML:', [
    ['Dùng thẻ <br> để xuống dòng.', 1],
    ['Dùng thẻ <hr> để xuống dòng.', 0],
    ['Dùng thẻ <p> thay thế cho <br> để xuống dòng ngay trong một câu.', 0],
    ['Dùng thẻ <br> khi muốn xuống dòng trong cùng một đoạn văn bản.', 1]
  ], 'Thẻ <br> ngắt dòng trong đoạn; <hr> vẽ đường kẻ ngang.');
  t(B5, 'Làm nổi bật cụm từ bằng chữ đậm và chữ nghiêng:', [
    ['Dùng thẻ <b> hoặc <strong> để in đậm chữ.', 1],
    ['Dùng thẻ <i> hoặc <em> để in nghiêng chữ.', 1],
    ['Dùng thẻ <u> để làm chữ đậm.', 0],
    ['Dùng kết hợp thẻ <strong> và <em> để vừa in đậm vừa in nghiêng cụm chữ cần nhấn mạnh.', 1]
  ], '<u> là gạch chân; <b>/<strong> in đậm; <i>/<em> in nghiêng.');
  t(B5, 'Định dạng đoạn văn bản cỡ chữ 18px, màu xanh và căn giữa:', [
    ['<p style="font-size:18px">Nội dung</p>.', 1],
    ['<p style="color:blue">Nội dung</p>.', 1],
    ['<p style="align=center">Nội dung</p> để căn giữa.', 0],
    ['Kết hợp nhiều thuộc tính trong cùng style: <p style="font-size:18px; color:blue; text-align:center">Nội dung</p>.', 1]
  ], 'Trong style phải dùng text-align:center, không viết align=center bên trong style.');
  t(B5, 'Xác định câu đúng/sai về việc sử dụng thẻ <p> trong HTML để phân đoạn văn bản:', [
    ['Thẻ <p> được sử dụng để tạo các đoạn văn bản, và mỗi đoạn văn bản được phân tách bằng một khoảng trống giữa các đoạn.', 1],
    ['Thẻ <p> không thể chứa các phần tử HTML khác mà chỉ dùng để tạo các đoạn văn bản đơn thuần.', 0],
    ['Trên màn hình trình duyệt, nội dung trong thẻ <p> sẽ được hiển thị trong một đoạn mới với khoảng trống giữa các đoạn văn bản.', 1],
    ['Thẻ <p> giúp tổ chức nội dung văn bản trên trang web nhưng không ảnh hưởng đến cách hiển thị trên trình duyệt.', 0]
  ], '<p> có thể lồng các thẻ định dạng nội tuyến (như <b>, <i>, <span>) và có tác động hiển thị rõ rệt trên trình duyệt.');
  t(B5, 'Xác định câu đúng/sai về việc sử dụng thẻ <a> để tạo siêu liên kết trong HTML:', [
    ['Thẻ <a> dùng để tạo siêu liên kết với thuộc tính href để xác định địa chỉ của tài nguyên web.', 1],
    ['Nếu URL trong thuộc tính href không có giao thức (http:// hoặc https://), trình duyệt sẽ không mở trang web mà hiển thị lỗi.', 0],
    ['Thẻ <a> có thể tạo liên kết đến phần tử trong cùng một trang bằng cách sử dụng cú pháp #Tên_định_danh trong thuộc tính href.', 1],
    ['Thẻ <a> không hỗ trợ liên kết đến các tài nguyên như hình ảnh hoặc âm thanh, chỉ có thể liên kết đến các trang web.', 0]
  ], 'Đường dẫn tương đối không cần http://; thẻ <a> hỗ trợ liên kết đến nhiều loại tài nguyên/vị trí #id.');
  t(B5, 'Mỗi phát biểu sau đây là đúng hay sai khi sử dụng các phần tử để định dạng văn bản trên trang web?', [
    ['Nội dung các tiêu đề mục tạo bởi các phần tử h1, h2, h3, h4, h5, h6 khi hiển thị trên màn hình trình duyệt web đều được in đậm.', 1],
    ['Nội dung của phần tử strong không thể chứa phần tử h1.', 0],
    ['Nội dung của phần tử mark khi hiển thị trên màn hình trình duyệt web được tô nền màu xanh.', 0],
    ['Đoạn văn bản tạo phần tử p được hiển thị trên một đoạn mới khi mở bằng trình duyệt web.', 1]
  ], 'Mặc định <mark> làm nổi bật nền vàng (không phải xanh), và các tiêu đề h1..h6 mặc định in đậm.');

   // --- Nhóm 3: ---
  curG = G3;
  // --- BÀI 6 ---
  m(B6, 'Trong HTML danh sách cơ bản gồm mấy loại:', ['1', '2', '3', '4'], 2, 'HTML có 3 loại danh sách cơ bản: danh sách không có thứ tự (<ul>), có thứ tự (<ol>) và mô tả (<dl>).');
  m(B6, 'Thẻ nào dưới đây trong HTML dùng để tạo danh sách không có thứ tự?', ['<ul></ul>.', '<il></il>.', '<ol></ol>.', '<al></al>.'], 0, '<ul> (unordered list) tạo danh sách không có thứ tự.');
  m(B6, 'Trong HTML, danh sách mô tả dùng để liệt kê các mục kèm với mô tả cho từng mục ta sử dụng thẻ nào?', ['<ul></ul>.', '<il></il>.', '<ol></ol>.', '<dl></dl>.'], 3, '<dl> (description list) tạo danh sách mô tả gồm <dt> và <dd>.');
  m(B6, 'Cặp thẻ nào dưới đây trong HTML dùng để tạo danh sách có thứ tự?', ['<ul></ul>.', '<il></il>.', '<ol></ol>.', '<al></al>.'], 2, '<ol> (ordered list) tạo danh sách đánh số/thứ tự.');
  m(B6, 'Thẻ HTML nào trong các thẻ bên dưới dùng để tạo bảng?', ['<td>.', '<th>.', '<table>.', '<tr>.'], 2, '<table> là thẻ gốc tạo bảng.');
  m(B6, 'Thuộc tính nào được sử dụng để thêm tiêu đề cho bảng trong HTML?', ['<caption>', '<title>', '<header>', '<thead>'], 0, '<caption> đặt tiêu đề cho bảng.');
  m(B6, 'Thuộc tính nào trong HTML được sử dụng để điều chỉnh kích thước của bảng?', ['width và height', 'size và length', 'dimension và length', 'width và size'], 0, 'width và height điều chỉnh chiều rộng và chiều cao.');
  m(B6, 'Để gộp ô trong một bảng, chúng ta sử dụng thuộc tính nào?', ['mergecell', 'colspan và rowspan', 'span', 'cellmerge'], 1, 'colspan gộp nhiều cột, rowspan gộp nhiều hàng.');
  m(B6, 'Thuộc tính nào được sử dụng để xác định kiểu đánh số trong danh sách có thứ tự?', ['start', 'list-style-type', 'type', 'order'], 2, 'type trên <ol> chọn kiểu đánh số (1, A, a, I, i).');
  m(B6, 'Khi định dạng tạo khung bảng, thuộc tính kiểu_viền của thuộc tính con border trong thuộc tính style không nhận giá trị nào sau đây?', ['Dotted.', 'None.', 'Shadow.', 'Solid.'], 2, 'Kiểu đường viền có solid, dotted, dashed, none...; shadow không phải kiểu viền.');
  m(B6, 'Để điều chỉnh kích thước của bảng ta sử dụng:', ['Đặc tính con width của thuộc tính style để điều chỉnh kích thước bảng.', 'Đặc tính con width và height của thuộc tính style để điều chỉnh kích thước bảng.', 'Đặc tính con height của thuộc tính style để điều chỉnh kích thước bảng.', 'Kích thước được điều chỉnh tự động.'], 1, 'Dùng cả width và height trong style để điều chỉnh kích thước bảng.');
  m(B6, 'Để thay đổi kí tự đầu dòng trong danh sách không có thứ tự, chúng ta sử dụng thuộc tính nào?', ['type', 'list-style-type', 'start', 'bullet-type'], 1, 'list-style-type trong style quy định kiểu ký hiệu đầu dòng của danh sách.');
  m(B6, 'Trong cấu trúc danh sách mô tả, thẻ <dt> có chức năng gì?', ['Định nghĩa mô tả', 'Định nghĩa từ khóa', 'Tạo mục không có thứ tự', 'Tạo mục có thứ tự'], 1, '<dt> (term) định nghĩa mục/thuật ngữ, <dd> (description) là phần mô tả.');
  m(B6, 'Trong HTML, dùng thẻ nào để tạo danh sách "Nếu a2 > b2: ...", "Nếu a2 < b2: ...", "Nếu a2 = b2: ..."?', ['<ul></ul>.', '<il></il>.', '<ol></ol>.', '<al></al>.'], 0, 'Các mệnh đề liệt kê không đánh số thứ tự dùng danh sách <ul>.');
  m(B6, 'Việc tạo danh sách có hoặc không có thứ tự trong HTML có thể được tùy chỉnh thông qua các thẻ và thuộc tính. Xác định trong các phát biểu sau nào là phát biểu SAI:', ['Thẻ <li> được sử dụng để tạo mục trong cả danh sách có thứ tự và không có thứ tự.', 'Thuộc tính list-style-type chỉ áp dụng cho danh sách không có thứ tự.', 'Ta có thể lồng một danh sách khác vào bên trong một mục danh sách bằng cách đặt danh sách đó trong thẻ <li>.', 'Thuộc tính start có thể được dùng để đặt giá trị bắt đầu của danh sách có thứ tự.'], 1, 'list-style-type có thể dùng cho cả danh sách có thứ tự và không có thứ tự.');
  m(B6, 'HTML cho phép sử dụng các thuộc tính đặc biệt để điều chỉnh kiểu hiển thị của danh sách và bảng. Hãy xác định phát biểu đúng trong các phát biểu sau:', ['Thuộc tính start có thể được áp dụng cho danh sách không có thứ tự.', 'Ta có thể dùng thuộc tính type để thay đổi kiểu đánh số của danh sách có thứ tự thành chữ cái hoặc số La Mã.', 'Các giá trị của list-style-type chỉ bao gồm disc, circle và square.', 'Thuộc tính border không thể tùy chỉnh màu sắc của viền bảng.'], 1, 'Thuộc tính type của <ol> hỗ trợ "1", "A", "a", "I", "i".');
  m(B6, 'Phát biểu nào sau đây đúng?', ['Để thêm tiêu đề cho bảng, ta sử dụng thẻ <caption>, ngay trước thẻ <table>.', 'Các dạng danh sách trong HTML cơ bản gồm danh sách có thứ tự, danh sách không có thứ tự và danh sách mô tả.', 'Để chọn kí tự đầu dòng, ta thiết lập giá trị của đặc tính list-style-type trong thuộc tính style bằng một trong 2 giá trị disc và none.', 'Sử dụng thuộc tính con length và height của thuộc tính style để điều chỉnh kích thước của bảng.'], 1, 'Ba dạng danh sách cơ bản trong HTML là có thứ tự, không có thứ tự và mô tả.');
  m(B6, 'Khi tạo danh sách có thứ tự, thuộc tính type được dùng để làm gì?', ['Xác định giá trị bắt đầu đánh số, nhận giá trị là các số nguyên.', 'Xác định kiểu danh sách.', 'Xác định kiểu kí tự đầu dòng.', 'Xác định kiểu đánh số, các kiểu đánh số là "1", "A", "a", "I" và "i".'], 3, 'type xác định kiểu đánh số ("1", "A", "a", "I", "i"), còn start xác định số bắt đầu.');
  m(B6, 'Cho đoạn mã HTML: <h1>Giải phương trình bậc 2 sau đây: </h1> <p>3x<Sup>2</Sup> + 2x + 1 = 0 </p>. Phương án nào nêu đúng kết quả khi chạy chương trình?', ['Giải phương trình bậc 2 sau đây: 3x2 + 2x + 1 = 0', 'Giải phương trình bậc 2 sau đây: 3x2 + 2x + 1 = 0', 'Giải phương trình bậc 2 sau đây: 3x2 + 2x + 1 =0', 'Giải phương trình bậc 2 sau đây: 3X2 + 2X + 1 = 0'], 2, 'Theo đáp án đề cương, phương án C là đáp án được chọn.');
  m(B6, 'Thẻ HTML nào sau đây được sử dụng để tạo các ô trong bảng?', ['<tc>', '<tr>', '<tcell>', '<td>'], 3, '<td> tạo ô dữ liệu của bảng (<tr> tạo hàng, <th> tạo ô tiêu đề).');

  t(B6, 'Giải thích cho bạn Linh về thuộc tính style trong HTML:', [
    ['Thuộc tính style dùng để thiết lập định dạng văn bản như chọn màu sắc, phông chữ, cỡ chữ, kiểu chữ, căn lề, tạo khung,… cho một phần tử HTML.', 1],
    ['Trên trang HTML, giá trị màu sắc được sử dụng theo giá trị trong hệ màu CMYK.', 0],
    ['Thuộc tính font-family dùng để thiết lập cỡ chữ.', 0],
    ['Đoạn mã HTML để hiển thị công thức H2SO4 là <p>H<sub>2</sub>SO<sub>4</sub></p>.', 1]
  ], 'Màu web dùng mã tên màu, RGB, HEX, HSL... (không dùng CMYK); cỡ chữ là font-size.');
  t(B6, 'Quan điểm về sử dụng danh sách và bảng trong HTML:', [
    ['Để chọn kí tự đầu dòng, ta thiết lập giá trị của đặc tính list-style-type trong thuộc tính style bằng một trong 4 giá trị disc, circle, square và none.', 0],
    ['Có hai dạng danh sách trong HTML là danh sách có thứ tự và danh sách không có thứ tự.', 1],
    ['Để thêm tiêu đề cho bảng, ta sử dụng thẻ <caption>, ngay trước thẻ <table>.', 0],
    ['Sử dụng đặc tính con width và height của thuộc tính style để điều chỉnh kích thước của bảng.', 1]
  ], 'Theo đáp án đề cương: ý a và c đánh Sai, ý b và d đánh Đúng.');
  t(B6, 'Ý kiến phát biểu khi chuẩn bị làm website giới thiệu Trường Chuyên NBK – Vĩnh Long (câu 3):', [
    ['Thẻ <tr> được sử dụng tạo hàng.', 1],
    ['Thuộc tính colspan được sử dụng để gộp các hàng trong bảng.', 0],
    ['Đoạn code sau sẽ hiển thị đúng nội dung dòng thứ 2: <i> 157 Phạm Thái Bường, Phước Hậu, Vĩnh Long </i>.', 1],
    ['Để hiển thị nội dung dòng thứ 3, sử dụng các thẻ <span> như sau: Số lớp chuyên: <span style="color:white; background:black"> 27 lớp chuyên </span>.', 1]
  ], 'colspan gộp cột; rowspan mới gộp hàng.');
  t(B6, 'Ý kiến phát biểu khi chuẩn bị làm website giới thiệu Trường Chuyên NBK – Vĩnh Long (câu 4):', [
    ['Để hiển thị tiêu đề dòng 1, sử dụng thẻ <p>.', 0],
    ['Thẻ td: tạo các ô dữ liệu.', 1],
    ['Đoạn code sau sẽ hiển thị đúng nội dung dòng thứ 2: <u> 157 Phạm Thái Bường, Phước Hậu, Vĩnh Long </u>.', 0],
    ['Để hiển thị nội dung dòng thứ 4, sử dụng thẻ <strong> như sau: Giờ học trong ngày: <strong> 6:50 - 16:45</strong>.', 0]
  ], 'Theo đáp án đề cương: chỉ ý b (thẻ td tạo ô dữ liệu) là Đúng.');
  t(B6, 'Phát biểu của thành viên CLB Lập trình NBK về thực đơn căn tin (câu 5):', [
    ['Thẻ <ol> được sử dụng để tạo danh sách có thứ tự.', 1],
    ['Thẻ <dl> được sử dụng để tạo danh sách không có thứ tự.', 0],
    ['Hình ảnh từ file cafe.jpg được đặt trong 1 ô, sử dụng đoạn mã lệnh HTML như sau: <td width="300px"> <img src="cafe.jpg"> </td>.', 1],
    ['Danh sách đồ uống CAFÉ được đặt trong ô 2 dùng <ul type="square">.', 0]
  ], '<dl> là danh sách mô tả, không phải danh sách không có thứ tự.');
  t(B6, 'Phát biểu của thành viên CLB Lập trình NBK về thực đơn căn tin (câu 6):', [
    ['Thẻ <ul> không hỗ trợ thay đổi kí tự đầu dòng.', 0],
    ['Đặc tính list-style-type trong thuộc tính Style được sử dụng để thay đổi kiểu kí tự đầu dòng trong danh sách không có thứ tự.', 1],
    ['Để hiển thị nội dung thực đơn trên, cần sử dụng một bảng không có biên bao gồm 4 ô.', 1],
    ['Danh sách thực đơn NƯỚC ÉP được đặt trong ô 3 dùng <ol type="circle">.', 0]
  ], '<ol> không dùng kiểu chấm tròn circle như <ul>.');
  t(B6, 'Nhận xét về giao diện chèn nhạc và thông tin bài hát ở câu 7:', [
    ['Sử dụng thuộc tính font-family trong thẻ <body> để đặt font chữ cho toàn bộ nội dung trang web.', 1],
    ['Đoạn mã <font color="grey">12/02/2024</font> hiển thị ngày phát hành như thiết kế.', 0],
    ['Dùng <b style: "background-image: new.jpg">Thuỷ Triều</b> cho dòng thứ 2.', 0],
    ['Dùng <audio controls><source src="thuytrieu.mp3" type="audio/mpeg">...</audio> để chèn file nhạc.', 1]
  ], 'Cú pháp style dùng dấu hai chấm (background-image: ...), không viết style: "...".');
  t(B6, 'Ý kiến học sinh về mã HTML cho thông tin Văn phòng gia sư (câu 8):', [
    ['Có thể sử dụng thẻ <h2> cho nội dung dòng thứ nhất.', 1],
    ['Đoạn code <em> 50 Phạm Thái Bường, Phước Hậu, Vĩnh Long </em> hiển thị đúng dòng thứ 2.', 1],
    ['Dùng <b style="color:#999999"> Hotline: ... </b> hiển thị đúng dòng thứ 3.', 0],
    ['Dùng Email: <a href="mailto:ttvpgs@ntt.edu.vn">ttvpgs@ntt.edu.vn</a> hiển thị đúng dòng thứ 4.', 1]
  ], 'Liên kết mở trình gửi thư dùng giao thức mailto: trong href.');
  t(B6, 'Nhận xét đoạn mã bảng có <td colspan="2"><b>MENU</b></td> và <img href="https://hnue.edu.vn/menu.jpg" alt="Thực đơn">:', [
    ['Thẻ ảnh sử dụng href là sai thuộc tính xác định địa chỉ ảnh.', 1],
    ['Không cần cặp thẻ <td></td> cho dòng đầu tiên của bảng.', 0],
    ['Trong ô đầu tiên của dòng thứ 2, các món ăn được liệt kê theo một danh sách xác định thứ tự, bắt đầu bằng 1.', 0],
    ['Chương trình sẽ hiển thị văn bản trong 1 bảng có 2 hàng và mỗi hàng có 2 cột.', 0]
  ], 'Thuộc tính nguồn ảnh là src (không phải href); danh sách dùng <ul> (không đánh số thứ tự).');
  t(B6, 'Ý kiến học sinh về mã HTML hiển thị THÔNG TIN LIÊN HỆ của thầy giáo (câu 10):', [
    ['Tiêu đề được in hoa, in đậm và gạch chân.', 1],
    ['Sử dụng thẻ <hr> để hiển thị dòng gạch dưới nội dung tiêu đề "THÔNG TIN LIÊN HỆ".', 0],
    ['Đoạn mã <h1 style="text-align: center;">THÔNG TIN LIÊN HỆ</h1> căn giữa tiêu đề.', 1],
    ['Dùng thẻ <b> với color:#999999 hiển thị đúng dòng cuối cùng.', 0]
  ], '<hr> tạo đường kẻ ngang ngăn cách, không phải gạch chân chữ.');

  // --- Nhóm 4: ---
  curG = G4;
  // --- BÀI 7 ---
  m(B7, 'Siêu văn bản là?', ['là văn bản chứa các siêu liên kết (hyperlink) tới các siêu văn bản khác.', 'là văn bản có thể chứa nhiều dạng dữ liệu như hình ảnh, âm thanh.', 'là văn bản có thể chứa dữ liệu như hình ảnh, âm thanh…và các siêu liên kết.', 'là văn bản chỉ chứa liên kết tới các trang web khác'], 2, 'Siêu văn bản (hypertext) tích hợp đa phương tiện (hình ảnh, âm thanh...) cùng các liên kết.');
  m(B7, 'Thẻ nào trong HTML được dùng để tạo liên kết?', ['. <b>.', '<i>.', '<a>.', '<l>.'], 2, 'Thẻ <a> (anchor) tạo liên kết trong HTML.');
  m(B7, 'Để tạo liên kết đến hình ảnh, ta cần chỉ định URL của hình ảnh vào thuộc tính nào của thẻ <a>?', ['src', 'img', 'href', 'alt'], 2, 'Địa chỉ đích của liên kết trong thẻ <a> luôn đặt ở thuộc tính href.');
  m(B7, 'Để mở liên kết trong một cửa sổ hoặc tab mới, ta sử dụng thuộc tính nào của thẻ <a>?', ['target="_blank"', 'href="_blank"', 'rel="_blank"', 'window="_blank"'], 0, 'target="_blank" mở trang liên kết ở tab/cửa sổ mới.');
  m(B7, 'Thuộc tính nào của thẻ <a> dùng để xác định đường dẫn liên kết?', ['src', 'href', 'link', 'target'], 1, 'href (hypertext reference) chỉ định đường dẫn liên kết.');
  m(B7, 'Thuộc tính HTML nào được sử dụng để tạo mã định danh cho phần tử, giúp liên kết đến vị trí cụ thể trong trang web?', ['<class>', '<div>', '<id>', '<section>'], 2, 'Thuộc tính id tạo định danh duy nhất để liên kết neo tới bằng #id.');
  m(B7, 'Liên kết nội bộ là gì?', ['Liên kết tới một trang web khác trên Internet', 'Liên kết tới một phần khác của cùng trang web', 'Liên kết tới một máy chủ khác', 'Liên kết tới một tài liệu khác trên cùng máy chủ'], 1, 'Liên kết nội bộ trỏ tới một vị trí/mục khác trong cùng trang web.');
  m(B7, 'Cấu trúc chung của thẻ <a> có dạng?', ['<a href="URL"> Nội dung hiển thị tại vị trí đặt liên kết.', '<a href="URL"> Nội dung hiển thị tại vị trí đặt liên kết</a>.', '<a ="URL"> Nội dung hiển thị tại vị trí đặt liên kết</a>.', '<a "URL"> Nội dung hiển thị tại vị trí đặt liên kết</a>.'], 1, 'Thẻ <a> là thẻ đôi có <a href="URL">...</a>.');
  m(B7, 'Đường dẫn tương đối là gì?', ['Đường dẫn chứa giao thức và tên miền đầy đủ', 'Đường dẫn chỉ cần cung cấp tên đường dẫn đến tài liệu trong cùng máy chủ', 'Đường dẫn chứa thông tin về địa chỉ IP của máy chủ', 'Đường dẫn chỉ cần chứa tên tệp tin'], 1, 'Đường dẫn tương đối xác định vị trí tài liệu tương ứng với tệp hiện tại trên cùng máy chủ.');
  m(B7, 'Để tạo liên kết tới một trang web khác trên Internet, ta sử dụng loại đường dẫn nào?', ['Đường dẫn tuyệt đối', 'Đường dẫn tương đối', 'Đường dẫn ảo', 'Đường dẫn tĩnh'], 0, 'Liên kết ra ngoài Internet dùng đường dẫn tuyệt đối (đầy đủ giao thức và tên miền).');
  m(B7, 'Thẻ nào sau đây được sử dụng để tạo một siêu liên kết trong HTML?', ['<a>', '<link>', '<href>', '<url>'], 0, 'Siêu liên kết tạo bằng thẻ <a>.');
  m(B7, 'Đâu không phải là một địa chỉ liên kết được đặt trong một siêu liên kết?', ['http://fit.hnue.edu.vn/index.html', 'https://hnue.edu.vn/index.html', 'ftp://hnue.edu.vn/index.html', 'img://fit/index.html'], 3, 'img:// không phải giao thức địa chỉ liên kết chuẩn.');
  m(B7, 'Khi nhấp chuột vào một siêu liên kết, theo mặc định, nội dung trang web liên kết sẽ hiển thị ở đâu?', ['Trong cửa sổ trình duyệt hiện tại.', 'Trong một cửa sổ trình duyệt mới.', 'Trong một tab mới của trình duyệt.', 'Trong một cửa sổ mới.'], 0, 'Mặc định (không có target="_blank") liên kết mở ngay trong khung/tab hiện tại.');
  m(B7, 'Liên kết ngoài là?', ['Liên kết từ một trang web tới một trang web khác trên Internet.', 'Liên kết tới trang web thuộc thư mục khác, dưới hai (hay nhiều) cấp.', 'Liên kết tới vị trí khác trong cùng website.', 'Liên kết tới trang web cùng thư mục.'], 0, 'Liên kết ngoài trỏ tới một trang web khác trên Internet.');
  m(B7, 'Trong trường hợp trang web liên kết tới nằm ở thư mục mức trên, ta sử dụng các kí tự nào khi viết đường dẫn?', ['".."', '"../"', '"./"', '"/../"'], 1, '../ dùng để đi lùi lên một thư mục cha.');
  m(B7, 'Đoạn mã HTML nào là đúng khi dùng để tạo liên kết tới trang web https://www.google.com?', ['<a url="https://www.google.com"> Google </a>.', '<a href="https://www.google.com"> Google </a>.', '<a link="https://www.google.com"> Google </a>.', '<a ="https://www.google.com"> Google </a>.'], 1, 'Dùng <a href="https://www.google.com">Google</a>.');
  m(B7, 'Đoạn mã HTML dùng để tạo liên kết từ trang homepage.html tới trang product.html trong cùng một thư mục project là?', ['<a href="project/homepage.html"> Product List </a>.', '<a url=" project/homepage.html"> Product List </a>.', '<a url="project/product.html"> Product List </a>.', '<a href="project/product.html"> Product List </a>.'], 3, 'Theo đáp án đề cương, phương án D được chọn.');
  m(B7, 'Khi tạo liên kết tới một vị trí cụ thể trong cùng trang web, thuộc tính cần đặt tại vị trí được liên kết là?', ['Thuộc tính src.', 'Thuộc tính target.', 'Thuộc tính class.', 'Thuộc tính id.'], 3, 'Phần tử đích cần có thuộc tính id để liên kết #id trỏ tới.');
  m(B7, 'Đoạn mã HTML nào để tạo liên kết từ ảnh tháp Eiffel được lưu trong tệp có địa chỉ images/eiffel.jpg tới trang info.html?', ['<a href="info.html" src="images/eiffel.jpg"> </a>.', '<img src="images/eiffel.jpg"> <a href="info.html"> </a>.', '<a href="info.html"> <img src="images/eiffel.jpg"> </a>.', '<a src="info.html" > <img href="images/eiffel.jpg"> </a>.'], 2, 'Đặt <img> bên trong <a href="info.html">...</a> để biến hình ảnh thành liên kết.');
  m(B7, 'Trong HTML, để tạo liên kết nội bộ đến một phần tử có id là "footer", cú pháp đúng là gì?', ['<a href="#footer">Go to Footer</a>', '<a link="footer">Go to Footer</a>', '<a id="footer">Go to Footer</a>', '<a href="footer">Go to Footer</a>'], 0, 'Liên kết đến id dùng dấu thăng: href="#footer".');

  t(B7, 'Khái niệm về siêu văn bản và đường dẫn tương đối sau đây là đúng hay sai?', [
    ['Siêu văn bản là văn bản chỉ chứa văn bản thuần túy và không có liên kết tới các tài liệu khác', 0],
    ['Đường dẫn tương đối trong HTML cần phải chỉ định giao thức (http:// hoặc https://) và tên miền của trang web.', 0],
    ['Đường dẫn tương đối được sử dụng khi liên kết đến các tài liệu khác trên cùng trang web hoặc cùng máy chủ.', 1],
    ['Thẻ <a> và thuộc tính href được sử dụng để tạo liên kết trong HTML.', 1]
  ], 'Đường dẫn tương đối không cần giao thức và tên miền; siêu văn bản có chứa liên kết.');
  t(B7, 'Các cách liên kết tới một trang web sau đây đúng hay sai?', [
    ['Liên kết từ một trang web tới một trang web khác trên Internet được gọi là liên kết ngoài và sử dụng đường dẫn tương đối.', 0],
    ['Liên kết trong web là liên kết trỏ tới các trang trong cùng một trang web và thường sử dụng đường dẫn tương đối.', 1],
    ['Để liên kết tới một vị trí khác trong cùng trang web, chúng ta cần sử dụng một đường dẫn tuyệt đối và mã định danh của phần tử mục tiêu.', 0],
    ['Thẻ <a href="#CLBTT">Theo dõi lịch hoạt động các CLB Thể thao</a> tạo liên kết đến bảng "Lịch hoạt động các CLB Thể thao" có mã định danh id="CLBTT".', 1]
  ], 'Liên kết ngoài dùng đường dẫn tuyệt đối; liên kết trong cùng trang dùng #id.');
  t(B7, 'Trong các đường dẫn sau, đâu là đường dẫn tuyệt đối/tương đối đúng/sai?', [
    ['html/cach_tao_lien_ket.htnl là đường dẫn tuyệt đối', 0],
    ['http://google.com là đường dẫn tuyệt đối', 1],
    ['Mail.google.com/mail/u/o/#inbox/ là đường dẫn tương đối', 0],
    ['BT/bai_tap_1.html là đường dẫn tương đối', 1]
  ], 'Đường dẫn bắt đầu từ thư mục hiện tại (html/..., BT/...) là tương đối; có giao thức đầy đủ (http://...) là tuyệt đối.');
  t(B7, 'Nhận xét về đoạn mã HTML giới thiệu Trường THPT NBK ở câu 4:', [
    ['Thiếu thẻ đóng của thẻ meta.', 0],
    ['Cần đổi chỗ thẻ title và meta thì mới hiển thị được trang web.', 0],
    ['Trang web có tiêu đề là "Giới thiệu về trường".', 0],
    ['Đoạn văn "THPT NBK" sẽ được in đậm và "TP Vĩnh long" sẽ được in nghiêng.', 1]
  ], 'Tiêu đề nằm trong <title> là "Trường THPT NBK"; <b> in đậm, <i> in nghiêng.');
  t(B7, 'Nhận xét đoạn mã bảng có colspan="2" và <img href="https://hnue.edu.vn/menu.jpg"> ở câu 5:', [
    ['Thẻ ảnh sử dụng sai thuộc tính xác định địa chỉ ảnh.', 1],
    ['Cần bổ sung thêm một cặp thẻ <td></td> cho dòng đầu tiên của bảng.', 0],
    ['Trong ô đầu tiên của dòng thứ 2, các món ăn được liệt kê theo một danh sách xác định thứ tự, bắt đầu bằng 1.', 0],
    ['Chương trình sẽ hiển thị văn bản trong 1 bảng có 2 hàng và mỗi hàng có 2 cột.', 0]
  ], 'Ảnh dùng src chứ không phải href; hàng 1 đã gộp 2 cột nhờ colspan="2".');
  t(B7, 'Nhận xét đoạn mã gồm 3 thẻ <a> và <img src="images/sun.png" alt="Mặt trời">:', [
    ['Đoạn mã trên có sử dụng thẻ <a> để tạo liên kết đến một trang web khác, đến một tài liệu trong cùng thư mục.', 1],
    ['Thẻ <a> không tạo liên kết cho hình ảnh.', 0],
    ['Thẻ <img> là thẻ đôi.', 0],
    ['Đoạn mã trên bao gồm một liên kết đến một hình ảnh bằng cách sử dụng thẻ <a> và thẻ <img>, nhưng hình ảnh không có thuộc tính alt.', 0]
  ], '<img> là thẻ đơn và có đủ thuộc tính alt="Mặt trời".');
  t(B7, 'Trao đổi về mã lệnh HTML thông tin bán máy tính cũ của cô giáo (câu 7):', [
    ['Sử dụng thẻ <th> để hiển thị nội dung phần tiêu đề bảng như dòng 1.', 0],
    ['Đoạn mã lệnh HTML bảng 2 dòng và 4 cột <td> là đúng.', 1],
    ['Để hiển thị nội dung như dòng cuối cùng, sử dụng <center><a href="chitiet.html">Xem cấu hình chi tiết </a></center>.', 1],
    ['Tô nền dòng đầu bảng bằng <tr style="background-color:#999999"> là đúng.', 1]
  ], 'Theo đáp án đề cương: ý a đánh Sai, các ý b, c, d đánh Đúng.');
  t(B7, 'Nhận xét cách xây dựng phần chân trang (câu 8):', [
    ['Phần mềm tạo website đều hỗ trợ tạo phần chân trang sao cho nội dung này xuất hiện giống nhau ở tất cả các trang trong website.', 1],
    ['Một số thông tin có thể tìm thấy tại phần chân trang là tên công ty, địa chỉ, số điện thoại liên hệ,...', 1],
    ['Chiều cao của phần chân trang bị giới hạn không thể vượt quá chiều cao phần đầu trang hoặc không vượt quá 10% chiều cao trang web.', 0],
    ['Không thể sử dụng biểu tượng được thiết kế riêng mà chỉ chọn trong danh sách biểu tượng có sẵn của phần mềm tạo website.', 0]
  ], 'Chân trang không bị cố định giới hạn 10% hay không vượt quá đầu trang, và có thể dùng ảnh/biểu tượng tùy chỉnh.');
  t(B7, 'Báo cáo nhóm xây dựng website dự án bán hàng trực tuyến (câu 9):', [
    ['Các phần mềm tạo website miễn phí không cho phép tạo website để bán hàng trực tuyến.', 0],
    ['Tại đầu trang của trang chủ bắt buộc phải có đủ logo, tên của website và kèm theo khẩu hiệu của dự án.', 0],
    ['Có thể sử dụng đối tượng thanh trượt hình ảnh trong phần mềm tạo website để hiển thị nhiều hình ảnh minh họa tự động luân phiên.', 1],
    ['Sử dụng biểu mẫu để khách hàng điền thông tin và ô đánh dấu cho lựa chọn "Không cần gọi điện xác nhận đơn hàng".', 1]
  ], 'Nhiều nền tảng miễn phí vẫn hỗ trợ tạo trang bán hàng/biểu mẫu đặt hàng và thanh trượt ảnh.');
  t(B7, 'Thảo luận xây dựng website kỉ niệm 50 năm thành lập trường (câu 10):', [
    ['Các phần mềm thiết kế website miễn phí đều cho phép đưa hình ảnh dạng poster vào trang chủ.', 1],
    ['Poster về lễ kỉ niệm cần được thiết kế bởi một phần mềm thiết kế khác, sau đó chèn vào nội dung trang chủ của website.', 1],
    ['Người xây dựng website không thể thiết lập để video tự động phát vì các phần mềm làm website miễn phí không hỗ trợ tính năng này.', 0],
    ['Các phần mềm thiết kế website có tính năng đính kèm liên kết tệp .pdf để người xem xem và tải tệp.', 1]
  ], 'Có thể nhúng video/tham số phát hoặc đính kèm tệp .pdf theo tính năng từng trình tạo web.');

  // --- BÀI 8 ---
  m(B8, 'Thuộc tính nào sau đây là bắt buộc khi chèn tệp ảnh vào trang web?', ['alt', 'width', 'height', 'src'], 3, 'Thuộc tính src (nguồn ảnh) là bắt buộc để <img> biết tải ảnh nào.');
  m(B8, 'Thuộc tính nào được sử dụng để chỉ đường dẫn đến tệp tin âm thanh?', ['controls', 'src', 'autoplay', 'muted'], 1, 'src chỉ định đường dẫn tới tệp âm thanh.');
  m(B8, 'Thẻ nào được sử dụng để chèn âm thanh vào trang web?', ['<music>', '<audio>', '<sound>', '<track>'], 1, 'Thẻ <audio> dùng để nhúng âm thanh.');
  m(B8, 'Thuộc tính nào không có trong thẻ <audio>?', ['controls', 'autoplay', 'poster', 'src'], 2, 'poster là ảnh bìa của <video>, không dùng cho <audio>.');
  m(B8, 'Thẻ nào được sử dụng để chèn video vào trang web?', ['<audio>', '<media>', '<video>', '<movie>'], 2, 'Thẻ <video> dùng để nhúng video.');
  m(B8, 'Để video tự động phát khi trang web được mở, bạn cần sử dụng thuộc tính nào trong thẻ <video>?', ['controls', 'poster', 'autoplay', 'loop'], 2, 'autoplay giúp video tự động phát khi mở trang.');
  m(B8, 'Khi chèn liên kết đến trang web khác vào khung nội tuyến bằng thẻ <iframe>, thuộc tính nào được sử dụng để xác định nội dung hiển thị?', ['src', 'link', 'ref', 'url'], 0, 'src xác định URL trang/tài nguyên hiển thị trong <iframe>.');
  m(B8, 'Thuộc tính nào của thẻ <iframe> không đúng', ['src', 'alt', 'width', 'height'], 1, '<iframe> dùng src, width, height; alt thuộc về <img>.');
  m(B8, 'Thẻ <audio> không có thuộc tính nào sau đây?', ['preload.', 'width.', 'muted.', 'autoplay.'], 1, '<audio> không có thuộc tính width.');
  m(B8, 'Mục đích chính của thuộc tính alt trong thẻ <img> là gì?', ['Chỉ định đường dẫn đến tệp ảnh.', 'Tự động căn giữa hình ảnh trên trang web.', 'Thiết lập kích thước chiều cao của ảnh.', 'Cung cấp văn bản thay thế cho ảnh khi ảnh không tải được hoặc cho người dùng sử dụng trình đọc màn hình.'], 3, 'alt cung cấp mô tả thay thế khi lỗi tải ảnh hoặc hỗ trợ trợ năng/đọc màn hình.');
  m(B8, 'Thuộc tính nào của thẻ <img> là bắt buộc?', ['src.', 'url.', 'sizes.', 'alt.'], 0, 'src là thuộc tính bắt buộc của thẻ <img>.');
  m(B8, 'Phương án nào sau đây không phải là một cú pháp đúng của một cấu trúc', ['<html><head><title></title></head><body></body></html>', '<html><head><meta></head><body></body></html>', '<html><title></title><head></head><body></body></html>', '<html><head></head><body><p></p></body></html>'], 2, '<title> phải nằm bên trong <head>, không đặt ngang hàng trước <head>.');
  m(B8, 'Để hiển thị một video player có các nút điều khiển (phát, tạm dừng, âm lượng) trên trang web, thẻ HTML nào được sử dụng?', ['<video>', '<audio>', '<iframe>', '<media>'], 0, 'Dùng thẻ <video> (kèm thuộc tính controls).');
  m(B8, 'Để thiết lập kích thước cho ảnh trong HTML, bạn nên sử dụng thuộc tính nào?', ['size', 'dimension', 'width và height', 'scale'], 2, 'Kích thước ảnh thiết lập qua width và height.');
  m(B8, 'Trong trường hợp có nhiều video hoặc nhiều tệp âm thanh tương ứng với các định dạng khác nhau, em có thể sử dụng thẻ HTML nào để chỉ định các loại định dạng khác nhau?', ['type.', 'source.', 'control.', 'form.'], 1, 'Thẻ <source> khai báo nhiều nguồn/định dạng dự phòng bên trong <audio> hoặc <video>.');
  m(B8, 'Khi thiết lập kích thước cho ảnh bằng các thuộc tính width, height, kích thước hiển thị ảnh sẽ được tính bằng đơn vị gì?', ['in.', 'mm', 'rem.', 'px.'], 3, 'Giá trị số thuần trên thuộc tính width/height của HTML mặc định tính bằng pixel (px).');
  m(B8, 'Phương án nào sau đây là định dạng tệp ảnh đồ họa vector?', ['TIFF.', 'GIF.', 'EPS', 'JPEG.'], 2, 'EPS là định dạng đồ họa vector; PNG, JPG/JPEG, GIF, BMP là ảnh raster/bitmap.');
  m(B8, 'Phương án nào sau đây là một định dạng tệp video?', ['wav.', 'webm.', 'ogg.', 'flac.'], 1, 'WebM là định dạng video phổ biến trên web; WAV và FLAC là định dạng âm thanh.');
  m(B8, 'Cho ảnh có kích thước gốc là 960 x 750 pixel. Chèn ảnh vào trang web bằng câu lệnh: <img src= "images/daisy.png" alt= "Daisy" width = "800">', ['800 x 750.', '800 x 590', '800 x 625.', '800 x 675.'], 2, 'Tỉ lệ gốc 960/750 = 1,28; đặt width = 800 thì height = 800 / 1,28 = 625 px.');
  m(B8, 'Thẻ <img> là:', ['thẻ đơn, dùng để thêm ảnh vào trang web.', 'thẻ đôi, dùng để thêm ảnh vào trang web.', 'thẻ đơn, dùng để thêm video vào trang web.', 'thẻ đôi, dùng để thêm video vào trang web .'], 0, '<img> là thẻ đơn dùng để chèn hình ảnh.');

  t(B8, 'Đặc điểm của các thuộc tính trong đoạn mã khi chèn tệp ảnh vào trang web:', [
    ['Thuộc tính src trong thẻ <img> là bắt buộc phải có.', 1],
    ['png, jpg, gif, bmp đều là các định dạng ảnh được hỗ trợ bởi thẻ <img>.', 0],
    ['Ý nghĩa của thuộc tính alt cung cấp văn bản thay thế khi ảnh không tải được.', 1],
    ['Trong khai báo <img src="images/anh.png" alt="Mô tả ảnh"> dòng "Mô tả ảnh" là đoạn văn bản thay thế khi tệp anh.png hiển thị bị lỗi.', 1]
  ], 'Theo đáp án đề cương: ý b đánh Sai, các ý a, c, d đánh Đúng.');
  t(B8, 'Vai trò của các thuộc tính và đoạn mã khi tạo khung nội tuyến trong trang web:', [
    ['Thuộc tính src là đường dẫn đến nội dung hiển thị trong khung nội tuyến.', 1],
    ['Thuộc tính width và height dùng để chỉ định kích thước của khung iframe.', 1],
    ['Nếu không khai báo thuộc tính width và height, iframe sẽ tự động co giãn.', 0],
    ['<iframe src="thong_tin.html" width="720" height="450"></iframe> là câu lệnh tạo khung nội tuyến có kích thước 450x720pixel.', 0]
  ], 'Kích thước ghi là rộng x cao (width x height = 720 x 450), và mặc định iframe có kích thước cố định mặc định nếu không chỉ định.');
  t(B8, 'Phát biểu sau đây đúng hay sai về Chèn tệp ảnh vào trang web?', [
    ['Thẻ <img> là thẻ đơn và yêu cầu phải có thuộc tính src để chỉ đường dẫn tới tệp ảnh.', 1],
    ['Thuộc tính alt trong thẻ <img> là tùy chọn và không cần thiết nếu ảnh không hiển thị.', 0],
    ['Kích thước của ảnh trong thẻ <img> có thể được thiết lập bằng thuộc tính width và height, và nếu chỉ sử dụng một thuộc tính, chiều còn lại sẽ được tính toán tự động.', 1],
    ['Để tránh lỗi khi ảnh trên mạng bị thay đổi, nên sử dụng đường dẫn tuyệt đối khi chèn ảnh vào trang web.', 0]
  ], 'alt rất cần thiết khi ảnh lỗi/trình đọc màn hình; chỉ đặt 1 chiều thì chiều kia tự giữ tỉ lệ.');
  t(B8, 'Đánh dấu đúng hay sai các ý sau đây khi chèn âm thanh và video vào trang web?', [
    ['Thẻ <video> và <audio> có các thuộc tính cơ bản như src, width, height, và có thể sử dụng thẻ <source> để chỉ định nhiều định dạng khác nhau.', 0],
    ['Thẻ <audio> hỗ trợ thuộc tính width và height để thiết lập kích thước của âm thanh khi hiển thị.', 0],
    ['Thuộc tính controls trong thẻ <video> và <audio> cho phép hiển thị các thành phần điều khiển như nút phát/tạm dừng và điều chỉnh âm lượng.', 1],
    ['Thẻ <iframe> có thể được sử dụng để nhúng video từ YouTube hoặc Google Maps vào trang Web.', 1]
  ], '<audio> không có width/height; controls bật bộ nút điều khiển; <iframe> thường dùng nhúng YouTube/Google Maps.');
  t(B8, 'Nhận xét đoạn mã HTML tuyển thành viên CLB F-Music ở câu 5:', [
    ['Mã lệnh này sẽ không hiển thị đúng tiêu đề theo yêu cầu.', 1],
    ['Thẻ <a> dòng 12 đang đặt sai vị trí.', 1],
    ['Cần bổ sung thêm thuộc tính font-color cho thẻ <b> trên dòng 10 và 11 để đặt màu cho chữ.', 0],
    ['Trang web sẽ không hiển thị chính xác tiếng Việt.', 1]
  ], 'Theo đáp án đề cương: ý c đánh Sai, các ý a, b, d đánh Đúng.');
  t(B8, 'Thảo luận về Chèn tệp ảnh vào trang web (câu 6):', [
    ['Thẻ <img> là thẻ đôi và yêu cầu phải có thuộc tính src để chỉ đường dẫn tới tệp ảnh.', 0],
    ['Thuộc tính alt trong thẻ <img> là tùy chọn và không cần thiết nếu ảnh không hiển thị.', 0],
    ['Để tránh lỗi khi ảnh trên mạng bị thay đổi, nên sử dụng đường dẫn tuyệt đối khi chèn ảnh vào trang web.', 0],
    ['Kích thước của ảnh trong thẻ <img> có thể được thiết lập bằng thuộc tính width và height, và nếu chỉ sử dụng một thuộc tính, chiều còn lại sẽ được tính toán tự động.', 1]
  ], '<img> là thẻ đơn; đặt một kích thước (width hoặc height) sẽ tự tính chiều còn lại đúng tỉ lệ.');
  t(B8, 'Phát biểu của bạn Phước về chèn âm thanh và video vào trang web (câu 7):', [
    ['Thẻ <video> và <audio> có các thuộc tính cơ bản như src, width, height, và có thể sử dụng thẻ <source> để chỉ định nhiều định dạng khác nhau.', 1],
    ['Thẻ <audio> hỗ trợ thuộc tính width và height để thiết lập kích thước của âm thanh khi hiển thị.', 0],
    ['Thuộc tính controls trong thẻ <video> và <audio> cho phép hiển thị các thành phần điều khiển như nút phát/tạm dừng và điều chỉnh âm lượng.', 1],
    ['Thẻ <iframe> có thể được sử dụng để nhúng video từ YouTube hoặc Google Maps vào trang web.', 1]
  ], 'Theo đáp án đề cương của câu 7: ý b đánh Sai, các ý a, c, d đánh Đúng.');
  t(B8, 'Bình luận về chèn tag và video cho bài hát "Nhạc của rừng" (câu 8):', [
    ['Thẻ <img#Rap.#Ballad> được sử dụng để chèn biểu tượng thẻ tag như dòng cuối cùng.', 0],
    ['Đoạn mã <img src = "tree.png" repeat="2"> cho phép chèn hai ảnh có tên "tree.png" vào website.', 0],
    ['Dùng <a href="rap.html">#Rap</a> và <a href="Ballad.html">#Ballad</a> tạo liên kết tag.', 1],
    ['Để chèn một video vào website sử dụng đoạn mã lệnh HTML sau: <video width="320" height="240" src="ncr.mp4" controls></video>.', 1]
  ], 'Không có cú pháp <img#...> hay thuộc tính repeat="2" trên <img>; liên kết dùng thẻ <a> và video dùng <video>.');
  t(B8, 'Ý kiến học sinh về mã HTML thông tin liên hệ của thầy giáo (câu 9):', [
    ['Tiêu đề được in hoa, in đậm và gạch chân.', 1],
    ['Sử dụng thẻ <hr> để hiển thị dòng gạch dưới nội dung tiêu đề "THÔNG TIN LIÊN HỆ".', 0],
    ['Đoạn mã <p style="text-align:center">THÔNG TIN LIÊN HỆ</p> căn giữa tiêu đề.', 1],
    ['Dùng thẻ <b> với color:#999999 hiển thị đúng dòng cuối cùng.', 0]
  ], '<hr> tạo đường kẻ ngang ngăn cách, không phải gạch dưới chữ.');
  t(B8, 'Nhận xét đoạn mã HTML tuyển thành viên F-Music ở câu 10:', [
    ['Cú pháp HTML để hiển thị ảnh và tiêu đề trên dòng 1 là sai.', 1],
    ['Phải sử dụng thẻ <icon> thay cho thẻ <b> để hiển thị các biểu tượng ở dòng 5.', 0],
    ['Cần bổ sung thẻ đóng </img> cho thẻ hiển thị ảnh ở dòng 7.', 0],
    ['Không cần đặt nội dung "https://fit.edu.vn" ở giữa 2 thẻ <a> và </a> như dòng 8.', 0]
  ], '<img> là thẻ đơn nên không có thẻ đóng </img>, và nội dung giữa <a>...</a> là phần hiển thị của liên kết.');

  // --- BÀI 9: TẠO BIỂU MẪU (HTML) ---
  m(B9, 'Thuộc tính nào của thẻ <input> được dùng để hiển thị ô nhập mật khẩu (các kí tự được ẩn)?', ['type="text"', 'type="password"', 'type="hidden"', 'type="email"'], 1, 'type="password" che ký tự nhập thành dấu chấm/hoa thị.');
  m(B9, 'Thuộc tính nào của thẻ <input> để tạo nút bấm thông thường (không gửi và không xóa dữ liệu trong biểu mẫu)?', ['type="button"', 'type="submit"', 'type="data"', 'type="file"'], 0, 'type="button" tạo nút bấm thường, không tự submit hay reset form.');
  m(B9, 'Cú pháp nào dưới đây tạo một ô nhập văn bản một dòng trong HTML?', ['<input type="text">', '<textbox>', '<textarea type="text">', '<input text>'], 0, '<input type="text"> tạo ô nhập văn bản một dòng.');
  m(B9, 'Cặp thẻ nào dưới đây dùng để tạo danh sách chọn (thả xuống)?', ['<select>…</select>', '<list>…</list>', '<dropdown>…</dropdown>', '<choice>…</choice>'], 0, '<select> kết hợp với <option> tạo danh sách chọn thả xuống.');
  m(B9, 'Cặp thẻ nào sau đây dùng để nhập văn bản nhiều dòng?', ['<input>', '<textarea id="text" name="text">…</textarea>', '<textbox>…</textbox>', '<paragraph>…</paragraph>'], 1, '<textarea> dùng cho vùng nhập văn bản nhiều dòng.');
  m(B9, 'Đoạn mã nào sau đây tạo biểu mẫu có ô nhập văn bản và nút gửi?', ['<form><input text><button>Gửi</button></form>', '<input type="text"><input type="submit">', '<form><input type="text"><input type="submit" value="Gửi"></form>', '<form><textbox></textbox><submit/></form>'], 2, 'Biểu mẫu nằm trong <form> có ô <input type="text"> và nút <input type="submit" value="Gửi">.');
  m(B9, 'Kiểu input sau đây là phù hợp nhất để nhập số điện thoại?', ['type="number"', 'type="text"', 'type="tel"', 'type="phone"'], 2, 'type="tel" dành cho trường nhập số điện thoại.');
  m(B9, 'Một trang web cần cho phép người dùng nhập nhiều dòng nội dung (ví dụ phần góp ý, bình luận). Phần tử HTML nào sau đây được dùng để thực hiện yêu cầu đó?', ['<input type="text">', '<textarea>', '<textbox>', '<paragraph>'], 1, '<textarea> phù hợp cho nội dung góp ý, bình luận nhiều dòng.');
  m(B9, 'Một biểu mẫu đăng ký học phần cần cho phép học sinh có thể chọn nhiều môn học cùng lúc. Phần tử HTML nào sau đây phù hợp?', ['<input type="checkbox">', '<input type="radio">', '<select>', '<input type="text">'], 0, 'Checkbox cho phép chọn nhiều mục độc lập cùng lúc; radio chỉ chọn 1 trong nhóm.');
  m(B9, 'Trong một biểu mẫu đăng nhập, người dùng cần nhập mật khẩu mà nội dung hiển thị bị ẩn để bảo mật. Thuộc tính nào của thẻ <input> phù hợp để thực hiện yêu cầu?', ['type="secret"', 'type="password"', 'type="secure"', 'type="hidden"'], 1, 'Dùng type="password" để ẩn ký tự mật khẩu.');
  m(B9, 'Một biểu mẫu đăng ký thi cho phép học sinh chỉ chọn một trong ba môn Toán, Văn hoặc Anh. Thẻ <input> và thuộc tính nào sau đây phù hợp để thực hiện yêu cầu đó?', ['<input type="checkbox" name="monthi">', '<input type="radio" id="toan"> <input type="radio" id="van"> <input type="radio" id="anh">', '<input type="radio" name="monthi"> Toán <input type="radio" name="monthi"> Văn <input type="radio" name="monthi"> Anh', '<select multiple>…</select>'], 2, 'Các nút radio cùng thuộc tính name="monthi" sẽ gom nhóm để chỉ chọn được 1.');
  m(B9, 'Thẻ HTML nào sau đây được dùng để tạo ô nhập văn bản một dòng?', ['<textarea>', '<input type="text">', '<p contenteditable>', '<textbox>'], 1, '<input type="text"> tạo ô nhập văn bản một dòng.');
  m(B9, 'Trong biểu mẫu đăng ký tài khoản, người dùng cần nhập địa chỉ email. Kiểu <input> nào sau đây giúp trình duyệt kiểm tra định dạng email hợp lệ?', ['type="mail"', 'type="email"', 'type="text"', 'type="account"'], 1, 'type="email" hỗ trợ kiểm tra định dạng email cơ bản trên trình duyệt.');
  m(B9, 'Trong biểu mẫu nhập thông tin, cần hiển thị tên trường dữ liệu như "Họ tên", "Email" trước các ô nhập liệu để người dùng dễ hiểu nội dung cần nhập. Thẻ HTML nào sau đây được sử dụng để gán nhãn mô tả cho các ô nhập liệu đó?', ['<label>', '<caption>', '<legend>', '<title>'], 0, 'Thẻ <label> dùng để gán nhãn mô tả cho ô nhập liệu.');
  m(B9, 'Trong biểu mẫu chọn sở thích cá nhân, người dùng có thể chọn nhiều mục như "Đọc sách", "Âm nhạc", "Thể thao". Phần tử HTML nào sau đây phù hợp để cho phép người dùng chọn nhiều tùy chọn cùng lúc?', ['<input type="checkbox">', '<input type="radio">', '<select multiple>', '<input type="text">'], 0, 'Checkbox cho phép chọn nhiều sở thích cùng lúc.');
  m(B9, 'Trong biểu mẫu đăng ký, để người dùng nhập địa chỉ trang web cá nhân, cần sử dụng phần tử <input> với kiểu nào sau đây để trình duyệt kiểm tra định dạng URL hợp lệ?', ['type="url"', 'type="link"', 'type="text"', 'type="web"'], 0, 'type="url" giúp kiểm tra định dạng địa chỉ URL.');

  t(B9, 'Nhận xét đoạn mã biểu mẫu góp ý có <textarea name="feedback"> và <input type="submit" value="Gửi ý kiến">:', [
    ['Thẻ <textarea> cho phép nhập văn bản nhiều dòng.', 1],
    ['Có thể gửi biểu mẫu mà không cần thao tác nào từ người dùng.', 0],
    ['Có thể đổi nhãn nút gửi bằng thuộc tính value của <input type="submit">.', 1],
    ['Nếu bỏ thẻ <form>, nút gửi vẫn gửi dữ liệu lên máy chủ.', 0]
  ], 'Nút submit cần người dùng kích hoạt và nằm trong <form> để gửi dữ liệu biểu mẫu.');
  t(B9, 'Nhận định về đoạn mã biểu mẫu đăng nhập có user, pass và nút "Đăng nhập":', [
    ['<input type="password"> hiển thị kí tự dưới dạng biểu tượng để tránh lộ mật khẩu.', 1],
    ['Hai thẻ input trên bắt buộc phải có thuộc tính name để gửi dữ liệu hợp lệ.', 1],
    ['Có thể dùng <button type="submit"> thay cho <input type="submit">.', 1],
    ['Nếu đổi sang <input type="button">, biểu mẫu vẫn tự gửi dữ liệu.', 0]
  ], 'Thuộc tính name định danh tên trường khi gửi form; <input type="button"> không tự gửi form như submit.');
  t(B9, 'Nhận định về thiết kế phần chọn 1 trong 3 môn Toán, Văn, Anh:', [
    ['Sử dụng nhóm <input type="radio" name="mon"> để giới hạn chọn 1.', 1],
    ['Nếu dùng checkbox, hệ thống vẫn chỉ nhận tối đa 1 lựa chọn.', 0],
    ['Thuộc tính name giống nhau giúp gom các radio thành 1 nhóm lựa chọn.', 1],
    ['Dùng <select multiple> là phù hợp hơn radio cho yêu cầu "chọn đúng 1".', 0]
  ], 'Checkbox cho chọn nhiều mục; <select multiple> cũng cho chọn nhiều mục nên không hợp với chọn đúng 1.');
  t(B9, 'Nhận xét biểu mẫu "Đăng ký nhận bản tin" có hoten (required), email (required) và checkbox dongy:', [
    ['Cả hai trường "Họ và tên" và "Địa chỉ email" đều bắt buộc nhập trước khi gửi biểu mẫu.', 1],
    ['Khi người dùng không chọn ô "Tôi đồng ý nhận thông báo", dữ liệu vẫn có thể gửi đi.', 1],
    ['Nếu xóa thuộc tính required, trình duyệt vẫn kiểm tra định dạng email ngay cả khi người dùng không nhập dữ liệu.', 0],
    ['Có thể thay dòng <input type="submit" value="Gửi đăng ký"> bằng <button type="submit">Gửi đăng ký</button> mà biểu mẫu vẫn hoạt động đúng.', 1]
  ], 'Checkbox không có required nên bỏ chọn vẫn gửi được; ô email để trống khi bỏ required sẽ không báo lỗi định dạng.');

  // --- BÀI 13: KHÁI NIỆM, VAI TRÒ CỦA CSS ---
  m(B10, 'Các mẫu định dạng CSS được đặt trong cặp thẻ nào sau đây của tệp HTML?', ['<title></title>.', '<style></style>.', '<body></body>.', '<meta></meta>.'], 1, 'CSS trong tệp HTML được đặt trong cặp thẻ <style>...</style>.');
  m(B10, 'Phương án nào sau đây không phải là một cách thiết lập CSS?', ['CSS ngoại tuyến.', 'CSS ngoài.', 'CSS trong.', 'CSS nội tuyến.'], 0, 'Các cách thiết lập CSS là CSS nội tuyến (inline), CSS trong (internal) và CSS ngoài (external).');
  m(B10, 'Phương án nào sau đây cho biết dạng của vùng mô tả (declaration block) trong mẫu định dạng CSS?', ['{thuộc tính=giá trị;}', '{thuộc tính: giá trị,}', '{thuộc tính: giá trị;}', '{thuộc tính-giá trị,}'], 2, 'Vùng mô tả CSS bao bởi ngoặc nhọn { } với các khai báo thuoc-tinh: gia-tri;');
  m(B10, 'Phát biểu nào sau đây đúng về chức năng của CSS?', ['CSS là viết tắt của Cascading Sheets Style.', 'Mỗi mẫu định dạng CSS chỉ dùng được một lần.', 'CSS được dùng để thiết lập các mẫu định dạng dùng trong trang web.', 'CSS sử dụng ngôn ngữ mô tả chung với HTML.'], 2, 'CSS là Cascading Style Sheets, dùng để thiết lập định dạng cho các phần tử trang web.');
  m(B10, 'Phương án nào sau đây là đơn vị đo tương đối trong CSS?', ['pt', 'in', 'ex', 'px'], 2, 'ex (tương đương chiều cao chữ x thường) là đơn vị tương đối; pt, in là đơn vị vật lý/tuyệt đối.');
  m(B10, 'Kí hiệu nào sau đây cho biết một mẫu định dạng cùng với thuộc tính tương ứng sẽ được ưu tiên cao nhất mà không phụ thuộc vào vị trí của mẫu trong CSS?', ['*', 'important!', '!important', 'important'], 2, '!important tăng mức ưu tiên cao nhất cho khai báo CSS đó.');
  m(B10, 'p {text-align: justify} là mẫu CSS thực hiện định dạng nào sau đây?', ['Thiết lập khoảng cách đều nhau giữa các dòng văn bản.', 'Đưa đoạn văn bản ra giữa trang.', 'Căn lề đều hai bên cho đoạn văn bản.', 'Thiết lập tính chất trang trí dòng văn bản.'], 2, 'text-align: justify căn đều hai lề trái và phải cho đoạn văn bản.');
  m(B10, 'Để thiết lập kiểu chữ nghiêng của văn bản, sử dụng thuộc tính CSS nào sau đây?', ['font-size.', 'font-weight.', 'font-style.', 'font-family.'], 2, 'font-style: italic dùng để tạo kiểu chữ nghiêng.');
  m(B10, 'Thuộc tính font-weight không nhận giá trị nào sau đây?', ['bold.', '800.', 'normal.', '1000.'], 3, 'Độ đậm font-weight chuẩn thường nằm trong khoảng 1–1000 hoặc từ khóa (normal, bold...); theo đề cương chọn 1000.');
  m(B10, 'Phát biểu nào sau đây sai về định dạng trong CSS?', ['Các mẫu định dạng văn bản cơ bản bao gồm các thuộc tính liên quan đến phông chữ, màu chữ và định dạng dòng văn bản.', 'CSS mặc định coi chiều cao dòng văn bản = 2px.', 'Thuộc tính text-decoration thay thế và mở rộng cho thẻ u của HTML.', 'Đường cơ sở là đường ngang mà các chữ cái đứng thẳng trên nó.'], 1, 'Chiều cao dòng (line-height) mặc định không cố định là 2px mà phụ thuộc phông chữ/trình duyệt.');
  m(B10, 'Phát biểu nào sau đây sai về mức độ ưu tiên khi áp dụng mẫu CSS?', ['Nếu có nhiều mẫu định dạng được viết cho cùng một bộ chọn thì mẫu viết sau cùng sẽ được áp dụng.', 'Thuộc tính text-decoration không có tính kế thừa.', 'Nếu một mẫu CSS áp dụng cho một phần tử HTML bất kì thì nó sẽ được tự động áp dụng cho tất cả các phần tử là con, cháu của phần tử đó trong mô hình cây HTML.', 'Mức độ ưu tiên của * là cao nhất.'], 3, 'Bộ chọn toàn cục * có độ ưu tiên thấp nhất, không phải cao nhất.');
  m(B10, 'Phát biểu nào sau đây sai về mẫu định dạng trong CSS?', ['Cấu trúc tổng quát của CSS bao gồm các mẫu định dạng dùng để tạo khuôn cho các phần tử HTML của trang web.', 'Các mẫu định dạng của CSS có thể được viết trong phần body của trang HTML.', 'Các mẫu định dạng có thể viết trong tệp CSS ngoài và kết nối vào bất kì trang web nào.', 'CSS sẽ giúp tách việc nhập nội dung trang web bằng thẻ HTML và việc định dạng thành hai công việc độc lập với nhau.'], 1, 'Khối <style> chuẩn đặt trong <head> (không viết CSS trực tiếp dạng mẫu quy tắc trong <body>).');
  m(B10, 'Mẫu CSS nào sau đây dùng để căn lề giữa cho tất cả các thẻ h1?', ['h1 {text-index: center;}.', 'h1 {text-position: center;}.', 'h1 {text-indent: center;}.', 'h1 {text-align: center;}.'], 3, 'Căn giữa văn bản dùng thuộc tính text-align: center.');
  m(B10, 'Mẫu CSS nào sau đây dùng để định dạng chữ in nghiêng cho tất cả các thẻ q?', ['q {font-size: italic;}.', 'q {font-weight: italic;}.', 'q {font-family: italic;}.', 'q {font-style: italic;}.'], 3, 'Kiểu chữ nghiêng thiết lập bằng font-style: italic.');
  m(B10, 'Mẫu CSS nào sau đây quy định chữ màu nâu và cỡ chữ 12 cho tất cả các thẻ p?', ['p {font-color: brown; font-size: 12px;}.', 'p {color: brown; text-size: 12px;}.', 'p {color: brown; font-size: 12px;}.', 'p {text-color: brown; font-size: 12px;}.'], 2, 'Màu chữ là color và cỡ chữ là font-size.');
  m(B10, 'Mẫu CSS nào sau đây dùng để định dạng chữ đậm cho đồng thời các thẻ h1, h2, h3?', ['h1, h2, h3 {font-style: bold;}.', 'h1, h2, h3 {font-family: bold;}.', 'h1, h2, h3 {font-type: bold;}.', 'h1, h2, h3 {font-weight: bold;}.'], 3, 'Độ đậm chữ dùng font-weight: bold; nhiều bộ chọn ngăn cách bởi dấu phẩy.');
  m(B10, 'Mẫu CSS nào sau đây thiết lập cho toàn bộ các phần tử p có cỡ chữ bằng 2 lần cỡ chữ của phần tử gốc HTML của tệp HTML?', ['p {font-size: 2em;}', 'p {font-size: 2rem;}', 'p {font-size: 2ex;}', 'p {font-size: 2cm;}'], 1, 'rem (root em) tính theo cỡ chữ của phần tử gốc <html>; em tính theo phần tử cha hiện tại.');
  m(B10, 'Mẫu CSS nào sau đây thiết lập chiều cao dòng văn bản bằng 1,5 lần chiều cao dòng hiện thời?', ['p {line-height: 1.5em;}', 'p {line-height: 1.5rem;}', 'p {line-height: 1.5;}', 'p {line-height: 1.5in;}'], 0, 'Theo đáp án đề cương, mẫu p {line-height: 1.5em;} được chọn.');
  m(B10, 'Mẫu CSS nào sau đây định dạng dòng đầu tiên của đoạn văn bản thụt vào bằng 3 kí tự?', ['p {text-align: 3ex;}', 'p {text-align: 3em;}', 'p {text-indent: 3em;}', 'p {text-indent: 3pt;}'], 2, 'Thụt lề dòng đầu tiên dùng text-indent, đơn vị 3em tương ứng khoảng 3 ký tự/chữ M hiện tại.');

  t(B10, 'Thầy A muốn tất cả tiêu đề <h1> màu đỏ trên trang giới thiệu trường học:', [
    ['CSS có thể giúp thầy chỉ cần viết định dạng một lần mà áp dụng cho tất cả các thẻ <h1>.', 1],
    ['CSS không thể định dạng cho các thẻ <h1>, chỉ có thể dùng HTML.', 0],
    ['Mỗi thẻ <h1> phải thêm thuộc tính style="color:red" mới đổi được màu.', 0],
    ['Có thể viết quy định h1 { color: red; } trong phần <style>.', 1]
  ], 'CSS cho phép áp dụng một quy tắc chung cho toàn bộ thẻ cùng tên mà không cần sửa từng thẻ.');
  t(B10, 'Nhóm học sinh tạo website nhiều trang dùng cùng một kiểu chữ:', [
    ['CSS ngoài giúp định dạng thống nhất cho nhiều trang.', 1],
    ['Nên viết CSS ngoài trong tệp style.css và liên kết bằng thẻ <link>.', 1],
    ['Nếu chỉnh sửa tệp CSS thì toàn bộ trang web sẽ thay đổi theo.', 1],
    ['Mỗi tệp HTML bắt buộc phải viết lại CSS trong phần <style>.', 0]
  ], 'Tệp CSS ngoài liên kết qua <link> giúp đồng bộ giao diện và cập nhật tập trung cho nhiều trang.');
  t(B10, 'Nhận định về đoạn CSS: p { text-indent: 15px; color: blue; }', [
    ['Vùng mô tả (declaration block) có hai quy định về định dạng.', 1],
    ['"text-indent" là thuộc tính làm thụt đầu dòng đoạn văn.', 1],
    ['Đoạn CSS trên áp dụng cho tất cả các thẻ <p>.', 1],
    ['CSS này chỉ định dạng cho thẻ <p> đầu tiên của trang.', 0]
  ], 'Bộ chọn p áp dụng cho mọi thẻ <p> với 2 khai báo: thụt đầu dòng 15px và chữ xanh.');
  t(B10, 'Nhận định về định dạng chữ và khung cho tiêu đề bằng CSS:', [
    ['Cấu trúc CSS gồm bộ chọn và vùng mô tả.', 1],
    ['CSS chỉ dùng để định dạng văn bản, không định dạng khung.', 0],
    ['CSS không hỗ trợ định dạng khung viền.', 0],
    ['Có thể viết: h1 { color:red; border:2px solid blue; }', 1]
  ], 'CSS định dạng được cả màu chữ lẫn đường viền/khung (border) của phần tử.');
  t(B10, 'Nhận định về cách viết <h1 style="color: red;">Tiêu đề</h1>:', [
    ['Đây là CSS nội tuyến (inline CSS).', 1],
    ['Cách này áp dụng nhanh cho từng phần tử cụ thể.', 1],
    ['Nếu có nhiều thẻ giống nhau, cách này mất thời gian.', 1],
    ['Để áp dụng cho h2, cần viết <h2 style="color: red;">Tiêu đề</h1>.', 0]
  ], 'CSS nội tuyến tiện cho 1 phần tử riêng lẻ nhưng tốn công khi lặp lại trên nhiều thẻ.');
  t(B10, 'Nhận định về dùng thẻ <style> trong phần <head>:', [
    ['Đây là CSS trong (internal CSS).', 1],
    ['CSS trong chỉ áp dụng cho trang HTML hiện tại.', 1],
    ['CSS trong có thể dùng cho nhiều trang HTML khác.', 0],
    ['CSS trong giúp trang gọn gàng hơn vì tách khỏi phần nội dung.', 1]
  ], 'CSS trong chỉ có phạm vi trong tệp HTML chứa thẻ <style> đó.');
  t(B10, 'Nhận định khi nộp tệp HTML mà quên chép file CSS kèm theo:', [
    ['Không có CSS thì trình duyệt không thể hiển thị trang.', 0],
    ['CSS chỉ ảnh hưởng đến hình thức, không làm thay đổi nội dung.', 1],
    ['CSS giúp tách biệt việc nhập nội dung và định dạng.', 1],
    ['Trang vẫn hiển thị nội dung nhưng không có định dạng đẹp.', 1]
  ], 'HTML vẫn hiển thị đầy đủ nội dung văn bản/cấu trúc kể cả khi thiếu tệp CSS.');
  t(B10, 'Nhận định về việc thay đổi màu chủ đạo của website theo sự kiện:', [
    ['Không thể thay đổi định dạng nếu website đã hoàn tất.', 0],
    ['Nếu dùng CSS nội tuyến, phải sửa từng thẻ HTML.', 1],
    ['CSS giúp việc chỉnh sửa toàn bộ website nhanh hơn.', 1],
    ['Nếu dùng CSS ngoài, chỉ cần sửa trong tệp CSS là toàn bộ website đổi màu.', 1]
  ], 'Sửa ở tệp CSS ngoài sẽ cập nhật đồng loạt các trang dùng chung tệp đó.');
  t(B10, 'Nhận định về viết nhiều bộ chọn cách nhau bằng dấu phẩy trong CSS:', [
    ['Dấu phẩy có nghĩa là "và", áp dụng đồng thời cho tất cả.', 1],
    ['Việc viết nhiều bộ chọn không giúp ích cho việc tiết kiệm thời gian và cũng không làm cho mã nguồn gọn hơn.', 0],
    ['Nếu viết sai dấu phẩy, CSS sẽ không bị lỗi.', 0],
    ['Điều này cho phép áp dụng cùng một định dạng cho nhiều thẻ.', 1]
  ], 'Gom nhiều bộ chọn bằng dấu phẩy giúp tránh lặp lại quy tắc và rút gọn mã CSS.');
  t(B10, 'Thảo luận câu hỏi "CSS có thể làm thay đổi nội dung văn bản không?":', [
    ['CSS là ngôn ngữ lập trình, có thể thay đổi nội dung văn bản.', 0],
    ['CSS chỉ định dạng cách hiển thị, không thay đổi nội dung.', 1],
    ['CSS có thể làm chữ đậm, nghiêng, đổi màu – đó là định dạng, không phải thay đổi nội dung.', 1],
    ['Muốn thay đổi nội dung phải sửa HTML, không sửa CSS.', 1]
  ], 'CSS chỉ điều khiển cách trình bày/định dạng; thay đổi nội dung văn bản phải sửa ở HTML.');
})();