// [TAG: SINH-12-DATA] Dữ liệu Sinh học 12 chuẩn 3 tầng (g -> u -> s) và 4 dạng (m/t/n/s)
(() => {
  const SUBJ = 'Sinh học 12';
  const Q = window.Q || (window.Q = []);

  // Tầng 1 (Mục lớn)
  const G1 = 'Chương 1 · Di Truyền Phân Tử (Bài 1 – 6)';
  const G2 = 'Chương 2 · Di Truyền Nhiễm Sắc Thể (Bài 7 – 14)';

  let curG = G1;
  let curU = '';

  // Mỗi câu lưu đủ 3 tầng: g (Mục lớn) -> u (Mục con) -> s (Mục con của mục con)
  const push = item => Q.push({ ...item, sub: SUBJ, g: curG, u: item.u || curU });

  const m = (s, q, o, a, e, img = '', u = curU) => push({ t: 'm', s, q, o, a, e, img, u });
  const t = (s, q, st, e, img = '', u = curU) => push({ t: 't', s, q, st, e, img, u });
  const n = (s, q, a, e, img = '', u = curU) => push({ t: 'n', s, q, a: String(a), e, img, u });
  const s = (s, q, a, e, img = '', u = curU) => push({ t: 's', s, q, a, e, img, u });

  const S_TN = 'Trắc nghiệm 4 lựa chọn';
  const S_DS = 'Đúng / Sai';
  const S_TLN = 'Trả lời ngắn (Nhập số)';

  // =========================================================================
  // TẦNG 1: CHƯƠNG 1 · Di Truyền Phân Tử (Bài 1 – 6)
  // =========================================================================
  curG = G1;
  // --- BÀI 1: DNA và cơ chế tái bản DNA (Phần 1) ---
  curU = 'Bài 1 · DNA và cơ chế tái bản DNA (Phần 1)';

  // --- PHẦN I: CÂU HỎI TRẮC NGHIỆM ---
  m(
    S_TN,
    'Câu 1. Vật chất nào dưới đây được xem là vật chất di truyền cấp độ phân tử?',
    ['Protein.', 'Lipid.', 'Acid nucleic.', 'Protein và acid nucleic.'],
    2,
    'Vật chất di truyền ở cấp độ phân tử gồm DNA và RNA (đều thuộc nhóm acid nucleic).'
  );

  m(
    S_TN,
    'Câu 2. Acid nucleic bao gồm',
    ['4 loại là DNA, mRNA, tRNA và rRNA.', '2 loại là DNA và RNA.', 'Nhiều loại tùy thuộc vào bậc phân loại.', '3 loại là mRNA, tRNA và rRNA.'],
    1,
    'Acid nucleic gồm hai loại chính là deoxyribonucleic acid (DNA) và ribonucleic acid (RNA).'
  );

  m(
    S_TN,
    'Câu 3. Trên một mạch của phân tử DNA có trình tự nucleotide là ATCCTAGTA, ở mạch bổ sung sẽ có trình tự là',
    ['TAATCCGTA.', 'TAGGATCAT.', 'TAGTATCAT.', 'TAATATCAT.'],
    1,
    'Theo nguyên tắc bổ sung (A - T, G - C), mạch khuôn ATCCTAGTA cho mạch bổ sung TAGGATCAT.'
  );

  m(
    S_TN,
    'Câu 6. Trên một mạch của đoạn phân tử DNA có trình tự nucleotide là ATCCTAGTA, đoạn phân tử DNA này có tổng số liên kết hidrogen là',
    ['22.', '21.', '30.', '28.'],
    0,
    'Mạch đơn ATCCTAGTA có 2A, 3T, 2C, 2G → đoạn DNA kép tương ứng có A = T = 5 và G = C = 4. Tổng liên kết hydrogen: H = 2A + 3G = 2×5 + 3×4 = 22 liên kết.'
  );

  m(
    S_TN,
    'Câu 7. Các đơn phân nucleotide kết hợp lại để tạo thành chuỗi polynucleotide bằng loại liên kết',
    ['Liên kết hydrogen.', 'Liên kết cộng hoá trị.', 'Liên kết ion.', 'Liên kết peptide.'],
    1,
    'Các nucleotide dọc theo mạch polynucleotide liên kết với nhau bằng liên kết cộng hóa trị (liên kết phosphodiester).'
  );

  m(
    S_TN,
    'Câu 8. Giả sử có 4 đoạn phân tử DNA mô tả bảng bên dưới (1: ATTATTGC; 2: TAGCGCGC; 3: GGGCGCGC; 4: TATTTTTT), đoạn phân tử có số liên kết hidrogen nhiều nhất là',
    ['đoạn phân tử DNA 3.', 'đoạn phân tử DNA 2.', 'đoạn phân tử DNA 1.', 'đoạn phân tử DNA 4.'],
    0,
    'Đoạn 3 (GGGCGCGC) có 8 cặp G-C (24 liên kết hydrogen) nhiều nhất so với đoạn 1 (17), đoạn 2 (22) và đoạn 4 (16).'
  );

  m(
    S_TN,
    'Câu 9. Ý nào sau đây không đúng với chức năng của DNA?',
    ['Mang thông tin di truyền.', 'Bảo quản thông tin di truyền.', 'Truyền đạt thông tin di truyền.', 'Ghi thông tin một số tế bào trong cơ thể.'],
    3,
    'DNA mang, bảo quản và truyền đạt thông tin di truyền đặc trưng cho loài và cơ thể.'
  );

  m(
    S_TN,
    'Câu 10. Đặc điểm nào sau đây không đúng với cấu tạo DNA?',
    ['Cấu trúc theo nguyên tắc đa phân.', 'Gồm 4 loại đơn phân: A, T, G, C.', 'Có dạng chuỗi xoắn kép.', 'Có liên kết cộng hóa trị giữa A và T, G và C.'],
    3,
    'Giữa các base bổ sung trên hai mạch là liên kết hydrogen (A=T có 2 liên kết, G≡C có 3 liên kết); liên kết cộng hóa trị nằm dọc theo mỗi mạch.'
  );

  m(
    S_TN,
    'Câu 11. Theo mô hình của J.Oatxơn và F.Cric, thì chiều cao mỗi vòng xoắn (chu kì xoắn) của phân tử DNA là',
    ['3,4 A°.', '3,4 nm.', '3,4 µm.', '3,4 mm.'],
    1,
    'Mỗi chu kì xoắn gồm 10 cặp nucleotide, chiều cao mỗi chu kì xoắn là 34 Å = 3,4 nm.'
  );

  m(
    S_TN,
    'Câu 12. Loại nucleotide nào sau đây không phải là đơn phân cấu tạo nên phân tử DNA?',
    ['Adenine.', 'Thymine.', 'Uracil.', 'Cytosine.'],
    2,
    'DNA gồm 4 loại nucleotide mang base A, T, G, C; Uracil (U) là base đặc trưng của RNA.'
  );

  m(
    S_TN,
    'Câu 13. Hình bên mô tả cấu trúc không gian mô phỏng của một đoạn phân tử DNA (gồm 4 cặp base: 2 cặp 3 vạch và 2 cặp 2 vạch), hãy cho biết tổng số liên kết hidrogen của đoạn phân tử này là bao nhiêu?',
    ['20.', '21.', '12.', '18.'],
    2,
    'Sơ đồ mô phỏng có 2 cặp G-C (2 × 3 = 6 liên kết) và 2 cặp A-T (2 × 2 = 6 liên kết) → tổng cộng 12 liên kết hydrogen.'
  );

  m(
    S_TN,
    'Câu 14. Phân tử DNA có chức năng gì?',
    ['Cấu trúc nên enzyme, hormone và kháng thể.', 'Cấu trúc nên màng tế bào, các bào quan.', 'Cấu trúc nên tính trạng trên cơ thể sinh vật.', 'Lưu trữ, bảo quản, truyền đạt thông tin di truyền.'],
    3,
    'Chức năng chính của DNA là lưu trữ, bảo quản và truyền đạt thông tin di truyền.'
  );

  m(
    S_TN,
    'Câu 44. Một gene có chiều dài 4080 A° và số nucleotide loại Adenine (loại A) chiếm 10%. Số nucleotide mỗi loại của gene là',
    ['A = T = 240; G = C = 960.', 'A = T = 714; G = C = 1071.', 'A = T = 210; G = C = 315.', 'A = T = 600; G = C = 900.'],
    0,
    'N = (4080 : 3,4) × 2 = 2400 nu. %G = 50% - 10% = 40%. Suy ra A = T = 2400 × 10% = 240; G = C = 2400 × 40% = 960.'
  );

  m(
    S_TN,
    'Câu 45. Một gene có 90 chu kì xoắn và số nucleotide loại guanine (loại G) chiếm 35%. Số nucleotide loại A của gene là',
    ['442.', '270.', '357.', '170.'],
    1,
    'N = 90 × 20 = 1800 nu. %A = 50% - 35% = 15%. Số nu loại A = 1800 × 15% = 270.'
  );

  m(
    S_TN,
    'Câu 46. Một phân tử DNA ở sinh vật nhân thực có số nucleotide loại Adenine chiếm 20% tổng số nucleotide. Tỉ lệ số nucleotide loại Guanine trong phân tử DNA này là',
    ['40%.', '20%.', '30%.', '10%.'],
    2,
    'Theo nguyên tắc bổ sung: %A + %G = 50% → %G = 50% - 20% = 30%.'
  );

  m(
    S_TN,
    'Câu 50. Kết quả nào dưới đây được hình thành từ nguyên tắc bổ sung?',
    ['A + T = G + C.', 'G - A = T - C.', 'A - C = G - T.', 'A + G = T + C.'],
    3,
    'Vì A = T và G = C theo nguyên tắc bổ sung nên A + G = T + C.'
  );

  m(
    S_TN,
    'Câu 52. Một phân tử DNA mạch kép có 600 nucleotide loại C và số lượng nucleotide loại A chiếm 30% tổng số nucleotide của DNA. Phân tử DNA này có bao nhiêu liên kết hidrogen?',
    ['3600 liên kết.', '3000 liên kết.', '1500 liên kết.', '3900 liên kết.'],
    0,
    'C = G = 600 chiếm 20%, A = T chiếm 30% → % (G+C) = 40% → N = 600 : 0,2 = 3000 nu; A = T = 900. H = 2A + 3G = 2×900 + 3×600 = 3600 liên kết.'
  );

  m(
    S_TN,
    'Câu 54. Phân tử DNA gồm 3000 nucleotide có số nucleotide T chiếm 20%. Số nucleotide mỗi loài trong phân tử DNA này là',
    ['A = T = 600; G = C = 900.', 'A = T = 900; G = C = 600.', 'A = T = G = C = 750.', 'A = T = G = C = 1500.'],
    0,
    'A = T = 20% × 3000 = 600 nu. %G = %C = 50% - 20% = 30% → G = C = 30% × 3000 = 900 nu.'
  );

  m(
    S_TN,
    'Câu 69. Hình vẽ mô tả cấu tạo nucleotide của DNA (có đường Deoxyribose, nhóm phosphate và base). Hãy cho biết có bao nhiêu phát biểu sau đây đúng? (I. Đơn phân RNA có A, T, G, C; II. Các nucleotide khác nhau ở base nitrogenous; III. Đường deoxyribose C5H10O5, base gồm A, U, G, C; IV. Nucleotide gồm 3 thành phần và kích thước 3,4 nm).',
    ['1.', '2.', '3.', '4.'],
    0,
    'Chỉ có phát biểu II đúng (các nucleotide khác nhau ở base nitrogenous). I sai (đây là đơn vị DNA, không có U); III sai (DNA có A, T, G, C); IV sai (3,4 nm là chiều cao 1 chu kì xoắn).'
  );

  // --- PHẦN II: CÂU HỎI ĐÚNG / SAI ---
  t(
    S_DS,
    'Câu 1. Hình bên mô tả cấu trúc không gian của 1 đoạn phân tử acid nucleic (DNA mạch kép xoắn với các kí hiệu 1, 2, 3, 4), hãy cho biết mỗi nhận định sau đây Đúng hay Sai?',
    [
      ['Đây là phân tử DNA, mỗi phân tử từ DNA có 2 mạch polynucleotide quấn song song và ngược chiều nhau.', 1],
      ['Cấu trúc (1) là liên kết hóa trị. Cấu trúc (2) là 1 chu kì xoắn có kích thước là 3,4 micromet.', 0],
      ['Cấu trúc (3) là 0,34 nm. Cấu trúc (4) là 2 nm.', 0],
      ['Cấu trúc (1) là liên kết yếu dễ bị phá vỡ khi tham gia vào quá trình nhân đôi, phiên mã.', 1]
    ],
    'a Đúng; b Sai (liên kết (1) là liên kết hydrogen, 1 chu kì xoắn dài 3,4 nm chứ không phải 3,4 µm); c Sai (0,34 nm là khoảng cách giữa 2 cặp nu, 2 nm là đường kính vòng xoắn); d Đúng (liên kết hydrogen kém bền vững nên dễ tách mạch).'
  );

  // --- PHẦN III: CÂU HỎI TRẢ LỜI NGẮN ---
  n(S_TLN, 'Câu 1. Có bao nhiêu thành phần cấu tạo nên một đơn phân nucleotide?', '3', 'Gồm 3 thành phần: 1 gốc base nitrogenous, 1 gốc đường deoxyribose và 1 gốc acid phosphoric.');
  n(S_TLN, 'Câu 2. Có bao nhiêu mạch trong phân tử DNA của vi khuẩn E. coli?', '2', 'Phân tử DNA của vi khuẩn E. coli là DNA mạch kép (2 mạch polynucleotide).');
  n(S_TLN, 'Câu 3. Một nucleotide có kích thước bao nhiêu A°?', '3,4', 'Chiều dài / kích thước tương ứng của 1 nucleotide là 3,4 Å (= 0,34 nm).');
  n(S_TLN, 'Câu 4. Một vòng xoắn có bao nhiêu nucleotide?', '20', 'Mỗi vòng xoắn (chu kì xoắn) gồm 10 cặp nucleotide = 20 nucleotide.');
  n(S_TLN, 'Câu 5. Giả sử có 100 phân tử DNA tiến hành nhân đôi tổng hợp insulin thì tổng số mạch của 100 vi khuẩn E. coli này trước khi tiến hành nhân đôi là bao nhiêu?', '200', '100 phân tử DNA mạch kép × 2 mạch = 200 mạch.');
  n(S_TLN, 'Câu 6. Theo nguyên tắc bổ sung trong 1 phân tử DNA chỉ chứa 5 cặp G-C có bao nhiêu liên kết hidrogen?', '15', 'Mỗi cặp G-C có 3 liên kết hydrogen → 5 × 3 = 15 liên kết.');
  n(S_TLN, 'Câu 7. Theo nguyên tắc bổ sung trong 1 phân tử DNA chỉ chứa 5 cặp A-T có bao nhiêu liên kết hidrogen?', '10', 'Mỗi cặp A-T có 2 liên kết hydrogen → 5 × 2 = 10 liên kết.');
  n(S_TLN, 'Câu 8. Theo nguyên tắc bổ sung trong 1 phân tử DNA chứa 5 cặp G-C và 3 cặp A-T có bao nhiêu liên kết hidrogen?', '21', 'Số liên kết hydrogen = 5 × 3 + 3 × 2 = 15 + 6 = 21 liên kết.');
  n(S_TLN, 'Câu 9. Phân tử DNA có chiều dài 408nm, thì số nucleotide của DNA này là bao nhiêu?', '2400', 'L = 408 nm = 4080 Å → N = (4080 : 3,4) × 2 = 1200 × 2 = 2400 nucleotide.');
  n(S_TLN, 'Câu 10. Một gene dài 5100A° có số nucleotide là bao nhiêu?', '3000', 'N = (5100 : 3,4) × 2 = 1500 × 2 = 3000 nucleotide.');
  n(S_TLN, 'Câu 11. Cho biết không có đột biến xảy ra, đoạn phân tử DNA trên (gồm 5 cặp: 2 cặp G-C và 3 cặp A-T) có bao nhiêu liên kết hidrogen?', '12', '2 cặp G-C (6 liên kết) + 3 cặp A-T (6 liên kết) = 12 liên kết hydrogen.');
  n(S_TLN, 'Câu 12. Một phân tử DNA mạch kép có 600 nucleotide loại C và số lượng nucleotide loại A chiếm 30% tổng số nucleotide của DNA. Phân tử DNA này có bao nhiêu liên kết hidrogen?', '3600', 'C = G = 600 (20%), A = T = 30% → N = 3000 nu, A = T = 900 → H = 2×900 + 3×600 = 3600 liên kết.');
  n(S_TLN, 'Câu 13. Một DNA chứa 1755 liên kết hydrogen và có hiệu số giữa nucleotide loại C với một loại nucleotide khác là 10%. Chiều dài của DNA trên là bao nhiêu A°?', '2295', '2A + 3G = 1755 và C - A = 10% (kết hợp C + A = 50% → C = G = 30%, A = T = 20%, suy ra G = 1,5A). Giải ra A = 270, C = G = 405 → L = (270 + 405) × 3,4 = 2295 Å.');
  n(S_TLN, 'Câu 14. Một phân tử DNA có cấu trúc xoắn kép, giả sử phân tử DNA này có tỉ lệ (A+T)/(G+C) = 2/3 thì tỉ lệ nucleotide loại G của phân tử DNA này là bao nhiêu % (thể hiện kết quả dưới dạng tỉ số %)?', '30', 'Do A=T, G=C nên A/G = 2/3; mặt khác A + G = 50% → %G = 50% × (3 / 5) = 30%.');

    // --- BÀI 1: DNA và cơ chế tái bản DNA (Phần 2) ---
  curU = 'Bài 1 · DNA và cơ chế tái bản DNA (Phần 2)';
  const S_TN1_2 = 'Trắc nghiệm 4 lựa chọn';
  const S_DS1_2 = 'Đúng / Sai';
  const S_TLN1_2 = 'Trả lời ngắn (Nhập số)';

  // --- PHẦN I: CÂU HỎI TRẮC NGHIỆM ---
  m(
    S_TN1_2,
    'Câu 2. Trong quá trình nhân đôi DNA, tế bào sử dụng loại nguyên liệu nào sau đây để tổng hợp mạch polynucleotide?',
    ['A. Nucleotide.', 'B. Glucose.', 'C. Vitamin.', 'D. Acid amin.'],
    0,
    'Nguyên liệu trực tiếp để tổng hợp mạch polynucleotide mới của DNA là các nucleotide tự do (A, T, G, C).'
  );

  m(
    S_TN1_2,
    'Câu 4. Đoạn mạch thứ nhất của gene có trình tự các các nucleotide là 3\'-ATGTACCGTAGG-5\'. Trình tự các các nucleotide của đoạn mạch thứ hai là:',
    ['A. 3\'-ATGTACCGTAGG-5\'.', 'B. 5\'-ATGTACCGTAGG-3\'.', 'C. 3\'-TACATGGCATCC-5\'.', 'D. 5\'-TACATGGCATCC-3\'.'],
    3,
    'Hai mạch polynucleotide của DNA bổ sung và ngược chiều nhau: 3\'-ATGTACCGTAGG-5\' bổ sung với 5\'-TACATGGCATCC-3\'.'
  );

  m(
    S_TN1_2,
    'Câu 5. Sơ đồ nào sau đây mô tả đúng về giai đoạn kéo dài mạch polynucleotide mới trên 1 chạc chữ Y trong quá trình nhân đôi DNA ở sinh vật nhân sơ?',
    ['A. Sơ đồ IV.', 'B. Sơ đồ II.', 'C. Sơ đồ I.', 'D. Sơ đồ III.'],
    1,
    'Mạch mới luôn được tổng hợp theo chiều 5\' -> 3\', mạch khuôn có chiều 3\' -> 5\' tổng hợp liên tục, mạch khuôn 5\' -> 3\' tổng hợp gián đoạn (các đoạn Okazaki theo chiều 5\' -> 3\') → Sơ đồ II.',
    ''
  );

  m(
    S_TN1_2,
    'Câu 6. Quá trình tái bản của DNA có thể tóm tắt gồm các bước sau:\n1. Tổng hợp các mạch DNA mới.\n2. Hai phân tử DNA con xoắn lại.\n3. Tháo xoắn phân tử DNA.',
    ['A. 1,2,3.', 'B. 3,2,1.', 'C. 1,3,2.', 'D. 3,1,2.'],
    3,
    'Trình tự tái bản DNA: tháo xoắn tách hai mạch (3) -> tổng hợp các mạch DNA mới theo NTBS (1) -> hai phân tử DNA con xoắn lại (2).'
  );

  m(
    S_TN1_2,
    'Câu 7. Một trong hai mạch mới được tổng hợp liên tục, trong khi đó mạch còn lại được tổng hợp gián đoạn vì ...(1)... chỉ tổng hợp theo chiều ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:',
    ['A. 1 – RNA polymerase; 2 – 3\'-5\'.', 'B. 1 – RNA polymerase; 2 – 5\'-3\'.', 'C. 1 – DNA polymerase; 2 – 3\'-5\'.', 'D. 1 – DNA polymerase; 2 – 5\'-3\'.'],
    3,
    'Enzyme DNA polymerase chỉ tổng hợp mạch mới theo chiều 5\' -> 3\'.'
  );

  m(
    S_TN1_2,
    'Câu 8. Bảng trên mô tả một đoạn mạch khuôn và mạch mới được tổng hợp của phân tử DNA con hình thành trong quá trình nhân đôi, đoạn mạch nào mô tả đúng nguyên tắc bổ sung? (DNA1: khuôn ATTAGCTA, mới TAATGGAT; DNA2: khuôn GCCGATTA, mới CGGCTAAT; DNA3: khuôn TTATTTAG, mới AATAAACG; DNA4: khuôn TTATTTAG, mới TTAAAATC)',
    ['A. Đoạn phân tử DNA1.', 'B. Đoạn phân tử DNA2.', 'C. Đoạn phân tử DNA3.', 'D. Đoạn phân tử DNA4.'],
    1,
    'Theo nguyên tắc bổ sung (A - T, G - C), mạch khuôn GCCGATTA cho mạch mới CGGCTAAT → Đoạn phân tử DNA2.'
  );

  m(
    S_TN1_2,
    'Câu 9. Quá trình tổng hợp đoạn mồi dùng để cung cấp đầu ...(1)... để ...(2)... tổng hợp mạch mới.\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:',
    ['A. 1- 3\'-OH; 2 - RNA polymerase.', 'B. 1- 5\'-OH; 2 - RNA polymerase.', 'C. 1- 3\'-OH; 2 - DNA polymerase.', 'D. 1- 5\'-OH; 2 - DNA polymerase.'],
    2,
    'Đoạn mồi cung cấp đầu 3\'-OH tự do để enzyme DNA polymerase tổng hợp mạch DNA mới.'
  );

  m(
    S_TN1_2,
    'Câu 10. Sơ đồ bên biểu diễn quá trình nhân đôi DNA, hãy cho biết mạch mới liên tục sẽ có trình tự nucleotide là (tính từ đoạn phân tử được tháo xoắn)?',
    ['A. GCA.', 'B. TGC.', 'C. AGC.', 'D. TCG.'],
    0,
    'Dựa vào sơ đồ chạc chữ Y và nguyên tắc bổ sung, mạch mới tổng hợp liên tục có trình tự GCA.',
    ''
  );

  m(
    S_TN1_2,
    'Câu 12. Trong quá trình nhân đôi DNA, có một mạch DNA mới được tổng hợp liên tục và một mạch được tổng hợp từng đoạn ngắn ngược với chiều phát triển của chạc chữ Y. Nguyên nhân dẫn đến hiện tượng này là do mạch mới được tổng hợp',
    ['A. theo chiều dịch chuyển của enzyme tháo xoắn.', 'B. ngược chiều dịch chuyển của enzyme tháo xoắn.', 'C. theo chiều 3\' đến 5\'.', 'D. theo nguyên tắc bổ sung.'],
    1,
    'Do mạch mới tổng hợp ngắt quãng có chiều 5\' -> 3\' ngược chiều dịch chuyển của enzyme tháo xoắn / chạc chữ Y.'
  );

  m(
    S_TN1_2,
    'Câu 16. Trong quá trình tự nhân đôi DNA, các đoạn Okazaki được tổng hợp theo chiều',
    ['A. 3\' đến 5\' cùng chiều tháo xoắn của DNA.', 'B. 5\' đến 3\' ngược chiều tháo xoắn của DNA.', 'C. 5\' đến 3\' cùng chiều tháo xoắn của DNA.', 'D. 3\' đến 5\' ngược chiều tháo xoắn của DNA.'],
    1,
    'Các đoạn Okazaki được tổng hợp theo chiều 5\' -> 3\' trên mạch khuôn 5\' -> 3\', ngược chiều tháo xoắn của DNA.'
  );

  m(
    S_TN1_2,
    'Câu 20. Trong quá trình nhân đôi DNA, enzyme ligase có chức năng',
    ['A. xúc tác tổng hợp mạch polynucleotide.', 'B. xúc tác tổng hợp mạch RNA.', 'C. xúc tác nối các đoạn Okazaki để tạo mạch DNA hoàn chỉnh.', 'D. tháo xoắn phân tử DNA.'],
    2,
    'Enzyme DNA ligase nối các đoạn Okazaki lại với nhau tạo thành mạch polynucleotide hoàn chỉnh.'
  );

  m(
    S_TN1_2,
    'Câu 23. Trong quá trình nhân đôi, enzyme DNA polymerase di chuyển ...(1)... nhau trên ...(2)... mạch của phân tử DNA (không tính theo chiều của mạch khuôn).',
    ['A. 1 – cùng chiều; 2 – một.', 'B. 1 – cùng chiều; 2 – hai.', 'C. 1 – ngược chiều; 2 – một.', 'D. 1 – ngược chiều; 2 – hai.'],
    3,
    'Trên hai mạch khuôn ngược chiều nhau, enzyme DNA polymerase di chuyển ngược chiều nhau trên hai mạch.'
  );

  m(
    S_TN1_2,
    'Câu 24. Enzyme DNA polymerase trong nhân đôi DNA có vai trò',
    ['A. tháo xoắn.', 'B. tổng hợp ARN mồi.', 'C. nối các đoạn Okazaki.', 'D. nối các đơn phân và kéo dài mạch đơn mới.'],
    3,
    'DNA polymerase lắp ghép các nucleotide tự do theo NTBS và kéo dài mạch đơn mới theo chiều 5\' -> 3\'.'
  );

  m(
    S_TN1_2,
    'Câu 28. Quá trình tổng hợp nên đoạn mồi có sự tham gia của enzyme ...(1)... Loại enzyme ...(2)... dùng để nối các okazaki lại với nhau là enzyme...(2)...',
    ['A. 1 – RNA polymerase, 2 – Ligase.', 'B. 1 – RNA polymerase, 2 – Restrictase.', 'C. 1 – DNA polymerase, 2 – Ligase.', 'D. 1 – DNA polymerase, 2 – Restrictase.'],
    0,
    'RNA polymerase tổng hợp đoạn mồi; Ligase nối các đoạn Okazaki lại với nhau.'
  );

  m(
    S_TN1_2,
    'Câu 29. Điểm quyết định trong cơ chế nhân đôi đảm bảo cho phân tử DNA con có trình tự nucleotide giống phân tử DNA mẹ là',
    ['A. hoạt động theo chiều từ 3\' đến 5\' của enzyme DNA polymerase.', 'B. nguyên tắc bổ sung thể hiện trong quá trình lắp ghép các nucleotide tự do.', 'C. sự phá vỡ và tái xuất hiện lần lượt các liên kết hidrogen trong cấu trúc.', 'D. cơ chế nhân đôi theo nguyên tắc bổ sung và bán bảo tồn.'],
    1,
    'Nhờ nguyên tắc bổ sung (A liên kết T, G liên kết C) nên mạch mới được tổng hợp đúng trình tự bổ sung với mạch khuôn.'
  );

  m(
    S_TN1_2,
    'Câu 31. Nguyên tắc bán bảo tồn là',
    ['A. sau tự nhân đôi, số phân tử DNA con bằng một nửa số phân tử DNA mẹ', 'B. sau tự nhân đôi, phân tử DNA con có 1 mạch là của DNA mẹ', 'C. sau tự nhân đôi, có sự sắp xếp lại các nucleotidecủa DNA mẹ kết quả là số nucleotide của DNA chỉ còn lại một nửa', 'D. sau quá trình nhân đôi chỉ một nửa số phân tử DNA được bảo toàn'],
    1,
    'Mỗi phân tử DNA con gồm 1 mạch cũ của DNA mẹ và 1 mạch mới được tổng hợp.'
  );

  m(
    S_TN1_2,
    'Câu 33. Hình vẽ dưới đây mô tả một đơn vị sao chép của phân tử DNA, trong đó O là điểm khởi đầu sao chép; I, II, III, IV chỉ các đoạn mạch đơn của DNA. Đoạn nào có mạch đơn mới được tổng hợp gián đoạn?',
    ['A. I và III.', 'B. I và II.', 'C. II và III.', 'D. I và IV.'],
    3,
    'Từ điểm O tháo xoắn theo hai chạc chữ Y; mạch mới tổng hợp gián đoạn (theo từng đoạn Okazaki chiều 5\' -> 3\') tương ứng với đoạn I và IV.',
    ''
  );

  m(
    S_TN1_2,
    'Câu 34. Ghép nội dung ở cột bên phải với nội dung ở cột bên trái để trở thành một câu có nội dung đúng về chức năng của các loại enzyme:\n1. Enzyme Ligase | a. Nối các đoạn mồi lại với nhau.\n2. RNA polymerase | b. Tổng hợp mạch mới.\n3. DNA polymerase | c. Tổng hợp các đoạn mồi.',
    ['A. 1-a, 2-b, 3-c.', 'B. 1-b, 2-a, 3-c.', 'C. 1-a, 2-c, 3-b.', 'D. 1-b, 2-c, 3-a.'],
    2,
    '1-a (Ligase nối đoạn), 2-c (RNA polymerase tổng hợp đoạn mồi), 3-b (DNA polymerase tổng hợp mạch mới).'
  );

  m(
    S_TN1_2,
    'Câu 35. Cho thông tin ở bảng sau:\nCột A: 1. Quá trình tự nhân đôi của phân tử DNA ở sinh vật nhân thực diễn ra ở | 2. Enzyme DNA polymerase | 3. Các đoạn Okazaki được tổng hợp theo chiều | 4. Cơ chế tự nhân đôi của DNA\nCột B: a. Nối các đơn phân và kéo dài mạch đơn mới. | b. 5\' đến 3\' | c. Nhân và một số bào quan | d. Mạch tổng hợp gián đoạn được kết thúc chậm hơn mạch liên tục | e. 3\' đến 5\' | f. Ti thể\nKhi nối các thông tin ở cột A và cột B, cách nối nào dưới đây là hợp lí?',
    ['A. 1 – c; 2 – a; 3 – e; 4 – a.', 'B. 1 – f; 2 – d; 3 – e; 4 – a.', 'C. 1 – f; 2 – a; 3 – b, 4 – d.', 'D. 1 – c; 2 – a; 3 – b; 4 – d.'],
    3,
    '1 – c (nhân và một số bào quan); 2 – a (nối đơn phân và kéo dài mạch mới); 3 – b (5\' đến 3\'); 4 – d (mạch gián đoạn kết thúc chậm hơn mạch liên tục).'
  );

  m(
    S_TN1_2,
    'Câu 40. Từ một phân tử DNA mẹ sau 8 lần nhân đôi sẽ thu được bao nhiêu phân tử DNA con?',
    ['A. 256.', 'B. 128.', 'C. 64.', 'D. 32.'],
    0,
    'Số phân tử DNA con tạo ra sau k lần nhân đôi = 2^k = 2^8 = 256 phân tử.'
  );

  m(
    S_TN1_2,
    'Câu 41. Từ một phân tử DNA mẹ sau 8 lần nhân đôi thu được bao nhiêu DNA con, biết ở lần phân đôi thứ 7 có 2 phân tử DNA bị biến đổi và mất đi.',
    ['A. 256.', 'B. 254.', 'C. 252.', 'D. 126.'],
    2,
    'Sau lần nhân đôi 7 có 2^7 = 128 DNA con; mất 2 phân tử còn 126 phân tử tham gia nhân đôi lần 8 → thu được 126 × 2 = 252 DNA con.'
  );

  m(
    S_TN1_2,
    'Câu 50. Một gen có chiều dài 5100A° tự nhân đôi liên tiếp 3 lần. Số nucleotide môi trường cung cấp là:',
    ['A. 10500.', 'B. 9000.', 'C. 21000.', 'D. 3000.'],
    2,
    'N = (5100 : 3,4) × 2 = 3000 nu. Số nu môi trường cung cấp sau 3 lần nhân đôi = 3000 × (2^3 - 1) = 21000 nu.'
  );

  m(
    S_TN1_2,
    'Câu 51. Một phân tử DNA có chiều dài 510 nm, khi tự nhân đôi 1 lần, môi trường nội bào cần cung cấp:',
    ['A. 3000 nucleotide.', 'B. 2000 nucleotide.', 'C. 2500 nucleotide.', 'D. 15000 nucleotide.'],
    0,
    '510 nm = 5100 Å → N = (5100 : 3,4) × 2 = 3000 nu. Nhân đôi 1 lần → nu môi trường cung cấp = 3000 × (2^1 - 1) = 3000 nu.'
  );

  m(
    S_TN1_2,
    'Câu 57. Phân tử DNA có 3000 nucleotide có G = 600. Khi gen nhân đôi liên tiếp 2 lần, cần môi trường nội bào cung cấp số lượng nucleotide T thuộc mỗi loại là',
    ['A. T = A = 2700; G = C = 1800.', 'B. A = T = 1800; G = C = 2700.', 'C. A = T = 1200; G = C = 1800.', 'D. A = T = 1200; G = C = 1800.'],
    0,
    'G = C = 600 → A = T = (3000 : 2) - 600 = 900. Nhân đôi 2 lần (2^2 - 1 = 3): A = T = 900 × 3 = 2700; G = C = 600 × 3 = 1800.'
  );

  m(
    S_TN1_2,
    'Câu 58. Một gen có cấu trúc dạng B dài 5100 ăngstrong, khi tự nhân đôi 3 lần liên tiếp. Số nucleotide tự do môi trường nội bào cần cung cấp là',
    ['A. 21000.', 'B. 24000.', 'C. 16800.', 'D. 19200.'],
    0,
    'N = (5100 : 3,4) × 2 = 3000 nu → nu môi trường cung cấp = 3000 × (2^3 - 1) = 21000 nu.'
  );

  m(
    S_TN1_2,
    'Câu 59. Một gene ở sinh vật nhân sơ có số lượng các loại nucleotide trên một mạch là A = 70; G = 100; C = 90; T = 80. Gene này nhân đôi một lần, số nucleotide loại C mà môi trường cung cấp là',
    ['A. 90.', 'B. 190.', 'C. 180.', 'D. 100.'],
    1,
    'Mạch 1 có C1 = 90, G1 = 100 → mạch 2 có C2 = G1 = 100. Tổng C của gene = 90 + 100 = 190 → nhân đôi 1 lần môi trường cung cấp 190 nu loại C.'
  );

  m(
    S_TN1_2,
    'Câu 60. Trên một mạch của phân tử DNA có số nucleotide các loại: A=60; G=120; C=80; T=30. Phân tử DNA nhân đôi 2 lần đòi hỏi môi trường nội bào cung cấp từng loại nucleotide cho quá trình nhân đôi là',
    ['A. A = T = 180; G = C = 110.', 'B. A = G = 180; T = C = 110.', 'C. A = T = 90; G = C = 200.', 'D. A = T = 270; G = C = 600'],
    3,
    'A = A1 + T1 = 60 + 30 = 90 = T; G = G1 + C1 = 120 + 80 = 200 = C. Nhân đôi 2 lần (2^2 - 1 = 3): A = T = 90 × 3 = 270; G = C = 200 × 3 = 600.'
  );

  m(
    S_TN1_2,
    'Câu 63. Một phân tử DNA nhân đôi x lần số mạch đơn mới trong tất cả các phân tử DNA con là:',
    ['A. 2.2^x', 'B. 2^x - 1', 'C. 2^x', 'D. 2.2^x - 2'],
    3,
    'Tổng số mạch đơn ở các DNA con là 2 × 2^x, trừ đi 2 mạch đơn khuôn ban đầu của DNA mẹ → còn 2·2^x - 2 mạch đơn mới.'
  );

  // --- PHẦN II: CÂU HỎI ĐÚNG / SAI ---
  t(
    S_DS1_2,
    'Câu 1. Khi nói về quá trình nhân đôi DNA, hãy cho biết nhận định sau đây Đúng hay Sai?',
    [
      ['a. Sự nhân đôi DNA diễn ra vào kì trung gian giữa hai lần phân bào.', 1],
      ['b. Mạch đơn mới được tổng hợp theo chiều 5\' -> 3\'.', 1],
      ['c. Qua một lần nhân đôi tạo ra hai DNA con có cấu trúc giống DNA mẹ.', 1],
      ['d. Sự nhân đôi DNA diễn ra ở pha G1 của chu kì tế bào.', 0]
    ],
    'a Đúng; b Đúng; c Đúng; d Sai (nhân đôi DNA diễn ra ở pha S của kì trung gian, không phải pha G1).'
  );

  t(
    S_DS1_2,
    'Câu 2. Giám định DNA, hay Lập hồ sơ DNA (DNA profiling) là một kĩ thuật pháp y trong điều tra tội phạm, so sánh hồ sơ của nghi phạm hình sự với bằng chứng DNA để đánh giá khả năng họ có liên quan đến tội phạm hay không. Kĩ thuật này cũng được sử dụng trong xét nghiệm quan hệ huyết thống để xác định nhân thân, lai lịch của những đối tượng trong các vụ án. Sự xuất hiện của giám định DNA pháp y đã tạo ra sự thay đổi lớn đối với hệ thống tư pháp hình sự, hãy cho biết nhận định sau đây Đúng hay Sai?',
    [
      ['a. DNA chỉ có trong một số tế bào của con người.', 0],
      ['b. Cấu trúc của DNA không thay đổi trong suốt quá trình tồn tại nên có thể trở thành một phương pháp giám định.', 1],
      ['c. Quá trình xử lí và thu thập mẫu DNA không bao giờ gặp sai sót.', 0],
      ['d. Tính đặc trưng và ổn định của DNA được duy trì ổn định qua nguyên phân, giảm phân và thụ tinh.', 1]
    ],
    'a Sai (DNA có trong mọi tế bào của con người); b Đúng; c Sai (quá trình xử lí và thu thập mẫu có thể gặp sai sót trong một số trường hợp); d Đúng.',
    ''
  );

  // --- PHẦN III: CÂU HỎI TRẢ LỜI NGẮN ---
  n(
    S_TLN1_2,
    'Câu 1. Cho các enzyme: enzyme ligase, enzyme restrictase, enzyme amylase, DNA polymerase và RNA polymerase. Có bao nhiêu loại enzyme tham gia vào quá trình tái bản DNA?',
    3,
    'Gồm 3 loại enzyme tham gia tái bản DNA: RNA polymerase (tổng hợp mồi), DNA polymerase (tổng hợp mạch mới), ligase (nối đoạn Okazaki).'
  );

  n(
    S_TLN1_2,
    'Câu 2. Hình vẽ mô tả một chạc sao chép của quá trình nhân đôi DNA, chú thích mô tả chiều tháo xoắn hình bên là số bao nhiêu?',
    5,
    'Theo đáp án trên đề cương: số 5.',
    ''
  );

    // --- BÀI 2: Gene, hệ gene và quá trình truyền đạt thông tin di truyền ---
  curU = 'Bài 2 · Gene, hệ gene và quá trình truyền đạt thông tin di truyền';
  const S_TN2 = 'Trắc nghiệm 4 lựa chọn';
  const S_DS2 = 'Đúng / Sai';
  const S_TLN2 = 'Trả lời ngắn (Nhập số)';

  // --- PHẦN I: CÂU HỎI TRẮC NGHIỆM ---
  m(S_TN2, 'Vùng mã hoá của gene ở sinh vật nhân thực có 51 đoạn exon và intron xen kẽ. Số đoạn exon ...(1)... và intron là ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:', ['1 – 25; 2 – 26.', '1 – 26; 2 – 25.', '1 – 24; 2 – 27.', '1 – 27; 2 – 24.'], 1, '51 đoạn exon và intron xen kẽ thì số đoạn nhiều hơn kém nhau 1 đoạn; thông thường vùng mã hóa mở đầu và kết thúc bằng exon nên có 26 exon và 25 intron.');
  m(S_TN2, 'Intron là các đoạn ...(1)... nằm trong vùng mã hóa của gene cấu trúc ở sinh vật ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:', ['1 – không mã hóa; 2 – nhân sơ.', '1 – mã hóa; 2 – nhân sơ.', '1 – không mã hóa; 2 – nhân thực.', '1 – mã hóa; 2 – nhân thực.'], 2, 'Intron là các đoạn không mã hóa amino acid xen kẽ với exon trong vùng mã hóa của gene phân mảnh ở sinh vật nhân thực.');
  m(S_TN2, 'mRNA trưởng thành là loại mRNA được tạo ra sau khi cắt bỏ các đoạn ...(1)... khỏi ...(2)... sơ khai.\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:', ['1 – exon; 2 – rRNA.', '1 – exon; 2 – mRNA.', '1 – intron; 2 – rRNA.', '1 – intron; 2 – mRNA.'], 3, 'mRNA sơ khai được cắt bỏ các đoạn intron và nối các đoạn exon lại với nhau để tạo thành mRNA trưởng thành.');
  m(S_TN2, 'Hình vẽ mô tả cấu trúc của gene không có ở sinh vật nào?', ['Tinh tinh.', 'Tảo lam.', 'Vi khuẩn E.coli.', 'Cây táo.'], 2, 'Hình vẽ mô tả gene phân mảnh có các đoạn exon và intron xen kẽ, đặc trưng cho sinh vật nhân thực; không có ở sinh vật nhân sơ như vi khuẩn E. coli.', '');
  m(S_TN2, 'Vùng A của gene mô tả hình bên có chức năng gì?', ['Vùng điều hòa, mang tín hiệu khởi động phiên mã.', 'Vùng kết thúc, mang tín hiệu kết thúc phiên mã.', 'Vùng điều hòa, mang tín hiệu khởi động dịch mã.', 'Vùng kết thúc, mang tín hiệu kết thúc dịch mã.'], 0, 'Vùng A nằm ở đầu 3\' của mạch mã gốc (đầu 5\' của mạch bổ sung) là vùng điều hòa, mang tín hiệu khởi động quá trình phiên mã.', '');
  m(S_TN2, 'Vùng C của gene mô tả hình bên có chức năng gì?', ['Vùng điều hòa, mang tín hiệu khởi động phiên mã.', 'Vùng kết thúc, mang tín hiệu kết thúc phiên mã.', 'Vùng mã hóa, mang thông tin mã hóa sản phẩm nhất định.', 'Vùng kết thúc, mang tín hiệu kết thúc dịch mã.'], 1, 'Vùng C nằm ở đầu kia của gene là vùng kết thúc, mang tín hiệu kết thúc phiên mã.', '');
  m(S_TN2, 'Vùng B của gene mô tả hình bên có chức năng gì?', ['Vùng điều hòa, mang tín hiệu khởi động phiên mã.', 'Vùng kết thúc, mang tín hiệu kết thúc phiên mã.', 'Vùng mã hóa, mang thông tin mã hóa sản phẩm nhất định.', 'Vùng kết thúc, mang tín hiệu kết thúc dịch mã.'], 2, 'Vùng B nằm giữa vùng điều hòa và vùng kết thúc là vùng mã hóa, mang thông tin mã hóa sản phẩm nhất định (polypeptide hoặc RNA).', '');
  m(S_TN2, 'Định nghĩa nào sau đây về gene là đầy đủ nhất?', ['Một đoạn của phân tử DNA tham gia vào cơ chế điều hòa sinh tổng hợp protein như gene điều hòa, gene khởi động, gene vận hành.', 'Một đoạn của phân tử DNA mang thông tin cho việc tổng hợp một protein quy định tính trạng.', 'Một đoạn của phân tử DNA chịu trách nhiệm tổng hợp một trong các loại RNA hoặc tham gia vào cơ chế điều hòa sinh tổng hợp protein.', 'Một đoạn của phân tử DNA chịu trách nhiệm tổng hợp một trong các loại RNA thông tin, vận chuyển và ribosome.'], 2, 'Gene là một đoạn của phân tử DNA mang thông tin mã hóa cho một sản phẩm xác định là chuỗi polypeptide hoặc RNA.');
  m(S_TN2, 'Hình bên mô tả cấu trúc của gene ở sinh vật nào?', ['Đậu Hà lan.', 'Vi khuẩn E.Coli.', 'Người.', 'Tinh tinh.'], 1, 'Vùng mã hóa liên tục (không có intron) đặc trưng cho gene ở sinh vật nhân sơ như vi khuẩn E. coli.', '');
  m(S_TN2, 'Vùng mã hoá của gene ở sinh vật nhân thực có các đoạn exon và intron xen kẽ. số đoạn exon và intron lần lượt là:', ['2; 3.', '3; 2.', '2; 2.', '3; 3.'], 1, 'Quan sát sơ đồ vùng mã hóa ở hình bên có 3 đoạn exon và 2 đoạn intron xen kẽ.', '');
  m(S_TN2, 'Sau khi tổng hợp xong RNA thì mạch gốc của gene có hiện tượng ...(1)... với mạch bổ sung với nó trên ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là', ['1 – dãn xoắn; 2 – RNA.', '1 – dãn xoắn; 2 – DNA.', '1 – xoắn lại; 2 – RNA.', '1 – xoắn lại; 2 – DNA.'], 3, 'Sau khi RNA polymerase trượt qua, hai mạch đơn của DNA xoắn kép trở lại với nhau trên phân tử DNA.');
  m(S_TN2, 'Các nucleotide liên kết theo nguyên tắc bổ sung giúp DNA có thể thực hiện quá trình ...(1)... và tạo ra sản phẩm ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là', ['1 – phiên mã; 2 – mRNA.', '1 – phiên mã; 2 – rRNA.', '1 – dịch mã; 2 – mRNA.', '1 – dịch mã; 2 – rRNA.'], 0, 'Quá trình tổng hợp RNA dựa trên mạch khuôn DNA theo nguyên tắc bổ sung là phiên mã, tạo ra RNA (như mRNA).');
  m(S_TN2, 'Gene ở sinh vật nhân thực là', ['Gene phân mảnh.', 'Phần lớn là gene không phân mảnh.', 'Vừa là gene phân mảnh vừa là gene không phân mảnh.', 'Gene không phân mảnh.'], 0, 'Gene ở sinh vật nhân thực có vùng mã hóa không liên tục (gồm exon xen kẽ intron) nên gọi là gene phân mảnh.');
  m(S_TN2, 'Phần lớn các gene của sinh vật nhân thực có vùng mã hóa không liên tục xen kẽ các đoạn mã hóa amino acid (exon) là các đoạn không mã hóa amino acid (intron). Vì vậy các gene này được gọi là', ['Gene khởi động.', 'Gene mã hóa.', 'Gene không phân mảnh.', 'Gene phân mảnh.'], 3, 'Gene có các đoạn exon xen kẽ các đoạn intron gọi là gene phân mảnh.', '');
  m(S_TN2, 'Loại acid nuclêic nào sau đây mang bộ ba đối mã (anticodon)?', ['DNA.', 'tRNA.', 'rRNA.', 'mRNA.'], 1, 'tRNA có cấu trúc mạch đơn cuộn gấp và mang bộ ba đối mã (anticodon) để khớp bổ sung với codon trên mRNA.');
  m(S_TN2, 'Trong quá trình phiên mã, tính theo chiều trượt của Enzyme RNA polymerase thì mạch được dùng làm khuôn tổng hợp RNA là mạch có đặc điểm', ['luôn có chiều từ 5\' -3\'.', 'luôn có chiều từ 3\' - 5\'.', 'có chiều lúc đầu 3\' - 5\', lúc sau 5\' - 3\'.', 'có chiều lúc đầu 5\' -3\', lúc sau 3\'- 5\'.'], 1, 'RNA polymerase trượt dọc theo mạch khuôn có chiều 3\' -> 5\' để tổng hợp mạch RNA mới theo chiều 5\' -> 3\'.');
  m(S_TN2, 'Phiên mã là sự truyền thông tin di truyền từ phân tử', ['DNA mạch kép sang phân tử DNA mạch kép.', 'RNA mạch đơn sang phân tử DNA mạch kép.', 'RNA mạch đơn sang phân tử RNA mạch đơn.', 'DNA mạch kép sang phân tử RNA mạch đơn.'], 3, 'Phiên mã tổng hợp phân tử RNA mạch đơn dựa trên mạch khuôn của DNA.');
  m(S_TN2, 'Trong quá trình phiên mã enzyme RNA polymerase trượt dọc theo mạch mang mã gốc trên gene có chiều ...(1)... để tổng hợp nên phân tử RNA theo nguyên tắc ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là', ['1 – 3\'-5\'; 2 – bán bảo toàn.', '1 – 3\'-5\'; 2 – bổ sung.', '1 – 5\'-3\'; 2 – bán bảo toàn.', '1 – 5\'-3\'; 2 – bổ sung.'], 1, 'RNA polymerase trượt trên mạch khuôn 3\' -> 5\' và lắp ghép các ribonucleotide theo nguyên tắc bổ sung (A - U, T - A, G - C, C - G).');
  m(S_TN2, 'Hình vẽ mô tả sản phẩm của các gene cấu trúc, gene nào tạo sản phẩm protein?', ['Gene A.', 'Gene B.', 'Gene A và gene B.', 'Gene C.'], 2, 'Gene A và gene B phiên mã tạo mRNA rồi dịch mã tạo chuỗi polypeptide / protein; còn gene C tạo RNA (tRNA).', '');
  m(S_TN2, 'Loại enzyme nào sau đây tham gia trực tiếp vào quá trình phiên mã?', ['RNA polymerase.', 'DNA polymerase.', 'Enzyme nối ligase.', 'Enzyme nối helicase.'], 0, 'Enzyme RNA polymerase trực tiếp tháo xoắn cục bộ, trượt trên mạch khuôn và tổng hợp mạch RNA.');
  m(S_TN2, 'Hình bên mô tả sản phẩm của các gene cấu trúc, gene nào tạo sản phẩmRNA?', ['Gene A.', 'Gene B.', 'Gene A và gene B.', 'Gene C.'], 3, 'Trong sơ đồ, gene C phiên mã tạo ra phân tử RNA (tRNA có cấu trúc thùy đặc trưng) mà không qua dịch mã tạo protein.', '');
  m(S_TN2, 'Trong quá trình phiên mã, mạch RNA được tổng hợp theo chiều từ', ['3\' đến 5\'.', 'Tuỳ vào điểm xuất phát của enzyme rna polymerase.', 'Tuỳ vào mạch được chọn làm khuôn mẫu.', '5\' đến 3\'.'], 3, 'Mạch polynucleotide hoặc ribonucleotide mới luôn được tổng hợp kéo dài theo chiều 5\' -> 3\'.');
  m(S_TN2, 'Các yếu tố quyết định sự khác biệt trong cấu trúc các loại RNA là', ['số lượng, thành phần các loại ribonucleotide trong cấu trúc.', 'số lượng, thành phần, trật tự của các loại ribonucleotide và cấu trúc không gian của RNA.', 'thành phần, trật tự của các loại ribonucleotide.', 'cấu trúc không gian của RNA'], 1, 'Cấu trúc các loại RNA (mRNA, tRNA, rRNA) khác nhau ở số lượng, thành phần, trình tự sắp xếp ribonucleotide và cấu trúc không gian.');
  m(S_TN2, 'Chức năng của tRNA là', ['cấu tạo ribosome.', 'vận chuyển amino acid .', 'truyền thông tin di truyền.', 'lưu giữ thông tin di truyền.'], 1, 'tRNA có chức năng vận chuyển amino acid tới ribosome và khớp mã với codon trên mRNA trong quá trình dịch mã.');
  m(S_TN2, 'Trong các thành phần dưới đây, có bao nhiêu thành phần tham gia trực tiếp vào quá trình phiên mã các gen cấu trúc ở sinh vật nhân sơ?\n1. Gene. 2. Nucleotide. 3. tRNA. 4. Ribosome. 5. Enzyme RNA polymerase. 6. rRNA. 7.RNA mồi. 8. Okazaki.', ['4', '1', '2', '3'], 3, 'Gồm 3 thành phần: (1) Gene, (2) Nucleotide (ribonucleotide tự do), (5) Enzyme RNA polymerase.');
  m(S_TN2, 'Trong quá trình phiên mã enzyme RNA polymerase trượt dọc theo mạch mang mã gốc trên gene có chiều ...(1)... để tổng hợp nên phân tử RNA theo nguyên tắc ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là', ['1 – 3\'-5\'; 2 – bổ sung.', '3\'-5\'; 2 – bán bảo toàn.', '1 – 5\'-3\'; 2 – bổ sung.', '5\'-3\'; 2 – bán bảo toàn.'], 0, 'RNA polymerase trượt trên mạch khuôn 3\' -> 5\' để tổng hợp RNA theo nguyên tắc bổ sung.');
  m(S_TN2, 'Hình bên dưới mô tả quá trình ...(1)... phiên mã RNA, cấu trúc A ở hình bên là ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là', ['1 - khởi đầu; 2 - RNA polymerase.', '1 - khởi đầu; 2 - DNA polymerase.', '1 - kéo dài; 2 - DNA polymerase.', '1 - kết thúc; 2 - DNA polymerase.'], 0, 'Hình mô tả giai đoạn khởi đầu phiên mã khi RNA polymerase (cấu trúc A) bám vào vùng điều hòa và tách hai mạch DNA.', '');
  m(S_TN2, 'Ở tế bào nhân thực sau khi thực hiện phiên mã xong thì diễn biến tiếp theo là', ['đưa ra tế bào chất tại đó kết hợp với ribosome và trna để tổng hợp protein.', 'cắt bỏ các đoạn intron, nối các exon lại với nhau thành mRNA trưởng thành.', 'cắt bỏ các đoạn exon, nối các intron lại với nhau thành mRNA trưởng thành.', 'nối các rna thông tin của các gene khác nhau lại thành mRNA trưởng thành.'], 1, 'Ở sinh vật nhân thực, mRNA sơ khai được cắt bỏ intron và nối các exon lại với nhau tạo mRNA trưởng thành trước khi ra tế bào chất.');
  m(S_TN2, 'Hình bên mô tả quá trình khởi đầu phiên mã RNA, ở hình bên là mạch 1 là ...(1)...có chiều ...(2)...Cụm từ (1)/(2) lần lượt lần là', ['1- mạch bổ sung; 2- 3\' đến 5\'.', '1- mạch liên tục; 2- 3\' đến 5\'.', '1- mạch gốc; 2- 3\' đến 5\'.', '1- mạch gốc; 2- 5\' đến 3\'.'], 2, 'Mạch được dùng làm khuôn tổng hợp RNA là mạch gốc, có chiều 3\' -> 5\'.', '');
  m(S_TN2, 'Sau khi phiên mã xong thì mạch gốc của gene trên phân tử DNA', ['xoắn lại với mạch bổ sung của nó trên DNA.', 'liên kết với các protein đặc hiệu để tạo nên ribosome.', 'bị enzyme RNA polymerase phân huỷ.', 'từ nhân đi ra tế bào chất để tổng hợp protein.'], 0, 'Sau khi phiên mã qua khỏi, hai mạch đơn của DNA đóng xoắn lại với nhau khôi phục cấu trúc mạch kép.');
  m(S_TN2, 'Nếu trình tự các nucleotide trong một đoạn mạch gốc của gene cấu trúc là 3\'...TCAGCGCCA...5\'. Thì trình tự các ribonucleotide được tổng hợp từ đoạn gene trên sẽ là', ['3\'...AGUCGCGGU...5\'.', '5\'...AGUCGCGGU...3\'.', '3\'...UCAGCGCCU...5\'.', '5\'...UCAGCGCCU...3\'.'], 1, 'Mạch gốc 3\' TCAGCGCCA 5\' tổng hợp RNA theo chiều 5\' -> 3\' và theo NTBS (A-U, T-A, G-C, C-G) → 5\' AGUCGCGGU 3\'.');
  m(S_TN2, 'Quá trình nhân đôi DNA và phiên mã giống nhau ở chỗ', ['đều diễn ra theo nguyên tắc bán bảo tồn.', 'đều diễn ra theo nguyên tắc bổ sung.', 'đều có sự tham gia của enzyme DNA polymerase.', 'mạch mới đều được tổng hợp theo chiều 3\' – 5\'.'], 1, 'Cả nhân đôi DNA và phiên mã đều dựa trên nguyên tắc bổ sung khi lắp ghép các nucleotide tự do trên mạch khuôn.');
  m(S_TN2, 'Ở sinh vật nhân thực quá trình phiên mã tạo ra mRNA sơ khai', ['sau đó phải cắt bỏ các exon và nối các intron lại với nhau thì thành mRNA trưởng thành khi đó mRNA mới đi qua màng nhân ra tế bào chất làm khuôn mẫu tổng hợp protein.', 'khi đó mRNA mới đi qua màng nhân ra tế bào chất, sau đó phải cắt bỏ các exon và nối các intron lại với nhau thì thành mRNA trưởng thành và làm khuôn mẫu tổng hợp protein.', 'sau đó phải cắt bỏ các intron và nối các exon lại với nhau thì thành mRNA trưởng thành khi đó mRNA mới đi qua màng nhân ra tế bào chất làm khuôn mẫu tổng hợp protein.', 'khi đó mRNA mới đi qua màng nhân ra tế bào chất, sau đó phải cắt bỏ các intron và nối các exon lại với nhau thì thành mRNA trưởng thành và làm khuôn mẫu tổng hợp protein.'], 2, 'Ở sinh vật nhân thực, mRNA sơ khai được hoàn thiện (cắt intron, nối exon) trong nhân rồi mới đi qua lỗ màng nhân ra tế bào chất.');
  m(S_TN2, 'Ở vi khuẩn E.coli, một đoạn mạch bổ sung nằm trong vùng mã hóa của phân tử DNA với trình tự: 5\'ATCTTACCG 3\'. Giả sử đoạn mạch này tham gia vào quá trình phiên mã ra mRNA. Trong số 4 phân tử mRNA dưới đây, phân tử nào tạo ra từ mạch bổ sung trên ? (mRNA 1: UAGAAUGGC; mRNA 2: ATCUUACCG; mRNA 3: AUCUUACCG; mRNA 4: AACUUACCG)', ['mRNA 1.', 'mRNA 2.', 'mRNA 3.', 'mRNA 4.'], 2, 'Mạch bổ sung 5\' ATCTTACCG 3\' làm khuôn tổng hợp RNA theo chiều 5\' -> 3\' (tương ứng mạch gốc 3\' TAGAATGGC 5\') sẽ tạo mRNA có trình tự 5\' AUCUUACCG 3\' → mRNA 3.');
  m(S_TN2, 'Hình bên mô tả % nucleotide loại U trong các phân tử mRNA, cho biết các phân tử này được tạo ra từ đoạn mạch bổ sung ngắn từ vùng mã hóa của vi khuẩn E.coli như sau 5\'ATTGCCCTGA3\', giả sử không có đột biến xảy ra hãy cho biết phân tử mRNA nào được tạo ra từ đoạn mạch ngắn trên ?', ['mRNA 1.', 'mRNA 2.', 'mRNA 3.', 'mRNA 4.'], 1, 'Mạch khuôn 3\' TAACGGGACT 5\' cho mRNA 5\' AUGCCCUGA 3\' gồm 10 nu, có 3 nu loại U → %U = 3/10 = 30%, ứng với cột của phân tử mRNA 2.', '');
  m(S_TN2, 'Phát biểu nào sau đây là đúng khi nói về vai trò của enzyme RNA-polymerase tổng hợp RNA?', ['Enzyme RNA-polymerase chỉ tổng hợp mạch mới theo chiều 5\' → 3\'.', 'Enzyme RNA-polymerase chỉ tổng hợp mạch mới theo chiều 3\' → 5\'.', 'Enzyme RNA-polymerase có thể tổng hợp mạch mới theo cả 2 chiều từ 5\' → 3\' và từ 3\' → 5\'.', 'Enzyme RNA-polymerase chỉ có tác dụng làm cho 2 mạch đơn của gene tách ra'], 0, 'Enzyme RNA polymerase luôn tổng hợp mạch RNA mới theo chiều 5\' -> 3\'.');
  m(S_TN2, 'Hình vẽ mô tả % nucleotide loại U trong các phân tử mRNA, cho biết các phân tử này được tạo ra từ đoạn mạch gốc ngắn từ vùng mã hóa của vi khuẩn E.coli như sau 3\'ATTGCCCTGA 5\', giả sử không có đột biến xảy ra hãy cho biết phân tử mRNA nào được tạo ra từ đoạn mạch ngắn trên ?', ['mRNA 1.', 'mRNA 2.', 'mRNA 3.', 'mRNA 4.'], 1, 'Theo hướng dẫn giải trên đề: mạch khuôn cho tỉ lệ %U phù hợp với mRNA 2.', '');
  m(S_TN2, 'Điểm giống nhau giữa cơ chế tự nhân đôi DNA và cơ chế tổng hợp RNA là', ['2 mạch DNA tách dọc hoàn toàn từ đầu đến cuối.', 'nucleotide trên mạch khuôn liên kết nucleotide tự do theo nguyên tắc bổ sung.', 'sau khi được tổng hợp, phần lớn ở lại trong nhân.', 'enzyme tác động giống nhau.'], 1, 'Cả nhân đôi DNA và tổng hợp RNA đều lắp ghép nucleotide tự do theo nguyên tắc bổ sung với mạch khuôn.');
  m(S_TN2, 'Nguyên tắc bổ sung được thể hiện trong cơ chế phiên mã là:', ['G liên kết với C, C liên kết với G, A liên kết với T, G liên kết với C.', 'A liên kết với U, T liên kết với A, G liên kết với C, C liên kết với G.', 'A liên kết với U, G liên kết với T.', 'A liên kết với C, G liên kết với T.'], 1, 'Trong phiên mã, A trên mạch khuôn liên kết với U của môi trường, T với A, G với C và C với G.');
  m(S_TN2, 'RNA được tổng hợp từ mạch nào của gene?', ['Khi thì từ một mạch, khi thì từ 2 mạch.', 'Từ cả 2 mạch.', 'Từ mạch mang mã gốc.', 'Từ mạch có chiều 5\' - 3\'.'], 2, 'RNA chỉ được tổng hợp từ một mạch của gene gọi là mạch mã gốc (có chiều 3\' -> 5\').');
  m(S_TN2, 'mRNA trưởng thành là loại mRNA', ['được tạo ra trực tiếp từ mạch khuôn của phân tử DNA mẹ.', 'sau khi được tổng hợp thì nó cuộn xoắn để thực hiện chức năng sinh học.', 'được tạo ra sau khi cắt bỏ các đoạn intron khỏi mRNA sơ khai.', 'được tạo ra sau khi cắt bỏ các đoạn exon khỏi mRNA sơ khai.'], 2, 'mRNA trưởng thành hình thành sau khi cắt bỏ các đoạn intron không mã hóa và nối các đoạn exon lại với nhau.');
  m(S_TN2, 'Ở tế bào của sinh vật nhân sơ, mRNA sau phiên mã sẽ', ['trực tiếp làm khuôn tổng hợp protein.', 'cắt bỏ các đoạn intron, nối các đoạn exon lại với nhau.', 'cắt bỏ các đoạn exon, nối các đoạn intron lại với nhau.', 'ngay lập tức đi qua màng nhân vào tế bào chất.'], 3, 'Sinh vật nhân sơ không có nhân hoàn chỉnh và gene không có intron nên mRNA sau phiên mã trực tiếp làm khuôn dịch mã tổng hợp protein.');
  m(S_TN2, 'Quá trình ...(1)... là quá trình tổng hợp DNA dựa trên mạch khuôn là RNA. Quá trình này thường gặp ở một số loại virus có vật chất di truyền là ...(2)...\nCác từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là:', ['1 – phiên mã, 2 – RNA.', '1 – phiên mã, 2 – DNA.', '1 – phiên mã ngược, 2 – RNA.', '1 – phiên mã ngược, 2 – DNA.'], 2, 'Tổng hợp DNA từ mạch khuôn RNA gọi là phiên mã ngược, thường gặp ở một số virus có hệ gen là RNA.');
  m(S_TN2, 'Ghép nội dung ở cột bên phải với nội dung ở cột bên trái để trở thành một câu có nội dung đúng về vai trò của RNA – polymerazse trong các giai đoạn của quá trình phiên mã\n1. Giai đoạn khởi động | a. RNA – polymerazse di động trên mạch khuôn, di động theo chiều 3\' - 5\'.\n2. Giai đoạn kéo dài | b. RNA – polymerazse di chuyển gặp tín hiệu kết thúc thì ngừng lại và nhả mạch khuôn ra.\n3. Giai đoạn kết thúc | c. RNA – polymerazse làm tách hai mạch đơn ra, một mạch dùng làm khuôn để tổng hợp RNA.', ['1-c, 2-b, 3-a.', '1-b, 2-a, 3-c.', '1-c, 2-a, 3-b.', '1-b, 2-c, 3-a.'], 2, '1-c (khởi động: tách mạch, bắt đầu tổng hợp); 2-a (kéo dài: trượt trên mạch khuôn 3\' -> 5\'); 3-b (kết thúc: gặp tín hiệu kết thúc thì dừng và nhả mạch).', '');
  m(S_TN2, 'Khác nhau trong quá trình phiên mã ở sinh vật nhân sơ và sinh vật nhân thực là', ['ở tế bào nhân sơ mRNA sau khi được tổng hợp trực tiếp làm khuôn để tổng hợp protein, ở sinh vật nhân thực mRNA được loại bỏ các intron và nối các exon lại với nhau', 'ở sinh vật nhân thực mRNA sau khi được tổng hợp trực tiếp làm khuôn để tổng hợp protein, ở sinh vật nhân sơ mRNA được loại bỏ các intron và nối các exon lại với nhau', 'ở tế bào nhân sơ DNA sau khi được tổng hợp trực tiếp làm khuôn để tổng hợp protein, ở sinh vật nhân thực DNA được loại bỏ các intron và nối các exon lại với nhau', 'ở tế bào nhân thực sau khi DNA được tổng hợp trực tiếp làm khuôn để tổng hợp protein, ở sinh vật nhân sơ DNA được loại bỏ cá intron và nối các exon với nhau'], 0, 'Ở nhân sơ, mRNA dịch mã trực tiếp; ở nhân thực, mRNA sơ khai phải cắt bỏ intron và nối exon thành mRNA trưởng thành.');
  m(S_TN2, 'Cho thông tin ở bảng sau:\nCột A: 1. Khởi đầu; 2. Kéo dài; 3. Kết thúc\nCột B: a. DNA nhân đôi tạo 2 mạch mới.; b. Enzyme RNA polymerase liên kết với promoter trên mạch khuôn.; c. RNA polymerase gặp tín hiệu kết thúc phiên mã ở đầu 5\' của mạch khuôn.; d. Enzyme RNA polymerase sau khi liên kết với promoter sẽ tổng hợp mRNA theo chiều 5\' – 3\' dựa trên nguyên tắc bổ sung.\nKhi nối các thông tin ở cột A và cột B, cách nối nào dưới đây là hợp lí?', ['1 – a, 2 – b, 3 – c.', '1 – b, 2 – d, 3 – c.', '1 – c, 2 – d, 3 – a.', '1 – a, 2 – d, 3 – c.'], 1, '1 – b (khởi đầu: bám promoter); 2 – d (kéo dài: tổng hợp mRNA 5\' -> 3\' theo NTBS); 3 – c (kết thúc: gặp tín hiệu kết thúc).', '');
  m(S_TN2, 'Trình tự nucleotide trên một đoạn của phân tử mRNA là: 5\' AGUGUCCUAUA 3\'\nTrình tự nucleotide đoạn tương ứng trên mạch gốc của gene là', ['5\' AGUGUCCUAUA 3\'', '3\' UCACAGGAUAU 5\'', '5\' TGACAGGAUTA 3\'', '3\' TCACAGGATAT 5\''], 3, 'Mạch gốc bổ sung và ngược chiều với mRNA 5\' AGUGUCCUAUA 3\' (U ↔ A, A ↔ T, G ↔ C, C ↔ G) → 3\' TCACAGGATAT 5\'.');
  m(S_TN2, 'Ở tế bào nhân thực, quá trình phiên mã sau khi tạo tiền mRNA sẽ được gắn thêm đuôi poly – A ở đầu 3\', hiện tượng này có ý nghĩa gì ?', ['Ngăn chặn sự phân hủy phân tử mRNA', 'Giúp phân tử mRNA có cấu trúc ổn định hơn.', 'Dễ dàng cắt intron nối exon để tạo mRNA trưởng thành', 'Không có đáp án đúng.'], 0, 'Mũ guanine ở đầu 5\' và đuôi poly-A ở đầu 3\' giúp bảo vệ mRNA khỏi bị phân hủy bởi enzyme và hỗ trợ dịch mã.', '');
  m(S_TN2, 'Hình nào dưới đây mô tả đúng quá trình phiên mã ngược?', ['Hình 1.', 'Hình 2.', 'Hình 3.', 'Hình 4.'], 2, 'Phiên mã ngược tổng hợp mạch DNA bổ sung ngược chiều từ khuôn RNA (mRNA 5\' -> 3\' làm khuôn tổng hợp DNA bổ sung 3\' -> 5\', sau đó tạo DNA mạch kép) → Hình 3.', '');
  m(S_TN2, 'Hình bên dưới mô tả quá trình phiên mã và quá trình cắt bỏ các đoạn intron, nối các đoạn exon. Quan sát hình bên dưới và cho biết có bao nhiêu khẳng định sau đây là đúng?\nI. Đây là quá trình phiên mã ở tế bào nhân thực.\nII. Quá trình cắt bỏ intron và ghép nối các exon xảy ra trong nhân tế bào.\nIII. Quá trình phiên mã này ở tế bào nhân thực chỉ tạo ra một loại phân tử mRNA duy nhất.\nIV. Phân tử mRNA trưởng thành có chiều dài ngắn hơn chiều dài của mạch khuôn trên gene', ['1', '2', '3', '4'], 2, 'Có 3 phát biểu đúng (I, II, IV); III sai vì cắt nối chọn lọc exon có thể tạo nhiều loại mRNA khác nhau.', '');
  m(S_TN2, 'Một gene có 900 cặp nucleotide và có tỉ lệ các loại nucleotide bằng nhau. Số liên kết hydrogen của gene là', ['1798.', '2250.', '1125.', '3060.'], 1, '900 cặp nu → N = 1800 nu. Tỉ lệ 4 loại bằng nhau nên A = T = G = C = 450. Số liên kết H = 2A + 3G = 2×450 + 3×450 = 2250.');
  m(S_TN2, 'Một gene cấu trúc ở sinh vật nhân thực thực hiện quá trình phiên mã liên tiếp 5 lần sẽ tạo ra số phân tử mRNA sơ khai là', ['15.', '5.', '10.', '25.'], 1, 'Mỗi lần phiên mã tạo ra 1 phân tử mRNA sơ khai; phiên mã 5 lần tạo ra 5 phân tử mRNA sơ khai.');
  m(S_TN2, 'Tính thoái hóa của mã di truyền là hiện tượng', ['một mã bộ ba mã hóa cho nhiều amino acid .', 'các mã bộ ba nằm nối tiếp nhau trên gene mà không gối lên nhau.', 'nhiều mã bộ ba mã hóa cho một amino acid .', 'các mã bộ ba có thể bị đột biến gene để hình thành nên bộ ba mã mới.'], 2, 'Tính thoái hóa nghĩa là nhiều bộ ba khác nhau có thể cùng mã hóa cho một loại amino acid.');
  m(S_TN2, 'Mã di truyền mang tính đặc hiệu là', ['tất cả sinh vật đều dùng chung bộ mã di truyền.', 'mỗi bộ ba chỉ mã hóa cho một amino acid .', 'mỗi amino acid chỉ được mã hóa bởi một bộ ba.', 'một amino acid được mã hóa bởi nhiều bộ ba.'], 1, 'Tính đặc hiệu nghĩa là mỗi bộ ba chỉ quy định một loại amino acid nhất định (không mã hóa đồng thời nhiều loại).');
  m(S_TN2, 'Các mã bộ ba khác nhau bởi', ['thành phần và trật tự các nucleotide.', 'số lượng và trật tự các nucleotide.', 'thành phần và số lượng các nucleotide.', 'thành phần, số lượng và trật tự các nucleotide.'], 0, 'Mỗi bộ ba đều gồm 3 nucleotide (số lượng giống nhau), khác nhau ở thành phần (A, U, G, C) và trình tự sắp xếp các nucleotide.');
  m(S_TN2, 'Bộ ba GUU chỉ mã hóa cho amino acid Valine, đây là ví dụ chứng minh', ['Mã di truyền có tính phổ biến.', 'mã di truyền có tính đặc hiệu.', 'Mã di truyền có tính thoái hóa.', 'Mã di truyền là mã bộ ba.'], 1, 'Một bộ ba (GUU) chỉ mã hóa cho một amino acid duy nhất (Valine) thể hiện tính đặc hiệu của mã di truyền.');
  m(S_TN2, 'Cho thông tin ở bảng sau:\nCột A: 1. Tính thoái hóa; 2. Mã bộ ba; 3. Tính đặc hiệu; 4. Tính phổ biến\nCột B: a. Dùng chung cho mọi sinh vật trên trái đất, trừ một số có ngoại lệ.; b. Ba nucleotide liền kề quy định một amino acid, không chồng gối lên nhau.; c. Mỗi bộ ba chỉ mã hóa cho một amino acid.; d. Một bộ ba mã hóa cho nhiều amino acid.; e. Một amino acid có thể được mã hóa bởi nhiều bộ ba.\nKhi nối các thông tin ở cột A và cột B, cách nối nào dưới đây là hợp lí?', ['1-b, 2-c, 3-a, 4-e.', '1-a, 2-d, 3-c, 4-b.', '1-e, 2-b, 3-c, 4-a.', '1-e, 2-d, 3-c, 4-b.'], 2, '1-e (thoái hóa: nhiều bộ ba cùng mã hóa 1 aa); 2-b (mã bộ ba: 3 nu liền kề); 3-c (đặc hiệu: mỗi bộ ba chỉ mã hóa 1 aa); 4-a (phổ biến: dùng chung cho mọi sinh vật).', '');
  m(S_TN2, 'Hình bên mô tả giai đoạn nào trong quá trình dịch mã?', ['Mở đầu.', 'Kết thúc.', 'Kéo dài.', 'Hoạt hóa amino acid .'], 0, 'Tiểu phần bé ribosome gắn mRNA ở codon mở đầu AUG, phức hợp mở đầu Met-tRNA khớp codon và tiểu phần lớn ghép vào → giai đoạn Mở đầu.', '');
  m(S_TN2, 'Trình tự các giai đoạn nào sau đây đúng với quá trình sinh tổng hợp protein từ DNA?', ['Hoạt hóa amino acid , phiên mã, dịch mã, hình thành chuỗi polypeptide.', 'Hoạt hóa amino acid , dịch mã, hình thành chuỗi polypeptide.', 'Phiên mã, hoạt hóa amino acid , dịch mã, hình thành chuỗi polypeptide.', 'Dịch mã, hoạt hóa amino acid , hình thành chuỗi polypeptide.'], 2, 'DNA phiên mã tạo mRNA, đồng thời amino acid được hoạt hóa gắn tRNA, sau đó diễn ra dịch mã hình thành chuỗi polypeptide.');
  m(S_TN2, 'Polysome có vai trò', ['đảm bảo cho quá trình dịch mã diễn ra chính xác.', 'làm tăng năng suất tổng hợp Protein khác loại.', 'đảm bảo cho quá trình dịch mã diễn ra liên tục.', 'làm tăng năng suất tổng hợp Protein cùng loại.'], 3, 'Nhiều ribosome cùng trượt trên một phân tử mRNA giúp tổng hợp đồng thời nhiều chuỗi polypeptide cùng loại, làm tăng hiệu suất/năng suất dịch mã.');
  m(S_TN2, 'Trong tự nhiên, có bao nhiêu loại amino acid cấu trúc nên phân tử protein?', ['20.', '10.', '64.', '61.'], 0, 'Có 20 loại amino acid phổ biến tham gia cấu tạo nên protein trong sinh giới.');
  m(S_TN2, 'Loại phân tử nào sau đây được cấu trúc bởi các đơn phân là amino acid ?', ['Protein.', 'Lipid.', 'DNA.', 'RNA.'], 0, 'Protein là đại phân tử sinh học cấu tạo theo nguyên tắc đa phân với đơn phân là các amino acid.');
  m(S_TN2, 'Trong chuỗi polypeptide, các amino acid liên kết với nhau bằng loại liên kết', ['peptitde.', 'ion.', 'hydrogengen.', 'kị nước.'], 0, 'Các amino acid trong chuỗi polypeptide liên kết với nhau bằng liên kết peptide.');
  m(S_TN2, 'Ở sinh vật nhân sơ, amino acid mở đầu cho việc tổng hợp chuỗi polypeptide là', ['Formyl Methionine.', 'Methionine.', 'Valine.', 'Glutamic.'], 0, 'Ở sinh vật nhân sơ, amino acid mở đầu là Formyl methionine (fMet).');
  m(S_TN2, 'Ở sinh vật nhân thực, amino acid đầu tiên đưa đến Ribosome trong quá trình dịch mã là', ['Methionine.', 'Valine.', 'Alanin.', 'Formyl Methionine.'], 0, 'Ở sinh vật nhân thực, amino acid mở đầu (đầu tiên) là Methionine (Met).');
  m(S_TN2, 'Hình vẽ mô tả giai đoạn nào trong quá trình dịch mã?', ['Mở đầu.', 'Kết thúc.', 'Kéo dài.', 'Hoạt hóa amino acid'], 2, 'Hình mô tả hình thành liên kết peptide, ribosome dịch chuyển sang codon tiếp theo và tiếp tục nhận amino acid - tRNA → giai đoạn Kéo dài.', '');
  m(S_TN2, 'Quá trình dịch mã kết thúc khi', ['Ribosome dịch chuyển tới bộ ba AUG.', 'Ribosome rời khỏi mRNA và trở lại dạng tự do với 2 tiểu phần lớn và bé.', 'Ribosome tiếp xúc với 1 trong các mã bộ ba UAA, UAG, UGA.', 'Ribosome tiếp xúc với 1 trong các mã bộ ba UAG, UAC, UCG.'], 2, 'Dịch mã kết thúc khi ribosome gặp một trong ba codon kết thúc (UAA, UAG, UGA) trên mRNA.');
  m(S_TN2, 'Hình vẽ mô tả giai đoạn nào trong quá trình dịch mã?', ['Mở đầu.', 'Kết thúc.', 'Kéo dài.', 'Hoạt hóa amino acid .'], 1, 'Hình mô tả yếu tố giải phóng bám vào codon kết thúc (UAA, UAG hoặc UGA), giải phóng chuỗi polypeptide và tách ribosome → giai đoạn Kết thúc.', '');
  m(S_TN2, 'Trong quá trình dịch mã không có sự tham gia của', ['tRNA.', 'Ribosome.', 'mRNA.', 'DNA.'], 3, 'Dịch mã diễn ra trên khuôn mRNA với sự tham gia của tRNA, ribosome, amino acid, enzyme và ATP, không dùng trực tiếp DNA.');
  m(S_TN2, 'Trong quá trình dịch mã, amino acid đến sau sẽ được gắn vào chuỗi polypeptide đang được hình thành', ['khi tiểu phần lớn và bé của ribosome tách nhau.', 'trước khi mRNA mang amino acid trước tách khỏi ribosome dưới dạng tự do.', 'khi ribosome đi khỏi bộ ba mã khởi đầu.', 'khi ribosome di chuyển đến bộ 3 mã tiếp theo.'], 3, 'Khi ribosome dịch chuyển sang codon tiếp theo, amino acid mới được gắn vào chuỗi polypeptide đang kéo dài.');
  m(S_TN2, 'Nguyên tắc bổ sung trong quá trình dịch mã là nu', ['môi trường bổ sung với nu mạch gốc DNA.', 'của mRNA bổ sung với nu mạch gốc.', 'của bộ ba đối mã trên tRNA bổ sung với nu của bộ ba mã sao trên mRNA.', 'trên mRNA bổ sung với amino acid trên tRNA.'], 2, 'Trong dịch mã, anticodon trên tRNA khớp bổ sung với codon trên mRNA (A - U, G - C).');
  m(S_TN2, 'Chiều dài của gene cấu trúc mã hoá cho một loại protein hoàn chỉnh có 158 amino acid là bao nhiêu?', ['1625,2 A^0', '3624 A^0', '1632 A^0', '1628,6 A^0'], 2, 'Protein hoàn chỉnh có 158 aa → chuỗi polypeptide có 158 + 1 = 159 aa (tính cả aa mở đầu), cộng 1 bộ ba kết thúc = 160 bộ ba trên mRNA → L_gene = 160 × 3 × 3,4 = 1632 Å.');
  m(S_TN2, 'Sự hình thành chuỗi polypeptide diễn ra theo chiều trên mRNA là', ['chiều 3\'-5\'.', 'chiều 5\'-3\'.', 'ngược chiều với chiều di chuyển của ribosome.', 'chiều ngẫu nhiên.'], 1, 'Ribosome trượt trên mRNA theo chiều 5\' -> 3\' nên chuỗi polypeptide cũng được kéo dài theo chiều 5\' -> 3\'.');
  m(S_TN2, 'Dịch mã là quá trình', ['tổng hợp protein.', 'tổng hợp amino acid .', 'tổng hợp DNA.', 'tổng hợp RNA.'], 0, 'Dịch mã là quá trình tổng hợp chuỗi polypeptide (protein) dựa trên trình tự nucleotide của mRNA.');
  m(S_TN2, 'Amino acid Methyonine được mã hóa bằng bộ ba:', ['AUG.', 'AUC.', 'AUU.', 'GUA.'], 0, 'Codon mở đầu AUG mã hóa Methionine ở sinh vật nhân thực (và fMet ở sinh vật nhân sơ).');
  m(S_TN2, 'Điểm giống nhau trong cơ chế của quá trình phiên mã và dịch mã là đều', ['có sự tham gia của các loại enzyme RNA polymerase.', 'diễn ra ở tế bào chất của sinh vật nhân thực.', 'dựa trên nguyên tắc bổ sung.', 'có sự tham gia của mạch gốc DNA.'], 2, 'Cả phiên mã và dịch mã đều thực hiện theo nguyên tắc bổ sung (NTBS).');
  m(S_TN2, 'Hình bên mô tả hiệu suất tổng hợp protein của 4 phân tử mRNA được tổng hợp từ một phân tử DNA, hãy cho biết phân tử nào có nhiều ribosome tham gia vào quá trình dịch mã nhất?', ['mRNA1.', 'mRNA2.', 'mRNA3.', 'mRNA4.'], 2, 'mRNA3 có cột hiệu suất tổng hợp protein cao nhất nên có nhiều ribosome trượt qua nhất.', '');
  m(S_TN2, 'Mối quan hệ giữa gene và tính trạng được biểu hiện qua sơ đồ:', ['Gene (DNA) → mRNA → tRNA → Protein → Tính trạng.', 'Gene (DNA) → mRNA → tRNA → Polypeptide → Tính trạng.', 'Gene (DNA) → mRNA → Polypeptide → Protein → Tính trạng.', 'Gene (DNA) → tRNA → Polypeptide → Protein → Tính trạng.'], 2, 'Sơ đồ truyền đạt thông tin biểu hiện tính trạng: Gene (DNA) → mRNA → Polypeptide → Protein → Tính trạng.');
  m(S_TN2, 'Khi dịch mã bộ ba đối mã tiếp cận với các bộ ba mã sao theo chiều', ['luôn theo chiều 5\' → 3\'.', 'luân phiên theo vị trí A và p của ribosome.', 'luôn theo chiều 3\' → 5\'.', 'di chuyển ngẫu nhiên.'], 0, 'Quá trình đọc codon trên mRNA diễn ra theo chiều 5\' -> 3\'.');
  m(S_TN2, 'Hình vẽ mô tả hiện tượng polysome, hiện tượng này có ý nghĩa tăng hiệu suất tổng hợp', ['mRNA khác loại.', 'mRNA cùng loại.', 'protein khác loại.', 'protein cùng loại.'], 3, 'Polysome gồm nhiều ribosome cùng dịch mã trên 1 mRNA, giúp tăng hiệu suất tổng hợp các chuỗi polypeptide / protein cùng loại.', '');
  m(S_TN2, 'Một gene dài 3060A^0, khi gene này tham gia tổng hợp một phân tử protein thì môi trường tế bào đã cung cấp bao nhiêu amino acid ?', ['299 amino acid .', '298 amino acid .', '598 amino acid .', '599 amino acid .'], 1, 'Số nu của gene = (3060 : 3,4) × 2 = 1800 nu → mRNA có 900 nu = 300 bộ ba. Trừ 1 bộ ba kết thúc còn 299 aa, nếu protein hoàn chỉnh cắt bỏ aa mở đầu thì môi trường cung cấp 298 aa (theo đáp án gạch chân trên đề: 298).');
  m(S_TN2, 'Hình vẽ mô tả cơ chế truyền thông tin di truyền ở cấp độ phân tử, hình nào thể hiện cơ chế di truyền chỉ xảy ra ở virus có lõi RNA?', ['Hình b.', 'Hình a.', 'Hình a và hình b.', 'Không có hình nào.'], 0, 'Hình b có quá trình phiên mã ngược (từ RNA tổng hợp DNA), đặc trưng ở một số virus có vật chất di truyền là RNA.', '');
  m(S_TN2, 'Biết các bộ ba trên mRNA mã hoá các amino acid tương ứng như sau: 5\'CGA3\' mã hoá amino acid Arginine; 5\'UCG3\' và 5\'AGC3\' cùng mã hoá amino acid Serine; 5\'GCU3\' mã hoá amino acid Alanin. Biết trình tự các nucleotide ở một đoạn trên mạch gốc của vùng mã hoá ở một gene cấu trúc của sinh vật nhân sơ là 3\'GCTTCGCGATCG5\'. Đoạn gene này mã hoá cho 4 amino acid , theo lí thuyết, trình tự các amino acid tương ứng với quá trình dịch mã là', ['Arginine – Serine – Alanin – Serine.', 'Serine – Arginine – Alanin – Arginine.', 'Serine – Alanin – Serine – Arginine.', 'Arginine – Serine – Arginine – Serine.'], 3, 'Mạch gốc 3\' GCTT CGC GAT CG 5\' cho mRNA 5\' CGAA GCGC UAGC 3\'. Đọc từng bộ ba 5\'->3\': CGA (Arginine) – AGC (Serine) – CGA (Arginine) – UCG (Serine).', '');
  m(S_TN2, 'Hình vẽ mô tả cơ chế truyền thông tin di truyền ở cấp độ phân tử, hình nào thể hiện cơ chế di truyền chỉ xảy ra ở sinh vật nhân thực?', ['Hình b.', 'Hình a.', 'Hình a và hình b.', 'Không có hình nào.'], 1, 'Theo đáp án gạch chân trên đề cương: Hình a.', '');
  m(S_TN2, 'Cho các sự kiện diễn ra trong quá trình dịch mã ở tế bào nhân thực như sau:\n(1) Bộ ba đối mã của phức hợp Met – tRNA (UAC) gắn bổ sung với codon mở đầu (AUG) trên mRNA.\n(2) Tiểu đơn vị lớn của ribosome kết hợp với tiểu đơn vị bé tạo thành ribosome hoàn chỉnh.\n(3) Tiểu đơn vị bé của ribosome gắn với mRNA ở vị trí nhận biết đặc hiệu.\n(4) Codon thứ hai trên mRNA gắn bổ sung với anticodon của phức hệ amino acid 1 – tRNA (amino acid 1: amino acid đứng liền sau amino acid mở đầu).\n(5) Ribosome dịch đi một codon trên mRNA theo chiều 5\' → 3\'.\n(6) Hình thành liên kết peptitde giữa amino acid mở đầu và amino acid 1.\nThứ tự đúng của các sự kiện diễn ra trong giai đoạn mở đầu và giai đoạn kéo dài chuỗi polypeptide.là:', ['(3) → (1) → (2) → (4) → (6) → (5).', '(5) → (2) → (1) → (4) → (6) → (3).', '(1) → (3) → (2) → (4) → (6) → (5).', '(2) → (1) → (3) → (4) → (6) → (5).'], 0, 'Thứ tự đúng: tiểu đơn vị bé gắn mRNA (3) → Met-tRNA khớp AUG (1) → tiểu đơn vị lớn ghép vào (2) → amino acid 1 - tRNA vào khớp codon 2 (4) → tạo liên kết peptide (6) → ribosome trượt 1 codon (5).');

  // --- PHẦN II: CÂU HỎI ĐÚNG / SAI ---
  t(S_DS2, 'Polisome là một cấu trúc thường được phát hiện thấy trong tế bào khi nhiều ribosome cùng tiến hành sinh tổng hợp các chuỗi polypeptitde trên cùng một phân tử mRNA. Mô hình sau đây mô tả một cấu trúc polisome trong tế bào.', [
    ['a. Các cấu trúc: X: mRNA, Y: ribosome.', 1],
    ['b. Z: chuỗi pôlipeptit, T: tRNA-aa.', 1],
    ['c. Ý nghĩa sinh học của hiện tượng giúp tăng năng suất quá trình dịch mã.', 1],
    ['d. Chiều di chuyển của các cấu trúc Y từ phải sang trái.', 0]
  ], 'a Đúng; b Đúng; c Đúng; d Sai (chuỗi polypeptide dài dần từ trái sang phải nên chiều dịch chuyển của ribosome là từ trái sang phải).', '');

  t(S_DS2, 'Khi nói về chức năng của mRNA thì phát biểu nào đúng, phát biểu nào sai?', [
    ['a. Kết hợp với protein tạo nên ribosome.', 0],
    ['b. Mang thông tin mã hóa một phân tử tRNA.', 0],
    ['c. Làm khuôn cho quá trình dịch mã ở ribosome.', 1],
    ['d. Như “một người phiên dịch” tham gia dịch mã.', 0]
  ], 'a Sai (kết hợp protein tạo ribosome là rRNA); b Sai (mã hóa tRNA là gene/DNA); c Đúng; d Sai ("người phiên dịch" khớp codon - anticodon là tRNA).');

  t(S_DS2, 'Hình vẽ dưới đây mô tả quá trình tổng hợp 1 chuỗi polipeptitde trong tế bào của một loài sinh vật.', [
    ['a. Cấu trúc A là tiểu phần bé ribosome, cấu trúc B là tRNA, liên kết C là liên kết peptide.', 1],
    ['b. Kết thúc quá trình dịch mã trong chuỗi polipeptid có 10 acid amine.', 0],
    ['c. Cấu trúc B đóng vai trò là người phiên dịch.', 1],
    ['d. Codon CCG và GGG đều mã hóa cho amino acid proline.', 0]
  ], 'a Đúng; b Sai (theo hướng dẫn giải trên đề: có 8 amino acid); c Đúng theo đáp án bảng; d Sai (theo hướng dẫn giải trên đề: GGG là anticodon, không phải codon mã hóa proline).', '');

  // --- PHẦN III: CÂU HỎI TRẢ LỜI NGẮN ---
  n(S_TLN2, 'Cho: tRNA, ribosome, mRNA, DNA,amino acids , ATP. Trong quá trình dịch mã có sự tham gia của mấy thành phần?', 5, 'Gồm 5 thành phần: tRNA, ribosome, mRNA, amino acid, ATP.');
  n(S_TLN2, 'Chiều dài của gene cấu trúc mã hoá cho một loại protein hoàn chỉnh có 158 amino acid là bao nhiêu A^0?', 1632, 'Số bộ ba mã hóa gồm 158 aa + aa mở đầu + bộ ba kết thúc = 160 bộ ba → L = 160 × 3 × 3,4 = 1632 Å.');
  n(S_TLN2, 'Trong các cơ chế di truyền trên, dịch mã thể hiện ở cơ chế số bao nhiêu ?', 4, 'Cơ chế 4 là dịch mã tổng hợp chuỗi polypeptide từ mRNA.', '');
  n(S_TLN2, 'Một gene dài 3060A^0, khi gene này tham gia tổng hợp một phân tử protein thì môi trường tế bào đã cung cấp bao nhiêu amino acid ?', 299, 'Gene dài 3060 Å có 1800 nu → mRNA có 300 bộ ba, trừ 1 bộ ba kết thúc còn 299 amino acid.');
  n(S_TLN2, 'Trong tự nhiên, có bao nhiêu loại amino acid cấu trúc nên phân tử protein?', 20, 'Có 20 loại amino acid cấu trúc nên phân tử protein.');
  n(S_TLN2, 'Ở một phân tử mRNA, tính từ mã mở đầu đến mã kết thúc có chiều dài 306 nm. Phân tử mRNA này tiến hành dịch mã có 8 ribosome trượt qua 1 lần. Số lượng amino acid (aa) mà môi trường cung cấp cho quá trình dịch mã là bao nhiêu?', 2392, 'Theo hướng dẫn giải trên đề: mỗi chuỗi polypeptide cần 299 aa, 8 ribosome trượt qua 1 lần thì môi trường cung cấp 8 × 299 = 2392 aa.');
  n(S_TLN2, 'Cho: gene, mRNA, tRNA, enzyme, ribosome và amino acid . Có bao nhiêu thành phần tham gia trực tiếp vào quá trình tổng hợp chuỗi polypeptide?', 5, 'Gồm 5 thành phần: mRNA, tRNA, enzyme, ribosome và amino acid.');
  n(S_TLN2, 'Ở hình bên mô tả quá trình dịch mã, khi quá trình dịch mã kết thúc chuỗi polipeptide hoàn chỉnh có bao nhiêu amino acid ?', 7, 'Theo đáp án trên đề: 7 amino acid (chuỗi hoàn chỉnh loại bỏ aa mở đầu).', '');
  n(S_TLN2, 'Gene A bị đột biến thành gene a, gene a mã hoá cho một phân tử protein hoàn chỉnh có 298 aa. Quá trình dịch mã của 1 mRNA do gene a phiên mã đã đòi hỏi môi trường cung cấp 1495 aa, nếu mỗi ribosome chỉ tham gia dịch mã 1 lần thì đã có bao nhiêu ribosome tham gia dịch mã?', 5, 'Mỗi lần dịch mã tổng hợp protein hoàn chỉnh 298 aa cần 298 + 1 = 299 aa (tính cả aa mở đầu bị cắt sau đó) → số ribosome = 1495 : 299 = 5.');
  n(S_TLN2, 'Hình vẽ có tất cả bao nhiêu ribosome tham gia quá trình dịch mã (chỉ tính ribomsome có cấu trúc hoàn thiện) ?', 4, 'Theo đáp án trên đề cương: 4 ribosome hoàn thiện.', '');
  n(S_TLN2, 'Giả sử không có đột biến xảy ra, khi quá trình dịch mã kết thúc thì tạo ra bao nhiêu chuỗi polypeptide có cấu trúc giống nhau (chỉ tính ribosome có cấu trúc hoàn thiện)?', 6, 'Theo đáp án trên đề cương: 6 chuỗi polypeptide.', '');
  
  // =========================================================================
  // TẦNG 1: CHƯƠNG 2 · Di Truyền Nhiễm Sắc Thể (BÀI 7 – 14)
  // =========================================================================
  curG = G2;

  // --- BÀI 8: QUY LUẬT PHÂN LI ---
  curU = 'Bài 8 · Quy luật phân li';

  m(S_TN, 'Nhà khoa học nào được công nhận là “cha đẻ của di truyền học hiện đại”?', ['G. J. Mendel', 'J. Monod', 'F. Jacob', 'Correns'], 0, 'Mendel là cha đẻ của di truyền học hiện đại.');
  m(S_TN, 'Cơ thể có kiểu gene Aa giảm phân cho bao nhiêu loại giao tử?', ['2', '1', '3', '4'], 0, 'Kiểu gene Aa cho 2 loại giao tử là A và a.');
  m(S_TN, 'Cho biết A quy định thân cao trội hoàn toàn so với a quy định thân thấp. Có mấy kiểu gene quy định kiểu hình thuần chủng 1 cặp gene?', ['3', '2', '1', '4'], 1, 'Có 2 kiểu gene là AA và aa.');
  m(S_TN, 'Trong quá trình nghiên cứu để phát hiện ra các quy luật di truyền, Mendel đã sử dụng đối tượng nào sau đây để nghiên cứu di truyền?', ['Ruồi giấm', 'Đậu Hà Lan', 'Cây hoa phấn', 'Cỏ thi'], 1, 'Mendel nghiên cứu trên đậu Hà Lan.');
  m(S_TN, 'Mendel đã tìm ra con đường nghiên cứu riêng khác với các nhà khoa học khác đó là', ['tiến hành các phân tích định lượng, có sử dụng cỡ mẫu lớn để nghiên cứu riêng rẽ từng tính trạng qua các thế hệ lai trên đối tượng.', 'tiến hành các phân tích định tính, có sử dụng cỡ mẫu lớn để nghiên cứu riêng rẽ từng tính trạng qua các thế hệ lai trên đối tượng.', 'tiến hành các phân tích định lượng, có sử dụng cỡ mẫu nhỏ để nghiên cứu riêng rẽ từng tính trạng qua các thế hệ lai trên đối tượng.', 'tiến hành lai phân tích, có sử dụng cỡ mẫu nhỏ để nghiên cứu riêng rẽ từng tính trạng qua các thế hệ lai trên đối tượng.'], 0, 'Mendel phân tích định lượng, dùng cỡ mẫu lớn và nghiên cứu riêng rẽ từng tính trạng.');
  m(S_TN, 'Cơ sở tế bào học của quy luật phân li là sự', ['phân li của cặp nhiễm sắc thể tương đồng trong giảm phân', 'phân li và tổ hợp của cặp nhân tố di truyền trong giảm phân và thụ tinh', 'phân li và tổ hợp của cặp nhiễm sắc thể tương đồng trong giảm phân và thụ tinh', 'tổ hợp của cặp nhiễm sắc thể tương đồng trong thụ tinh'], 2, 'Cơ sở tế bào học của quy luật phân li Mendel chính là sự phân li và tổ hợp tự do của cặp nhiễm sắc thể tương đồng trong giảm phân và thụ tinh.');
  m(S_TN, '(Có hình: tế bào có các cặp NST tương đồng Aa, Bb, Dd; A thân cao/a thân thấp; B hoa tím/b hoa trắng; D hạt trơn/d hạt nhăn.)\nHình vẽ mô tả các tính trạng tương phản và sự sắp xếp NST ở giảm phân. Allele quy định tính trạng thân cao và allele nào sẽ không bao giờ xuất hiện trong cùng 1 giao tử, giả thuyết trong suốt quá trình giảm phân bình thường và không xảy ra đột biến?', ['Hoa tím', 'Thân thấp', 'Hạt trơn', 'Hạt nhăn'], 1, 'A và a nằm trên hai NST của cùng một cặp tương đồng nên phân li về các giao tử khác nhau: allele a (thân thấp) không bao giờ cùng giao tử với A.');
  m(S_TN, 'Theo quan niệm về giao tử của Mendel, mỗi tính trạng của cơ thể con chứa', ['một nhân tố di truyền của bố và một nhân tố di truyền của mẹ.', 'cặp nhân tố di truyền của bố và mẹ, có sự pha trộn.', 'một nhân tố di truyền của bố hoặc mẹ.', 'cặp nhân tố di truyền hoặc của bố hoặc của mẹ.'], 0, 'Mỗi tính trạng của cơ thể con chứa một nhân tố di truyền của bố và một nhân tố di truyền của mẹ; các allele này tồn tại riêng rẽ, không phụ thuộc vào nhau.');
  m(S_TN, 'Để chứng minh các nhân tố di truyền không hoà trộn vào nhau, Mendel đã thực hiện phép lai', ['phân tích.', 'khác dòng.', 'xa.', 'thuận nghịch.'], 0, 'Đáp án theo đề cương: lai phân tích.');
  m(S_TN, 'Mendel đã sử dụng biện pháp nào sau đây để xử lí kết quả thí nghiệm?', ['Sử dụng toán xác suất để phân tích kết quả.', 'Tạo dòng thuần chủng', 'Lai các dòng thuần chủng với nhau.', 'Tiến hành thí nghiệm chứng minh.'], 0, 'Mendel dùng toán xác suất (thống kê) để xử lí kết quả thí nghiệm.');
  m(S_TN, 'Allele là', ['những trạng thái khác nhau của cùng một gen.', 'trạng thái biểu hiện của gen.', 'các gene khác biệt trong trình tự các nucleotide.', 'các gene được phát sinh do đột biến.'], 0, 'Allele là những trạng thái khác nhau của cùng một gen. Ví dụ: allele A, allele a, allele a1...');
  m(S_TN, 'Đặc điểm nào dưới đây của đậu Hà Lan là không đúng?', ['Có nhiều cặp tính trạng tương phản.', 'Thời gian sinh trưởng khá dài.', 'Có thể tiến hành giao phấn giữa các cá thể khác nhau.', 'Tự thụ phấn chặt chẽ.'], 1, 'Đậu Hà Lan có vòng đời chỉ khoảng 70-90 ngày, không thể coi là dài cho một đối tượng nghiên cứu. Hoa lưỡng tính, tự thụ phấn chặt chẽ nhưng vẫn có thể giao phấn giữa các cá thể khác nhau.');
  m(S_TN, 'Theo quan niệm của Mendel, mỗi tính trạng của cơ thể do', ['gene trội hay gene lặn qui định.', 'một nhân tố di truyền qui định.', 'một cặp nhân tố di truyền qui định.', 'hai cặp nhân tố di truyền qui định'], 2, 'Theo Mendel, mỗi tính trạng do một cặp nhân tố di truyền qui định (một nhân tố từ bố, một nhân tố từ mẹ). A sai vì Mendel chưa có khái niệm gene.');
  m(S_TN, 'Mendel đã sử dụng biện pháp nào sau đây để kiểm tra kiểu gene của cơ thể có kiểu hình trội?', ['Lai phân tích', 'lai cải tiến giống', 'Lai thuận nghịch', 'Lai xa'], 0, 'Lai phân tích (lai kiểm nghiệm) được Mendel dùng để kiểm tra kiểu gene của cơ thể có kiểu hình trội.');
  m(S_TN, 'Cho các bước trong bố trí thí nghiệm lai một tính trạng trên đối tượng đậu Hà Lan (Pisum sativum) của ông Mendel, trình tự đúng là:\n(1) tiến hành các thí nghiệm để chứng minh cho giả thuyết.\n(2) chọn các dòng thuần chủng về từng tính trạng bằng cách cho các cây đậu tự thụ phấn qua nhiều thế hệ.\n(3) cho hai dòng đậu thuần chủng khác nhau về một hoặc nhiều tính trạng tương phản thụ phấn chéo để tạo ra thế hệ lai F1.\n(4) cho các cây F1 tự thụ phấn để tạo ra thế hệ lai F2.\n(5) sử dụng thống kê toán học để phân tích số liệu thu thập được từ một số lượng lớn đời con F2, từ đó đưa giả thuyết về kết quả thu thập được.', ['(2)-(4)-(3)-(5)-(1)', '(3)-(4)-(2)-(5)-(1)', '(2)-(3)-(4)-(5)-(1)', '(3)-(4)-(5)-(1)-(2)'], 2, 'Chọn dòng thuần (2) → lai tạo F1 (3) → F1 tự thụ tạo F2 (4) → thống kê, đưa giả thuyết (5) → thí nghiệm chứng minh (1).');
  m(S_TN, 'Theo Mendel các tính trạng được xác định bởi các…(1)…và có hiện tượng…(2)… khi F1 hình thành giao tử.', ['nhân tố di truyền; giao tử thuần khiết.', 'nhân tố di truyền; phân li của cặp allele.', 'gen; giao tử thuần khiết.', 'gen; phân li ngẫu nhiên.'], 0, 'Theo Mendel các tính trạng được xác định bởi các nhân tố di truyền và có hiện tượng giao tử thuần khiết khi F1 hình thành giao tử. B, C, D sai vì thời Mendel chưa có khái niệm gen, allele mà dùng thuật ngữ nhân tố di truyền.');
  m(S_TN, '(Có hình: Cây 1 thân cao × Cây 2 thân thấp → F1 toàn thân cao.)\nỞ cây đậu Hà Lan, xét gene quy định chiều cao cây có 2 allele nằm trên NST thường, allele A quy định thân cao trội hoàn toàn so với allele a quy định thân thấp, hãy cho biết kiểu gen cây 1 và cây 2 lần lượt là', ['AA và Aa.', 'AA và aa', 'Aa và Aa', 'Aa và aa'], 1, 'F1 đồng loạt thân cao từ P thân cao × thân thấp nên P thuần chủng: AA × aa.');
  m(S_TN, 'Mỗi allele trong cặp gene phân li đồng đều về các giao tử khi', ['số lượng cá thể con lai phải lớn', 'bố mẹ phải thuần chủng.', 'allele trội là phải trội hoàn toàn.', 'các NST trong cặp tương đồng phân li'], 3, 'Gene nằm trên NST, NST tồn tại theo cặp tương đồng nên gene tồn tại theo cặp allele. Trong giảm phân, mỗi NST của cặp tương đồng đi về một giao tử nên các allele trong mỗi cặp cũng phân li với nhau.');

  t(S_DS, 'Khi nói về các thuật ngữ di truyền học, các nhận định sau nhận định nào đúng hay sai?', [['Tính trạng là những đặc điểm về hình thái, cấu tạo, sinh lí của một cơ thể.', 1], ['Allele là các trạng thái khác nhau của một gene.', 1], ['Tính trạng lặn là tính trạng chỉ biểu hiện ở trạng thái đồng hợp', 1], ['Đồng hợp là tình trạng hai allele của một gene là giống nhau.', 1]], 'Cả 4 nhận định đều đúng.');
  t(S_DS, '(Có hình) Ở cây đậu Hà Lan, gene quy định màu hoa có 2 allele nằm trên NST thường, allele A quy định hoa tím trội hoàn toàn so với allele a quy định hoa trắng.\nHình mô tả thí nghiệm của Mendel: P: cây (2) hoa tím × cây (1) hoa trắng → F1: cây (3) hoa tím → F2: (7), (6), (5) hoa tím, (4) hoa trắng → F3: (7) cho (10) toàn tím; (6) và (5) cho nhóm (9) gồm 3 tím : 1 trắng; (4) cho (8) toàn trắng.\nCác nhận định sau đúng hay sai?', [['Cây (3) là cây có kiểu gen Aa.', 1], ['Cây (5), (6), (7) là các cây có kiểu gen giống nhau.', 0], ['Ở F3 các cây (8) và (10) là các cây các kiểu gen đồng hợp', 1], ['Các cây trong nhóm (9) có tỉ lệ kiểu gen khác tỉ lệ kiểu gen các cây ở F2', 0]], '(3) = Aa. Cây (7) = AA còn (5), (6) = Aa nên b sai. (8) = aa, (10) = AA đồng hợp. Nhóm (9) là đời con của cây Aa tự thụ, tỉ lệ kiểu gen 1AA : 2Aa : 1aa giống F2 nên d sai.');
  t(S_DS, 'Xét các nhận định sau, nhận định nào đúng hay sai?', [['Mendel là cha đẻ của di truyền học hiện đại.', 1], ['Đối tượng nghiên cứu di truyền của Mendel là cây đậu hà lan.', 1], ['Mendel là người đưa ra khái niệm di truyền NST.', 0], ['Thành công của Mendel do ông đã nghiên cứu riêng rẽ từng tính trạng.', 1]], 'c sai: Mendel đưa ra khái niệm nhân tố di truyền (chưa có khái niệm NST).');
  t(S_DS, 'Khi nói về thí nghiệm lai một cặp tính trạng, các nhận định sau nhận định nào đúng hay sai?', [['Mendel tiến hành lai giữa các giống đậu Hà Lan có tính trạng tương phản nhau.', 1], ['Kết quả lai của Mendel chỉ ra rằng các tính trạng luôn hòa lẫn với nhau.', 0], ['Thế hệ F1 của thí nghiệm lai luôn biểu hiện tính trạng lặn.', 0], ['Mendel sử dụng phương pháp tự thụ phấn để tạo ra dòng thuần trong thí nghiệm của mình.', 1]], 'b sai: các tính trạng không pha trộn. c sai: F1 luôn biểu hiện tính trạng trội.');
  t(S_DS, 'Ở cây đậu Hà Lan, xét gene quy định màu hoa có 2 allele nằm trên NST thường, allele A quy định hoa tím trội hoàn toàn so với allele a quy định hoa trắng. Cây hoa tím thuần chủng giao phấn với cây hoa trắng được F1, các cây F1 tự thụ phấn được F2. Cho rằng khi sống trong một môi trường thì mỗi kiểu gene chỉ quy định một kiểu hình. Theo lí thuyết, sự biểu hiện của tính trạng màu hoa ở thế hệ F2 sẽ là', [['Trên mỗi cây chỉ có một loại hoa, trong đó cây hoa tím chiếm 75%.', 1], ['Trên mỗi cây có cả hoa tím và hoa trắng, trong đó hoa tím chiếm tỉ lệ 75%.', 0], ['Có cây ra 2 loại hoa, có cây chỉ ra một loại hoa, trong đó hoa tím chiếm 75%.', 0], ['Có cây ra 2 loại hoa, có cây chỉ ra một loại hoa, trong đó cây có hoa tím chiếm 75%.', 0]], 'P: AA × aa → F1: 100% Aa. F1 × F1 → F2: 1AA : 2Aa : 1aa. Do mỗi kiểu gene chỉ quy định 1 kiểu hình nên mỗi cây chỉ có 1 loại hoa; kiểu hình tím chiếm 75% số cây.');

  n(S_TLN, '(Có hình) Hình mô tả sự sắp xếp các nhân tố di truyền của cây đậu Hà Lan khi tiến hành giảm phân: các cặp A A | a a, B B | b b, D D | d d. Có tất cả bao nhiêu allele có mặt ở hình?', 12, 'Có 12 allele: A, A, a, a, B, B, b, b, D, D, d, d.');
  n(S_TLN, '(Có hình: Hình 1 - 4, mỗi hình là sơ đồ giảm phân II tạo 4 giao tử từ tế bào mang A, A, a, a.)\nHình số mấy mô tả đúng cơ sở tế bào học của quy luật phân li?', 4, 'Đáp án theo đề cương: Hình 4. Xem hình trong đề cương để đối chiếu.');
  n(S_TLN, '(Có hình) Có tất cả bao nhiêu tính trạng tương phản của cây đậu Hà Lan được mô tả ở hình bên? Hình gồm: ① hạt trơn/hạt nhăn, ② hạt vàng/hạt xanh, ③ hoa tím/hoa tím, ④ vỏ trơn/vỏ nhăn, ⑤ vỏ vàng/vỏ xanh, ⑥ hoa mọc ở nách/hoa mọc ở đỉnh, ⑦ cao/thấp.', 6, 'Có 7 cặp được vẽ nhưng cặp ③ cả hai đều là hoa tím nên không tương phản → trừ hoa tím, còn 6 cặp.');

  // --- BÀI 8: PHÂN LI ĐỘC LẬP ---
  curU = 'Bài 8 · Phân li độc lập';

  m(S_TN, 'Khi phân tích kết quả thí nghiệm, Mendel nhận thấy kiểu hình ở F1 là đồng nhất (100%), tỉ lệ kiểu hình ở F2 xấp xỉ là?', ['3:1', '9:3:3:1', '1:1', '1'], 1, 'Lai hai cặp tính trạng: F2 phân li kiểu hình 9:3:3:1.');
  m(S_TN, 'Câu nào sau đây nói về cơ sở tế bào học của quy luật phân li độc lập?', ['Các gene cùng nằm trên một cặp NST tương đồng và phân li cùng nhau.', 'Các gene nằm trên các cặp NST tương đồng khác nhau và phân li độc lập với nhau.', 'Một gene nằm trên một cặp NST tương đồng và phân li với nhau.', 'Các gene trên các NST cùng nhân đôi và giảm phân trong quá trình tạo giao tử.'], 1, 'Các gene nằm trên các cặp NST tương đồng khác nhau phân li độc lập trong giảm phân.');
  m(S_TN, 'Trong thí nghiệm lai 2 cặp tính trạng của Mendel, khi ông cho lai thế hệ Ptc: vàng, trơn × xanh, nhăn, F1 thu được 100% vàng, trơn. Cho F1 tự thụ phấn, thu được F2. Phân tích tỉ lệ phân li của từng tính trạng riêng rẽ, Mendel đều thu được tỉ lệ xấp xỉ', ['1:2:1', '3:1', '100%', '1:1:1:1'], 1, 'Từng tính trạng riêng rẽ đều phân li 3:1.');
  m(S_TN, 'Cho P: vàng, trơn × xanh, nhăn, thu được F1 gồm 4 loại kiểu hình: xanh, trơn; xanh, nhăn; vàng, trơn; vàng, nhăn. Kiểu hình nào có thể được xem là biến dị tổ hợp?', ['Vàng, nhăn và xanh, trơn', 'Xanh, nhăn và vàng, trơn', 'Xanh, trơn và vàng, trơn', 'Vàng, nhăn và xanh, nhăn'], 0, 'Biến dị tổ hợp là kiểu hình khác bố mẹ: vàng, nhăn và xanh, trơn.');
  m(S_TN, 'Trong thí nghiệm lai 2 cặp tính trạng của Mendel, khi ông cho thế hệ Ptc: vàng, trơn × xanh, nhăn, ông thu được F1 có tỉ lệ kiểu hình', ['100% vàng, trơn.', '100% xanh, nhăn.', '100% vàng, nhăn.', '100% xanh, trơn.'], 0, 'F1 đồng tính, mang tính trạng trội: vàng, trơn.');
  m(S_TN, 'Theo Mendel bản chất của các quy luật di truyền là sự vận động của các cặp … trong quá trình giảm phân và thụ tinh.', ['nhân tố di truyền', 'gene', 'alelle', 'nhiễm sắc thể'], 0, 'Theo Mendel là các cặp nhân tố di truyền (chưa có khái niệm gene, allele).');
  m(S_TN, 'Tỉ lệ phân li ở thế hệ F2 là sự kết hợp ngẫu nhiên với xác suất', ['như nhau giữa các loại giao tử trong quá trình thụ tinh.', 'khác nhau giữa các loại giao tử trong quá trình giảm phân.', 'như nhau giữa các loại giao tử trong quá trình nguyên phân.', 'khác nhau giữa các loại giao tử trong quá trình nguyên phân.'], 0, 'Các loại giao tử kết hợp ngẫu nhiên với xác suất như nhau trong thụ tinh.');
  m(S_TN, 'Kiểu gen nào sau đây là kiểu gen đồng hợp về 1 cặp gen?', ['AABB', 'aaBB', 'AaBB', 'AaBb'], 2, 'Kiểu gen đồng hợp về 1 cặp gen là AaBB (đồng hợp BB, dị hợp Aa).');
  m(S_TN, 'Cơ thể có kiểu gene thuần chủng cả 3 cặp gen là', ['AABbDd', 'aaBBdd', 'AaBbDd', 'AaBBDd'], 1, 'Thuần chủng cả 3 cặp: aaBBdd.');
  m(S_TN, 'Một loài thực vật, xét 2 cặp gene phân li độc lập, A thân cao trội hoàn toàn so với a thân thấp; B hoa tím trội hoàn toàn so với b hoa trắng. Xét các phép lai 2 cây thuộc loài này giao phấn với nhau, đời con của mỗi phép lai đều thu được 2 loại kiểu hình. Phép lai nào sau đây không đúng điều kiện trên?', ['AaBb × aaBB.', 'AaBb × Aabb.', 'AABb × aabb.', 'AaBB × AaBB.'], 1, 'AaBb × Aabb cho 2×2 = 4 loại kiểu hình; các phép lai còn lại cho 2 loại.');
  m(S_TN, 'Ở một loài thực vật, A thân cao trội hoàn toàn so với a thân thấp; B hoa tím, b hoa trắng, các gene phân li độc lập. Cho giao phấn 2 cây chưa biết kiểu gen, F1 thu được tỉ lệ 1 cao, tím : 1 cao, trắng : 1 thấp, tím : 1 thấp, trắng. Kiểu gen của P có thể là', ['AaBb × aabb.', 'AaBb × aaBb.', 'AaBb × Aabb.', 'AaBb × AaBb.'], 0, '1:1:1:1 = (1:1)(1:1) → AaBb × aabb.');
  m(S_TN, 'Điều kiện để hai gene có thể phân li độc lập với nhau trong quá trình giảm phân là hai gene', ['nằm trên các cặp NST tương đồng khác nhau.', 'cùng nằm trên một cặp NST tương đồng khác nhau.', 'nằm trên các cặp NST kép tương đồng khác nhau.', 'cùng nằm trên một cặp NST kép tương đồng khác nhau.'], 0, 'Hai gene phải nằm trên các cặp NST tương đồng khác nhau.');
  m(S_TN, 'Các quy luật di truyền của Mendel đặt nền móng cho di truyền học hiện đại là vì', ['giúp dự đoán được kiểu hình ở đời con khi biết kiểu gene của bố mẹ và quy luật di truyền.', 'phương pháp và kết quả nghiên cứu là cơ sở khoa học trong nghiên cứu di truyền hiện đại.', 'giúp dự đoán được tỉ lệ kiểu hình ở đời con khi biết kiểu gen của bố mẹ và quy luật di truyền.', 'phương pháp tự thụ phấn liên tục qua nhiều thế hệ thu được dòng thuần sử dụng trong thí nghiệm giúp phát hiện ra các quy luật di truyền hiện đại.'], 1, 'Phương pháp và kết quả nghiên cứu của Mendel là cơ sở khoa học cho nghiên cứu di truyền hiện đại.');
  m(S_TN, 'Cho biết mỗi gen quy định một tính trạng, allele trội là trội hoàn toàn. Biết rằng không có đột biến xảy ra. Theo lí thuyết, phép lai nào sau đây cho đời con chỉ có 1 loại kiểu hình?', ['AABb × aaBB.', 'Aabb × aaBB.', 'AaBb × aaBB.', 'aabb × AaBB.'], 0, 'AABb × aaBB → đời con A-B- (1 kiểu hình); các phép lai khác cho 2 kiểu hình.');
  m(S_TN, 'Câu nào sau đây nói về cơ sở tế bào học của quy luật phân li độc lập?', ['Các gene cùng nằm trên một cặp NST tương đồng và phân li cùng nhau.', 'Các gene nằm trên các cặp NST tương đồng khác nhau và phân li độc lập với nhau.', 'Một gene nằm trên một cặp NST tương đồng và phân li với nhau.', 'Các gene trên các NST cùng nhân đôi và giảm phân trong quá trình tạo giao tử.'], 1, 'Các gene nằm trên các cặp NST tương đồng khác nhau phân li độc lập.');
  m(S_TN, 'Có bao nhiêu nhận định sau đúng về quan niệm của Mendel về di truyền phân li độc lập?\nI. Mỗi tính trạng do một cặp nhân tố di truyền quy định.\nII. Các cặp nhân tố di truyền tồn tại trong tế bào một cách độc lập, không hòa trộn lẫn nhau.\nIII. Mỗi cặp allele của 1 gene quy định một cặp tính trạng riêng biệt.\nIV. Các cặp nhân tố di truyền quy định các cặp tính trạng phân li độc lập với nhau trong quá trình hình thành giao tử.', ['1', '2', '3', '4'], 2, 'Đáp án: 3 nhận định đúng. Nhận định dùng khái niệm gene/allele (III) là của di truyền học hiện đại, Mendel dùng thuật ngữ nhân tố di truyền.');

  t(S_DS, 'Ở một loài thực vật, xét 2 tính trạng do 2 gene phân li độc lập quy định, mỗi gene có 2 allele trội lặn hoàn toàn. Cho lai cây thân cao, hoa trắng với cây thân thấp, hoa đỏ thu được F1 có 100% thân cao, hoa đỏ. Cho cây F1 lai phân tích thu được Fa. Theo lý thuyết, phát biểu nào sau đây đúng hay sai?', [['Cây F1 có kiểu gene dị hợp về cả hai cặp gene.', 1], ['Ở Fa, tỉ lệ cây thân thấp, hoa đỏ là 1/4.', 1], ['Cho các cây F1 tự thụ phấn thu được 3/16 cây thân cao, hoa trắng.', 1], ['Tất cả các cây thân cao, hoa đỏ F1 đều không thuần chủng.', 1]], 'F1 100% cao, đỏ → F1 dị hợp 2 cặp gene (AaBb). Cả 4 phát biểu đều đúng.');
  t(S_DS, 'Ở đậu Hà Lan, allele A thân cao trội hoàn toàn so với a thân thấp; allele B hoa đỏ trội hoàn toàn so với b hoa trắng. Hai cặp gene phân li độc lập. Biết không xảy ra đột biến. Theo lí thuyết, phát biểu nào sau đây đúng hay sai?', [['Ở loài này có tối đa 4 loại kiểu gene quy định kiểu hình thân cao, hoa đỏ.', 1], ['Cho một cây thân cao, hoa trắng tự thụ phấn, có thể thu được đời con có 75% thân cao, hoa trắng.', 1], ['Cho một cây thân cao, hoa đỏ tự thụ phấn, nếu thu được đời con có 4 loại kiểu hình thì số cây thân cao, hoa trắng ở đời con chiếm 18,75%.', 1], ['Cho cây thân cao, hoa đỏ lai phân tích, có thể thu được đời con có 2 loại kiểu hình.', 1]], 'b: Aabb × Aabb → 75% A-bb. c: AaBb × AaBb → 3/16 = 18,75%. d: AaBB × aabb → 2 loại kiểu hình. Cả 4 đúng.');
  t(S_DS, 'Khi nói về ý nghĩa của các quy luật di truyền của Mendel, phát biểu nào sau đây đúng hay sai?', [['Phương pháp nghiên cứu của Mendel là phương pháp thực nghiệm kết hợp với phân tích thống kê kết quả thu được.', 1], ['Các quy luật di truyền của Mendel đặt nền móng cho di truyền học hiện đại.', 1], ['Sự truyền đạt "nhân tố di truyền" của Mendel chính là sự phân li và tổ hợp các gene cùng với sự phân li và tổ hợp nhiễm sắc thể trong giảm phân, thụ tinh.', 1], ['Các quy luật di truyền phân li, phân li độc lập của Mendel là cơ sở cho phép giải thích hiện tượng di truyền của nhiều biến dị tổ hợp ở sinh vật và sự đa dạng di truyền.', 1]], 'Cả 4 phát biểu đều đúng.');

  n(S_TLN, 'Trong số các cơ thể có kiểu gene dưới đây có bao nhiêu trường hợp giảm phân cho tỉ lệ giao tử đúng theo lý thuyết? (giảm phân bình thường)\n1. AABB: 100% AB\n2. AABb: 50% Ab : 50% AB\n3. AaBB: 100% aB\n4. AaBb: 25% AB : 25% Ab : 25% aB : 25% ab\n5. AAbb: 100% Ab\n6. Aabb: 100% ab\n7. aaBB: 100% aB\n8. aaBb: 100% aB\n9. aabb: 100% ab', 6, 'Đúng: AABB, AABb, AaBb, AAbb, aaBB, aabb (6). Sai: AaBB, Aabb, aaBb vì dị hợp cho 2 loại giao tử.');
  n(S_TLN, 'Ở cây đậu Hà Lan, allele R quy định hạt vàng trội hoàn toàn so với allele r quy định hạt xanh; allele Y quy định vỏ trơn trội hoàn toàn so với allele y quy định vỏ nhăn. Hai cặp gene này phân li độc lập. Trong số tổ hợp kiểu gene tạo ra, có bao nhiêu kiểu gene tạo ra 2 loại giao tử?', 4, 'Dị hợp đúng 1 cặp: RrYY, rrYy, Rryy, RRYy (4 kiểu gene).');
  n(S_TLN, '(Có hình bảng Punnett) Thí nghiệm kiểm chứng của Mendel (lai hai tính trạng màu sắc hạt và hình dạng hạt ở đậu Hà Lan): P: AABB × aabb → F1 AaBb tự thụ → F2. Ở F2 có tất cả bao nhiêu kiểu hình?', 4, 'F2 có 4 kiểu hình: tỉ lệ 9:3:3:1.');
  n(S_TLN, 'Ở đậu Hà Lan, allele A thân cao trội hoàn toàn so với a thân thấp, allele B hoa tím trội hoàn toàn so với b hoa trắng. Tiến hành lai giữa cây thân cao hoa tím dị hợp 2 cặp gene, đời con thu được bao nhiêu loại kiểu gene?', 9, 'AaBb × AaBb → 3 × 3 = 9 loại kiểu gene.');
  n(S_TLN, 'Ở đậu Hà Lan, allele A thân cao trội hoàn toàn so với a thân thấp, allele B hoa tím trội hoàn toàn so với b hoa trắng. Tiến hành phép lai (P) giữa cây thân cao hoa tím dị hợp 2 cặp gene thu được đời con F1. Nếu đem cây thân cao, hoa tím ở F1 đem lai phân tích có thể xác định được kiểu gene của bao nhiêu cây thân cao, hoa tím?', 4, 'Cây thân cao, hoa tím ở F1 có 4 kiểu gene: AABB, AABb, AaBB, AaBb.');
  n(S_TLN, '(Có hình: Sơ đồ 1 - 4 mô tả kì giữa I và giảm phân II) Trong số các sơ đồ, sơ đồ nào mô tả đúng cơ sở tế bào học của hiện tượng quy luật phân li độc lập?', 4, 'Đáp án theo đề cương: Sơ đồ 4 (các cách sắp xếp NST ở kì giữa I xảy ra với xác suất xấp xỉ 50% - 50%). Xem hình đề cương.');
  n(S_TLN, '(Có hình: 5 cơ thể) Ở đậu Hà Lan, R quy định hạt vàng trội hoàn toàn so với r hạt xanh, Y hạt trơn trội hoàn toàn so với y hạt nhăn. Cơ thể số mấy giảm phân sẽ cho nhiều loại giao tử nhất?', 1, 'Cơ thể 1 dị hợp cả 2 cặp (RrYy) nên cho 4 loại giao tử, nhiều nhất.');

  // --- BÀI 9: ĐỒNG TRỘI, TRỘI KHÔNG HOÀN TOÀN, NHÓM MÁU ---
  curU = 'Bài 9 · Đồng trội, trội không hoàn toàn, nhóm máu';

  m(S_TN, 'Nhóm máu AB có chứa kháng nguyên …(1)… và có kiểu gene …(2)… Từ/cụm từ còn thiếu là', ['1 – A,B; 2 – IAIB, IAIA, IBIB.', '1 – A,B,O; 2 – IAIB, IAIA, IBIB.', '1 – A,B; 2 – IAIB.', '1 – A,B,O; 2 – IAIB.'], 2, 'Nhóm máu AB có kháng nguyên A và B, kiểu gene IAIB.');
  m(S_TN, 'Ở người, nhóm máu do 1 gene có 3 allele IA, IB, IO quy định; nhóm máu A có kiểu gene IAIA, IAIO; nhóm máu B có kiểu gene IBIB, IBIO; nhóm máu O có kiểu gene IOIO; nhóm máu AB có kiểu gene IAIB. Một cặp vợ chồng đều có nhóm máu AB. Xác suất để đứa con đầu lòng của họ là con gái mang nhóm máu là A hoặc B chiếm tỉ lệ', ['6,25%.', '12,5%.', '50%.', '25%.'], 3, 'AB × AB → 1/4 A : 1/2 AB : 1/4 B, nên A hoặc B = 1/2; con gái = 1/2 → 1/2 × 1/2 = 25%.');
  m(S_TN, 'Ở một loài cây, tính trạng màu quả do một gen có 2 allele đồng trội nằm trên NST thường quy định. Cho hai cây có màu quả khác nhau lai với nhau, phép lai nào thu được tỷ lệ kiểu hình theo tỷ lệ 1:1?', ['AA × aa.', 'AA × Aa.', 'Aa × Aa.', 'aa × aa.'], 1, 'Đồng trội: Aa có màu khác AA và aa. AA × Aa → 1AA : 1Aa → tỉ lệ kiểu hình 1:1.');
  m(S_TN, 'Ở cây hoa mõm chó, màu hoa do một gene có 2 allele trên NST thường quy định. A1 hoa đỏ trội không hoàn toàn so với A2 hoa trắng, kiểu gene trung gian mang màu hoa hồng. P: cây hoa đỏ × cây hoa trắng → F1: 100% hoa hồng. F1 × F1 → F2. Tỷ lệ kiểu hình ở F2 là', ['1:1.', '1:2:1.', '3:1.', '1:1:1:1.'], 1, 'A1A1 × A2A2 → A1A2. A1A2 × A1A2 → 1A1A1 : 2A1A2 : 1A2A2; trội không hoàn toàn nên tỉ lệ kiểu hình 1:2:1.');
  m(S_TN, 'Ở cây hoa mõm chó, màu hoa do một gene có 2 allele trên NST thường quy định. A1 hoa đỏ trội không hoàn toàn so với A2 hoa trắng, kiểu gene trung gian mang màu hoa hồng. P: cây hoa đỏ × cây hoa trắng → F1: 100% hoa hồng. F1 × F1 → F2. Tỷ lệ kiểu hình ở F2 là', ['1:1.', '3:1.', '1:2:1.', '1:1:1:1.'], 2, 'F2: 1A1A1 : 2A1A2 : 1A2A2 nên tỉ lệ kiểu hình 1:2:1.');
  m(S_TN, '(Có hình: cây hoa đỏ × cây hoa trắng → F1 cây hoa hồng) Ở cây hoa rồng (Pachystachys lutea), màu sắc hoa tuân theo quy luật trội không hoàn toàn. Phép lai giữa 2 cây hoa rồng thuần chủng thu được F1 có tỉ lệ', ['100% hoa hồng', '25% hoa đỏ : 25% hoa hồng.', '75% hoa đỏ : 25% hoa hồng.', '75% hoa hồng : 25% hoa trắng.'], 0, 'Đỏ AA × trắng aa → 100% Aa (hoa hồng).');
  m(S_TN, '(Có hình) Ở cây hoa rồng, màu sắc hoa tuân theo quy luật trội không hoàn toàn. Phép lai giữa 2 cây hoa rồng thuần chủng thu được F1 có tỉ lệ 100% cây hoa hồng, kiểu gene của cây hoa đỏ và cây hoa trắng ở P là', ['AA và aa.', 'Aa và aa.', 'Aa và AA.', 'aa và AA.'], 0, 'F1 100% hoa hồng (Aa) nên P: hoa đỏ AA × hoa trắng aa.');
  m(S_TN, 'Ở cây hoa rồng, màu sắc hoa tuân theo quy luật trội không hoàn toàn. Phép lai giữa 2 cây hoa rồng thuần chủng thu được F1 có tỉ lệ 100% cây hoa hồng, tiếp tục lấy cây hoa hồng ở F1 tự thụ thu được F2 có tỉ lệ', ['25% cây hoa đỏ : 75% cây hoa hồng.', '25% cây hoa đỏ : 50% cây hoa hồng : 25% cây hoa trắng.', '25% cây hoa trắng : 75% cây hoa hồng.', '100% hoa hồng.'], 1, 'Aa × Aa → 1AA : 2Aa : 1aa → 25% đỏ : 50% hồng : 25% trắng.');

  n(S_TLN, 'Bố mang nhóm máu A kết hôn với mẹ mang nhóm máu O. Xác suất sinh ra con mang nhóm máu O với tỉ lệ là bao nhiêu phần trăm?', 50, 'Đáp án đề cương: 50% (bố IAIO × mẹ IOIO → 1/2 IOIO). Lưu ý: thầy cô nên kiểm tra lại lời giải đi kèm trong đề cương.');
  n(S_TLN, 'Bố mang nhóm máu A kết hôn với mẹ mang nhóm máu B. Xác suất sinh ra con mang nhóm máu O với tỉ lệ là bao nhiêu phần trăm?', 25, 'Để sinh con máu O thì bố IAIO × mẹ IBIO → IOIO chiếm 1/4 = 25%.');
  n(S_TLN, '(Có hình) Ở cây hoa rồng, màu sắc hoa tuân theo quy luật trội không hoàn toàn. Ở phép lai (P) lấy cây hoa đỏ lai với cây hoa hồng thu được F1. Tỉ lệ cây hoa hồng ở F1 là bao nhiêu %?', 50, 'AA × Aa → 1AA : 1Aa → 50% hoa hồng.');

  // --- BÀI 9: TƯƠNG TÁC GENE ---
  curU = 'Bài 9 · Tương tác gene';

  m(S_TN, 'Sản phẩm của các gene là những …(1)… xúc tác cho các phản ứng khác nhau trong một con đường chuyển hóa tạo ra sản phẩm quy định …(2)… Từ/cụm từ còn trống là', ['1 – enzyme; 2 – kiểu hình.', '1 – polypeptide; 2 – kiểu hình.', '1 – protein; 2 – tính trạng.', '1 – enzyme; 2 – tính trạng.'], 3, 'Sản phẩm của các gene là những enzyme xúc tác cho các phản ứng, tạo sản phẩm quy định tính trạng.');
  m(S_TN, 'Màu sắc hạt ngô (Zea mays) do hai cặp gene không allele thuộc hai cặp NST khác nhau quy định. Cây có đủ hai gene trội (A-B-) có hạt màu tím, cây không đủ hai gene trội (A-bb; aaB-; aabb) có hạt màu trắng. Cây có hạt màu tím có bao nhiêu kiểu gene quy định?', ['1.', '2.', '3.', '4.'], 3, 'A-B- gồm 4 kiểu gene: AABB, AABb, AaBB, AaBb.');
  m(S_TN, 'Sản phẩm của các gene không allele tương tác …(1)… với nhau bằng cách tham gia vào một con đường chuyển hóa, từ đó tham gia hình thành nên tính trạng. Sản phẩm của các gene không allele cũng có thể tương tác …(2)… với nhau cùng quy định sự thành thành một tính trạng. Từ/cụm từ còn trống là', ['1 – gián tiếp; 2 – trực tiếp.', '1 – trực tiếp; 2 – gián tiếp.', '1 – một phần; 2 – toàn bộ.', '1 – cục bộ; 2 – diện rộng.'], 0, 'Tương tác gián tiếp qua con đường chuyển hóa; tương tác trực tiếp giữa các sản phẩm.');
  m(S_TN, 'Sự tương tác giữa các allele thực chất là sự tương tác giữa các sản phẩm', ['protein của chúng theo những cách khác nhau.', 'RNA của chúng theo những cách khác nhau.', 'lipid của chúng theo những cách khác nhau.', 'carbohydrate của chúng theo những cách khác nhau.'], 0, 'Sản phẩm của gene là protein.');
  m(S_TN, 'Tương tác gene là (CTST) các gene khác nhau', ['cùng nằm trên một NST hoặc trên các NST khác nhau tương tác với nhau cùng quy định một tính trạng.', 'cùng nằm trên một NST tương tác với nhau cùng quy định một tính trạng.', 'nằm trên các NST khác nhau tương tác với nhau cùng quy định một tính trạng.', 'cùng nằm trên một NST hoặc trên các NST khác nhau tương tác với nhau cùng quy định các tính trạng.'], 0, 'Các gene khác nhau (trên cùng hoặc khác NST) tương tác cùng quy định một tính trạng.');
  m(S_TN, 'Khi nghiên cứu sự di truyền màu sắc vỏ ốc Physa heterostroha cho thấy, allele A và allele B thuộc hai gene A và B quy định enzyme xúc tác cho phản ứng chuyển hoá các chất tiền thân không màu (trắng đen) tạo ra sản phẩm làm cho vỏ ốc có màu nâu. Nếu một trong hai gene bị đột biến lặn mất chức năng hoặc cả hai gene đều bị đột biến mất chức năng thì ốc có vỏ màu trắng. Ốc vỏ nâu có kiểu gene', ['A-B-.', 'A-bb.', 'aaB-.', 'aabb.'], 0, 'Cần cả 2 enzyme (A và B) mới tạo màu nâu: A-B-.');
  m(S_TN, 'Tương tác cộng gộp là mỗi sản phẩm của allele', ['lặn đóng góp một phần như nhau để tạo ra sản phẩm cuối cùng quy định tính trạng.', 'trội đóng góp một phần như nhau để tạo ra sản phẩm cuối cùng quy định tính trạng.', 'trội đóng góp một phần khác nhau để tạo ra sản phẩm cuối cùng quy định tính trạng.', 'lặn đóng góp một phần khác nhau để tạo ra sản phẩm cuối cùng quy định tính trạng.'], 1, 'Tương tác cộng gộp: mỗi allele trội đóng góp một phần như nhau vào tính trạng.');
  m(S_TN, 'Nhà khoa học người Thụy Điển Nilsson – Ehle phát hiện trong nghiên cứu sự di truyền màu sắc hạt lúa mì: cây có kiểu gene A1A1A2A2 có màu đỏ đậm, các cây có ít allele trội hơn thì sắc tố đỏ nhạt hơn và chuyển sang màu hồng, càng ít allele trội thì màu hồng càng nhạt; cây không có allele trội a1a1a2a2 có màu trắng. Sự di truyền màu sắc hạt lúa mì tuân theo quy luật di truyền', ['phân li.', 'phân li độc lập.', 'tương tác kiểu bổ sung.', 'tương tác cộng gộp.'], 3, 'Màu đậm nhạt tùy số allele trội → tương tác cộng gộp.');
  m(S_TN, 'Ở một loài thực vật, khi trong kiểu gene có cả gene A và gene B thì hoa có màu đỏ. Nếu trong kiểu gene chỉ có A hoặc chỉ có B thì hoa có màu vàng. Nếu không có gene A và B thì hoa có màu trắng. Hai cặp gene Aa và Bb nằm trên 2 cặp NST khác nhau. Kiểu gene của cây hoa trắng là', ['AABB.', 'AAbb.', 'aaBB.', 'aabb.'], 3, 'Hoa trắng khi không có allele trội A và B: aabb.');
  m(S_TN, 'Hemoglobin là kết quả của sự …(1)… giữa gene HbA nằm trên nhiễm sắc thể số 16 và gene HbB nằm trên nhiễm sắc thể số 11 quy định. Các chuỗi alpha và beta do các gene trên …(1)… với nhau để tạo thành cấu trúc bậc 4 ổn định của hemoglobin và ảnh hưởng đến ái lực cũng như khả năng …(2)… oxy. Từ/cụm từ còn trống là', ['1 – trao đổi; 2 – vận chuyển.', '1 – tương tác; 2 – trao đổi.', '1 – tương tác; 2 – vận chuyển.', '1 – bổ trợ; 2 – vận chuyển.'], 2, 'Hemoglobin là kết quả của sự tương tác giữa các gene, ảnh hưởng đến khả năng vận chuyển oxy.');
  m(S_TN, 'Ở người, xét ba cặp gene trên ba cặp NST tương đồng quy định tính trạng màu da. Tính trạng màu da tuân theo quy luật tương tác cộng gộp, người có càng nhiều allele trội sẽ tổng hợp được càng nhiều sắc tố melanin. Trong những người có kiểu gene sau, người nào có màu da sẫm nhất?', ['AaBBDd.', 'AaBbDd.', 'Aabbdd.', 'AABBDd.'], 3, 'AABBDd có 5 allele trội (nhiều nhất) nên da sẫm nhất.');
  m(S_TN, 'Trong cơ thể, các gene tương tác với nhau. Bản chất sự tương tác gene là tương tác giữa các …(1)… của gene để hình thành tính trạng xác định. Từ/cụm từ còn trống là', ['nguyên liệu.', 'phân tử.', 'sản phẩm.', 'thành phần.'], 2, 'Bản chất của tương tác gene là tương tác giữa các sản phẩm của gene.');
  m(S_TN, '(Có hình sơ đồ: allele A → enzyme A: chất I → chất II; allele B → enzyme B: chất II → chất III; aa hoặc bb không tạo enzyme; chất I, II: ốc vỏ trắng; chất III: ốc vỏ nâu.) Khi nghiên cứu sự di truyền màu sắc vỏ ốc (Physa heterostroha), xét 2 cặp gene phân li độc lập, kiểu gene quy định ốc vỏ nâu là', ['A-B-.', 'A-bb.', 'aaB-.', 'aabb.'], 0, 'Cần cả enzyme A và B để tạo chất III (màu nâu): A-B-.');

  // --- BÀI 10: DI TRUYỀN GIỚI TÍNH VÀ DI TRUYỀN LIÊN KẾT GIỚI TÍNH ---
  curU = 'Bài 10 · Di truyền giới tính và liên kết giới tính';

  m(S_TN, 'Đối tượng nghiên cứu của Morgan giúp ông phát hiện ra quy luật di truyền liên kết giới tính là', ['đậu Hà lan.', 'ong.', 'ruồi giấm.', 'chuột bạch.'], 2, 'Morgan nghiên cứu trên ruồi giấm (Drosophila melanogaster).');
  m(S_TN, 'Tình trạng của ruồi giấm giúp Morgan phát hiện ra quy luật di truyền liên kết giới tính là', ['màu thân.', 'chiều dài cánh.', 'màu mắt.', 'chiều dài râu.'], 2, 'Thí nghiệm lai thuận nghịch về tính trạng màu mắt ở ruồi giấm giúp Morgan phát hiện di truyền liên kết với giới tính.');
  m(S_TN, 'Khi Morgan cho ruồi đực F1 lai với ruồi cái thân đen, cánh cụt, đời con thu được tỉ lệ kiểu hình nào?', ['100% thân xám, cánh dài.', '75% thân xám, cánh dài: 25% thân đen, cánh ngắn.', '100% thân đen, cánh ngắn.', '50% thân xám, cánh dài: 50% thân đen, cánh cụt.'], 3, 'Ruồi đực F1 liên kết gen hoàn toàn (BV/bv) lai phân tích với cái lặn (bv/bv) cho tỉ lệ 1 : 1 (50% thân xám, cánh dài : 50% thân đen, cánh cụt).');
  m(S_TN, 'Nhiễm sắc thể giới tính là một loại nhiễm sắc thể chứa gene quy định .........(1)......... và một số .........(2)......... của một sinh vật. Từ/Cụm từ còn trống là', ['(1) – khả năng sống; (2) – tính trạng đặc biệt.', '(1) – giới tính; (2) – tính trạng hiếm có.', '(1) – hình thức giao phối; (2) – tính trạng thường.', '(1) – giới tính; (2) – tính trạng thường.'], 3, 'NST giới tính chứa gene quy định giới tính và một số tính trạng thường liên quan đến giới tính.');
  m(S_TN, 'Ở muỗi gây bệnh sốt xuất huyết (Aedes aegypti) có cặp NST giới tính tương đồng về hình dạng, kích thước, chỉ khác nhau về một gene. Hay ở một số loài có nhiều cặp NST giới tính như chim cánh cụt. Tất cả các ví dụ này chứng minh tuỳ theo từng loài, cặp NST có những ......... khác nhau. Từ/Cụm từ còn trống là', ['đặc điểm.', 'khả năng.', 'chức năng.', 'vai trò.'], 0, 'Tùy từng loài mà cặp NST giới tính có những đặc điểm khác nhau về hình thái, kích thước, số lượng cặp hoặc thành phần gene.');
  m(S_TN, 'Ở người, cặp XY quy định giới tính nam chỉ có hai vùng .........(1)......... nằm ở hai đầu NST và đoạn .........(2)......... mang các gene khác nhau. Từ/Cụm từ còn trống là', ['(1) – chung; (2) – riêng.', '(1) – mang nghĩa; (2) – không mang nghĩa.', '(1) – tương đồng; (2) – không tương đồng.', '(1) – đồng nghĩa; (2) – trái nghĩa.'], 2, 'Cặp XY ở người có hai vùng tương đồng ở hai đầu NST và vùng không tương đồng mang các gene đặc trưng/khác nhau.');
  m(S_TN, 'Cặp NST giới tính XX – XY tồn tại đối với những loài vật là', ['con người, tinh tinh, dười ươi, ruồi giấm, thỏ.', 'sư tử, hổ, gà, khi, thằn lằn.', 'chuột, ruồi giấm, rắn, châu chấu, chó sói.', 'chim bồ câu, đại bàng, cáo, báo hoa, ong.'], 0, 'Thú (người, tinh tinh, đười ươi, thỏ...) và ruồi giấm có cơ chế xác định giới tính XX – XY.');
  m(S_TN, 'Ở chim, một số loài cá và một số loài côn trùng có di truyền giới tính theo kiểu ZZ – ZW. Giả sử ở gà có bộ nhiễm sắc thể 2n = 78 thì ta có thể ký hiệu gà trống theo cách ZW.', ['76A + ZW.', '76A + ZZ.', '38A + ZZ.', '38A + ZW.'], 1, 'Gà có 2n = 78 gồm 76 NST thường (76A) và 1 cặp NST giới tính. Gà trống là ZZ nên kí hiệu 76A + ZZ.');
  m(S_TN, 'Ở châu chấu, dế và một số loài côn trùng có di truyền giới tính theo kiểu XX – XO. Trong đó châu chấu cái có kiểu XX, còn châu chấu đực có kiểu XO. Vậy châu chấu đực có bao nhiêu NST?', ['11.', '12.', '24.', '23.'], 3, 'Châu chấu đực có kiểu XO (O không tính là 1 NST), tổng cộng có 23 NST.');
  m(S_TN, 'Đối với một số loài như rùa và cá sấu, ......... của môi trường trong quá trình phát triển phôi là yếu tố chính quyết định giới tính. Biết rằng trứng rùa ủ ở nhiệt độ dưới 28°C sẽ nở thành con đực, trên 32°C thì nở thành con cái. Từ/Cụm từ còn trống là', ['nhiệt độ.', 'độ ẩm.', 'điều kiện.', 'lượng mưa.'], 0, 'Ở một số loài rùa, cá sấu, nhiệt độ ấp trứng là yếu tố môi trường quyết định giới tính.');
  m(S_TN, 'Tình trạng màu lông mèo do một gen liên kết với NST giới tính X. Alen D quy định lông đen, d quy định lông vàng. Hai alen này không át nhau nên mèo mang cả hai alen là mèo tam thể. Kết quả phân li kiểu hình đời F1 sẽ như thế nào khi lai giữa mèo cái vàng với mèo đực đen?', ['1 cái đen: 1 cái vàng: 1 đực đen: 1 đực vàng.', '1 cái tam thể: 1 đực đen.', '1 cái tam thể: 1 đực đen: 1 đực vàng.', '1 cái tam thể: 1 đực vàng.'], 3, 'Cái vàng (XdXd) × đực đen (XDY) → F1: 1/2 XDXd (cái tam thể) : 1/2 XdY (đực vàng).');
  m(S_TN, 'Trên cặp nhiễm sắc thể XY, vùng tương đồng là những vùng chứa các .........(1)......... và vùng không tương đồng là vùng chứa các .........(2)......... cho từng nhiễm sắc thể. Từ/Cụm từ còn trống là', ['(1) – locus gene khác nhau; (2) – locus gene đặc trưng.', '(1) – locus gene giống nhau; (2) – locus gene đặc trưng.', '(1) – locus gene đặc trưng; (2) – locus gene giống nhau.', '(1) – locus gene đặc biệt; (2) – locus gene đặc trưng.'], 1, 'Vùng tương đồng chứa các locus gene giống nhau; vùng không tương đồng chứa các locus gene đặc trưng cho từng NST.');
  m(S_TN, 'Xét một gene có hai allele nằm trên nhiễm sắc thể giới tính. Biết trong gia đình có bố bị bệnh và mẹ bình thường sinh ra hai con trai bị bệnh và một con gái bình thường. Trong các phát biểu sau, phát biểu nào sau đây đúng?', ['Tỷ lệ mắt xanh ở giới tính nam và nữ là như nhau.', 'Nếu các con trai này lớn lên và cưới vợ sinh con thì đời con của họ có thể bị bệnh ở cả hai giới.', 'Tính trạng di truyền thẳng từ bố sang con trai.', 'Tính trạng di truyền từ mẹ sang con trai.'], 2, 'Con trai nhận NST X từ mẹ và NST Y từ bố, nên gene trên Y lặn biểu hiện ở con trai được truyền từ bố sang con trai.');
  m(S_TN, 'Ở các loài sinh vật, gene trên nhiễm sắc thể X không có allele trên Y có xu hướng di truyền ......... giữa giới đồng giao tử cho giới dị giao tử.', ['thẳng.', 'chéo.', 'ngang.', 'dọc.'], 1, 'Gene trên X không có allele trên Y di truyền chéo (từ mẹ sang con trai, từ bố sang con gái).');
  m(S_TN, 'Ở các loài sinh vật, gene trên nhiễm sắc thể Y không có allele trên X di truyền ......... Theo giới dị giao tử.', ['thẳng.', 'chéo.', 'ngang.', 'dọc.'], 0, 'Gene trên vùng không tương đồng của Y di truyền thẳng theo giới dị giao tử (XY).');
  m(S_TN, 'Ở người, bệnh mù màu đỏ - lục do đột biến gene lặn nằm trên nhiễm sắc thể giới tính X gây ra. Xét bố mù màu cười mẹ bình thường và sinh ra người con trai. Nếu người con trai đó bị mù màu thì đã nhận allele lặn từ', ['bố.', 'mẹ.', 'ông nội.', 'bà nội.'], 1, 'Con trai nhận X từ mẹ và Y từ bố, do đó nếu bị mù màu thì allele lặn nhận từ mẹ.');
  m(S_TN, 'Hình vẽ mô tả bộ kí hiệu bộ NST của loài gà, tế bào giao tử của gà trống khi giảm phân sẽ cho giao tử kí hiệu như thế nào? (Hình vẽ: 76A + ZW, 76A + ZZ)', ['n = 38A + W', 'n = 38A + Z', 'n = 37A + Z', 'A và B đúng.'], 1, 'Gà trống 2n = 76A + ZZ giảm phân bình thường cho giao tử n = 38A + Z.', 'https://avenix-nix.github.io/-n-sinh-12/b10-m17.jpg');
  m(S_TN, 'Người ta sử dụng gene quy định màu sắc vỏ trứng nằm trên nhiễm sắc thể X, không có allele trên Y ở tằm dâu để phân biệt giới tính tằm nhằm tăng năng suất tạo ra tơ. Allele A quy định trứng có màu sẫm và allele a quy định trứng có màu sáng. Để xác định được giới tính, người ta thực hiện các phép lai sao cho mỗi giới tính chỉ cho ra một màu duy nhất, sau đó thực hiện xử lý nhanh tằm cái và giữ lại tằm đực để sản xuất. Phép lai nào dưới đây để tạo ra tằm có năng suất tạo tơ cao nhất?', ['X^A X^a × X^A Y.', 'X^a X^a × X^A Y.', 'X^a X^a × X^a Y.', 'X^A X^a × X^a Y.'], 1, 'X^a X^a × X^A Y cho con cái (X^a Y) trứng màu sáng và con đực (X^A X^a) trứng màu sẫm, dễ phân biệt chọn lọc.');
  m(S_TN, 'Ở người, gene D quy định máu đông bình thường trội hoàn toàn so với gene d quy định máu khó đông. Cặp vợ chồng kết hôn sinh ra một con trai bình thường và một con gái máu khó đông. Kiểu gene của cặp vợ chồng là', ['X^D X^d × X^d Y.', 'X^D X^d × X^D Y.', 'X^D X^D × X^d Y.', 'X^D X^D × X^D Y.'], 0, 'Con gái máu khó đông (X^d X^d) nhận X^d từ cả bố và mẹ; con trai bình thường (X^D Y) nhận X^D từ mẹ → mẹ X^D X^d × bố X^d Y.');
  m(S_TN, 'Khi nói đến NST giới tính ở người. Có bao nhiêu phát biểu sau đây đúng? I. Cặp NST tương đồng XY quy định giới tính nam. II. Chỉ có hai vùng tương đồng nằm ở hai đầu NST (PAR1, PAR2). III. Đoạn không tương đồng mang các gene khác nhau. IV. NST X không có nhiều gene SRY.', ['1.', '2.', '3.', '4.'], 2, 'Ý I sai vì XY là cặp NST giới tính không tương đồng; II, III, IV đúng (gene SRY nằm trên NST Y).');
  m(S_TN, 'Ngoài các kiểu giới tính nêu trên, ở một số loài ong và kiến, giới tính được xác định bằng mức .........(1)......... của cơ thể. Con cái phát triển từ trứng đã được thụ tinh và là cơ thể .........(2)......... Con đực được phát triển từ trứng không được thụ tinh và là cơ thể .........(3)......... Từ/Cụm từ còn trống là', ['(1) – bội thể; (2) – đơn bội; (3) – lưỡng bội.', '(1) – đa bội; (2) – lưỡng bội; (3) – đơn bội.', '(1) – bội thể; (2) – lưỡng bội; (3) – đơn bội.', '(1) – nhân bội; (2) – đơn bội; (3) – lưỡng bội.'], 2, 'Ở ong, kiến: mức bội thể quyết định giới tính; cái lưỡng bội (2n, thụ tinh), đực đơn bội (n, trinh sinh).');

  t(S_DS, 'Ở người, bệnh máu khó đông do gene nằm trên nhiễm sắc thể X quy định. Allele H quy định tính trạng máu đông bình thường trội hoàn toàn so với allele h quy định bệnh máu khó đông. Xét một gia đình bệnh biểu hiện được liệt kê theo bảng sau:\nNgười: Bố (+), Mẹ (-), Con trai (+), Con gái (?)\nXét các nhận định dưới đây là đúng hay sai?', [['Con trai đã nhận allele bệnh từ bố.', 0], ['Mẹ mang gene bệnh ở trạng thái dị hợp X^H X^h.', 1], ['Con gái của cặp vợ chồng này chắc chắn bị bệnh máu khó đông.', 0], ['Đứa con tiếp theo bố mẹ sinh có tỷ lệ mắc máu khó đông là 25%.', 0]], 'a sai (con trai nhận X^h từ mẹ); b đúng; c sai (con gái có thể X^H X^h hoặc X^h X^h); d sai (X^H X^h × X^h Y → 50% mắc bệnh).');
  t(S_DS, 'Hình bên mô tả kí hiệu bộ NST ở ruồi giấm, nhận định nào sau đây đúng hay sai? (Hình vẽ: 1. Ruồi cái 6 + XX; 2. Ruồi đực 6 + XY)', [['Ruồi giấm số 1 là ruồi cái, ruồi số 2 là ruồi đực.', 1], ['Ruồi số 2 có 4 cặp NST tương đồng.', 0], ['Khi lai giữa hai ruồi giấm 1 và 2 ở đời con tỉ lệ giới tính của ruồi đực và cái là 1: 1.', 1], ['Tế bào sinh tinh của ruồi số 2 giảm phân có xảy ra rối loạn phân ly ở cặp NST giới tính sẽ cho 4 loại giao tử đột biến.', 1]], 'b sai (ruồi giấm có 3 cặp NST thường tương đồng); c, d đúng theo lời giải đề cương.');
  t(S_DS, 'Hình vẽ mô tả cơ chế di truyền NST giới tính ở người theo sơ đồ minh họa. (Hình vẽ: P: Mẹ XX, Bố XY → Giao tử 1(X), 2(Y), 3(X), 4(X) → F1) Theo lý thuyết, nhận định nào sau đây đúng hay sai?', [['Ở cơ thể mẹ có bộ NST lưỡng bội là 2n = 44A + XX và bố là 2n = 44A + XY.', 1], ['Giao tử 1 và 2 là giao tử X, 3 và 4 lần lượt là Y và X.', 0], ['Ở bố khi giảm phân cho 2 loại tinh trùng là n = 22A + X, n = 22A + Y.', 1], ['Ở cơ thể mẹ khi cặp NST giới tính XX rối loạn giảm phân I thì đời con xuất hiện hội chứng siêu nữ.', 1]], 'b sai (theo đề cương, 3 là X và 4 là Y); a, c, d đúng.');
  t(S_DS, 'Hình bên mô tả cơ chế di truyền NST giới tính ở gà theo sơ đồ minh họa. (Hình vẽ: Gà trống 5(ZZ) → giao tử 1(Z), 3(Z) → 7(2n); Gà mái 6(ZW) → giao tử 2(Z), 4(W) → 8(2n))', [['Giao tử (1) là 38A+Z và giao tử (2) là 38A+ W.', 1], ['Kí hiệu bộ NST của phôi (3) là 38A + ZW và (4) là 38A+ ZZ.', 0], ['Tỉ lệ đực cái 1:1 ở đời con hoàn toàn phụ thuộc vào giao tử ở con trống.', 0], ['Ở gà (7) và (8) có kí hiệu bộ NST lần lượt là 2n= 76A+ ZZ và 2n= 76A+ ZW.', 1]], 'c sai vì tỉ lệ đực cái 1:1 ở gà phụ thuộc vào giao tử Z và W của con mái.');

  n(S_TLN, 'Ở châu chấu, dế và một số loài côn trùng có di truyền giới tính theo kiểu XX – XO. Trong đó châu chấu cái có kiểu XX, còn châu chấu đực có kiểu XO. Vậy châu chấu đực có bao nhiêu NST?', 23, 'Châu chấu đực có kiểu XO (O không tính là 1 NST) nên có 23 NST.');
  n(S_TLN, 'Di truyền giới tính kiểu XX – XY xảy ra đối với bao nhiêu loài sinh vật trong các loài sinh vật sau? (1) Con người, (2) Chim, (3) Bướm, (4) Cá sấu, (5) Thằn lằn, (6) Rùa, (7) Thỏ, (8) Chuột.', 3, 'Đáp án đề cương: 3 loài (con người, thỏ, chuột).');
  n(S_TLN, 'Có bao nhiêu ứng dụng sau đây là ứng dụng của di truyền liên kết giới tính? (1) Dựa vào màu sắc trứng để phân biệt giới tính của tằm ngay từ giai đoạn trứng để lựa chọn trứng nở ra tằm đực. (2) Dùng đột biến chuyển đoạn để chuyển gene quy định kháng thuốc trừ sâu ở muỗi sốt rét từ NST thường sang NST Y để các nhà nghiên cứu thu được muỗi đực. (3) Dựa vào chuyển gene để chuyển các gene vào nhóm gene liên kết để duy trì ổn định ở các đời con. (4) Dự đoán và sàng lọc các loại bệnh ở người như: bệnh máu khó đông, bệnh mù màu đỏ - lục, bệnh loạn dưỡng cơ Duchene,...', 3, 'Đáp án đề cương: 3 ứng dụng.');
  n(S_TLN, 'Morgan lựa chọn ruồi giấm để thực hiện công việc nghiên cứu của mình vì bao nhiêu lý do sau đây? (1) Thời gian thế hệ ngắn. (2) Đặc tính dễ nuôi. (3) Số lượng nhiễm sắc thể ít. (4) Dễ dàng bắt vì di chuyển chậm.', 3, 'Đáp án đề cương: 3 lý do (1, 2, 3); ý (4) sai.');
  n(S_TLN, 'Có bao nhiêu đặc điểm là đặc điểm của bệnh di truyền do gene lặn nằm trên vùng không tương đồng của nhiễm sắc thể giới tính X ở người? (1) Bố mang gene bệnh sẽ truyền gene bệnh cho một nửa số con gái. (2) Mẹ mang gene bệnh ở trạng thái dị hợp sẽ làm biểu hiện bệnh ở một nửa số con trai. (3) Người nữ chỉ biểu hiện bệnh ở trạng thái đồng hợp tử. (4) Bệnh có xu hướng dễ xảy ra ở người nam hơn so với người nữ.', 3, 'Đáp án đề cương: 3 đặc điểm (2, 3, 4); (1) sai vì bố truyền X mang gene bệnh cho toàn bộ con gái.');
  n(S_TLN, 'Ở người, bệnh mù màu đỏ - lục do một gene lặn nằm trên nhiễm sắc thể X gây ra. Xét gia đình có ông bà nội bình thường và ông bà ngoại bình thường nhưng có bố bị mù màu đỏ lục. Xác xuất sinh ra con bị mù màu đỏ lục cao nhất là bao nhiêu%?', 50, 'Mẹ X^H X^h × bố X^h Y cho tối đa 50% con mù màu đỏ - lục.');
  n(S_TLN, 'Ở người, bệnh mù màu đỏ - lục do một gene lặn nằm trên nhiễm sắc thể X gây ra. Xét gia đình có ông bà nội bình thường và ông bà ngoại bình thường nhưng có mẹ bị mù màu đỏ lục. Xác xuất gia đình sinh ra hai đứa con đều bị mù màu đỏ lục là bao nhiêu%?', 25, 'Mẹ X^a X^a × bố X^A Y → mỗi lần sinh con mù màu 0,5 → 2 lần liên tiếp = 0,5 × 0,5 = 0,25 = 25%.');
  n(S_TLN, 'Hình vẽ mô tả cặp NST giới tính XY. Vùng quy định giới tính nam là vùng số bao nhiêu?', 4, 'Đáp án theo đề cương: vùng số 4 (xem hình trong đề cương).');

  // --- BÀI 11 · PHẦN 1: LIÊN KẾT GENE ---
  curU = 'Bài 11 · Liên kết gene';

  m(S_TN, 'Đối tượng Morgan sử dụng nghiên cứu để phát hiện ra quy luật di truyền là', ['ruồi giấm.', 'đậu Hà lan.', 'bí ngô.', 'hoa loa kèn.'], 0, 'Morgan sử dụng ruồi giấm để phát hiện di truyền liên kết giới tính, liên kết gene và hoán vị gene.');
  m(S_TN, 'Ở ruồi giấm, hiện tượng di truyền cùng nhau của cặp tính trạng màu thân và kích thước cánh, trong đó thân xám luôn di truyền cùng cánh dài và thân đen luôn di truyền cùng cánh cụt được gọi là', ['liên kết gene.', 'phân ly độc lập.', 'tương tác gene.', 'di truyền giới tính.'], 0, 'Các gene quy định tính trạng nằm trên cùng một NST di truyền cùng nhau gọi là liên kết gene.');
  m(S_TN, 'Số nhóm gene liên kết trong ruồi giấm bình thường là', ['1.', '2.', '3.', '4.'], 3, 'Ruồi giấm có 2n = 8 nên số nhóm gene liên kết bằng n = 4.');
  m(S_TN, 'Phép lai nào đã giúp Morgan phát hiện ra quy luật liên kết gene?', ['Lai xa.', 'Lai phân tích.', 'Lai thuận nghịch.', 'Ngẫu phối.'], 1, 'Morgan dùng phép lai phân tích ruồi đực F1 dị hợp 2 cặp gene để phát hiện liên kết gene.');
  m(S_TN, 'Liên kết gene là hiện tượng các', ['gene trên cùng một NST di truyền cùng nhau.', 'gene trên các NST luôn di truyền cùng nhau.', 'tính trạng trên cùng một NST luôn di truyền cùng nhau.', 'tính trạng trên các NST luôn di truyền cùng nhau.'], 0, 'Liên kết gene là hiện tượng các gene trên cùng một NST di truyền cùng nhau.');
  m(S_TN, 'Đâu không phải là vai trò của liên kết gene (liên kết hoàn toàn)?', ['Liên kết gene làm tăng sự xuất hiện biến dị tổ hợp.', 'Trong tự nhiên, các gene có lợi đảm bảo cho sinh vật thích nghi với môi trường luôn di truyền cùng nhau.', 'Đảm bảo sự di truyền ổn định của từng nhóm tính trạng.', 'Giải thích được sự di truyền cùng nhau của nhiều tính trạng ở các cá thể.'], 0, 'Liên kết gene hoàn toàn hạn chế biến dị tổ hợp, giúp duy trì sự ổn định của nhóm gene liên kết.');
  m(S_TN, 'Phép lai nào đã giúp Morgan phát hiện ra quy luật liên kết gene? Cho biết B: thân xám trội hoàn toàn so với thân đen, V cánh dài trội hoàn toàn so với v cánh ngắn. (Trên đề gạch chân đáp án B)', ['♂ (BV/BV) × ♀ (bv/bv)', '♂ (BV/bv) × ♀ (bv/bv)', '♂ (bv/bv) × ♀ (bv/bv)', '♀ (BV/bv) × ♂ (bv/bv)'], 1, 'Đáp án được gạch chân trên đề là phương án B.');
  m(S_TN, 'Trong thí nghiệm của Morgan, ở F1, khi ông cho ruồi đực thân xám, cánh dài lai với ruồi cái thân đen, cánh cụt, đời con thu được tỉ lệ kiểu hình nào?', ['100% xám, dài.', '3 xám, dài: 1 đen, cụt.', '1 xám, dài: 1 đen, cụt.', '100% đen, cụt.'], 2, 'Đực F1 (BV/bv) liên kết hoàn toàn lai với cái (bv/bv) cho tỉ lệ 1 xám, dài : 1 đen, cụt.');
  m(S_TN, 'Cơ sở tế bào học giải thích cho hiện tượng liên kết gene mà Morgan khám phá ra là mỗi gene nằm trên NST tại một vị trí xác định gọi là .........(1)........., các gene phân bố dọc theo .........(2)......... của NST, các NST phân ly trong quá trình .........(3)......... dẫn tới các gene trên cùng một NST phân ly cùng nhau. Từ/ Cụm từ còn trống là', ['(1) – locus; (2) – chiều ngang; (3) – nguyên phân.', '(1) – locus; (2) – chiều dài; (3) – nguyên phân.', '(1) – locus; (2) – chiều dài; (3) – giảm phân.', '(1) – locus; (2) – chiều ngang; (3) – giảm phân.'], 2, 'Mỗi gene có một locus xác định dọc theo chiều dài NST và phân li cùng nhau trong giảm phân.');
  m(S_TN, 'Liên kết gene giúp các gene có lợi đảm bảo cho sinh vật thích nghi với môi trường có thể được .........(1)......... trên cùng một NST. Các gene này luôn di truyền cùng nhau bảo đảm duy trì .........(2)......... của loài. Từ/ Cụm từ còn trống là', ['(1) – tập hợp; (2) – sự phát triển.', '(1) – tập hợp; (2) – sự tương thích ổn định.', '(1) – tập hợp; (2) – sự ổn định.', '(1) – trao đổi; (2) – sự sinh trưởng.'], 2, 'Liên kết gene tập hợp các gene có lợi trên cùng NST, đảm bảo sự ổn định của loài.');
  m(S_TN, 'Trong chọn giống, các nhà khoa học có thể dùng các phương pháp khác nhau như gây đột biến .........(1)......... để đưa các gene có lợi vào cùng một NST nhằm tạo ra các giống mới có nhiều đặc điểm .........(2)......... Từ/ Cụm từ còn trống là', ['(1) – đảo đoạn NST; (2) – mong muốn.', '(1) – chuyển đoạn NST; (2) – tương thích ổn định.', '(1) – nhân đoạn NST; (2) – mong muốn.', '(1) – chuyển đoạn NST; (2) – mong muốn.'], 3, 'Đột biến chuyển đoạn NST giúp chuyển các gene có lợi về cùng một NST để tạo giống có đặc điểm mong muốn.');
  m(S_TN, 'Các tính trạng do các gene trên cùng một nhiễm sắc thể có thể liên kết với nhau do trên một nhiễm sắc thể có .........(1)......... gene cùng tồn tại. Các gene này phân ly cùng nhau trong quá trình .........(2)......... tạo giao tử. Từ/ Cụm từ còn trống là', ['(1) – nhiều; (2) – nguyên phân.', '(1) – hai; (2) – giảm phân.', '(1) – hai; (2) – nguyên phân.', '(1) – nhiều; (2) – giảm phân.'], 3, 'Trên một NST có nhiều gene cùng tồn tại và phân li cùng nhau trong giảm phân tạo giao tử.');
  m(S_TN, 'Tập hợp các gene liên kết thuộc mỗi cặp nhiễm sắc thể tương đồng tạo thành một nhóm ......... tương đương với số nhiễm sắc thể khác nhau trong một bộ nhiễm sắc thể. Từ/ Cụm từ còn trống là', ['nhóm không liên kết.', 'nhóm nhiễm sắc thể.', 'nhóm liên kết.', 'nhóm gene.'], 2, 'Các gene cùng nằm trên một NST tạo thành một nhóm gene liên kết.');
  m(S_TN, 'Một sinh vật có bộ nhiễm sắc thể của ngô là 2n = 20 tương ứng với số nhóm liên kết là (Trên đề gạch chân C)', ['10.', '9.', '20.', '1.'], 0, 'Lưu ý lí thuyết: 2n = 20 có n = 10 nhóm gene liên kết.');
  m(S_TN, 'Cơ sở để các gene liên kết với nhau là do trong cơ thể con người có khoảng 20000 - 30000 gene nhưng chỉ có .........(1)......... Vì vậy các gene quy định các tính trạng khác nhau có thể cùng nằm trên .........(2)........., khi đó các gene cùng được di truyền cùng nhau và duy trì ổn định.', ['(1) – 46 NST; (2) – 1 NST.', '(1) – 23 NST; (2) – 1 NST.', '(1) – 46 cặp NST; (2) – 1 NST.', '(1) – 46 NST; (2) – 2 NST.'], 0, 'Người có 46 NST nhưng hàng chục nghìn gene nên nhiều gene cùng nằm trên 1 NST.');
  m(S_TN, 'Hình bên mô tả tóm tắt thí nghiệm của Morgan. Trong số các phát biểu sau, có bao nhiêu phát biểu đúng? (I. Màu thân B/b, dạng cánh V/v; II. Mỗi cơ thể P cho 1 loại giao tử mang 2 allele; III. Đực F1 Bb, Vv cho 2 loại giao tử bằng nhau nên liên kết hoàn toàn; IV. P đực BV/bv, không trao đổi đoạn kì giữa GP I)', ['1.', '2.', '3.', '4.'], 1, 'Kiểm tra lại hình vẽ và từng nhận định trong đề cương (lưu ý ý I viết nhầm cánh ngắn thành b; trao đổi chéo xảy ra ở kì đầu I).');

  t(S_DS, 'Ở ruồi giấm, xét thân xám trội hoàn toàn so với thân đen, cánh dài trội hoàn toàn so với cánh cụt. Các phép lai cho tỷ lệ kiểu hình thân xám, cánh dài ≥ 50%, biết rằng quá trình giảm phân không xảy ra hiện tượng hoán vị. Xét các phép lai sau là đúng hay sai?', [['Ruồi thân xám, cánh dài dị hợp một cặp gene × Ruồi thân xám, cánh cụt dị hợp.', 0], ['Ruồi thân xám, cánh cụt dị hợp × Ruồi thân đen, cánh dài dị hợp.', 0], ['Ruồi thân xám, cánh dài dị hợp 2 cặp × Ruồi thân xám, cánh dài đồng hợp.', 1], ['Ruồi thân xám, cánh dài dị hợp 2 cặp × Ruồi thân xám, cánh cụt.', 0]], 'Theo đáp án đề cương: chỉ có ý c đúng (lưu ý xem lại giải thích chi tiết trên đề cương).');

  n(S_TLN, 'Một loài có bộ nhiễm sắc thể của cải bắp là 2n = 18 tương ứng với số nhóm liên kết là bao nhiêu?', 9, 'Số nhóm liên kết bằng n = 18 / 2 = 9.');
  n(S_TLN, 'Tỷ lệ kiểu hình nào sau đây thể hiện đúng tỷ lệ của phép lai phân tích cá thể dị hợp 2 cặp gene trong quy luật liên kết gene? (1) 1:1:1:1 | (2) 1:2:1 | (3) 3:1 | (4) 1:1', 4, 'Phép lai phân tích cá thể dị hợp 2 cặp gene liên kết hoàn toàn cho tỉ lệ 1:1 (phương án 4).');
  n(S_TLN, 'Bộ nhiễm sắc thể của ruồi giấm là 2n = ?', 8, 'Bộ NST lưỡng bội của ruồi giấm là 2n = 8.');
  n(S_TLN, 'Ở cà chua quả đỏ; tròn là trội so với quả vàng; bầu dục. Cho cà chua quả đỏ, tròn dị hợp 2 cặp gen liên kết đều hoàn toàn tự thụ. Tỉ lệ kiểu hình cây quả vàng, bầu dục ở F1 chiếm tỉ lệ bao nhiêu phần trăm?', 25, 'AB/ab × AB/ab liên kết hoàn toàn cho ab/ab = 1/4 = 25%.');
  n(S_TLN, 'Ở ruồi giấm cánh dài là trội hoàn toàn so với cánh cụt, thân xám là trội hoàn toàn so với thân đen. Các gen đều nằm trên một cặp NST tương đồng. Cho ruồi đực thân xám cánh cụt dị hợp lai với ruồi cái thân đen cánh dài dị hợp thì ở đời con thu được kiểu hình đen cụt chiếm tỉ lệ bao nhiêu %?', 25, 'Theo hướng dẫn giải trên đề cương: aB/ab × Ab/ab cho kiểu hình lặn đen, cụt chiếm 25%.');

  // --- BÀI 11 · PHẦN 2: HOÁN VỊ GENE ---
  curU = 'Bài 11 · Hoán vị gene';

  m(S_TN, 'Vào năm 1913 nhà khoa học nào đã đề xuất phương pháp xây dựng bản đồ di truyền?', ['Mendel.', 'Correns.', 'Alfred Henry Sturtevant.', 'Monod.'], 2, 'Alfred Henry Sturtevant (học trò của Morgan) đề xuất phương pháp lập bản đồ di truyền năm 1913.');
  m(S_TN, 'Quá trình trao đổi chéo nhiễm sắc thể tương đồng trong giảm phân I là cơ sở của hiện tượng nào?', ['Đảo đoạn NST.', 'Đột biến gene.', 'Hoán vị gene.', 'Chuyển đoạn NST.'], 2, 'Trao đổi chéo giữa các chromatid khác nguồn trong cặp NST tương đồng ở giảm phân I là cơ sở của hoán vị gene.');
  m(S_TN, 'Bản đồ di truyền là ứng dụng của hiện tượng nào diễn ra trong tế bào?', ['Nhân đôi NST.', 'Đột biến gene.', 'Đột biến NST.', 'Hoán vị gene.'], 3, 'Bản đồ di truyền được xây dựng dựa trên tần số hoán vị gene.');
  m(S_TN, 'Hai gene hoán vị với tần số 30% thì khoảng cách tương đối của chúng trên NST là bao nhiêu đơn vị bản đồ (cM)?', ['10.', '5.', '30.', '40.'], 2, '1% hoán vị gene tương ứng 1 cM → 30% tương ứng 30 cM.');
  m(S_TN, 'Một cá thể đực có kiểu gene BD/bd, biết tần số hoán vị gene giữa hai gene B và D là 40%. Cơ thể này giảm phân bình thường sẽ cho bao nhiêu loại giao tử?', ['2', '1', '4', '3'], 2, 'Theo hướng dẫn giải trên đề cương, cơ thể BD/bd giảm phân cho 4 loại giao tử (BD, bd, Bd, bD).');
  m(S_TN, 'Một cơ thể đực có kiểu gene ABD/abd, biết các gene trên 1 nhiễm sắc thể liên kết hoàn toàn (không có hoán vị gene). Cơ thể này giảm phân bình thường sẽ cho bao nhiêu loại giao tử?', ['1', '2', '4', '8'], 1, 'Liên kết hoàn toàn cho 2 loại giao tử liên kết là ABD và abd.');
  m(S_TN, 'Hai cặp gene Aa và Bb di truyền liên kết với nhau trong trường hợp nào ?', ['Hai cặp gene này nằm ở tế bào chất.', 'Hai cặp gene này cùng nằm trên 1 cặp NST.', 'Hai cặp gene này nằm trên 2 cặp NST khác nhau.', 'Một cặp gene nằm ở tế bào chất, một cặp gene nằm ở trên NST.'], 1, 'Hai cặp gene cùng nằm trên 1 cặp NST tương đồng thì di truyền liên kết với nhau.');
  m(S_TN, 'Ở một loài sinh vật, xét hai cặp gene Aa và Bb nằm trên một cặp NST và cách nhau 30cM. Một tế bào sinh tinh của một cơ thể thuộc loài này có kiểu gene Ab/aB giảm phân sẽ tạo ra loại giao tử mang gene ab với tỉ lệ', ['25% hoặc 0%.', '15%.', '25%.', '25% hoặc 50%.'], 0, '1 tế bào sinh tinh không hoán vị cho 0% ab; nếu có hoán vị cho 4 loại giao tử (mỗi loại 25% ab).');
  m(S_TN, 'Kiểu hình tái tổ hợp chỉ xuất hiện ở Fa khi cho ruồi cái lai phân tích mà không xuất hiện ở phép lai phân tích ruồi đực F1 vì', ['do sai số ngẫu nhiên xuất hiện ruồi đực không tạo được kiểu hình tái tổ hợp', 'hoán vị gene chỉ xảy ra ở ruồi cái', 'hoán vị gene ít xảy ra ở ruồi đực', 'ruồi đực không thể mang thai và đẻ trứng nên không thể can thiệp vào quá trình tạo thành hợp tử trong trứng.'], 1, 'Ở ruồi giấm, hoán vị gene chỉ xảy ra ở ruồi cái (không xảy ra ở ruồi đực).');
  m(S_TN, 'Hoán vị gene do trao đổi chéo giữa các NST tương đồng, xảy ra trong giảm phân tạo các giao tử tái tổ hợp mang các tổ hợp gene mới. Kết hợp với sự tổ hợp ngẫu nhiên của các giao tử trong quá trình ......(1)...... ở các loài sinh sản ......(2)......, làm tăng nguồn biến dị di truyền cho quá trình tiến hóa và chọn giống. Từ/ Cụm từ còn trống là', ['(1) – thụ tinh; (2) – hữu tính', '(1) – giao phối; (2) – hữu tính', '(1) – kết hợp; (2) – hữu tính', '(1) – thụ tinh; (2) – vô tính'], 0, 'Kết hợp với quá trình thụ tinh ở sinh vật sinh sản hữu tính làm tăng biến dị tổ hợp.');
  m(S_TN, 'Xét tổ hợp gene (Ab/aB)Dd, nếu tần số hoán vị gene là 18% thì tỉ lệ các loại giao tử hoán vị của tổ hợp gene này là (Trên đề gạch chân A)', ['AB D = AB d = ab D = ab d = 4,5%.', 'AB D = Ab d = Ab D = ab d = 4,5%.', 'AB D = Ab d = aB D = ab d = 9,0%.', 'AB D = AB d = ab D = ab d = 9,0%.'], 0, 'f = 18% → mỗi giao tử hoán vị cặp AB là 9%, nhân 0,5 của D/d = 4,5%.');
  m(S_TN, 'Tần số hoán vị không có đặc điểm nào sau đây ?', ['Luôn nhỏ hoặc bằng 50%.', 'Chính là khoảng cách giữa hai gene trên nhiễm sắc thể.', 'Tính bằng tỷ lệ phần trăm các giao tử tái tổ hợp.', 'Đặc trưng cho loài.'], 3, 'Tần số hoán vị gene phụ thuộc khoảng cách giữa hai gene trên NST (không phải đặc trưng cho loài).');
  m(S_TN, 'Khi nói về tần số hoán vị gene, điều nào dưới đây sai?', ['Được sử dụng để lập bản đồ gene.', 'Tỉ lệ nghịch với khoảng cách giữa các gene.', 'Không vượt quá 50%.', 'Thể hiện lực liên kết giữa các gene.'], 1, 'Tần số hoán vị gene tỉ lệ thuận với khoảng cách giữa các gene (không tỉ lệ nghịch).');
  m(S_TN, 'Đơn vị của bản đồ di truyền là', ['l (lít).', 'cM (centiMorgan).', 'mm (millimetres).', 'm (metres).'], 1, 'Đơn vị bản đồ di truyền là centiMorgan (cM), 1 cM = 1% tần số hoán vị gene.');
  m(S_TN, 'Cho biết hai gene A và B cùng nằm trên một cặp NST và cách nhau 40cM. Một tế bào sinh tinh có kiểu gene Ab/aB tiến hành giảm phân, theo lí thuyết sẽ tạo ra loại giao tử Ab với tỉ lệ', ['30%.', '50% hoặc 25%.', '25%.', '20%.'], 1, '1 tế bào sinh tinh không hoán vị cho 50% Ab; có hoán vị cho 25% Ab.');
  m(S_TN, 'Khi so sánh tiêu bản bộ nhiễm sắc thể của người và các loài khác thuộc bộ Linh trưởng, các nhà khoa học đã phát hiện sự sắp xếp lại của các nhóm gene liên kết, nhờ đó đã dự đoán được cơ chế tiến hoá đóng góp vào sự hình thành loài người từ tổ tiên chung với các loài này. Đây là ứng dụng về...(1) trong tiến hóa?', ['(1)–Điều hòa biểu hiện gene.', '(1)–Bản đồ di truyền.', '(1)–Quy luật di truyền.', 'A và B đúng.'], 1, 'So sánh sự sắp xếp nhóm gene liên kết là ứng dụng của bản đồ di truyền trong tiến hóa.');
  m(S_TN, 'Trong chăn nuôi, trồng trọt, dựa vào thông tin về ...(1)... ở giống vật nuôi, cây trồng, có thể dự đoán được tỉ lệ xuất hiện các tổ hợp gene mới ở thế hệ con cháu trong các phép lai, có ý nghĩa trong công tác chọn giống. Cụm từ (1) là', ['(1)–Tần số tái tổ hợp.', '(1)–Bản đồ di truyền.', '(1)–Quy luật di truyền.', 'A và B đúng.'], 3, '🗿');
  m(S_TN, 'Trong y học, dựa vào ...(1)...cho phép xác định vị trí các gene, có ý nghĩa trong việc tìm ra gene gây bệnh và trong công tác chẩn đoán, điều trị bệnh. Cụm từ (1) là', ['(1)–Liên kết gene.', '(1)–Bản đồ di truyền.', '(1)–Quy luật di truyền.', 'A và B đúng.'], 1, 'Bản đồ di truyền giúp xác định vị trí gene gây bệnh phục vụ chẩn đoán và điều trị.');
  m(S_TN, 'Cho biết allele A quy định thân cao trội hoàn toàn so với allele a quy định thân thấp; allele B quy định hoa đỏ trội hoàn toàn so với allele b quy định hoa trắng. Tần số hoán vị gene là 20% ở cả 2 giới. Cho phép lai P: đực (AB/ab) × (AB/ab) thu được F1. Biết không xảy ra hiện tượng đột biến. Theo lí thuyết, tỉ lệ cây thân cao, hoa đỏ thuần chủng F1 chiếm tỉ lệ là', ['4%.', '21%.', '16%.', '54%.'], 2, 'f = 20% → giao tử AB = 40% = 0,4 → AB/AB = 0,4 × 0,4 = 0,16 = 16%.');
  m(S_TN, 'Một cá thể đực có kiểu gene BD/bd, biết tần số hoán vị gene giữa hai gene B và D là 30%. Có 1 tế bào của cơ thể này giảm phân bình thường sẽ cho ít nhất bao nhiêu loại giao tử?', ['4.', '2.', '1.', '8.'], 1, '1 tế bào giảm phân không trao đổi chéo cho ít nhất 2 loại giao tử.');
  m(S_TN, 'Một loài có bộ NST 2n = 8 và có khoảng 8000 gene. Tính trung bình thì trên mỗi cặp NST có bao nhiêu gene?', ['4000.', '2000.', '1000.', '500.'], 1, '2n = 8 → 4 nhóm liên kết (4 cặp NST) → trung bình 8000 / 4 = 2000 gene/cặp NST.');
  m(S_TN, 'Hãy chọn kết luận đúng về hoán vị gene?', ['Có tần số không vượt quá 50% và tỷ lệ nghịch với khoảng cách giữa các gene.', 'Xảy ra do sự tiếp hợp và trao đổi chéo giữa các crômatit thuộc các cặp NST khác nhau.', 'Không làm thay đổi vị trí của các gene, chỉ làm thay đổi tổ hợp các allele trên NST.', 'Tạo ra các tổ hợp gene mới, làm phát sinh nhiều biến dị sơ cấp cung cấp cho tiến hoá.'], 2, 'Hoán vị gene không làm thay đổi vị trí gene trên NST, chỉ đổi chỗ allele tạo tổ hợp gene mới.');
  m(S_TN, 'Ở ruồi giấm, xét 3 cặp nhiễm sắc thể của 1 cơ thể đực có kiểu gene AaBb(DE/de) tiến hành giảm phân tạo giao tử. Biết quá trình giảm phân không xảy ra đột biến. Theo lí thuyết, số loại giao tử tối đa được tạo ra là', ['64 loại.', '32 loại.', '8 loại.', '16 loại.'], 2, 'Aa cho 2, Bb cho 2, đực DE/de không hoán vị cho 2 → 2 × 2 × 2 = 8 loại giao tử.');
  m(S_TN, 'Tần số hoán vị gene được tính bằng tỉ lệ phần trăm các', ['cá thể trong quần thể có kiểu gene đồng hợp về allele đó tại một thời điểm xác định.', 'cá thể trong quần thể có kiểu hình do allele đó qui định tại một thời điểm xác định.', 'cá thể mang allele đó trong quần thể tại một thời điểm xác định.', 'giao tử tái tổ hợp và không vượt quá 50%.'], 3, 'Tần số hoán vị gene bằng tỉ lệ % giao tử tái tổ hợp và không vượt quá 50%.');
  m(S_TN, 'Ở các loài khác nhau, trao đổi chéo có thể xảy ra trong quá trình phát sinh giao tử ......(1)...... hoặc cả giao tử ......(2)...... hoặc cũng có thể phát sinh trong ......(3)...... Từ/ Cụm từ còn trống là', ['(1)– cái; (2) – đực và cái; (3) – giảm phân.', '(1)– đực; (2) – đực và cái; (3) – nguyên phân.', '(1)– cái; (2) – đực và cái; (3) – nguyên phân.', '(1)– đực; (2) – đực và cái; (3) – giảm phân.'], 1, 'Trao đổi chéo xảy ra trong nguyên phân (ở giới cái hoặc cả đực và cái tùy loài).');
  m(S_TN, 'Phát biểu nào sau đây là đúng khi nói về tần số hoán vị gene?', ['Tần số hoán vị gene luôn bằng 50%.', 'Tần số hoán vị gene không vượt quá 50%.', 'Tần số hoán vị gene lớn hơn 50%.', 'Các gene nằm càng gần nhau trên một nhiễm sắc thể thì tần số hoán vị gene càng cao.'], 1, 'Tần số hoán vị gene không vượt quá 50%.');
  m(S_TN, 'Một cá thể có kiểu gene Aa(BD/bd) (tần số hoán vị gene giữa hai gene B và D là 20%). Tỉ lệ loại giao tử a Bd là (Trên đề gạch chân A)', ['5%.', '15%.', '20%.', '10%.'], 0, 'a chiếm 1/2; f = 20% → Bd chiếm 0,1 → a Bd = 0,5 × 0,1 = 0,05 = 5%.');
  m(S_TN, 'Một cơ thể có kiểu gene Ab/aB tiến hành giảm phân tạo giao tử. Theo lý thuyết, tần số hoán vị gene bằng tổng tỉ lệ giao tử nào trong các giao tử sau?', ['Ab và aB.', 'b hoặc AB.', 'AB và ab.', 'Ab, hoặc aB.'], 2, 'Tần số hoán vị gene bằng tổng tỉ lệ các giao tử hoán vị AB và ab.');
  m(S_TN, 'Khi nói về hoán vị gene, phát biểu nào sau đây không đúng?', ['Hoán vị gene là sự trao đổi các allele tương ứng trên hai chromatid khác nguồn gốc của một cặp NST kép tương đồng, xảy ra trong giảm phân tạo ra các giao tử mang tổ hợp gene mới.', 'Hoán vị gene là sự trao đổi các allele tương ứng trên hai chromatid khác nguồn gốc của một cặp NST kép tương đồng, xảy ra trong giảm phân tạo ra các giao tử mang tổ hợp allele mới.', 'Hoán vị gene là sự trao đổi các allele tương ứng trên hai chromatid cùng nguồn gốc của một cặp NST kép tương đồng, xảy ra trong giảm phân tạo ra các giao tử mang tổ hợp allele mới.', 'Hiện tượng trao đổi chéo từng đoạn tương ứng giữa hai chromatid khác nguồn trong cặp NST kép tương đồng dẫn đến đổi chỗ các allele tương ứng của cùng một gene gọi là hoán vị gene.'], 2, 'Trao đổi chéo xảy ra giữa hai chromatid khác nguồn gốc, không phải cùng nguồn gốc.');
  m(S_TN, 'Một cơ thể có kiểu gene AB/ab tiến hành giảm phân tạo giao tử. Trường hợp nào dưới đây không tạo được giao tử aB?', ['Hoán vị gene xảy ra với tần số 14%', 'Hoán vị gene xảy ra với tần số 50%.', 'Hoán vị gene xảy ra với tần số 17%.', 'Không xảy ra hoán vị gene.'], 3, 'Không xảy ra hoán vị gene thì chỉ tạo giao tử liên kết AB và ab, không tạo được aB.');
  m(S_TN, 'Phát biểu nào sau đây là đúng về bản đồ di truyền?', ['Khoảng cách giữa các gene được tính bằng khoảng cách từ gene đó đến tâm động.', 'Bản đồ di truyền là sơ đồ phân bố các gene trên nhiễm sắc thể của một loài.', 'Bản đồ di truyền cho ta biết tương quan trội, lặn của các gene.', 'Bản đồ di truyền là sơ đồ về trình tự sắp xếp của các nucleotide trong phân tử DNA'], 1, 'Bản đồ di truyền là sơ đồ thể hiện vị trí phân bố các gene trên nhiễm sắc thể.');
  m(S_TN, 'Hoán vị gene diễn ra nhờ hiện tượng nào trong các hiện tượng sau?', ['Phân ly đồng đều', 'Thay đổi trình tự.', 'Trao đổi chéo.', 'Phân ly một phần.'], 2, 'Hoán vị gene diễn ra nhờ trao đổi chéo giữa các chromatid khác nguồn trong cặp tương đồng.');
  m(S_TN, 'Trong thí nghiệm của Morgan, ông đã sử dụng phép lai ................ giúp dễ dàng phát hiện các giao tử tái tổ hợp. Từ/ Cụm từ còn trống là', ['chéo', 'với đồng hợp trội', 'với kiểu gene dị hợp hai cặp gene', 'phân tích'], 3, 'Lai phân tích giúp biểu hiện kiểu hình tương ứng với giao tử của cơ thể đem lai.');

  n(S_TLN, 'Có bao nhiêu phép lai đúng để xác định kiểu gene của cá thể có 2 cặp gene cùng nằm trên một NST?', 1, 'Đáp án đề cương: 1 (phép lai phân tích).');
  n(S_TLN, 'Bản đồ di truyền là sơ đồ thể hiện vị trí của gene (locus) trên nhiễm sắc thể, được xây dựng dựa vào tần số trao đổi chéo (hoán vị gene) giữa hai gene. T. H. Morgan và cộng sự đã lập bản đồ của 2 gene màu sắc thân (B, b) và chiều dài cánh (V, v) ở ruồi giấm như sau: B --- 17 cM --- V. Theo lí thuyết, phép lai P: BV/bv × bv/bv tạo ra F1 có biến dị tổ hợp chiếm tỉ lệ bao nhiêu?', 0.17, 'Tần số hoán vị 17% → biến dị tổ hợp chiếm 0,17.');
  n(S_TLN, 'Xét cá thể có kiểu gene (AB/ab)(DE/de), quá trình giảm phân xảy ra hoán vị gene giữa A, a với tần số 20%; giữa D, d với tần số 20%. Loại giao tử AB De chiếm tỉ lệ bao nhiêu%(Kết quả thể hiện làm tròn 2 chữ số thập phân)?', 0.08, 'Theo hướng dẫn giải trên đề cương: 0,08.');
  n(S_TLN, 'Hình vẽ mô tả bản đồ gene (hình) ở ruồi giấm, khoảng cách giữa tình trạng mắt có vây và mắt thủy là bao nhiêu cM? (Mắt có vây 66,7; Mắt thủy 72,0)', 5.3, 'Theo đáp án đề cương: 5,3 cM.');
  n(S_TLN, 'Khi lai 2 cơ thể ruồi giấm dị hợp thân xám, cánh dài với nhau, thu được kiểu hình thân đen, cánh cụt tỉ lệ 4%, (biết rằng mỗi gene quy định một tính trạng, tính trạng thân xám, cánh dài là trội hoàn toàn so với thân đen, cánh cụt). Nếu cho ruồi cái ở trên lai phân tích thì thế hệ sau có tỉ lệ thân xám, cánh dài là bao nhiêu%(Kết quả thể hiện làm tròn 2 chữ số thập phân)?', 0.08, 'Theo hướng dẫn giải trên đề cương: f = 8% → tỉ lệ 0,08.');
  n(S_TLN, 'Ở một loài hoa, xét hai cặp gene cùng nằm trên một NST. Xét 4 phép lai: (P1) Dị hợp 2 cặp × Đồng hợp lặn; (P2) Dị hợp 1 cặp × Dị hợp 1 cặp; (P3) Dị hợp 2 cặp × Dị hợp 1 cặp; (P4) Dị hợp 1 cặp × Đồng hợp lặn. Phép lai nào cho đời con có số kiểu gene nhiều nhất xét trong tất cả các trường hợp trừ đột biến?', 3, 'Đáp án đề cương: phép lai 3.');
  n(S_TLN, 'Ở ruồi giấm, tính trạng râu ngắn là trội so với râu dài, mắt đỏ hạt dẻ là trội so với mắt đỏ hạt dè. Nếu cho cá thể cái có kiểu hình râu ngắn, mắt đỏ hạt dè được sinh ra từ cặp bố mẹ thuần chủng râu ngắn, mắt đỏ hạt dè và râu dài, mắt đỏ lai phân tích thì đời con sinh ra kiểu hình râu dài, mắt đỏ với tỉ lệ là bao nhiêu%(Kết quả thể hiện làm tròn 2 chữ số thập phân)?', 0.4, 'Theo hướng dẫn giải trên đề cương: 0,4.');

  // --- BÀI 12.1: ĐỘT BIẾN CẤU TRÚC NST ---
  curU = 'Bài 12.1 · Đột biến cấu trúc NST';

  // --- PHẦN I: TRẮC NGHIỆM BÀI 12.1 ---
  m(S_TN, 'Câu 2. Một NST có trình tự các gen là ABCDEFG•HI bị đột biến thành NST có trình tự các gen là ADCBEFG•HI. Đây là dạng đột biến nào?', ['Chuyển đoạn.', 'Lặp đoạn.', 'Đảo đoạn.', 'Mất đoạn.'], 2, 'Đoạn BCD quay ngược 180° thành DCB (giữ nguyên số lượng và thành phần gen) → Đột biến đảo đoạn.');
  m(S_TN, 'Câu 7. Hình dưới đây thể hiện đột biến cấu trúc nhiễm sắc thể dạng nào? NST bình thường [A|B|C|D•E|G|H|I|K|L|M] → NST đột biến [A|B|C|D•E|G|K|L|M]', ['Đảo đoạn.', 'Lặp đoạn.', 'Chuyển đoạn.', 'Mất đoạn.'], 3, 'NST đột biến bị mất đoạn mang gen H và I → Đột biến mất đoạn.');
  m(S_TN, 'Câu 8. Hình dưới đây thể hiện đột biến cấu trúc nhiễm sắc thể dạng nào? NST bình thường [A|B|C|D•E|G|H|I|K|L|M] → NST đột biến [A|B|C|B|C|D•E|G|H|I|K|L|M]', ['Đảo đoạn.', 'Lặp đoạn.', 'Chuyển đoạn.', 'Mất đoạn.'], 1, 'Đoạn BC được lặp lại thêm một lần trên NST → Đột biến lặp đoạn.');
  m(S_TN, 'Câu 9. Hình dưới đây thể hiện đột biến cấu trúc nhiễm sắc thể dạng nào? NST bình thường [N|O|P•Q|R|S|T|X|Y] → NST đột biến [N|O|P•Q|T|S|R|X|Y]', ['Đảo đoạn.', 'Lặp đoạn.', 'Chuyển đoạn.', 'Mất đoạn.'], 0, 'Đoạn RST đảo ngược thành TSR (ngoài tâm động) → Đột biến đảo đoạn.');
  m(S_TN, 'Câu 10. Hình dưới đây thể hiện đột biến cấu trúc nhiễm sắc thể dạng nào? NST bình thường [N|O|P•Q|R|S|T|X|Y] → NST đột biến [N|O|R|Q•P|S|T|X|Y]', ['Đảo đoạn quanh tâm.', 'Đảo đoạn ngoài tâm.', 'Chuyển đoạn.', 'Mất đoạn.'], 0, 'Đoạn P•QR chứa tâm động (•) bị quay 180° thành RQ•P → Đột biến đảo đoạn quanh tâm.');
  m(S_TN, 'Câu 11. Hình dưới đây thể hiện đột biến cấu trúc nhiễm sắc thể dạng nào? [A|B|C|D•E|G|H|I|K|L|M] & [N|O|P•Q|R|S|T|X|Y] → [C|D•E|G|H|I|K|L|M] & [A|B|N|O|P•Q|R|S|T|X|Y]', ['Đảo đoạn.', 'Lặp đoạn.', 'Chuyển đoạn không tương hỗ.', 'Chuyển đoạn tương hỗ.'], 2, 'Đoạn AB chuyển sang đầu NST khác mà không nhận lại đoạn nào → Chuyển đoạn không tương hỗ.');
  m(S_TN, 'Câu 13. Loại đột biến nào sau đây không làm thay đổi số lượng gene của nhiễm sắc thể?', ['Đảo đoạn.', 'Mất đoạn.', 'Lặp đoạn.', 'Chuyển đoạn không tương hỗ.'], 0, 'Đảo đoạn chỉ sắp xếp lại trật tự gen trên NST, không làm thêm hay bớt số lượng gen.');
  m(S_TN, 'Câu 15. Loại đột biến nào sau đây làm giảm độ dài của nhiễm sắc thể?', ['Lặp đoạn.', 'Đảo đoạn.', 'Mất đoạn.', 'Thêm một cặp nucleotide.'], 2, 'Mất đoạn làm mất đi một đoạn của NST nên làm NST ngắn lại (giảm độ dài).');
  m(S_TN, 'Câu 16. Dạng đột biến cấu trúc nhiễm sắc thể nào sau đây có thể làm cho hai allele của một gene cùng nằm trên một nhiễm sắc thể đơn?', ['Chuyển đoạn trong một nhiễm sắc thể.', 'Đảo đoạn.', 'Mất đoạn.', 'Lặp đoạn.'], 3, 'Lặp đoạn tạo thêm bản sao đoạn chứa gen, giúp hai allele của một gen có thể cùng nằm trên một NST đơn.');
  m(S_TN, 'Câu 18. Những dạng đột biến cấu trúc nhiễm sắc thể không làm thay đổi số lượng và thành phần gene trên một nhiễm sắc thể là', ['đảo đoạn và chuyển đoạn trên cùng một nhiễm sắc thể.', 'mất đoạn và lặp đoạn.', 'lặp đoạn và chuyển đoạn trên cùng một nhiễm sắc thể.', 'mất đoạn và đảo đoạn.'], 0, 'Đảo đoạn và chuyển đoạn trên cùng một NST chỉ đổi vị trí gen, giữ nguyên số lượng và thành phần gen của NST đó.');
  m(S_TN, 'Câu 23. Ở một loài, NST số 1 có trình tự sắp xếp các gene: ABCDEGH. Sau khi bị đột biến, NST này có cấu trúc ABGEDCH. Đây là dạng đột biến', ['lặp đoạn NST.', 'mất đoạn NST.', 'đảo đoạn NST.', 'chuyển đoạn NST.'], 2, 'Đoạn CDE đảo ngược thành EDC → Đảo đoạn NST.');
  m(S_TN, 'Câu 25. Loại đột biến cấu trúc nhiễm sắc thể thường ít ảnh hưởng đến sức sống của sinh vật là', ['mất đoạn.', 'lặp đoạn.', 'chuyển đoạn.', 'đảo đoạn.'], 3, 'Đảo đoạn không làm mất hay thêm vật chất di truyền nên thường ít ảnh hưởng đến sức sống.');
  m(S_TN, 'Câu 26. Loại đột biến nào sau đây thường không làm thay đổi số lượng và thành phần gene trên một nhiễm sắc thể?', ['Lặp đoạn NST.', 'Đảo đoạn NST.', 'Mất đoạn NST.', 'Chuyển đoạn giữa hai NST khác.'], 1, 'Đảo đoạn NST không làm thay đổi số lượng và thành phần gen trên NST.');
  m(S_TN, 'Câu 27. Sơ đồ sau minh hoạ cho các dạng đột biến cấu trúc NST nào?\n(1): ABCD.EFGH → ABGFE.DCH\n(2): ABCD.EFGH → AD.EFGBCH', ['(1): đảo đoạn chứa tâm động; (2): chuyển đoạn trong một NST.', '(1): chuyển đoạn không chứa tâm động; (2): chuyển đoạn trong một NST.', '(1): chuyển đoạn chứa tâm động; (2): đảo đoạn chứa tâm động.', '(1): đảo đoạn chứa tâm động; (2): đảo đoạn không chứa tâm động.'], 0, '(1) Đoạn CD.EFG chứa tâm động (.) bị đảo ngược thành GFE.DC; (2) Đoạn BC chuyển sang giữa G và H trên cùng NST.');
  m(S_TN, 'Câu 30. Khi nói về đột biến cấu trúc nhiễm sắc thể, phát biểu nào sau đây đúng?', ['Đột biến mất đoạn không làm thay đổi số lượng gene trên nhiễm sắc thể.', 'Đột biến cấu trúc nhiễm sắc thể chỉ xảy ra ở nhiễm sắc thể thường mà không xảy ra ở nhiễm sắc thể giới tính.', 'Đột biến đảo đoạn làm cho gene từ nhóm liên kết này chuyển sang nhóm liên kết khác.', 'Đột biến chuyển đoạn có thể không làm thay đổi số lượng và thành phần gene của một nhiễm sắc thể.'], 3, 'Chuyển đoạn trên cùng một NST có thể không làm thay đổi số lượng và thành phần gen của NST đó.');
  m(S_TN, 'Câu 32. Nhận định nào sau đây đúng về đột biến cấu trúc NST?', ['Mất đoạn NST dẫn tới mất gen, khi bị mất gen thì prôtêin của gen đó không được tạo ra nên có thể gây chết hoặc làm giảm sức sống của sinh vật.', 'Đột biến đảo đoạn làm thay đổi vị trí của gen trên NST nên có thể làm cho một gen đang hoạt động sẽ bị ngừng hoạt động hoặc ngược lại.', 'Chuyển đoạn được ứng dụng để chuyển gen kháng thuốc diệt cỏ từ cây thuốc lá sang bông và đậu tương, chuyển gen tổng hợp prôtêin người trong sữa cừu.', 'Ở đại mạch, đột biến lặp đoạn làm tăng hoạt tính của amilase nên đột biến lặp đoạn luôn làm tăng cường độ biểu hiện của tính trạng.'], 2, 'Đáp án đúng trên đề là C: chuyển đoạn được ứng dụng chuyển gen kháng thuốc diệt cỏ từ cây thuốc lá sang bông và đậu tương, chuyển gen tổng hợp prôtêin người trong sữa cừu.');

  // --- PHẦN II: ĐÚNG / SAI BÀI 12.1 ---
  t(S_DS, 'Câu 1. Mỗi nhận định sau là đúng hay sai khi nói về đột biến đảo đoạn?', [['a) Đột biến đảo đoạn có thể làm cho một gene nào đó đang hoạt động trở nên không hoạt động.', 1], ['b) Đột biến đảo đoạn có thể làm thay đổi chiều dài của phân tử DNA.', 0], ['c) Đột biến đảo đoạn có thể xảy ra ở cả thực vật và cả động vật.', 1], ['d) Đột biến đảo đoạn có thể sẽ dẫn tới làm phát sinh loài mới.', 1]], 'b) Sai vì đảo đoạn chỉ quay ngược đoạn NST/DNA, không làm thay đổi số lượng nucleotide nên không đổi chiều dài DNA.');
  t(S_DS, 'Câu 2. Mỗi nhận định sau là đúng hay sai khi nói về đột biến lặp đoạn nhiễm sắc thể?', [['a) Đột biến lặp đoạn có thể có hại cho thể đột biến.', 1], ['b) Đột biến lặp đoạn làm tăng chiều dài của nhiễm sắc thể.', 1], ['c) Đột biến lặp đoạn luôn làm tăng khả năng sinh sản của thể đột biến.', 0], ['d) Đột biến lặp đoạn dẫn đến lặp gene, tạo điều kiện cho đột biến gene.', 1]], 'c) Sai vì lặp đoạn gây mất cân bằng hệ gen nên thường làm giảm (không phải luôn tăng) khả năng sinh sản.');
  t(S_DS, 'Câu 3. Khi nói về đột biến cấu trúc nhiễm sắc thể, phát biểu nào đúng, phát biểu nào sai?', [['a) Đột biến cấu trúc nhiễm sắc thể chỉ xảy ra ở nhiễm sắc thể thường mà không xảy ra ở nhiễm sắc thể giới tính.', 0], ['b) Đột biến chuyển đoạn có thể không làm thay đổi số lượng và thành phần gene của một nhiễm sắc thể.', 1], ['c) Đột biến đảo đoạn làm cho gene từ nhóm liên kết này chuyển sang nhóm liên kết khác.', 0], ['d) Đột biến mất đoạn không làm thay đổi số lượng gene trên nhiễm sắc thể.', 0]], 'a) Sai vì xảy ra ở cả NST thường và NST giới tính; c) Sai vì đảo đoạn không chuyển gen sang nhóm liên kết khác; d) Sai vì mất đoạn làm giảm số lượng gen.');
  t(S_DS, 'Câu 4. Khi nói về hậu quả của các dạng đột biến cấu trúc nhiễm sắc thể, phát biểu nào đúng, phát biểu nào sai?', [['a) Làm thay đổi thành phần và số lượng gene trong nhóm gene liên kết.', 1], ['b) Làm cho một gene nào đó đang hoạt động có thể ngừng hoạt động.', 1], ['c) Làm thay đổi trình tự phân bố của các gene trên NST.', 1], ['d) Có thể làm giảm khả năng sinh sản của thể đột biến.', 1]], 'Cả 4 nhận định a, b, c, d đều là các hậu quả có thể xảy ra của đột biến cấu trúc NST.');
  t(S_DS, 'Câu 5. Ở người, một bệnh X liên quan đến đột biến chuyển đoạn trên NST số 22 và NST số 9 làm cho NST số 22 ngắn hơn bình thường. Khi nghiên cứu tế bào của 6 đứa trẻ từ (A) đến (G) bị bệnh X và bị thêm nhiều rối loạn khác, người ta tìm thấy vùng bị mất đoạn nhỏ trên nhiễm sắc thể 22 được thể hiện ở hình bên dưới. Phát biểu nào sau đây đúng hay sai?', [['a) Những trẻ bị bệnh X là do mất đoạn NST ở vị trí số 9.', 1], ['b) Tỉ lệ trẻ bị bệnh X ở nữ cao hơn ở nam.', 0], ['c) Trẻ (C) có thể biểu hiện nhiều rối loạn hơn các trẻ còn lại.', 1], ['d) Cả 6 trẻ này có thể đều bị ung thư máu ác tính.', 1]], 'Hướng dẫn giải:\na) Đúng.\nb) Sai. Vì đây là đột biến cấu trúc NST thường.\nc) Đúng. Vì trẻ (C) mất nhiều gene hơn các trẻ còn lại.\nd) Đúng. Vì mất đoạn ở NST số 22 gây ung thư máu ác tính.');
  t(S_DS, 'Câu 6. Khi nói về đột biến lặp đoạn, phát biểu nào sau đây đúng hay sai?', [['a) Dạng đột biến này không làm thay đổi số lượng NST trong tế bào.', 1], ['b) Dạng đột biến này được sử dụng để chuyển gene loài này sang loài khác.', 0], ['c) Dạng đột biến này không làm thay đổi hình thái của NST.', 0], ['d) Dạng đột biến này thường làm tăng lượng sản phẩm của gene.', 1]], 'b) Sai vì lặp đoạn không dùng để chuyển gen khác loài; c) Sai vì lặp đoạn làm NST dài ra nên làm thay đổi hình thái NST.');
  t(S_DS, 'Câu 7. Khi nói về đột biến NST, phát biểu nào sau đây đúng hay sai?', [['a) Đột biến NST là những biến đổi về cấu trúc hoặc số lượng của NST.', 1], ['b) Đột biến NST có 4 dạng là mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn.', 0], ['c) Tất cả các đột biến NST đều gây chết hoặc làm cho sinh vật giảm sức sống.', 0], ['d) Đột biến NST là nguồn nguyên liệu chủ yếu của quá trình tiến hoá.', 0]], 'Hướng dẫn giải:\na đúng.\nb sai vì có số lượng và cấu trúc.\nc sai vì một số đột biến chuyển đoạn NST nhỏ ít ảnh hưởng đến sức sống, có thể còn có lợi cho sinh vật. Các dạng đột biến đa bội không những ít ảnh hưởng đến sức sống mà còn làm cho quá trình tổng hợp chất hữu cơ tăng lên, trao đổi chất mạnh, cơ quan sinh dưỡng to, chống chịu tốt, năng suất cao.\nd sai ở chỗ: hầu hết đột biến NST là đột biến trội và thường ảnh hưởng đến sức sống, khả năng sinh sản của sinh vật nên không phải là nguồn nguyên liệu chủ yếu của quá trình tiến hóa. Đột biến gene mới là nguồn nguyên liệu của quá trình tiến hóa.');

  // --- PHẦN III: TRẢ LỜI NGẮN BÀI 12.1 ---
  n(S_TLN, 'Câu 1. Cho các dạng đột biến cấu trúc NST: đảo đoạn, mất đoạn, lặp đoạn và chuyển đoạn trên cùng một NST. Có bao nhiêu dạng đột biến kể trên không làm thay đổi số lượng và thành phần gene trên một NST?', 2, 'Đáp án: 2 (đảo đoạn và chuyển đoạn trên cùng một NST).');
  n(S_TLN, 'Câu 2. Đột biến cấu trúc NST có bao nhiêu dạng chính?', 4, 'Đáp án: 4 (mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn).');
  n(S_TLN, 'Câu 3. Cho các dạng đột biến cấu trúc NST: đảo đoạn không có tâm động, đảo đoạn có tâm động, mất đoạn, lặp đoạn và chuyển đoạn không tương hỗ. Có bao nhiêu dạng đột biến kể trên làm thay đổi hình dạng của NST?', 4, 'Hướng dẫn giải: 4 — trừ đảo đoạn không có tâm động.');
  n(S_TLN, 'Câu 5. Cho các dạng đột biến cấu trúc NST: đảo đoạn không có tâm động, đảo đoạn có tâm động, mất đoạn, lặp đoạn và chuyển đoạn không tương hỗ. Có bao nhiêu dạng đột biến kể trên làm NST dài hơn?', 2, 'Hướng dẫn giải: 2 — lặp đoạn và chuyển đoạn không tương hỗ (NST nhận thêm 1 đoạn).');
  n(S_TLN, 'Câu 6. Cho các dạng đột biến: đảo đoạn NST, mất đoạn NST, mất cặp NST, lặp đoạn NST, thêm cặp NST và chuyển đoạn NST. Ở kì đầu của giảm phân I, sự tiếp hợp và trao đổi chéo không cân giữa các đoạn chromatid cùng nguồn gốc trong cặp NST tương đồng sẽ dẫn tới mấy dạng đột biến kể trên?', 2, 'Đáp án: 2 (mất đoạn và lặp đoạn NST).');
  n(S_TLN, 'Câu 7. Có bao nhiêu dạng đột biến nào sau đây không làm thay đổi số lượng gene của nhóm liên kết?\n(1) Đột biến mất đoạn.\n(2) Đột biến lặp đoạn.\n(3) Đột biến đảo đoạn.\n(4) Đột biến chuyển đoạn trên cùng một NST.', 2, 'Đáp án: 2 (3, 4).');

  // --- BÀI 12.2: ĐỘT BIẾN SỐ LƯỢNG NST - ĐỘT BIẾN LỆCH BỘI ---
  curU = 'Bài 12.2 · Đột biến lệch bội';

  // --- PHẦN I: TRẮC NGHIỆM BÀI 12.2 ---
  m(S_TN, 'Câu 2. Một loài thực vật lưỡng bội 2n. Hợp tử của loài có bộ NST 2n + 1 phát triển thành thể đột biến nào sau đây?', ['Thể tam bội.', 'Thể một nhiễm.', 'Thể ba nhiễm.', 'Thể tứ bội.'], 2, 'Hợp tử có bộ NST 2n + 1 phát triển thành thể ba nhiễm (có 1 cặp NST gồm 3 chiếc).');
  m(S_TN, 'Câu 3. Một tế bào sinh dưỡng của loài (2n = 14) thực hiện nguyên phân một lần. Ở kì sau của quá trình phân bào này có một NST không phân li, các NST khác phân li bình thường. Nhận định nào sau đây đúng về các tế bào con tạo ra?', ['Một tế bào có 14 NST và một tế bào có 13 NST.', 'Một tế bào có 13 NST và một tế bào có 15 NST.', 'Cả hai tế bào đều có 14 NST.', 'Một tế bào có 16 NST và một tế bào có 12 NST.'], 1, 'Một NST không phân li đi hết về 1 cực tạo tế bào 2n + 1 = 15 NST và tế bào 2n - 1 = 13 NST.');
  m(S_TN, 'Câu 4. Ở cà chua có bộ nhiễm sắc thể 2n = 24. Số lượng nhiễm sắc thể có trong một tế bào của thể ba thuộc loài này là', ['25.', '22.', '36.', '23.'], 0, 'Thể ba có bộ NST 2n + 1 = 24 + 1 = 25 NST.');
  m(S_TN, 'Câu 5. Giả sử 1 loài sinh vật có bộ NST 2n = 8; các cặp NST được kí hiệu là A, a; B, b; D, d và E, e. Cá thể có bộ NST nào sau đây là thể ba?', ['AabDdEe.', 'aaBbddee.', 'AABbddee.', 'AaaBBddee.'], 3, 'Thể ba có 1 cặp NST gồm 3 chiếc (Aaa) và các cặp còn lại có 2 chiếc.');
  m(S_TN, 'Câu 6. Hình dưới mô tả bộ NST lưỡng bội (2n) bình thường sau khi bị đột biến số lượng NST tạo thành thể đột biến (a), thể đột biến (a) là', ['thể khuyết nhiễm.', 'thể một nhiễm.', 'thể ba nhiễm.', 'thể bốn nhiễm.'], 2, 'Cặp NST số 1 có 3 chiếc (2n + 1) → Thể ba nhiễm.');
  m(S_TN, 'Câu 8. Một loài thực vật có 10 nhóm gen liên kết. Số lượng nhiễm sắc thể có trong tế bào sinh dưỡng của thể một nhiễm, thể ba nhiễm thuộc loài này lần lượt là', ['9 và 11.', '11 và 9.', '19 và 21.', '21 và 19.'], 2, '10 nhóm gen liên kết → n = 10 → 2n = 20. Thể một nhiễm: 2n - 1 = 19; thể ba nhiễm: 2n + 1 = 21.');
  m(S_TN, 'Câu 9. Một người phụ nữ trong tế bào sinh dưỡng có 47 nhiễm sắc thể. Trong đó, nhiễm sắc thể số 21 có ba chiếc. Người này bị bệnh hoặc hội chứng nào sau đây?', ['Turner.', 'Down.', 'Phenylketone niệu.', 'Ung thư máu.'], 1, 'Có 3 NST số 21 (2n + 1 = 47) → Hội chứng Down.');
  m(S_TN, 'Câu 10. Hình dưới mô tả bộ NST lưỡng bội (2n) bình thường sau khi bị đột biến số lượng NST tạo thành thể đột biến (d) là', ['thể khuyết nhiễm.', 'thể một nhiễm.', 'thể ba nhiễm.', 'thể bốn nhiễm.'], 1, 'Cặp NST số 2 bị mất 1 chiếc (2n - 1) → Thể một nhiễm.');
  m(S_TN, 'Câu 11. Một loài sinh vật có bộ nhiễm sắc thể lưỡng bội 2n. Tế bào sinh dưỡng của thể một nhiễm thuộc loài này có bộ nhiễm sắc thể là', ['n - 1.', '2n - 1.', 'c + 1.', '2n + 1.'], 1, 'Thể một nhiễm có bộ NST là 2n - 1.');
  m(S_TN, 'Câu 12. Người mắc hội chứng bệnh nào sau đây là thể một nhiễm?', ['Hội chứng Down.', 'Hội chứng Klinefelter.', 'Hội chứng Turner.', 'Hội chứng AIDS.'], 2, 'Hội chứng Turner (XO) ở nữ có 45 NST (2n - 1) nên là thể một nhiễm.');
  m(S_TN, 'Câu 13. Hợp tử được hình thành trong trường hợp nào sau đây có thể phát triển thành thể một nhiễm?', ['Giao tử n kết hợp với giao tử n.', 'Giao tử n kết hợp với giao tử n - 1.', 'Giao tử 2n kết hợp với giao tử 2n.', 'Giao tử n kết hợp với giao tử 2n.'], 1, 'n + (n - 1) = 2n - 1 → thể một nhiễm.');
  m(S_TN, 'Câu 14. Hình dưới mô tả bộ NST của người bị hội chứng Edwards, loại đột biến số lượng NST của hội chứng này là', ['thể khuyết nhiễm.', 'thể một nhiễm.', 'thể ba nhiễm.', 'thể bốn nhiễm.'], 2, 'Hội chứng Edwards có 3 NST số 18 (2n + 1) → Thể ba nhiễm.');
  m(S_TN, 'Câu 15. Hình dưới mô tả bộ NST của người bị hội chứng Klinefelter, loại đột biến số lượng NST của hội chứng này là', ['thể khuyết nhiễm.', 'thể một nhiễm.', 'thể ba nhiễm.', 'thể bốn nhiễm.'], 2, 'Hội chứng Klinefelter (XXY) có 3 NST giới tính (2n + 1) → Thể ba nhiễm.');
  m(S_TN, 'Câu 16. Hình dưới mô tả bộ NST của người bị hội chứng Turner, loại đột biến số lượng NST của hội chứng này là', ['thể khuyết nhiễm.', 'thể một nhiễm.', 'thể ba nhiễm.', 'thể bốn nhiễm.'], 1, 'Hội chứng Turner (XO) thiếu 1 NST giới tính (2n - 1) → Thể một nhiễm.');
  m(S_TN, 'Câu 17. Hình dưới mô tả bộ NST lưỡng bội (2n) bình thường sau khi bị đột biến số lượng NST tạo thành thể đột biến (a), thể đột biến (b) là', ['thể khuyết nhiễm.', 'thể một nhiễm.', 'thể ba nhiễm.', 'thể bốn nhiễm.'], 2, 'Thể đột biến (b) có thêm 1 NST ở cặp số 2 (2n + 1) → Thể ba nhiễm.');
  m(S_TN, 'Câu 18. Hình dưới mô tả cơ chế hình thành hợp tử từ các giao tử đực và cái, hợp tử hình số mấy sẽ hình thành thể ba nhiễm?', ['Hợp tử 1.', 'Hợp tử 2.', 'Hợp tử 3.', 'Hợp tử 4.'], 1, 'Hợp tử 2 được tạo từ giao tử (n + 1) kết hợp với giao tử (n) → 2n + 1 (thể ba nhiễm).');
  m(S_TN, 'Câu 20. Có bao nhiêu trường hợp dưới đây là hội chứng ở người dạng thể ba?\nI. Hội chứng Down.\nII. Hội chứng Klinefelter.\nIII. Hội chứng Turner.\nIV. Hội chứng AIDS.', ['4', '2', '3', '1'], 1, 'Hướng dẫn giải:\n- I, II đúng.\n- I. Hội chứng Down là người mà trong tế bào sinh dưỡng có bộ NST chứa 3 NST thứ 21.\n- II. Hội chứng Klinefelter là người mà trong tế bào sinh dưỡng bộ NST chứa 3 NST giới tính XXY.\n- III. Turner là hội chứng bệnh do thiếu 1 NST X trong cặp NST giới tính ở giới XX tạo thành thể đột biến XO. IV. AIDS là hội chứng suy giảm miễn dịch do virut HIV gây nên.');
  m(S_TN, 'Câu 21. Một thể đột biến được gọi là thể ba nhiễm nếu trong tế bào sinh dưỡng', ['có một cặp NST chứa 3 chiếc, các cặp NST còn lại đều có 2 chiếc.', 'NST tồn tại thành từng bộ 4 chiếc.', 'có một cặp gồm 1 NST, các cặp còn lại đều có 2 chiếc.', 'NST tồn tại thành từng bộ 3 chiếc.'], 0, 'Thể ba nhiễm (2n + 1) có 1 cặp NST gồm 3 chiếc, các cặp khác vẫn bình thường (2 chiếc).');
  m(S_TN, 'Câu 24. Một thể đột biến được gọi là thể một nếu trong tế bào sinh dưỡng có ...(1)... cặp NST chứa ...(2)... chiếc, các cặp NST còn lại đều có hai chiếc. Các từ/cụm từ cần điền vào vị trí (1), (2) lần lượt là', ['1 – một; 2 – một.', '1 – một; 2 – ba.', '1 – ba; 2 – một.', '1 – ba; 2 – ba.'], 0, 'Thể một (2n - 1) có 1 cặp NST chỉ gồm 1 chiếc, các cặp còn lại có 2 chiếc.');
  m(S_TN, 'Câu 26. Một loài thực vật có 4 cặp nhiễm sắc thể được kí hiệu là Aa, Bb, Dd và Ee. Trong các cơ thể có bộ nhiễm sắc thể sau đây, có bao nhiêu thể một?\nI- AaBbDdEe.\nII- AaBbdEe.\nIII- AaBbDddEe.\nIV- AaBbDdEee.\nV- AaBbDdDe.\nVI- AaaBbDdEe.', ['4', '2', '5', '1'], 1, 'Hướng dẫn giải:\nThể một bao gồm II, V.\nI là thể lưỡng bội;\nIII, IV, VI là các thể ba.');

  // --- PHẦN II: ĐÚNG / SAI BÀI 12.2 ---
  t(S_DS, 'Câu 3. Mỗi nhận định sau là đúng hay sai khi nói về đột biến lệch bội?', [['a) Đột biến lệch bội có thể phát sinh trong nguyên phân hoặc trong giảm phân.', 1], ['b) Đột biến lệch bội làm thay đổi số lượng ở một cặp hoặc một số cặp nhiễm sắc thể.', 1], ['c) Đột biến lệch bội chỉ xảy ra ở nhiễm sắc thể thường, không xảy ra ở nhiễm sắc thể giới tính.', 0], ['d) Đột biến lệch bội xảy ra do rối loạn phân bào làm cho một hoặc một số cặp nhiễm sắc thể không thể phân li.', 1]], 'c) Sai vì đột biến lệch bội xảy ra ở cả NST thường và NST giới tính.');
  t(S_DS, 'Câu 4. Một học sinh làm tiêu bản châu chấu đực, quan sát hình thái và số lượng nhiễm sắc thể dưới kính hiển vi thấy có 23 nhiễm sắc thể. Xét các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?', [['a) Đây là đột biến tam bội.', 0], ['b) Bộ nhiễm sắc thể của loài 2n = 24.', 1], ['c) Đây là đột biến lệch bội dạng 2n - 1.', 0], ['d) Cặp nhiễm sắc thể giới tính ở châu chấu đực là XY.', 0]], 'Hướng dẫn giải:\n- b đúng vì NST giới tính của châu chấu đực là XO, có 23 NST → 2n = 24.');
  t(S_DS, 'Câu 5. Một loài có bộ nhiễm sắc thể lưỡng bội 2n = 14, phát biểu nào sau đây đúng hay sai?', [['a) Ở loài này có tối đa 8 loại đột biến thể ba.', 0], ['b) Một tế bào của đột biến thể ba tiến hành nguyên phân; ở kì sau có 30 nhiễm sắc thể đơn.', 1], ['c) Một thể đột biến của loài này bị mất 1 đoạn ở nhiễm sắc thể số 1, lặp một đoạn ở nhiễm sắc thể số 3, đảo một đoạn ở nhiễm sắc thể số 4, khi giảm phân bình thường sẽ có 1/8 giao tử không mang đột biến.', 1], ['d) Một cá thể mang đột biến thể ba tiến hành giảm phân tạo giao tử, tính theo lí thuyết, tỉ lệ giao tử (n) được tạo ra là 1/8.', 0]], 'Hướng dẫn giải:\n- 2n = 14 → n = 7.\n- Xét các phát biểu:\na sai, chỉ có tối đa 7 loại đột biến thể ba.\nb đúng, thể ba có 2n + 1 = 15 NST ở kì sau số NST đơn là 30.\nc. đúng, mỗi cặp cho 1/2 số giao tử bình thường vậy tỷ lệ giao tử bình thường (không mang cả 3 đột biến) là (1/2)^3 = 1/8.\nd. sai, tỷ lệ giao tử n là 1/2.');

  // --- PHẦN III: TRẢ LỜI NGẮN BÀI 12.2 ---
  n(S_TLN, 'Câu 1. Cho các hội chứng: Down, Klinefelter, Turner và AIDS. Có bao nhiêu hội chứng là hội chứng ở người dạng thể ba nhiễm?', 2, 'Đáp án là: 2 (hội chứng Down và Klinefelter).');
  n(S_TLN, 'Câu 2. Một loài sinh vật có bộ nhiễm sắc thể lưỡng bội 2n = 24. Tế bào sinh dưỡng của thể không nhiễm thuộc loài này có số lượng nhiễm sắc thể là bao nhiêu?', 22, 'Thể không nhiễm có bộ NST 2n - 2 = 24 - 2 = 22.');
  n(S_TLN, 'Câu 3. Cho các thể đột biến: thể không, thể một, thể ba và thể tứ bội. Có bao nhiêu thể đột biến là thể lệch bội?', 3, 'Đáp án là: 3 (thể không, thể một và thể ba).');
  n(S_TLN, 'Câu 4. Cho các thể đột biến: thể không, thể một, thể ba, thể bốn và thể ba kép. Có bao nhiêu thể đột biến có số lượng NST là số lẻ?', 2, 'Đáp án là: 2 (thể một và thể ba).');
  n(S_TLN, 'Câu 5. Cho các thể đột biến: thể không nhiễm, thể một nhiễm, thể ba nhiễm, thể bốn nhiễm và thể ba nhiễm kép. Có bao nhiêu thể đột biến có số lượng NST là số chẵn?', 3, 'Đáp án là: 3 (thể không nhiễm, thể bốn nhiễm và thể ba kép).');
  n(S_TLN, 'Câu 6. Một loài thực vật có 4 cặp nhiễm sắc thể được kí hiệu là Aa, Bb, Dd và Ee. Trong các cơ thể có bộ nhiễm sắc thể sau đây, có bao nhiêu thể một nhiễm?\n(1) AaBbDdEe.\n(2) AaBbdEe.\n(3) AaBbDddEe.\n(4) AaBbDdEee.\n(5) AaBbDdDe.\n(6) AaaBbDdEe.', 2, 'Đáp án là: 2 (2 và 5).');

  // --- BÀI 12.3: ĐỘT BIẾN SỐ LƯỢNG NST - ĐỘT BIẾN ĐA BỘI ---
  curU = 'Bài 12.3 · Đột biến đa bội';

  // --- PHẦN I: TRẮC NGHIỆM BÀI 12.3 ---
  m(S_TN, 'Câu 1. Một loài thực vật có bộ NST lưỡng bội 2n. Cây tứ bội được phát sinh từ loài này có bộ NST là', ['4n.', 'n.', '2n.', '3n.'], 0, 'Cây tứ bội (tự đa bội chẵn) có bộ NST gấp 4 lần bộ đơn bội: 4n.');
  m(S_TN, 'Câu 2. Một loài có bộ nhiễm sắc thể 2n = 24. Thể tam bội của loài này có số lượng nhiễm sắc thể là', ['36.', '72.', '12.', '25.'], 0, 'Hướng dẫn giải:\nPhương pháp: Tam bội có bộ NST: 3n.\nVới 2n = 24 → n = 12 → 3n = 36.');
  m(S_TN, 'Câu 3. Ở lúa có bộ NST 2n = 24. Tế bào nào sau đây là thể tứ bội?', ['Tế bào có 25 NST.', 'Tế bào có 48 NST.', 'Tế bào có 36 NST.', 'Tế bào có 23 NST.'], 1, 'Thể tứ bội có bộ NST 4n = 2 × 2n = 2 × 24 = 48 NST.');
  m(S_TN, 'Câu 4. Theo lý thuyết phương pháp gây đột biến tự đa bội, từ các tế bào thực vật có kiểu gen AA, Aa, aa không tạo ra được tế bào tứ bội có kiểu gen nào đây?', ['AAAa', 'AAAA', 'AAaa', 'aaaa'], 0, 'Gây tự đa bội (gấp đôi bộ NST): AA → AAAA; Aa → AAaa; aa → aaaa. Không tạo ra được kiểu gen AAAa.');
  m(S_TN, 'Câu 5. Một số trường hợp đột biến số lượng NST có thể tạo nên giống mới có khả năng sinh sản hữu tính là', ['tự đa bội; dị đa bội.', 'đa bội chẵn; dị đa bội.', 'lệch bội; tự đa bội.', 'đa bội chẵn; tự đa bội.'], 1, 'Hướng dẫn giải:\nPhương pháp: Các thể đột biến số lượng NST có thể sinh sản hữu tính là: đa bội chẵn, song nhị bội.\nCách giải: Một số trường hợp đột biến số lượng NST có thể tạo nên giống mới có khả năng sinh sản hữu tính là đa bội chẵn; dị đa bội. Thể tự đa bội như tam bội không thể sinh sản hữu tính.');
  m(S_TN, 'Câu 6. Cây dưa hấu tam bội có số NST trong mỗi tế bào sinh dưỡng là', ['2n + 1.', '4n.', '3n.', '2n - 1.'], 2, 'Thể tam bội có bộ NST trong mỗi tế bào sinh dưỡng là 3n.');
  m(S_TN, 'Câu 7. Hình bên mô tả cơ chế hình thành thể đột biến đa bội từ tế bào lưỡng bội 2n ban đầu, thể đột biến A là', ['thể dị đa bội.', 'thể lưỡng bội.', 'thể tam bội.', 'thể tứ bội'], 3, 'Tế bào 2n nhân đôi NST nhưng không phân chia tế bào chất (thoi phân bào không hình thành) tạo ra tế bào tứ bội (4n).');
  m(S_TN, 'Câu 8. Từ sơ đồ kiểu nhân sau, dạng đột biến số lượng nhiễm sắc thể đã xảy ra là', ['thể một kép.', 'thể ba kép.', 'thể tam bội.', 'thể tứ bội.'], 3, 'Ở kiểu nhân đột biến, mỗi nhóm NST tương đồng đều gồm 4 chiếc (gấp đôi so với 2 chiếc ở kiểu nhân bình thường 2n) → thể tứ bội (4n).');
  m(S_TN, 'Câu 9. Nguyên nhân làm cho thể đa bội ít gặp ở động vật là do', ['đa số các động vật không có khả năng sinh sản sinh dưỡng.', 'động vật không tạo được giao tử có khả năng sống và thụ tinh.', 'trong thiên nhiên động vật ít khi bị đột biến hơn so với thực vật.', 'cơ chế xác định giới tính bị rối loạn ảnh hưởng đến quá trình sinh sản.'], 3, 'Ở động vật, cơ chế xác định giới tính dựa vào sự cân bằng giữa NST giới tính và NST thường; đa bội hóa làm rối loạn cơ chế này và thường gây chết.');
  m(S_TN, 'Câu 10. Thể tứ bội và thể song nhị bội có điểm khác nhau cơ bản là', ['chỉ có thể song nhị bội có khả năng duy trì nòi giống.', 'thể tứ bội có khả năng hữu thụ còn thể song nhị bội thường bất thụ.', 'thể tứ bội là kết quả của các tác nhân gây đột biến nhân tạo, thể song nhị bội là kết quả của lai xa và đa bội hoá tự nhiên.', 'thể tứ bội có bộ NST là bội số của bộ NST đơn bội (đa bội cùng nguồn), thể song nhị bội gồm 2 bộ NST lưỡng bội (đa bội khác nguồn).'], 3, 'Thể tứ bội (4n) là tự đa bội (đa bội cùng nguồn), còn thể song nhị bội (2nA + 2nB) là dị đa bội (đa bội khác nguồn).');
  m(S_TN, 'Câu 11. Một loài thực vật lưỡng bội có 12 nhóm gen liên kết. Người ta quan sát thấy bộ nhiễm sắc thể của một thể đột biến có 48 nhiễm sắc thể. Đây là thể đột biến thuộc dạng', ['đột biến cấu trúc NST.', 'đột biến gen.', 'đột biến tự đa bội.', 'đột biến dị đa bội.'], 2, '12 nhóm gen liên kết → n = 12 → 2n = 24. Thể đột biến có 48 NST = 4n → đột biến tự đa bội (thể tứ bội).');
  m(S_TN, 'Câu 12. Khi nói về đột biến nhiễm sắc thể, nhận định nào sau đây đúng?', ['Nếu tất cả các nhiễm sắc thể không phân li ở lần nguyên phân đầu tiên của hợp tử thì có thể tạo thể tứ bội.', 'Sự không phân li một hoặc một số cặp nhiễm sắc thể trong quá trình nguyên phân ở các tế bào sinh dưỡng có thể hình thành thể tứ bội.', 'Dạng đột biến dẫn tới sự trao đổi đoạn trong một nhiễm sắc thể hoặc giữa các nhiễm sắc thể không tương đồng gọi là đột biến đảo đoạn.', 'Trong quá trình phân bào giảm phân một cặp nhiễm sắc thể không phân li tạo giao tử đột biến, giao tử này kết hợp với giao tử bình thường có thể tạo ra thể đa bội.'], 0, 'Hợp tử 2n nhân đôi NST thành 4n nhưng tất cả các NST không phân li ở lần nguyên phân đầu tiên sẽ tạo tế bào 4n phát triển thành thể tứ bội.');
  m(S_TN, 'Câu 13. Một loài thực vật có bộ nhiễm sắc thể lưỡng bội 2n. Cây tam bội được phát sinh từ loài này có bộ nhiễm sắc thể là', ['4n.', '3n.', 'n.', '2n.'], 1, 'Cây tam bội phát sinh từ loài 2n có bộ nhiễm sắc thể là 3n.');
  m(S_TN, 'Câu 14. Hợp tử được hình thành trong trường hợp nào sau đây có thể phát triển thành thể tam bội?', ['Giao tử (n) kết hợp với giao tử (n + 1).', 'Giao tử (n) kết hợp với giao tử (2n).', 'Giao tử (n) kết hợp với giao tử (n - 1).', 'Giao tử (2n) kết hợp với giao tử (2n).'], 1, 'Giao tử đơn bội (n) kết hợp với giao tử lưỡng bội (2n) tạo hợp tử 3n phát triển thành thể tam bội.');
  m(S_TN, 'Câu 15. Một loài thực vật có bộ nhiễm sắc thể lưỡng bội 2n = 24. Trong tế bào sinh dưỡng của cây đột biến dạng tam bội được phát sinh từ loài này chứa bao nhiêu NST?', ['25.', '48.', '12.', '36.'], 3, '2n = 24 → n = 12. Thể tam bội có bộ NST 3n = 3 × 12 = 36 NST.');
  m(S_TN, 'Câu 16. Dùng colchicin xử lí hợp tử có kiểu gen AaBb, sau đó cho phát triển thành cây hoàn chỉnh thì có thể tạo ra được thể tứ bội có kiểu gen', ['AaaaBBbb.', 'AAAaBBbb.', 'AAaaBBbb.', 'AAaaBbbb.'], 2, 'Colchicin gây gấp đôi toàn bộ bộ NST của hợp tử AaBb tạo thành kiểu gen tứ bội AAaaBBbb.');
  m(S_TN, 'Câu 17. Một loài thực vật có cơ quan sinh dưỡng lớn, phát triển khỏe, chống chịu tốt có thể là kết quả của đột biến nào sau đây?', ['Lệch bội.', 'Đa bội.', 'Đơn bội.', 'Lưỡng bội.'], 1, 'Thể đa bội có hàm lượng DNA tăng gấp bội nên tế bào to, cơ quan sinh dưỡng lớn, phát triển khỏe và chống chịu tốt.');
  m(S_TN, 'Câu 18. Một thể đột biến được gọi là thể tam bội nếu', ['trong mỗi tế bào sinh dưỡng, NST tồn tại thành từng bộ 3 chiếc có hình dạng khác nhau.', 'trong mỗi tế bào sinh dưỡng, NST tồn tại thành từng bộ 3 chiếc có hình dạng giống nhau.', 'cơ thể không có khả năng sinh sản hữu tính, chỉ có thể sinh sản vô tính.', 'trong mỗi tế bào sinh dưỡng, NST tồn tại thành từng bộ 2 chiếc có hình dạng giống nhau.'], 1, 'Hướng dẫn giải:\n- Thể tam bội (3n): tế bào chứa số NST tăng gấp 3 lần số đơn bội NST, hay mỗi NST tồn tại thành từng gồm 3 chiếc có hình dạng giống nhau.\n- A. Sai. Đa bội lẻ (3n, 5n,...) cơ thể không có khả năng sinh sản hữu tính, chỉ có thể sinh sản vô tính.\n- C. Sai. Đó là bộ nhiễm sắc thể lưỡng bội.\n- D. Sai. NST tồn tại thành từng bộ có hình dạng giống nhau.\n→ Đáp án B.');
  m(S_TN, 'Câu 19. Khi nói về đột biến số lượng NST, phát biểu nào sau đây sai?', ['Colchicin cản trở sự hình thành thoi vô sắc nên dẫn tới làm phát sinh đột biến đa bội.', 'Các đột biến số lượng NST đều làm tăng hàm lượng ADN ở trong nhân tế bào.', 'Đột biến đa bội lẻ thường không có khả năng sinh sản hữu tính.', 'Đột biến lệch bội dạng thể một có n số cao hơn đột biến lệch bội dạng thể không.'], 1, 'Hướng dẫn giải:\nTrong 4 Đáp án nêu trên thì Đáp án B có nội dung sai vì: trong các dạng đột biến số lượng NST thì chỉ có đột biến đa bội làm tăng hàm lượng ADN còn đột biến lệch bội có thể làm giảm số lượng NST nên làm giảm hàm lượng ADN.');
  m(S_TN, 'Câu 20. Khi nói về thể tự đa bội, phát biểu nào sau đây đúng?', ['Giao tử của thể tự đa bội chứa bộ NST lưỡng bội (2n).', 'Thể tự đa bội vẫn có khả năng sinh sản hữu tính bình thường.', 'Thể tự đa bội thường có các cơ quan sinh dưỡng to, chống chịu tốt.', 'Thể tự đa bội là kết quả của phép lai xa và đa bội hóa.'], 2, 'Hướng dẫn giải:\n- Phát biểu A sai vì thể tự đa bội dạng đa bội lẻ thường không có khả năng sinh sản hữu tính.\n- Phát biểu B sai vì lai xa kèm đa bội hóa chỉ tạo ra cơ thể dị đa bội.\n- Phát biểu D sai vì tùy vào thể tự đa bội đó có bộ NST là 3n, 4n, 5n, 6n, 7n, 8n.... mà chúng giảm phân cho giao tử chứa bộ NST tương ứng bao nhiêu.');
  m(S_TN, 'Câu 21. Một loài thực vật có 4 cặp nhiễm sắc thể được kí hiệu là Aa, Bb, Dd và Ee. Trong các cơ thể có bộ nhiễm sắc thể sau đây, có bao nhiêu thể đa bội?\nI- AaaBbbDddEee.\nII- AaBbdEe.\nIII- AaBbDddEe.\nIV- AaBbDdEee.\nV- AaBbDde.\nVI- AaaBbDdEe.', ['3', '4', '1', '2'], 2, 'Chỉ có I (AaaBbbDddEee = 3n) là thể đa bội (tam bội); II, V là thể một (2n - 1); III, IV, VI là thể ba (2n + 1).');
  m(S_TN, 'Câu 22. Một loài thực vật có 3 cặp nhiễm sắc thể được kí hiệu là Aa, Bb và Dd. Trong các cơ thể có bộ nhiễm sắc thể sau đây, có bao nhiêu thể đa bội?\nI- AAAaBBbbDDdd.\nII- AAaBBbDDd.\nIII- ABbDd\nIV- AaaBBbDDD.\nV- AaBbbDd\nVI- AAaBbDD.', ['3', '4', '1', '2'], 0, 'Hướng dẫn giải:\n- I, II, IV là thể đa bội. → Đáp án A (I là 4n; II và IV là 3n). III là thể một nhiễm; V, VI là thể ba nhiễm.');
  m(S_TN, 'Câu 23. Một loài thực vật lưỡng bội có 4 nhóm gen liên kết. Giả sử có 8 thể đột biến kí hiệu từ (1) đến (8) mà số NST ở trạng thái chưa nhân đôi có trong mỗi tế bào sinh dưỡng của mỗi thể đột biến là\n(1). 8 NST.    (2). 12 NST.    (3). 16 NST.    (4). 4 NST.\n(5). 20 NST.   (6). 28 NST.    (7). 32 NST.    (8). 24 NST.\nTrong 8 thể đột biến trên, có bao nhiêu thể đột biến là đa bội chẵn?', ['5.', '4.', '3.', '2.'], 2, 'Hướng dẫn giải:\nThể đa bội chẵn có dạng: 4n, 6n, 8n,...\nCó 4 nhóm gen liên kết → n = 4. Các thể đa bội chẵn là: (3) 16 NST = 4n, (7) 32 NST = 8n, (8) 24 NST = 6n.');
  m(S_TN, 'Câu 24. Khi nói về đột biến đa bội, phát biểu nào sau đây sai?', ['Thể đột biến đa bội bị cách li sinh sản với các dạng lưỡng bội sinh ra nó.', 'Thể tam bội có hàm lượng ADN ở trong nhân tế bào tăng lên gấp 3 lần so với dạng đơn bội.', 'Hầu hết các đột biến đa bội lẻ đều không có khả năng sinh sản hữu tính (bị bất thụ).', 'Trong tự nhiên, cả thực vật và động vật đều có thể đột biến tứ bội với tỉ lệ như nhau.'], 3, 'Hướng dẫn giải:\n- Trong 4 phát biểu nói trên thì chỉ có phát biểu D là sai. Vì hầu hết các đa bội ở động vật đều gây chết cho nên trong tự nhiên rất ít gặp thể đột biến đa bội. → Đáp án D.\n- A: Thể đột biến đa bội bị cách li sinh sản với các dạng lưỡng bội sinh ra nó do con lai bất thụ.\n- B: Thể tam bội là 3n nên có hàm lượng ADN gấp 3 lần n.\n- C: Đột biến đa bội lẻ không tồn tại thành cặp tương đồng nên cản trở giảm phân tạo giao tử → bị bất thụ.');
  m(S_TN, 'Câu 25. Khi nói về đột biến số lượng nhiễm sắc thể, phát biểu nào sau đây đúng?', ['Thể lệch bội có hàm lượng ADN trong nhân tế bào tăng lên gấp bội.', 'Các thể đa bội đều không có khả năng sinh sản hữu tính.', 'Sử dụng colchicin để ức chế quá trình hình thành thoi phân bào có thể gây đột biến đa bội ở thực vật.', 'Sự không phân li của 1 nhiễm sắc thể trong nguyên phân của tế bào xôma ở một cơ thể luôn tạo ra thể ba.'], 2, 'Hướng dẫn giải:\n- A sai. Vì thể lệch bội chỉ thay đổi NST ở một hoặc một số cặp cho nên có hàm lượng ADN trong nhân tế bào tăng lên hoặc giảm bớt.\n- B sai. Vì các thể đa bội chẵn có khả năng sinh sản hữu tính.\n- C đúng. Vì colchicin ức chế quá trình hình thành thoi phân bào có thể gây đột biến đa bội ở thực vật.\n- D sai. Vì sự không phân li của 1 nhiễm sắc thể trong nguyên phân của tế bào xôma ở một cơ thể có thể tạo ra đột biến thể khảm 3 nhiễm.');
  m(S_TN, 'Câu 26. Ở một loài thực vật lưỡng bội có 6 nhóm gene liên kết. Xét 3 thể đột biến số lượng nhiễm sắc thể là thể một, thể ba và thể tam bội. Số lượng nhiễm sắc thể có trong mỗi tế bào của mỗi thể đột biến theo thứ tự là', ['5, 7, 9.', '22, 26, 36.', '10, 14, 18.', '11, 13, 18.'], 3, '6 nhóm gene liên kết → n = 6 → 2n = 12. Thể một: 2n - 1 = 11; thể ba: 2n + 1 = 13; thể tam bội: 3n = 18.');
  m(S_TN, 'Câu 27. Khi nói về đột biến số lượng nhiễm sắc thể, phát biểu nào sau đây sai?', ['Đột biến số lượng NST sẽ làm thay đổi số lượng gen có trên mỗi NST.', 'Các đột biến dị bội và đa bội thường gặp ở thực vật hơn là ở động vật.', 'Các thể song nhị bội thường hữu thụ do tất cả NST đơn đều có NST tương đồng với nó.', 'Đột biến lệch bội không làm thay đổi cấu trúc của các nhóm gen liên kết.'], 0, 'Hướng dẫn giải:\nPhương pháp: Đột biến số lượng NST là dạng đột biến làm thay đổi số lượng NST trong tế bào.\nCách giải: A sai, đột biến NST không làm thay đổi số lượng gen có trên mỗi NST.');
  m(S_TN, 'Câu 28. Trong lai tế bào, nuôi cấy 2 dòng tế bào khác loài trong 1 môi trường dinh dưỡng, chúng có thể kết hợp lại với nhau thành tế bào lai chứa bộ gen của 2 loài bố mẹ. Tế bào lai phát triển thành cây lai thuộc thể đột biến nào?', ['sinh dưỡng.', 'đa bội.', 'tứ bội.', 'song nhị bội.'], 3, 'Hướng dẫn giải:\nLai tế bào sẽ tạo ra tế bào lai mang bộ NST của 2 loài. Khi nuôi cấy tế bào lai này ta thu được thể song nhị bội.');
  m(S_TN, 'Câu 29. Ở nhóm loài dương xỉ và thực vật có hoa, dạng đột biến nào sau đây thường nhanh chóng làm phát sinh loài mới?', ['Tứ bội.', 'Lệch bội.', 'Dị đa bội.', 'Đảo đoạn NST.'], 2, 'Lai xa kèm đa bội hóa tạo thể dị đa bội (song nhị bội) hữu thụ và cách li sinh sản ngay với hai loài bố mẹ nên nhanh chóng hình thành loài mới.');
  m(S_TN, 'Câu 30. Giả sử loài thực vật A có bộ NST 2n = 18, loài thực vật B có bộ NST 2n = 18. Theo lí thuyết, tế bào sinh dưỡng của thể song nhị bội được tạo ra từ 2 loài này có số lượng NST là', ['18.', '16.', '32.', '36.'], 3, 'Hướng dẫn giải:\nPhương pháp: Thể song nhị bội: Tăng số bộ đơn bội của 2 loài khác nhau (VD: 2nA + 2nB).\nCách giải: Loài A: n = 9; Loài B: n = 9 → tế bào sinh dưỡng của thể song nhị bội có 2 × (9 + 9) = 36 NST.');
  m(S_TN, 'Câu 31. Ở thể đột biến nào sau đây, số lượng NST có trong mỗi tế bào sinh dưỡng là một số chẵn?', ['Thể tam bội.', 'Lệch bội dạng thể một.', 'Thể song nhị bội.', 'Lệch bội dạng thể ba.'], 2, 'Thể song nhị bội (2nA + 2nB) luôn có số lượng NST là số chẵn; trong khi 2n - 1, 2n + 1 là số lẻ và 3n có thể lẻ.');
  m(S_TN, 'Câu 39 (đánh số trên đề). Cơ thể sinh vật có bộ NST gồm 2 bộ NST lưỡng bội của 2 loài khác nhau được gọi là', ['thể dị đa bội.', 'thể tam bội.', 'thể ba.', 'thể một.'], 0, 'Cơ thể mang 2 bộ NST lưỡng bội của 2 loài khác nhau (2nA + 2nB) gọi là thể dị đa bội (song nhị bội).');
  m(S_TN, 'Câu 32. Loài A có kiểu gen là AAdd lai với loài B có kiểu gen bbEE. Khi cho 2 loài này lai với nhau rồi gây đa bội hóa cơ thể lai thì kiểu gen của thể song nhị bội là', ['AaBbDdEe.', 'AAbbddEE.', 'AAAAbbbbddddEEEE.', 'AbdE.'], 1, 'Hướng dẫn giải:\nPhương pháp: Thể song nhị bội gồm bộ NST của 2 loài.\nCách giải: AAdd × bbEE → con lai AbdE → đa bội hóa → AAbbddEE.');
  m(S_TN, 'Câu 33. Bằng phương pháp tế bào học, người ta xác định được trong các tế bào sinh dưỡng của một cây đều có 40 nhiễm sắc thể và khẳng định cây này là thể tứ bội (4n). Cơ sở khoa học của khẳng định trên là:', ['Số nhiễm sắc thể (NST) trong tế bào là bội số của 4 nên bộ NST 1n = 10 và 4n = 40.', 'Các nhiễm sắc thể tồn tại thành cặp tương đồng gồm 2 chiếc có hình dạng, kích thước giống nhau.', 'Khi so sánh về hình dạng và kích thước của các nhiễm sắc thể trong tế bào, người ta thấy chúng tồn tại thành từng nhóm, mỗi nhóm gồm 4 nhiễm sắc thể giống nhau về hình dạng và kích thước.', 'Cây này sinh trưởng nhanh, phát triển mạnh và có khả năng chống chịu tốt.'], 2, 'Tế bào học xác định thể tứ bội (4n) dựa trên việc mỗi nhóm NST tương đồng gồm 4 chiếc giống nhau về hình dạng và kích thước.');
  m(S_TN, 'Câu 34. Hình bên mô tả cơ chế hình thành thể đột biến đa bội từ 2 loài có tế bào lưỡng bội 2n ban đầu, thể đột biến được hình thành là', ['thể dị đa bội.', 'thể lưỡng bội.', 'thể tam bội.', 'thể tứ bội.'], 0, 'Loài A (2nA = 4) × Loài B (2nB = 6) → hợp tử (nA + nB = 5) → đa bội hóa tạo thể dị đa bội (2nA + 2nB = 10).');
  m(S_TN, 'Câu 35. Trong lai tế bào, nuôi cấy 2 dòng tế bào khác loài trong 1 môi trường dinh dưỡng, chúng có thể kết hợp lại với nhau thành tế bào lai chứa bộ gene của 2 loài bố mẹ. Tế bào lai phát triển thành cây lai thuộc thể đột biến nào?', ['Sinh dưỡng.', 'Đa bội.', 'Tứ bội.', 'Song nhị bội.'], 3, 'Tế bào lai mang bộ NST lưỡng bội của cả 2 loài bố mẹ (2nA + 2nB) phát triển thành thể song nhị bội.');
  m(S_TN, 'Câu 36. Đặc điểm chỉ có ở thể dị đa bội mà không có ở thể tự đa bội là', ['bộ NST tồn tại theo từng cặp tương đồng.', 'tế bào sinh dưỡng mang bộ NST lưỡng bội của hai loài khác nhau.', 'hàm lượng ADN ở trong tế bào sinh dưỡng tăng lên so với dạng lưỡng bội.', 'không có khả năng sinh sản hữu tính (bị bất thụ).'], 1, 'Chỉ thể dị đa bội (song nhị bội) mới mang bộ NST lưỡng bội của hai loài khác nhau.');
  m(S_TN, 'Câu 37. Loại bông trồng ở Mỹ có bộ nhiễm sắc thể 2n = 52, trong đó có 26 nhiễm sắc thể lớn và 26 nhiễm sắc thể nhỏ được hình thành từ loài bông châu Âu có bộ nhiễm sắc thể 2n = 26 gồm toàn nhiễm sắc thể lớn và loài bông hoang dại ở Mỹ có bộ nhiễm sắc thể 2n = 26 gồm toàn nhiễm sắc thể nhỏ bằng con đường lai xa kèm đa bội hóa. Theo lí thuyết, đặc điểm nào sau đây sai với loài bông hồng ở Mỹ?', ['Mang vật chất di truyền của loài bông châu Âu và loài bông hoang dại ở Mỹ.', 'Trong tế bào sinh dưỡng, các nhiễm sắc thể tồn tại thành từng cặp tương đồng.', 'Có kiểu gen đồng hợp tử về tất cả các cặp gen.', 'Không có khả năng sinh sản hữu tính.'], 3, 'Hướng dẫn giải:\nPhương pháp: Lai xa và đa bội hóa tạo thể song nhị bội: mang bộ NST của 2 loài: 2nA + 2nB, có khả năng sinh sản hữu tính. Đa bội hóa tạo dòng thuần.\nCách giải: Phát biểu sai về loài bông trồng ở Mỹ là D, loài bông này có khả năng sinh sản hữu tính vì các nhiễm sắc thể tồn tại thành từng cặp tương đồng.');
  m(S_TN, 'Câu 38. Nhà khoa học Karpechenco đã lai cải củ (Raphanus) có 2n = 18R với cải bắp (Brassica) có 2n = 18B thu được con lai F1. Phát biểu nào sau đây sai về con lai F1 này?', ['Con lai F1 có 18 NST (9R+9B).', 'Con lai F1 bất thụ do bộ NST không tương đồng.', 'Thể song nhị bội được tạo ra từ con lai F1 có bộ NST là 4n = 36.', 'Đây là hai loài có họ hàng gần nên có thể giao phấn với nhau và cho con lai.'], 2, 'Hướng dẫn giải:\nLai xa: 18R × 18B → Con lai: 9R + 9B → đa bội hóa thu được thể song nhị bội: 18R + 18B.\nXét các phát biểu:\nA đúng.\nB đúng.\nC sai, thể song nhị bội có dạng 18R + 18B = 36 NST (không gọi là 4n của một loài).\nD đúng.');
  m(S_TN, 'Câu 39. Hình dưới đây mô tả các dạng đột biến đa bội ở các loài thực vật. Theo lý thuyết, phát biểu nào sau đây đúng?', ['Hình 2 mô tả dạng đột biến tự đa bội lẻ.', 'Hình 1 mô tả dạng đột biến dị đa bội.', 'Các dạng đột biến trên đều có khả năng sinh sản hữu tính.', 'Hình 2 là dạng đột biến thường cho quả ngọt và không hạt.'], 1, 'Hướng dẫn giải:\nĐáp án B (Hình 1 kết hợp bộ NST của 2 loài khác nhau tạo thể dị đa bội; Hình 2 tạo thể tự đa bội chẵn 4n).\nD sai vì tứ bội vẫn cho hạt.');
  m(S_TN, 'Câu 40. Thể lệch bội và thể đa bội có mấy đặc điểm chung sau đây?\nI. Đều có số nhiễm sắc thể trong tế bào là bội số của n và lớn hơn 2n.\nII. Đều có khả năng sinh trưởng và phát triển tốt.\nIII. Đều không có khả năng sinh sản hữu tính.\nIV. Đều được hình thành do rối loạn sự phân li nhiễm sắc thể trong phân bào.', ['1.', '3.', '4.', '2.'], 0, 'Hướng dẫn giải:\nPhương pháp: Lệch bội: Thay đổi số lượng NST ở 1 hoặc 1 số cặp NST. Đột biến đa bội: Tự đa bội (3n, 4n, 5n,...) và Dị đa bội (2nA + 2nB).\nCách giải:\nCác đặc điểm chung của thể lệch bội và thể đa bội là: IV (chỉ có 1 đặc điểm).\nI - đặc điểm của thể tự đa bội.\nII - đặc điểm của thể đa bội.\nIII - thể lệch bội, tự đa bội chẵn, dị đa bội có khả năng sinh sản hữu tính.');
  m(S_TN, 'Câu 41. Loài lúa mì trồng hiện nay được hình thành theo con đường lai xa và đa bội hoá từ 3 loài lúa mì khác nhau. Loài thứ nhất có hệ gen kí hiệu là AA với 2n = 14; loài thứ 2 có hệ gen kí hiệu là BB với 2n = 14; loài thứ 3 có hệ gen kí hiệu là DD với 2n = 14. Theo lí thuyết, có bao nhiêu phát biểu sau đây đúng về loài lúa mì trồng hiện nay?\nI. Bộ nhiễm sắc thể của loài lúa mì trồng hiện nay là thể tam bội 3n = 21.\nII. Loài lúa mì trồng hiện nay có 21 cặp nhiễm sắc thể.\nIII. Mỗi cặp nhiễm sắc thể của loài lúa mì trồng hiện nay đều có 6 nhiễm sắc thể.\nIV. Hệ gen của loài lúa mì trồng hiện nay kí hiệu là AABBDD.', ['4.', '3.', '1.', '2.'], 3, 'Hướng dẫn giải:\nPhương pháp: Lai xa và đa bội hóa tạo thể song nhị bội: mang bộ NST của 2 loài.\nCách giải:\nXét các phát biểu:\nI sai, lúa mì hiện tại có bộ NST: 6n = 42.\nII đúng (42 NST = 21 cặp NST).\nIII sai, mỗi cặp NST của loài lúa mì trồng hiện nay đều có 2 nhiễm sắc thể.\nIV đúng.');
  m(S_TN, 'Câu 42. Khi nói về thể dị đa bội, có bao nhiêu phát biểu sau đây đúng?\nI- Thể dị đa bội có thể sinh trưởng, phát triển và sinh sản hữu tính bình thường.\nII- Thể dị đa bội thường gặp ở động vật, ít gặp ở thực vật.\nIII- Thể dị đa bội có vai trò quan trọng trong quá trình hình thành loài mới.\nIV- Thể dị đa bội được hình thành do lai xa kết hợp với đa bội hóa.', ['1', '4', '3', '2'], 2, 'Hướng dẫn giải:\n- Phát biểu I, III, IV đúng; II sai.\n- Vì thể dị đa bội được hình thành do lai xa kèm theo đa bội hóa. Ở động vật, ít khi xảy ra lai xa và sự đa bội hóa sẽ dẫn tới gây chết ở giai đoạn phôi.');

  // --- PHẦN II: ĐÚNG / SAI BÀI 12.3 ---
  t(S_DS, 'Câu 1. Mỗi nhận định sau là đúng hay sai khi nói về lí do làm cho thể đa bội ít gặp ở động vật?', [['a) Cơ chế xác định giới tính bị rối loạn ảnh hưởng đến quá trình sinh sản.', 1], ['b) Đa số các động vật không có khả năng sinh sản sinh dưỡng.', 0], ['c) Trong thiên nhiên động vật ít khi bị đột biến hơn so với thực vật.', 0], ['d) Động vật không tạo được giao tử có khả năng sống và thụ tinh.', 0]], 'Đáp án trên đề: a) Đúng; b, c, d) Sai. Vì ở động vật, cơ chế xác định giới tính phụ thuộc tỉ lệ NST giới tính/NST thường nên đa bội gây rối loạn giới tính và thường gây chết ở giai đoạn phôi.');
  t(S_DS, 'Câu 2. Khi nói về thể tự đa bội thì phát biểu nào đúng, phát biểu nào sai?', [['a) Thể tự đa bội vẫn sinh sản hữu tính bình thường.', 0], ['b) Thể tự đa bội thường có các cơ quan sinh dưỡng to, chống chịu tốt.', 1], ['c) Thể tự đa bội là kết quả của phép lai xa và đa bội hóa.', 0], ['d) Giao tử của thể tự đa bội chứa bộ NST lưỡng bội (2n).', 0]], 'Đáp án trên đề: a) Sai (đa bội lẻ bất thụ); b) Đúng; c) Sai (lai xa và đa bội hóa tạo thể dị đa bội); d) Sai (chỉ thể 4n giảm phân bình thường mới tạo giao tử 2n).');
  t(S_DS, 'Câu 3. Khi nói về điểm khác nhau cơ bản giữa dạng tứ bội so với dạng lưỡng bội thì phát biểu nào đúng, phát biểu nào sai?', [['a) Dạng tứ bội có sức sống, khả năng sinh trưởng và chống chịu cao hơn dạng lưỡng bội.', 1], ['b) Dạng tứ bội bị bất thụ, không có khả năng sinh sản hữu tính.', 0], ['c) Dạng tứ bội có cơ quan sinh dưỡng to hơn, năng suất cao hơn dạng lưỡng bội.', 1], ['d) Dạng tứ bội có số lượng nhiễm sắc thể gấp đôi dạng lưỡng bội.', 1]], 'Đáp án trên đề: a, c, d) Đúng; b) Sai vì dạng tứ bội (4n) là đa bội chẵn nên vẫn có khả năng sinh sản hữu tính.');
  t(S_DS, 'Câu 4. Một loài có 2n = 40, tế bào sinh dưỡng của một thể đột biến có 100 nhiễm sắc thể và gồm 20 nhóm, mỗi nhóm có 5 nhiễm sắc thể. Phát biểu nào đúng, phát biểu nào sai?', [['a) Thể đột biến này thường có kích thước cơ thể to hơn dạng lưỡng bội.', 1], ['b) Nếu thể đột biến này tạo quả thì quả sẽ có ít hạt (hoặc không có) hơn so với quả của dạng lưỡng bội.', 1], ['c) Thể đột biến này có thể được phát sinh do đột biến đa bội từ hợp tử F1.', 0], ['d) Thể đột biến này có thể sẽ trở thành loài mới nếu có khả năng sinh sản vô tính.', 1]], '2n = 40 → n = 20. Tế bào có 100 NST = 5n (thể ngũ bội - đa bội lẻ). Đáp án trên đề: a, b, d) Đúng; c) Sai (đa bội hóa hợp tử F1 lưỡng bội 2n tạo thể tứ bội 4n, không phải 5n).');
  t(S_DS, 'Câu 5. Năm 1928, Kapetrenco đã tiến hành lai cây cải bắp (loài Brassica 2n = 18) với cây cải củ (loài Raphanus 2n = 18) tạo ra cây lai khác loài, hầu hết các cây lai này đều bất thụ, một số cây lai ngẫu nhiên bị đột biến số lượng nhiễm sắc thể làm tăng gấp đôi nhiễm sắc thể tạo thành các thể song nhị bội. Mỗi mệnh đề sau là đúng hay sai khi nói về các thể song nhị bội này?', [['a) Trong tế bào sinh dưỡng của các cá thể này NST không tồn tại thành cặp tương đồng vì nó mang bộ NST của hai loài khác nhau.', 0], ['b) Giao tử của chúng chứa bộ nhiễm sắc lưỡng bội của hai loài.', 0], ['c) Nếu các cá thể này được nhân lên với một số lượng đủ lớn thì có thể xem đây là một loài mới.', 1], ['d) Nếu kí hiệu bộ gene của cải bắp là AA, cải củ là BB thì cây song nhị bội có kiểu gene AB.', 0]], 'Hướng dẫn giải:\n- a sai. Vì ở thể song nhị bội, thì trong tế bào sinh dưỡng, các nhiễm sắc thể tồn tại thành từng nhóm, mỗi nhóm gồm 2 nhiễm sắc thể tương đồng.\n- b sai vì giao tử của chúng chứa bộ NST đơn bội của hai loài.\n- c đúng.\n- d sai vì Nếu kí hiệu bộ gen của cải bắp là AA, cải củ là BB thì cây song nhị bội có kiểu gen AABB.');
  t(S_DS, 'Câu 6. Mỗi nhận định sau là đúng hay sai khi nói về đột biến đa bội?', [['a) Đột biến dạng tứ bội vẫn có khả năng sinh sản hữu tính.', 1], ['b) Trong tế bào sinh dưỡng thể tứ bội, NST tồn tại thành từng nhóm bốn chiếc.', 1], ['c) Để gây đột biến đa bội có hiệu quả, thường người ta xử lí tác nhân đột biến vào pha G2 của quá trình phân bào.', 1], ['d) Lai xa kèm đa bội hóa có thể tạo ra cơ thể lai dạng dị đa bội.', 1]], 'Đáp án trên đề: cả 4 nhận định a, b, c, d đều ghi Đúng (lưu ý kiến thức chuẩn thường xử lí colchicin trước/khi hình thành thoi phân bào ở nguyên phân/giảm phân; bám theo đáp án trên đề là Đ-Đ-Đ-Đ).');
  t(S_DS, 'Câu 7. Hình vẽ mô tả cơ chế hình thành thể đột biến số lượng NST, mỗi nhận định sau đây đúng hay sai?', [['a) Quá trình A và quá trình B là giảm phân.', 1], ['b) Quá trình C là thụ tinh, quá trình D là đa bội hóa.', 1], ['c) Thể đột biến sau khi hình thành từ quá trình D gọi là thể dị đa bội.', 1], ['d) Thể đột biến sau khi hình thành từ quá trình D có tất cả các cặp đều NST giống nhau về hình dạng và kích thước và nếu mỗi NST có 2 gene thì 2 gene đều ở trạng thái đồng hợp.', 0]], 'Hướng dẫn giải:\nd sai, giống nhau theo từng cặp.');
  t(S_DS, 'Câu 8. Mỗi nhận định sau là đúng hay sai khi nói về đột biến đa bội?', [['a) Dạng đột biến làm tăng một số nguyên lần bộ NST đơn bội của một loài và lớn hơn 2n được gọi là thể dị đa bội.', 0], ['b) Đa số các loài thực vật có hoa là thể dị đa bội.', 1], ['c) Thể dị đa bội được hình thành do lai xa kết hợp với đa bội hóa.', 1], ['d) Thể đa bội lẻ thường không có khả năng sinh giao tử bình thường.', 1]], 'Đáp án trên đề: a) Sai (đó là thể tự đa bội); b, c, d) Đúng.');
  t(S_DS, 'Câu 9. Mỗi nhận định sau là đúng hay sai khi nói về đặc điểm của thể đột biến dị đa bội?', [['a) Bộ NST tồn tại theo từng cặp tương đồng.', 1], ['b) Hàm lượng DNA ở trong tế bào sinh dưỡng tăng lên so với dạng lưỡng bội.', 1], ['c) Không có khả năng sinh sản hữu tính (bị bất thụ).', 0], ['d) Tế bào sinh dưỡng mang bộ NST lưỡng bội của hai loài khác nhau.', 1]], 'Đáp án trên đề: a, b, d) Đúng; c) Sai vì thể dị đa bội (song nhị bội) có khả năng sinh sản hữu tính.');
  t(S_DS, 'Câu 10. Khi nói về thể tứ bội và thể song nhị bội thì phát biểu nào đúng, phát biểu nào sai?', [['a) Thể tứ bội là kết quả của các tác nhân đột biến nhân tạo còn thể song nhị bội là kết quả của lai xa tự nhiên.', 0], ['b) Thể tứ bội có khả năng hữu thụ thể song nhị bội thường bất thụ.', 0], ['c) Thể tứ bội là một đột biến đa bội, thể song nhị bội là đột biến lệch bội.', 0], ['d) Thể tứ bội có bộ NST là bội số của bộ NST đơn bội và lớn hơn 2n, thể song nhị bội gồm 2 bộ NST lưỡng bội khác nhau.', 1]], 'Đáp án trên đề: a, b, c) Sai; d) Đúng.');
  t(S_DS, 'Câu 11. Quá trình hình thành loài lúa mì (T. aestivum) được các nhà khoa học mô tả như sau: Loài lúa mì (T. Monococcum có bộ NST 2n = 14 AA) lai với loài cỏ dại (T. Speltoides có bộ NST 2n = 14 BB) đã tạo ra con lai số 1. Con lai này được gấp đôi bộ nhiễm sắc thể tạo thành loài lúa mì (T. Dicoccum). Loài lúa mì (T. Dicoccum) lai với loài lúa mì hoang dại (A. Squarrosa có bộ NST 2n = 14 DD) đã tạo ra con lai con lai số 2. Con lai này lại được gấp đôi bộ nhiễm sắc thể tạo thành loài lúa mì (T. aestivum). Khi nói về quá trình hình thành loài lúa mì (T. aestivum) có bao nhiêu phát biểu sau đây đúng?', [['a) Loài lúa mì (T. Dicoccum) là thể song nhị bội.', 1], ['b) Loài lúa mì (T. aestivum) mang bộ NST lưỡng bội của hai loài khác nhau.', 0], ['c) Loài lúa mì (T. aestivum) có kiểu gen đồng hợp tất cả các gen do có sự kết hợp ngẫu nhiên giữa các giao tử.', 0], ['d) Con lai số 2 có số lượng NST là 42 và tồn tại thành từng cặp tương đồng.', 0]], 'Hướng dẫn giải:\na. Đúng. Loài lúa mì (T. Dicoccum) là thể song nhị bội.\nb. Sai vì loài lúa mì (T. aestivum) mang bộ NST lưỡng bội của ba loài khác nhau.\nc. Sai. vì loài lúa mì (T. aestivum) có kiểu gen đồng hợp tất cả các gen do có hiện đa bội hóa.\nd. Sai. vì con lai số 2 là kết hợp giữa giao tử 7A + 7B với giao tử 7D = 21 ABD và không tồn tại thành từng cặp tương đồng.');
  t(S_DS, 'Câu 12. Lai giữa củ cải (Raphanus sativus) và bắp cải (Brassica oleracea) cho kết quả ở hình sau. Trong các phát biểu sau, có bao nhiêu phát biểu đúng về quá trình lai này?', [['a) Tất cả các nhiễm sắc thể cùng nguồn không phân li trong giảm phân II dẫn đến tạo ra giao tử lưỡng bội ở củ cải. Giao tử này hợp nhất với giao tử đơn bội của bắp cải để tạo ra thế hệ con lai bị bất thụ.', 0], ['b) Phép lai trên giữa hai loài gây bất thụ vì nó có số NST trong bộ NST lưỡng bội là số lẻ.', 1], ['c) Con lai bị bất thụ vì có 9 nhiễm sắc thể chưa phân ly trong kỳ đầu giảm phân I gây ngăn cản sự hình thành giao tử.', 1], ['d) Sự kết hợp giữa hai con lai có khả năng làm xuất hiện đột biến làm tăng gấp đôi bộ NST của con lai và tạo ra loài mới (Brassicoraphanus).', 0]], 'Hướng dẫn giải:\na sai: Xảy ra không phân ly tất cả các NST trong giảm phân I cũng có thể thu được kết quả trên => không thể khẳng định chắc chắn kết quả trên là do rối loạn trong giảm phân II.\nb đúng.\nc đúng.\nd sai: Con lai của hai loài bất thụ nên không thể sinh sản hữu tính để tạo ra loài mới.');
  t(S_DS, 'Câu 13. Lai bắp cải với củ cải, được con lai thường bất thụ. Theo lí thuyết, mỗi mệnh đề sau là đúng hay sai khi nói về biện pháp để tạo con lai hữu thụ?', [['a) Tạo cây mô củ cải và cải bắp tứ bội (4n) bằng colchicin, rồi cho chúng giao phối với nhau.', 1], ['b) Nuôi cấy mô của cây lai bất thụ rồi sử lý 5BU để tạo cây dị đa bội phát triển thành cây.', 0], ['c) Xử lý trực tiếp hạt lai bất thụ với colchicin để thu được hạt dị đa bội rồi cho nảy mầm thành cây.', 0], ['d) Nuôi cấy hạt phấn hoặc noãn của loài cây này trong ống nghiệm rồi cho phát triển thành cây, sau đó cho giao phối với nhau.', 0]], 'Đáp án trên đề: a) Đúng; b, c, d) Sai.');
  t(S_DS, 'Câu 14. Hình bên mô tả kết quả hình thành thể đột biến số lượng NST, hãy cho biết phát biểu nào sau đây đúng hay sai?', [['a) Thể đột biến 1 là dị đa bội.', 1], ['b) Thể đột biến 2 là tam bội, thể đột biến 3 là tứ bội.', 1], ['c) Thể đột biến 2 và 3 ứng dụng trong tạo quả không hạt.', 0], ['d) Thể đột biến 3 có cơ quan sinh dưỡng to, và chống chịu tốt.', 1]], 'Hướng dẫn giải:\nc sai : chỉ có thể đột biến tam bội tạo quả không hạt.');
  t(S_DS, 'Câu 15. Một loài có 2n = 40, tế bào sinh dưỡng của một thể đột biến có 100 nhiễm sắc thể và gồm 20 nhóm, mỗi nhóm có 5 nhiễm sắc thể. Theo lí thuyết, phát biểu nào đúng, phát biểu nào sai?', [['a) Đây là đột biến thể ngũ bội.', 1], ['b) Thể đột biến này có thể được phát sinh do đột biến đa bội từ hợp tử F1.', 0], ['c) Thể đột biến này có thể sẽ trở thành loài mới nếu có khả năng sinh sản vô tính.', 1], ['d) Nếu thể đột biến này tạo quả thì quả sẽ có ít hạt hơn so với quả của dạng lưỡng bội.', 1]], 'Đáp án trên đề: a, c, d) Đúng; b) Sai.');
  t(S_DS, 'Câu 16. Loại bông trồng ở Mỹ có bộ NST 2n = 52, trong đó có 26 NST lớn và 26 NST nhỏ được hình thành từ loài bông châu Âu có bộ NST 2n = 26 gồm toàn NST lớn và loài bông hoang dại ở Mỹ có bộ NST 2n = 26 gồm toàn NST nhỏ bằng con đường lai xa kèm đa bội hóa. Trong các đặc điểm sau, có bao nhiêu đặc điểm đúng với loài bông trồng ở Mỹ?', [['a) Có khả năng sinh sản hữu tính.', 1], ['b) Có kiểu gene đồng hợp tử về tất cả các cặp gene.', 1], ['c) Mang vật chất di truyền của loài bông châu Âu và loài bông hoang dại ở Mỹ.', 1], ['d) Trong tế bào sinh dưỡng các nhiễm sắc thể tồn tại thành từng nhóm, mỗi nhóm gồm 4 nhiễm sắc thể tương đồng.', 0]], 'Đáp án trên đề: a, b, c) Đúng; d) Sai (tồn tại thành từng cặp tương đồng gồm 2 chiếc: 1 cặp NST lớn và 1 cặp NST nhỏ của hai loài).');
  t(S_DS, 'Câu 17. Giả sử trên cây lưỡng bội 2n hình thành một cành tứ bội (4n). Trong các nguyên nhân được đưa ra sau đây thì nguyên nhân nào đúng, nguyên nhân nào sai?', [['a) Các chromatid ở mỗi NST kép không phân li ở những tế bào non của đỉnh sinh trưởng.', 1], ['b) Cây trên còn được gọi là thể song nhị bội vì vừa có bộ NST 2n và 4n.', 0], ['c) Xét về sự biểu hiện, cơ thể trên còn được gọi là thể khảm và có hai dòng tế bào: dòng bình thường và dòng mang đột biến.', 1], ['d) Các cặp NST kép tương đồng không phân li ở những tế bào sinh giao tử (tế bào mẹ hạt phấn, tế bào mẹ túi phôi) khi hình thành hạt phấn, túi phôi.', 0]], 'Đáp án trên đề: a, c) Đúng; b, d) Sai.');
  t(S_DS, 'Câu 18. Hình ảnh dưới đây mô tả quá trình hình thành loài bằng đột biến lớn. Hãy nghiên cứu hình ảnh và cho biết trong các phát biểu dưới đây, phát biểu nào đúng, phát biểu nào sai?', [['a) Quá trình phát sinh giao tử của cá thể được phát triển từ hợp tử (1) diễn ra bình thường.', 0], ['b) Quá trình giảm phân tạo giao tử (2) của cá thể thuộc loài B diễn ra bình thường.', 1], ['c) Hợp tử (1) mang bộ nhiễm sắc thể đơn bội của hai loài khác nhau.', 0], ['d) Hợp tử (2) có bộ nhiễm sắc thể gồm hai bộ nhiễm sắc thể lưỡng bội của hai loài khác nhau.', 1]], 'Đáp án trên đề: a, c) Sai; b, d) Đúng.');
  t(S_DS, 'Câu 19. Đây là sơ đồ mô tả quá trình hình thành loài lúa mì hiện nay từ các loài lúa mì hoang dại. Quan sát hình và cho biết mỗi mệnh đề sau là đúng hay sai?', [['a) Các cơ thể AABB, AABBDD được gọi là thể tự đa bội.', 0], ['b) Thể đột biến AABB được xem là loài mới vì khi cho AABB lai với DD tạo con lai bất thụ.', 1], ['c) Loài lúa mì hoang dại có NST 2n = 14 lai với loài cỏ dại 2n = 14 kết quả tạo loài có bộ NST 2n = 28.', 0], ['d) Lai xa và đa bội hoá là cơ chế hình thành loài mới chủ yếu ở thực vật có hoa.', 1]], 'Hướng dẫn giải:\na. dị đa bội\nc. kí hiệu 2nA + 2nB = 28');

  // --- PHẦN III: TRẢ LỜI NGẮN BÀI 12.3 ---
  n(S_TLN, 'Câu 1. Một loài thực vật có bộ nhiễm sắc thể lưỡng bội 2n = 12. Trong tế bào sinh dưỡng của cây đột biến dạng tứ bội được phát sinh từ loài này chứa bao nhiêu NST?', 24, '2n = 12 → n = 6. Thể tứ bội có bộ NST 4n = 4 × 6 = 24 NST.');
  n(S_TLN, 'Câu 2. Một loài thực vật có bộ nhiễm sắc thể lưỡng bội 2n = 24, một loài thực vật khác có bộ nhiễm sắc thể lưỡng bội 2n = 26. Theo lí thuyết, giao tử tạo ra từ quá trình giảm phân bình thường ở thể song nhị bội được hình thành từ hai loài trên có số lượng nhiễm sắc thể là bao nhiêu?', 25, 'Thể song nhị bội có 2nA + 2nB = 24 + 26 = 50 NST → giao tử bình thường có số NST là (50 / 2) = nA + nB = 12 + 13 = 25.');
  n(S_TLN, 'Câu 3. Ở một loài thực vật, từ các dạng lưỡng bội người ta tạo ra các thể tứ bội có kiểu gene sau:\n(1) Aaaa     (2) AAAa     (3) AAaa\n(4) aaaa     (5) AAAA\nTrong điều kiện không phát sinh đột biến gene. Có bao nhiêu thể tứ bội có thể được tạo ra bằng cách đa bội hoá bộ nhiễm sắc thể trong lần nguyên phân đầu tiên của hợp tử lưỡng bội?', 2, 'Đa bội hóa hợp tử lưỡng bội (AA, Aa, aa) chỉ tạo được các kiểu gen tứ bội đồng đều: AAAA, AAaa, aaaa (trong danh sách trên có (3) AAaa và (4) aaaa → 2 thể).');
  n(S_TLN, 'Câu 4. Một loài thực vật có bộ nhiễm sắc thể 2n. Có bao nhiêu dạng đột biến sau đây làm thay đổi số lượng nhiễm sắc thể trong tế bào?\n(1) Đột biến tứ bội.\n(2) Đột biến tam bội.\n(3) Đột biến lệch bội dạng thể ba.\n(4) Đột biến mất đoạn nhiễm sắc thể.', 3, 'Đáp án là: 3 (1, 2, 3).');
  n(S_TLN, 'Câu 5. Hình bên mô tả kết quả quá trình hình thành thể dị đa bội từ loài A và loài B, hãy cho biết hình số bao nhiêu mô tả đúng quá trình này?', 3, 'Đáp án là: 3 (Hình 3).');
  n(S_TLN, 'Câu 6. Trong các dạng đột biến sau, có bao nhiêu dạng đột biến thường được con người ứng dụng để tạo ra các giống cây trồng cho quả không có hạt?\n(1) Lệch bội.        (2) Dị đa bội.       (3) Đa bội lẻ.\n(4) Đa bội chẵn.     (5) Lệch bội chẵn.    (6) Thể lệch bội lẻ.\n(7) Đa bội khác nguồn. (8) Đột biến cấu trúc nhiễm sắc thể.', 1, 'Đáp án là: 1 (3 - Đa bội lẻ, phổ biến nhất là tam bội 3n).');
  n(S_TLN, 'Câu 7. Ở một loài thực vật 2n = 6. Có bao nhiêu hình mô tả kết quả thể đột biến tự đa bội từ loài này?', 2, '2n = 6 → n = 3; thể tự đa bội của loài này có số NST là bội số của 3 (như 3n = 9, 4n = 12) với các NST tương đồng xếp thành bộ 3 hoặc bộ 4 → Hình 1 và Hình 2 (2 hình).');

})();
