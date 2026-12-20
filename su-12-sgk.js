// [TAG: SGK-SU-12] Tổng hợp câu hỏi, đáp án đúng và giải thích Lịch sử 12
(() => {
  const SUBJ = 'Sử 12';
  const SGK = window.SGK || (window.SGK = []);
  const Q = window.Q || [];
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Xóa bản cũ của môn này nếu nạp lại module
  for (let i = SGK.length - 1; i >= 0; i--) {
    if (SGK[i] && SGK[i].sub === SUBJ) SGK.splice(i, 1);
  }

  const byUnit = new Map();
  for (const item of Q) {
    if (!item || item.sub !== SUBJ) continue;
    const unit = item.u || 'Nội dung ôn tập';
    if (!byUnit.has(unit)) byUnit.set(unit, []);
    byUnit.get(unit).push(item);
  }

  for (const [unit, items] of byUnit.entries()) {
    const grammar = items.map((item, idx) => {
      const hasOpts = Array.isArray(item.o);
      const validIdx = hasOpts && Number.isInteger(item.a) && item.a >= 0 && item.a < item.o.length;
      const letter = validIdx ? (LETTERS[item.a] ?? String(item.a)) : '';
      const ansText = validIdx ? item.o[item.a] : '(Thiếu/sai chỉ số đáp án)';
      const formattedAns = letter ? `${letter}. ${ansText}` : ansText;
      const explain = item.e ? `\nGiải thích: ${item.e}` : '';
      const img = typeof item.img === 'string' && item.img.trim() ? item.img.trim() : '';

      return {
        name: `${idx + 1}. ${item.q}`,
        rule: `Đáp án: ${formattedAns}${explain}`,
        example: item.e || '',
        img
      };
    });

    SGK.push({
      sub: SUBJ,
      u: unit,
      title: `${unit} — Hỏi & Đáp (${items.length} câu)`,
      overview: `Danh sách câu hỏi, đáp án đúng và giải thích lý do chọn của ${unit}.`,
      grammar
    });
  }
})();
// [TAG: SGK-SU-12] Tổng hợp câu hỏi, đáp án đúng và giải thích Lịch sử 12
(() => {
  const SUBJ = 'Sử 12';
  const SGK = window.SGK || (window.SGK = []);
  const Q = window.Q || [];
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Xóa bản cũ của môn này nếu nạp lại module
  for (let i = SGK.length - 1; i >= 0; i--) {
    if (SGK[i] && SGK[i].sub === SUBJ) SGK.splice(i, 1);
  }

  const byUnit = new Map();
  for (const item of Q) {
    if (!item || item.sub !== SUBJ) continue;
    const unit = item.u || 'Nội dung ôn tập';
    if (!byUnit.has(unit)) byUnit.set(unit, []);
    byUnit.get(unit).push(item);
  }

  for (const [unit, items] of byUnit.entries()) {
    const grammar = items.map((item, idx) => {
      const hasOpts = Array.isArray(item.o);
      const validIdx = hasOpts && Number.isInteger(item.a) && item.a >= 0 && item.a < item.o.length;
      const letter = validIdx ? (LETTERS[item.a] ?? String(item.a)) : '';
      const ansText = validIdx ? item.o[item.a] : '(Thiếu/sai chỉ số đáp án)';
      const formattedAns = letter ? `${letter}. ${ansText}` : ansText;
      const explain = item.e ? `\nGiải thích: ${item.e}` : '';
      const img = typeof item.img === 'string' && item.img.trim() ? item.img.trim() : '';

      return {
        name: `${idx + 1}. ${item.q}`,
        rule: `Đáp án: ${formattedAns}${explain}`,
        example: item.e || '',
        img
      };
    });

    SGK.push({
      sub: SUBJ,
      u: unit,
      title: `${unit} — Hỏi & Đáp (${items.length} câu)`,
      overview: `Danh sách câu hỏi, đáp án đúng và giải thích lý do chọn của ${unit}.`,
      grammar
    });
  }
})();
