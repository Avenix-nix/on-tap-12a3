// [TAG: SGK-SU-12] Tổng hợp câu hỏi và đáp án đúng Lịch sử 12 (Phương án A: từng bài/đề)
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

      return {
        name: `${idx + 1}. ${item.q}`,
        rule: `Đáp án: ${formattedAns}`
      };
    });

    SGK.push({
      sub: SUBJ,
      u: unit,
      title: `${unit} — Hỏi & Đáp (${items.length} câu)`,
      overview: `Danh sách câu hỏi và đáp án đúng của ${unit}.`,
      grammar
    });
  }
})();
