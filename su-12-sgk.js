// [TAG: SGK-SU-12] Tổng hợp câu hỏi, đáp án đúng và giải thích Lịch sử 12
(() => {
  const SUBJ = 'Sử 12';
  const SGK = window.SGK || (window.SGK = []);
  const Q = window.Q || [];

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Gom toàn bộ câu hỏi của môn Sử 12 theo từng bài/đề (u) đúng thứ tự xuất hiện
  const byUnit = new Map();
  for (const item of Q) {
    if (!item || item.sub !== SUBJ) continue;
    const unit = item.u || 'Nội dung ôn tập';
    if (!byUnit.has(unit)) byUnit.set(unit, []);
    byUnit.get(unit).push(item);
  }

  for (const [unit, items] of byUnit.entries()) {
    const grammar = items.map((item, idx) => {
      const letter = LETTERS[item.a] ?? '';
      const ansText = Array.isArray(item.o) ? item.o[item.a] : item.a;
      const formattedAns = letter ? `${letter}. ${ansText}` : `${ansText}`;
      const explain = item.e ? `\nGiải thích: ${item.e}` : '';

      return {
        name: `${idx + 1}. ${item.q}`,
        rule: `Đáp án: ${formattedAns}${explain}`,
        example: item.e || ''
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