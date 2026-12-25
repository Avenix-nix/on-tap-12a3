(function () {
  // --- 1. DỮ LIỆU TOÀN CỤC & LƯU TRỮ CÂU SAI / GIAO DIỆN ---
  const Q = window.Q || [];
  const SGK = window.SGK || [];
  const WRONG_KEY = "sh12w";
  const THEME_KEY = "sh12_theme";

  let curSub = "";
  let S = null; // Trạng thái phiên làm bài hiện tại
  let sgkReturnView = "setup"; // Ghi nhớ màn hình trước khi mở SGK ("setup" hoặc "quiz")
  let activeSgkUnit = null; // Unit đang mở chi tiết trong SGK (null = hiện danh sách bài)

  const esc = s => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  const sh = a => {
    const copy = [...a];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Khóa cố định theo nội dung câu: thêm/xóa câu khác không làm lệch dữ liệu đã lưu
  const hash = t => { let h = 5381; for (const c of t) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  const K = Q.map(q => hash(JSON.stringify([q.sub, q.q, q.o || q.st || q.a, q.passage])));
  const IX = new Map(K.map((k, i) => [k, i]));
  const load = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; } };
  const store = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };
  const toIds = keys => keys.map(k => IX.get(k)).filter(i => i !== undefined);

  const savedWrong = load("sh12w2", null);
  const W = new Set(savedWrong ? toIds(savedWrong) : load(WRONG_KEY, []).map(Number).filter(i => Q[i]));
  const saveWrong = () => { store("sh12w2", [...W].map(i => K[i])); updateWrongCount(); };
  if (!savedWrong) store("sh12w2", [...W].map(i => K[i]));

  const R = load("sh12_review", {});   // khóa -> [bậc, hạn ôn]
  const ST = load("sh12_stats", {});   // khóa -> [số lần đúng, số lần sai]
  const HIS = load("sh12_history", []);
  const GAPS = [1, 3, 7, 14, 30], DAY = 864e5;
  const today = () => new Date().setHours(0, 0, 0, 0);

  function record(id, ok, fromExam) {
    const k = K[id], st = ST[k] || (ST[k] = [0, 0]);
    st[ok ? 0 : 1]++;
    if (!ok) R[k] = [0, today() + DAY];
    else if (R[k] && R[k][1] <= Date.now()) {
      const b = R[k][0] + 1;
      if (b >= GAPS.length) delete R[k]; else R[k] = [b, today() + GAPS[b] * DAY];
    }
    store("sh12_stats", ST); store("sh12_review", R);
    if (ok) W.delete(id); else W.add(id);
    saveWrong();
    if (!fromExam) saveSession(S.i + 1);
  }

  function saveSession(i) {
    store("sh12_session", {
      ids: S.ids.map(x => K[x]), base: S.base.map(x => K[x]), i, p: S.p,
      r: S.r.map(x => ({ k: K[x.id], ok: x.ok, pts: x.pts }))
    });
  }

  function resume() {
    const d = load("sh12_session", null);
    if (!d) return;
    const ids = toIds(d.ids);
    if (ids.length !== d.ids.length) { store("sh12_session", null); renderHome(); return; }
    S = { ids, base: toIds(d.base), i: d.i, p: d.p, r: d.r.map(x => ({ id: IX.get(x.k), ok: x.ok, pts: x.pts })) };
    if (S.i >= ids.length) return showResult();
    showView(el.viewQuiz);
    renderQuizQuestion(false);
  }

  function renderHome() {
    const box = document.getElementById("homeExtra");
    const cards = document.getElementById("subjectCards");
    cards.innerHTML = [...new Set(Q.map(q => q.sub))].map(s =>
      `<button type="button" class="sub-card${s === curSub ? " sel" : ""}" data-s="${esc(s)}"><b>${esc(s)}</b><span>${Q.filter(q => q.sub === s).length} câu</span></button>`
    ).join("");
    cards.querySelectorAll("button").forEach(b => b.onclick = () => {
      el.selSubject.value = b.dataset.s;
      el.selSubject.dispatchEvent(new Event("change"));
    });

    const mine = i => Q[i].sub === curSub;
    const due = toIds(Object.keys(R).filter(k => R[k][1] <= Date.now())).filter(mine);
    const ses = load("sh12_session", null);
    const units = {};
    Object.keys(ST).forEach(k => {
      const i = IX.get(k);
      if (i === undefined || !mine(i)) return;
      const u = Q[i].u || "Chủ đề chung", x = units[u] || (units[u] = [0, 0]);
      x[0] += ST[k][0]; x[1] += ST[k][1];
    });
    const weak = Object.entries(units).filter(e => e[1][1])
      .sort((a, b) => b[1][1] / (b[1][0] + b[1][1]) - a[1][1] / (a[1][0] + a[1][1])).slice(0, 3);
    const hist = HIS.filter(h => h.sub === curSub).slice(-5).reverse();

    box.innerHTML =
      (load("sh12_exam", null) ? `<button type="button" class="btn btn-primary" id="btnExam">Tiếp tục bài thi</button>` : "") +
      (ses ? `<button type="button" class="btn btn-primary" id="btnResume">Làm tiếp bài dở (${ses.i}/${ses.ids.length})</button>` : "") +
      (due.length ? `<button type="button" class="btn btn-secondary" id="btnDue">Ôn lại hôm nay (${due.length} câu)</button>` : "") +
      (weak.length || hist.length ? `<details class="grp"><summary>Tiến độ môn ${esc(curSub)}</summary><div class="grp-body">` +
        (weak.length ? `<b>Bài hay sai</b>` + weak.map(([u, x]) => `<div>${esc(u)}: sai ${Math.round(x[1] * 100 / (x[0] + x[1]))}%</div>`).join("") : "") +
        (hist.length ? `<b>Điểm gần đây</b>` + hist.map(h => `<div>${new Date(h.t).toLocaleDateString("vi-VN")}: ${h.d}/10 (${h.n} câu)</div>`).join("") : "") +
        `</div></details>` : "");
    document.getElementById("btnExam")?.addEventListener("click", resumeExam);
    document.getElementById("btnResume")?.addEventListener("click", resume);
    document.getElementById("btnDue")?.addEventListener("click", () => startQuiz(due, due, false));
  }

  // --- 2. ÁNH XẠ ELEMENT THEO ID TRONG GIAO DIỆN MỚI ---
  const el = {
    wrongCount: document.getElementById("wrongCount"),
    btnWrongMode: document.getElementById("btnWrongMode"),
    btnTheme: document.getElementById("btnTheme"),

    viewSetup: document.getElementById("viewSetup"),
    viewQuiz: document.getElementById("viewQuiz"),
    viewResult: document.getElementById("viewResult"),
    viewSgk: document.getElementById("viewSgk"),

    selSubject: document.getElementById("selSubject"),
    treeContainer: document.getElementById("treeContainer"),
    selCount: document.getElementById("selCount"),
    btnStart: document.getElementById("btnStart"),
    btnOpenSgk: document.getElementById("btnOpenSgk"),

    quizMeta: document.getElementById("quizMeta"),
    btnQuizSgk: document.getElementById("btnQuizSgk"),
    quizProgress: document.getElementById("quizProgress"),
    questionBox: document.getElementById("questionBox"),
    answerBox: document.getElementById("answerBox"),
    feedbackBox: document.getElementById("feedbackBox"),
    btnQuitQuiz: document.getElementById("btnQuitQuiz"),
    btnCheck: document.getElementById("btnCheck"),
    btnNext: document.getElementById("btnNext"),

    scoreHero: document.getElementById("scoreHero"),
    scoreText: document.getElementById("scoreText"),
    scoreSub: document.getElementById("scoreSub"),
    roastText: document.getElementById("roastText"),
    reviewList: document.getElementById("reviewList"),
    btnRetryWrong: document.getElementById("btnRetryWrong"),
    btnRetry: document.getElementById("btnRetry"),
    btnBackMenu: document.getElementById("btnBackMenu"),

    sgkTitle: document.getElementById("sgkTitle"),
    btnCloseSgk: document.getElementById("btnCloseSgk"),
    sgkSearch: document.getElementById("sgkSearch"),
    sgkContent: document.getElementById("sgkContent")
  };

  function showView(target) {
    if (target === el.viewSetup) renderHome();
    if (target !== exView) clearInterval(exTimer);
    [el.viewSetup, el.viewQuiz, el.viewResult, el.viewSgk, exView].forEach(v => {
      if (v) v.classList.toggle("hidden", v !== target);
    });
    window.scrollTo(0, 0);
  }

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch {}
    if (el.btnTheme) el.btnTheme.textContent = t === "dark" ? "☀️ Sáng" : "🌙 Tối";
  }

  function updateWrongCount() {
    const validWrong = [...W].filter(i => Q[i] && (!curSub || Q[i].sub === curSub));
    if (el.wrongCount) el.wrongCount.textContent = String(validWrong.length);
  }

  // --- 3. HÀM CHUẨN HÓA ĐÁP ÁN, KIỂM TRA SỐ/CHỮ & TÍNH ĐIỂM THANG 10 ---
  function isNumericAns(val) {
    if (Array.isArray(val)) return false;
    if (typeof val === "number") return Number.isFinite(val);
    if (typeof val !== "string") return false;
    const cleaned = val.trim().replace(",", ".");
    return cleaned !== "" && !Number.isNaN(Number(cleaned));
  }

  const ansT = q => q.t == "m"
    ? q.o[q.a]
    : q.t == "t"
      ? q.st.map((x, k) => "abcd"[k] + ") " + (x[1] ? "Đúng" : "Sai")).join("; ")
      : q.t == "e"
        ? (q.guide || []).join(" | ")
        : Array.isArray(q.a) ? q.a[0] : q.a;

  // Thang điểm: trắc nghiệm 0,25; đúng/sai theo số ý; điền đáp án Toán 0,5, môn khác 0,25; tự luận 1
  const TF_PTS = [0, 0.1, 0.25, 0.5, 1];
  const maxPts = q => q.t == "m" ? 0.25 : q.t == "t" || q.t == "e" ? 1 : q.sub === "Toán 12" ? 0.5 : 0.25;
  const vn = n => (Math.round(n * 100) / 100).toLocaleString("vi-VN");

  function scoreMsg(ok, total) {
    const diem = Math.round((ok / total) * 1000) / 100;
    let msg = "", tier = "t1";
    if (diem < 5) { tier = "t1"; msg = "Ồ CHÀO CON GÀ " + diem + " HAHA"; }
    else if (diem < 8) { tier = "t2"; msg = "À CON GÀ NÀY MAY MẮN ĐẤY ĐƯỢC TẬN " + diem + " CƠ À"; }
    else if (diem < 9) { tier = "t3"; msg = "SẮP HẾT GÀ RỒI À"; }
    else { tier = "t4"; msg = "À CŨNG ĐƯỢC ĐẤY HẾT GÀ RỒI THÀNH NOOB RỒI! HAHA"; }
    return { diem, msg, tier };
  }

  // --- 4. TÍNH NĂNG SGK (TÙY BIẾN TÊN MỤC THEO MÔN, XEM CHI TIẾT, TÌM KIẾM) ---
  const SGK_DEFAULT_LABELS = {
    core: "I. Kiến thức cốt lõi trọng tâm",
    vocab: "I. Khái niệm & Thuật ngữ trọng tâm",
    grammar: "II. Kiến thức & Quy tắc trọng tâm",
    tips: "III. Ghi nhớ nhanh"
  };

  const SGK_LABELS_BY_SUB = {
    "Tiếng Anh 12": {
      vocab: "I. Từ vựng & Cụm từ trọng tâm",
      grammar: "II. Ngữ pháp & Cấu trúc câu",
      tips: "III. Ghi nhớ nhanh"
    },
    "Sinh học 12": {
      vocab: "I. Thuật ngữ & Khái niệm trọng tâm",
      grammar: "II. Công thức & Cơ chế sinh học",
      tips: "III. Mẹo giải nhanh"
    },
    "Sử 12": {
      core: "I. Kiến thức cốt lõi trọng tâm",
      vocab: "I. Sự kiện & Nhân vật trọng tâm",
      grammar: "II. Câu hỏi & Đáp án",
      tips: "III. Mốc thời gian cần nhớ"
    },
    "Tin học 12": {
      vocab: "I. Thuật ngữ & Khái niệm",
      grammar: "II. Cú pháp & Quy tắc",
      tips: "III. Lưu ý thực hành"
    },
    "Toán 12": {
      vocab: "I. Định nghĩa & Tính chất",
      grammar: "II. Công thức & Phương pháp giải",
      tips: "III. Lưu ý & Mẹo trắc nghiệm"
    },
    "Văn 12": {
      vocab: "I. Khái niệm & Dạng câu hỏi",
      grammar: "II. Phương pháp & Dàn ý",
      tips: "III. Lưu ý & Câu văn gợi ý"
    }
  };

  const getSgkLabels = (sub, bookLabels = null) => ({
    ...SGK_DEFAULT_LABELS,
    ...(SGK_LABELS_BY_SUB[sub] || {}),
    ...(bookLabels || {})
  });

  const findBook = (sub, unit) => SGK.find(b => (!sub || b.sub === sub) && b.u === unit);

  function renderSgkDetail(book, kw = "") {
    const q = kw.trim().toLowerCase();
    const hit = text => !q || String(text).toLowerCase().includes(q);
    const lbl = getSgkLabels(book.sub || curSub, book.labels);

    const coreList = [
      ...(book.coreBlocks || []),
      ...(book.core?.blocks || []),
      ...(book.grammar || []).filter(g => g && g.isCore)
    ].filter(c => hit(c.name) || hit(c.rule) || hit(c.summary) || hit(c.example) || hit(c.note));

    const vocabList = (book.vocab || []).filter(v => hit(v.word) || hit(v.mean) || hit(v.ex));
    const gramList = (book.grammar || []).filter(
      g => !(g && g.isCore) && (hit(g.name) || hit(g.rule) || hit(g.example) || hit(g.note))
    );
    const tipList = (book.tips || []).filter(t => hit(t));

    let html = "";
    if (book.overview) {
      html += `<p class="mut">${esc(book.overview)}</p>`;
    }

    if (coreList.length) {
      html +=
        `<div class="sgk-box">` +
          `<h3>${esc(lbl.core)} (${coreList.length})</h3>` +
          coreList.map(c =>
            `<div class="sgk-gram">` +
              `<div class="sgk-gram-title">${esc(c.name || "Trọng tâm")}</div>` +
              `<div>${esc(c.rule || c.summary || "")}</div>` +
              (c.example ? `<div class="sgk-ex" style="margin-top:6px"><b>Ví dụ:</b>\n${esc(c.example)}</div>` : "") +
              (c.note ? `<div class="sgk-note"><b>Lưu ý:</b> ${esc(c.note)}</div>` : "") +
            `</div>`
          ).join("") +
        `</div>`;
    }

    if (vocabList.length) {
      html +=
        `<div class="sgk-box">` +
          `<h3>${esc(lbl.vocab)} (${vocabList.length})</h3>` +
          vocabList.map(v =>
            `<div class="sgk-item">` +
              `<div><span class="sgk-word">${esc(v.word)}</span> ` +
              (v.pos ? `<span class="sgk-pos">(${esc(v.pos)})</span>` : "") +
              `: ${esc(v.mean)}</div>` +
              (v.ex ? `<div class="sgk-ex">Ví dụ: <i>${esc(v.ex)}</i></div>` : "") +
            `</div>`
          ).join("") +
        `</div>`;
    }

    if (gramList.length) {
      html +=
        `<div class="sgk-box">` +
          `<h3>${esc(lbl.grammar)} (${gramList.length})</h3>` +
          gramList.map(g =>
            `<div class="sgk-gram">` +
              `<div class="sgk-gram-title">${esc(g.name)}</div>` +
              `<div>${esc(g.rule)}</div>` +
              (g.example ? `<div class="sgk-ex" style="margin-top:6px"><b>Ví dụ:</b>\n${esc(g.example)}</div>` : "") +
              (g.note ? `<div class="sgk-note"><b>Lưu ý:</b> ${esc(g.note)}</div>` : "") +
            `</div>`
          ).join("") +
        `</div>`;
    }

    if (tipList.length) {
      html +=
        `<div class="sgk-box">` +
          `<h3>${esc(lbl.tips)} (${tipList.length})</h3>` +
          tipList.map(t => `<div class="sgk-item">• ${esc(t)}</div>`).join("") +
        `</div>`;
    }

    if (!html) {
      html = `<p class="mut">Không tìm thấy từ khóa "${esc(kw)}" trong bài này.</p>`;
    }
    return html;
  }

  function renderSgkView() {
    const kw = el.sgkSearch?.value || "";

    if (activeSgkUnit) {
      const book = findBook(curSub, activeSgkUnit);
      if (el.sgkTitle) el.sgkTitle.textContent = book ? `📖 ${book.title || activeSgkUnit}` : "Nội dung SGK";
      if (!book) {
        el.sgkContent.innerHTML = `<p class="mut">Chưa có dữ liệu SGK cho bài: <b>${esc(activeSgkUnit)}</b></p>`;
        return;
      }
      const backShelfBtn = sgkReturnView === "setup"
        ? `<button type="button" class="btn btn-secondary" id="btnSgkAllList" style="margin-top:10px">← Danh sách các bài SGK</button>`
        : "";
      el.sgkContent.innerHTML = renderSgkDetail(book, kw) + backShelfBtn;
      const btnList = document.getElementById("btnSgkAllList");
      if (btnList) {
        btnList.onclick = () => {
          activeSgkUnit = null;
          if (el.sgkSearch) el.sgkSearch.value = "";
          renderSgkView();
        };
      }
      return;
    }

    if (el.sgkTitle) el.sgkTitle.textContent = `📖 Tóm tắt SGK (${curSub || "Tất cả"})`;
    const subBooks = SGK.filter(b => !curSub || b.sub === curSub);
    const q = kw.trim().toLowerCase();
    const matched = subBooks.filter(b => {
      if (!q) return true;
      return JSON.stringify(b).toLowerCase().includes(q);
    });

    if (!matched.length) {
      el.sgkContent.innerHTML = `<p class="mut">Chưa có bài tóm tắt SGK phù hợp.</p>`;
      return;
    }

    el.sgkContent.innerHTML = matched.map(b =>
      `<button type="button" class="sgk-book-btn" data-unit="${esc(b.u)}">📖 ${esc(b.title || b.u)}</button>`
    ).join("");

    el.sgkContent.querySelectorAll(".sgk-book-btn").forEach(btn => {
      btn.onclick = () => {
        activeSgkUnit = btn.dataset.unit;
        renderSgkView();
      };
    });
  }

  function openBook(unit = null, fromQuiz = false) {
    sgkReturnView = fromQuiz ? "quiz" : "setup";
    activeSgkUnit = unit;
    if (el.sgkSearch) el.sgkSearch.value = "";
    renderSgkView();
    showView(el.viewSgk);
  }

  // --- 5. MÀN HÌNH SETUP: CHỌN MÔN & CÂY NỘI DUNG 3 TẦNG (g -> u -> s) ---
  function syncParentChecks() {
    document.querySelectorAll(".u-chk").forEach(uc => {
      const g = uc.dataset.g;
      const u = uc.dataset.u;
      const leafPeers = [...document.querySelectorAll(`.leaf[data-g="${g}"][data-u="${u}"]`)];
      if (leafPeers.length) {
        uc.checked = leafPeers.every(x => x.checked);
        uc.indeterminate = !uc.checked && leafPeers.some(x => x.checked);
      }
    });

    document.querySelectorAll(".grp-chk").forEach(gc => {
      const g = gc.dataset.g;
      const leafPeers = [...document.querySelectorAll(`.leaf[data-g="${g}"]`)];
      if (leafPeers.length) {
        gc.checked = leafPeers.every(x => x.checked);
        gc.indeterminate = !gc.checked && leafPeers.some(x => x.checked);
      }
    });
  }

  function buildSubjectAndTree() {
    const subs = [...new Set(Q.map(q => q.sub).filter(Boolean))];
    if (el.selSubject) {
      el.selSubject.innerHTML = subs.map(s => {
        const cnt = Q.filter(q => q.sub === s).length;
        return `<option value="${esc(s)}">${esc(s)} (${cnt} câu)</option>`;
      }).join("");
      if (curSub && subs.includes(curSub)) {
        el.selSubject.value = curSub;
      } else {
        curSub = subs[0] || "";
      }
    }
    renderTree();
    updateWrongCount();
  }

  function renderTree() {
    if (!el.treeContainer) return;
    const pool = Q.map((q, i) => ({ q, i })).filter(x => !curSub || x.q.sub === curSub);
    const subBooks = SGK.filter(b => !curSub || b.sub === curSub);

    const tree = new Map();
    pool.forEach(({ q }) => {
      const g = q.g || "Nội dung ôn tập";
      const u = q.u || "Chủ đề chung";
      const s = q.s || "Bài luyện";
      if (!tree.has(g)) tree.set(g, new Map());
      const uMap = tree.get(g);
      if (!uMap.has(u)) uMap.set(u, new Map());
      const sMap = uMap.get(u);
      sMap.set(s, (sMap.get(s) || 0) + 1);
    });

    let gIdx = 0;
    const groupsHtml = [...tree.entries()].map(([gName, uMap]) => {
      const gi = gIdx++;
      let totalInGrp = 0;
      let uIdx = 0;

      const uHtml = [...uMap.entries()].map(([uName, sMap]) => {
        const ui = uIdx++;
        const totalInU = [...sMap.values()].reduce((a, b) => a + b, 0);
        totalInGrp += totalInU;
        const hasBook = !!findBook(curSub, uName);

        const leafHtml = [...sMap.entries()].map(([sName, cnt]) =>
          `<label class="row">` +
            `<input type="checkbox" class="leaf" data-g="${gi}" data-u="${ui}" data-key="${esc(gName + "||" + uName + "||" + sName)}" checked> ` +
            `${esc(sName === uName ? "Tất cả câu của bài" : sName)} <span class="mut">(${cnt} câu)</span>` +
          `</label>`
        ).join("");

        return (
          `<details class="u-grp">` +
            `<summary>` +
              `<span class="u-left">` +
                `<input type="checkbox" class="u-chk" data-g="${gi}" data-u="${ui}" checked onclick="event.stopPropagation()"> ` +
                `<span>▸ ${esc(uName)} <span class="mut">(${totalInU} câu)</span></span>` +
              `</span>` +
              (hasBook ? `<button type="button" class="btn-sgk-mini" data-unit="${esc(uName)}">📖 SGK</button>` : "") +
            `</summary>` +
            `<div class="u-body">${leafHtml}</div>` +
          `</details>`
        );
      }).join("");

      return (
        `<details class="grp">` +
          `<summary>` +
            `<input type="checkbox" class="grp-chk" data-g="${gi}" checked onclick="event.stopPropagation()"> ` +
            `<span>▸ ${esc(gName)} <span class="mut">(${totalInGrp} câu)</span></span>` +
          `</summary>` +
          `<div class="grp-body">${uHtml}</div>` +
        `</details>`
      );
    }).join("");

    const sgkShelfHtml = subBooks.length
      ? `<details class="grp">` +
          `<summary><span>📖 Nội dung Sách giáo khoa (${subBooks.length} bài)</span></summary>` +
          `<div class="grp-body">` +
            subBooks.map(b =>
              `<button type="button" class="sgk-book-btn" data-unit="${esc(b.u)}">📖 ${esc(b.title || b.u)}</button>`
            ).join("") +
          `</div>` +
        `</details>`
      : "";

    el.treeContainer.innerHTML = sgkShelfHtml + groupsHtml;

    el.treeContainer.querySelectorAll(".btn-sgk-mini, .sgk-book-btn").forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        openBook(btn.dataset.unit, false);
      };
    });

    el.treeContainer.querySelectorAll(".grp-chk").forEach(gc => {
      gc.onchange = () => {
        const g = gc.dataset.g;
        el.treeContainer.querySelectorAll(`.u-chk[data-g="${g}"]`).forEach(uc => {
          uc.checked = gc.checked;
          uc.indeterminate = false;
        });
        el.treeContainer.querySelectorAll(`.leaf[data-g="${g}"]`).forEach(lf => {
          lf.checked = gc.checked;
        });
      };
    });

    el.treeContainer.querySelectorAll(".u-chk").forEach(uc => {
      uc.onchange = () => {
        el.treeContainer
          .querySelectorAll(`.leaf[data-g="${uc.dataset.g}"][data-u="${uc.dataset.u}"]`)
          .forEach(lf => { lf.checked = uc.checked; });
        syncParentChecks();
      };
    });

    el.treeContainer.querySelectorAll(".leaf").forEach(lf => {
      lf.onchange = syncParentChecks;
    });
  }

  // --- 6. MÀN HÌNH LÀM BÀI (QUIZ ENGINE: m / t / n / s / e + XÁO TRỘN + CHẤM ĐIỂM) ---
  function startQuiz(ids, baseIds = null, applyLimit = false) {
    let chosen = sh(ids);
    if (applyLimit && el.selCount) {
      const cntRaw = el.selCount.value;
      if (cntRaw !== "all") {
        const limit = Number(cntRaw);
        if (Number.isFinite(limit) && limit > 0) chosen = chosen.slice(0, limit);
      }
    }

    if (!chosen.length) {
      alert("Bạn chưa chọn mục nào hoặc không có câu hỏi phù hợp.");
      return;
    }

    S = {
      ids: chosen,
      base: baseIds || ids,
      i: 0,
      r: [],
      p: chosen.map(id => {
        const q = Q[id];
        return q.t == "m" ? sh(q.o.map((_, k) => k)) : q.t == "t" ? sh(q.st.map((_, k) => k)) : 0;
      })
    };

    if (applyLimit && document.getElementById("selMode").value === "exam") {
      const min = +document.getElementById("selTime").value;
      E = { ids: S.ids, p: S.p, ans: {}, end: min ? Date.now() + min * 6e4 : 0 };
      saveExam();
      return openExam();
    }
    saveSession(0);
    showView(el.viewQuiz);
    renderQuizQuestion(false);
  }

  function updateCheckReady(q) {
    if (!el.btnCheck) return;
    const ok = q.t == "m"
      ? S.a !== null
      : q.t == "t"
        ? Object.keys(S.a).length === q.st.length
        : q.t == "e"
          ? true
          : String(S.a || "").trim() !== "";
    el.btnCheck.disabled = !ok;
  }

  function renderQuizQuestion(keepState = false) {
    const q = Q[S.ids[S.i]];
    const p = S.p[S.i];
    const prevRec = S.r.find(x => x.id === S.ids[S.i]);

    if (!keepState) {
      S.a = q.t == "m" ? null : q.t == "t" ? {} : "";
      S.c = false;
    }

    const meta = [q.sub, q.u, q.s].filter(Boolean).join(" • ");
    if (el.quizMeta) el.quizMeta.textContent = meta;
    if (el.quizProgress) el.quizProgress.textContent = `Câu ${S.i + 1}/${S.ids.length}`;

    const hasBook = !!(q.u && findBook(q.sub || curSub, q.u));
    if (el.btnQuizSgk) {
      el.btnQuizSgk.classList.toggle("hidden", !hasBook);
      el.btnQuizSgk.onclick = () => openBook(q.u, true);
    }

    if (el.questionBox) {
      el.questionBox.innerHTML = "";
      if (q.passage) {
        const pBox = document.createElement("div");
        pBox.className = "passage-box";
        pBox.style.cssText = "white-space:pre-line;padding:10px;margin-bottom:10px;border-left:3px solid #666;opacity:.92";
        pBox.textContent = q.passage;
        el.questionBox.appendChild(pBox);
      }

      const textDiv = document.createElement("div");
      textDiv.textContent = q.q;
      el.questionBox.appendChild(textDiv);

      if (q.img) {
        const img = document.createElement("img");
        img.className = "q-img";
        img.src = q.img;
        img.alt = "Hình minh họa câu hỏi";
        img.loading = "lazy";
        el.questionBox.appendChild(img);
      }
    }

    if (el.feedbackBox && !keepState) {
      el.feedbackBox.className = "feedback-box hidden";
      el.feedbackBox.innerHTML = "";
    }

    const waitingEssayGrade = q.t == "e" && S.c && !prevRec;
    if (el.btnCheck) el.btnCheck.classList.toggle("hidden", !!S.c);
    if (el.btnNext) {
      el.btnNext.classList.toggle("hidden", !S.c || waitingEssayGrade);
      el.btnNext.textContent = S.i + 1 < S.ids.length ? "Câu tiếp" : "Xem kết quả";
    }

    if (!el.answerBox) return;
    el.answerBox.innerHTML = "";

    if (q.t == "m") {
      el.answerBox.innerHTML = p.map((k, j) =>
        `<button type="button" class="opt-btn${S.a === k ? " sel" : ""}" data-k="${k}">${"ABCD"[j]}. ${esc(q.o[k])}</button>`
      ).join("");

      el.answerBox.querySelectorAll(".opt-btn").forEach(btn => {
        btn.onclick = () => {
          if (S.c) return;
          S.a = +btn.dataset.k;
          el.answerBox.querySelectorAll(".opt-btn").forEach(x => x.classList.toggle("sel", x === btn));
          updateCheckReady(q);
        };
      });
    } else if (q.t == "t") {
      el.answerBox.innerHTML = p.map((k, j) =>
        `<div class="st-card">` +
          `<div>${"abcd"[j]}) ${esc(q.st[k][0])}</div>` +
          `<div class="tf-row" data-k="${k}">` +
            `<button type="button" class="tf-btn${S.a[k] === 1 ? " sel" : ""}" data-v="1">Đúng</button>` +
            `<button type="button" class="tf-btn${S.a[k] === 0 ? " sel" : ""}" data-v="0">Sai</button>` +
          `</div>` +
        `</div>`
      ).join("");

      el.answerBox.querySelectorAll(".tf-btn").forEach(btn => {
        btn.onclick = () => {
          if (S.c) return;
          const k = btn.parentNode.dataset.k;
          S.a[k] = +btn.dataset.v;
          [...btn.parentNode.children].forEach(x => x.classList.toggle("sel", x === btn));
          updateCheckReady(q);
        };
      });
    } else if (q.t == "e") {
      el.answerBox.innerHTML =
        `<textarea id="essayInput" class="text-input" rows="4" placeholder="Ghi nhanh ý chính / dàn ý / dẫn chứng...">${esc(S.a || "")}</textarea>` +
        `<div id="essayGradeRow" class="tf-row${S.c ? "" : " hidden"}" style="margin-top:8px">` +
          `<button type="button" class="tf-btn${prevRec?.ok ? " ok" : ""}" data-ok="1"${prevRec ? " disabled" : ""}>Đạt</button>` +
          `<button type="button" class="tf-btn${prevRec && !prevRec.ok ? " no" : ""}" data-ok="0"${prevRec ? " disabled" : ""}>Chưa đạt</button>` +
        `</div>`;
      const ta = document.getElementById("essayInput");
      if (ta) {
        ta.disabled = !!S.c;
        ta.oninput = ev => { S.a = ev.target.value; };
      }
      if (S.c) bindEssayGradeButtons(q);
    } else {
      const useText = q.t == "s" || (q.t == "n" && !isNumericAns(q.a));
      const input = document.createElement("input");
      input.id = "num";
      input.className = "text-input";
      input.type = "text";
      if (!useText) input.setAttribute("inputmode", "decimal");
      input.placeholder = useText ? "Nhập đáp án..." : "Nhập đáp án số...";
      input.autocomplete = "off";
      input.value = S.a || "";
      if (S.c) input.disabled = true;
      input.oninput = e => {
        S.a = e.target.value;
        updateCheckReady(q);
      };
      el.answerBox.appendChild(input);
    }

    updateCheckReady(q);
  }

  function bindEssayGradeButtons(q) {
    const id = S.ids[S.i];
    const row = document.getElementById("essayGradeRow");
    if (!row) return;
    row.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const ok = btn.dataset.ok === "1";
        S.r.push({ id, ok, pts: ok ? maxPts(q) : 0 });
        record(id, ok);
        row.querySelectorAll("button").forEach(b => { b.disabled = true; });
        btn.classList.add(ok ? "ok" : "no");
        if (el.btnNext) {
          el.btnNext.classList.remove("hidden");
          el.btnNext.textContent = S.i + 1 < S.ids.length ? "Câu tiếp" : "Xem kết quả";
        }
      };
    });
  }

  function handleCheck() {
    if (S.c) return;
    const q = Q[S.ids[S.i]];
    const id = S.ids[S.i];
    S.c = true;

    if (q.t == "e") {
      const ta = document.getElementById("essayInput");
      if (ta) ta.disabled = true;
      const guideHtml = (q.guide || []).map(x => `<li>${esc(x)}</li>`).join("");
      if (el.feedbackBox) {
        el.feedbackBox.className = "feedback-box";
        el.feedbackBox.innerHTML =
          `<b>Gợi ý đối chiếu:</b><ul>${guideHtml}</ul>` +
          (q.e ? `<div class="mut">${esc(q.e)}</div>` : "");
      }
      if (el.btnCheck) el.btnCheck.classList.add("hidden");
      const row = document.getElementById("essayGradeRow");
      if (row) row.classList.remove("hidden");
      bindEssayGradeButtons(q);
      return;
    }

    let ok = false, right = 0;
    const norm = v => String(v).trim().toLowerCase().replace(/\s+/g, " ");

    if (q.t == "m") {
      ok = S.a == q.a;
      el.answerBox.querySelectorAll(".opt-btn").forEach(b => {
        const k = +b.dataset.k;
        b.classList.toggle("ok", k == q.a);
        b.classList.toggle("no", k == S.a && !ok);
      });
    } else if (q.t == "t") {
      ok = true;
      el.answerBox.querySelectorAll(".tf-row").forEach(row => {
        const k = row.dataset.k;
        const c = q.st[k][1] ? 1 : 0;
        const g = S.a[k];
        if (g != c) ok = false;
        else right++;
        [...row.children].forEach(b => {
          const v = +b.dataset.v;
          b.classList.toggle("ok", v == c);
          b.classList.toggle("no", v == g && g != c);
        });
      });
    } else if (q.t == "s" || (q.t == "n" && !isNumericAns(q.a))) {
      const g = norm(S.a);
      const list = Array.isArray(q.a) ? q.a : [q.a];
      ok = list.some(x => norm(x) === g);
      const inp = document.getElementById("num");
      if (inp) inp.disabled = true;
    } else {
      ok = String(S.a).trim().replace(",", ".") == String(q.a).trim().replace(",", ".");
      const inp = document.getElementById("num");
      if (inp) inp.disabled = true;
    }

    const pts = q.t == "t" ? TF_PTS[right] : ok ? maxPts(q) : 0;
    S.r.push({ id, ok, pts });
    record(id, ok);

    const showAns = (q.t == "n" || q.t == "s") && !ok ? `Đáp án: <b>${esc(ansT(q))}</b>. ` : "";
    if (el.feedbackBox) {
      el.feedbackBox.className = `feedback-box ${ok ? "ok" : "no"}`;
      el.feedbackBox.innerHTML = `<b>${ok ? "Chính xác!" : "Chưa đúng."}</b> ${q.t == "t" ? `Đúng ${right}/4 ý. ` : ""}(+${vn(pts)}đ) ${showAns}${esc(q.e || "")}`;
    }

    if (el.btnCheck) el.btnCheck.classList.add("hidden");
    if (el.btnNext) {
      el.btnNext.classList.remove("hidden");
      el.btnNext.textContent = S.i + 1 < S.ids.length ? "Câu tiếp" : "Xem kết quả";
    }
  }

  function handleNext() {
    S.i += 1;
    if (S.i < S.ids.length) {
      renderQuizQuestion(false);
    } else {
      showResult();
    }
  }

  // --- 7. MÀN HÌNH KẾT QUẢ: ĐIỂM THANG 10 + ROAST + XEM CÂU SAI ---
  function showResult() {
    showView(el.viewResult);
    const okCount = S.r.filter(x => x.ok).length;
    const total = S.r.length || 1;
    const badIds = S.r.filter(x => !x.ok).map(x => x.id);
    const got = S.r.reduce((a, x) => a + (x.pts ?? (x.ok ? maxPts(Q[x.id]) : 0)), 0);
    const max = S.r.reduce((a, x) => a + maxPts(Q[x.id]), 0) || 1;
    const { diem, msg, tier } = scoreMsg(got, max);
    store("sh12_session", null);
    HIS.push({ t: Date.now(), sub: Q[S.ids[0]].sub, d: diem, n: S.r.length });
    store("sh12_history", HIS.splice(0, Math.max(0, HIS.length - 50)) && HIS);

    if (el.scoreHero) el.scoreHero.className = `score-hero ${tier}`;
    if (el.scoreText) el.scoreText.textContent = `${diem} / 10 điểm`;
    if (el.scoreSub) el.scoreSub.textContent = `Đúng ${okCount}/${S.r.length} câu • ${vn(got)}/${vn(max)} điểm thô`;
    if (el.roastText) el.roastText.textContent = msg;

    if (el.reviewList) {
      el.reviewList.innerHTML = badIds.length
        ? `<h3>Các câu sai (${badIds.length})</h3>` + badIds.map(id => {
            const q = Q[id];
            return `<details><summary>${esc(q.q.slice(0, 90))}…</summary><p><b>Đáp án:</b> ${esc(ansT(q))}</p><p>${esc(q.e || "")}</p></details>`;
          }).join("")
        : `<p>Tuyệt vời, không sai câu nào!</p>`;
    }

    if (el.btnRetryWrong) {
      el.btnRetryWrong.classList.toggle("hidden", badIds.length === 0);
      el.btnRetryWrong.textContent = `Làm lại ${badIds.length} câu sai`;
      el.btnRetryWrong.onclick = () => startQuiz(badIds, S.base, false);
    }
  }

  // --- CHẾ ĐỘ THI THỬ: hiện toàn bộ câu, tính giờ, nộp bài mới chấm ---
  const exView = document.createElement("section");
  exView.className = "card hidden";
  document.getElementById("app").appendChild(exView);
  let E = null, exTimer = null;
  const norm2 = v => String(v ?? "").trim().toLowerCase().replace(/\s+/g, " ");

  const saveExam = () => store("sh12_exam", { ids: E.ids.map(i => K[i]), p: E.p, ans: E.ans, end: E.end });
  const answered = n => {
    const q = Q[E.ids[n]], a = E.ans[n];
    return q.t == "t" ? !!a && Object.keys(a).length === q.st.length : a !== undefined && String(a).trim() !== "";
  };

  function resumeExam() {
    const d = load("sh12_exam", null);
    if (!d) return;
    const ids = toIds(d.ids);
    if (ids.length !== d.ids.length) { store("sh12_exam", null); renderHome(); return; }
    E = { ids, p: d.p, ans: d.ans, end: d.end };
    openExam();
    if (E.end && Date.now() >= E.end) submitExam();
  }

  function openExam() {
    exView.innerHTML =
      `<div class="ex-bar"><b id="exClock"></b><span id="exCount"></span><button type="button" class="btn btn-primary" id="exSubmit">Nộp bài</button></div>` +
      `<div id="exScore"></div><div class="ex-nav">${E.ids.map((_, n) => `<button type="button" data-n="${n}">${n + 1}</button>`).join("")}</div>` +
      E.ids.map((id, n) => {
        const q = Q[id], a = E.ans[n];
        let body;
        if (q.t == "m") body = E.p[n].map((k, j) => `<button type="button" class="opt-btn${a === k ? " sel" : ""}" data-k="${k}">${"ABCD"[j]}. ${esc(q.o[k])}</button>`).join("");
        else if (q.t == "t") body = E.p[n].map((k, j) => `<div class="st-card"><div>${"abcd"[j]}) ${esc(q.st[k][0])}</div><div class="tf-row" data-k="${k}">` +
          [1, 0].map(v => `<button type="button" class="tf-btn${a?.[k] === v ? " sel" : ""}" data-v="${v}">${v ? "Đúng" : "Sai"}</button>`).join("") + `</div></div>`).join("");
        else body = q.t == "e" ? `<textarea class="text-input" rows="4">${esc(a)}</textarea>` : `<input class="text-input" type="text" autocomplete="off" placeholder="Nhập đáp án...">`;
        return `<div class="ex-q" data-n="${n}"><b>Câu ${n + 1}</b>` +
          (q.passage ? `<div class="ex-text mut">${esc(q.passage)}</div>` : "") +
          `<div class="ex-text">${esc(q.q)}</div>` + (q.img ? `<img class="q-img" loading="lazy" alt="Hình minh họa" src="${esc(q.img)}">` : "") +
          body + `<div class="feedback-box hidden"></div></div>`;
      }).join("") +
      `<button type="button" class="btn btn-outline" id="exExit">Về menu</button>`;

    const mark = () => {
      let done = 0;
      exView.querySelectorAll(".ex-nav button").forEach((b, n) => { const d = answered(n); b.classList.toggle("done", d); done += d; });
      exView.querySelector("#exCount").textContent = `Đã làm ${done}/${E.ids.length}`;
    };
    exView.querySelectorAll(".ex-nav button").forEach(b => b.onclick = () =>
      exView.querySelector(`.ex-q[data-n="${b.dataset.n}"]`).scrollIntoView({ behavior: "smooth", block: "center" }));
    exView.querySelectorAll(".ex-q").forEach(box => {
      const n = +box.dataset.n;
      box.querySelectorAll(".opt-btn, .tf-btn").forEach(b => b.onclick = () => {
        if (E.done) return;
        if (b.dataset.k !== undefined) E.ans[n] = +b.dataset.k;
        else (E.ans[n] || (E.ans[n] = {}))[b.parentNode.dataset.k] = +b.dataset.v;
        [...b.parentNode.querySelectorAll(b.dataset.k !== undefined ? ".opt-btn" : ".tf-btn")].forEach(x => x.classList.toggle("sel", x === b));
        saveExam(); mark();
      });
      const inp = box.querySelector(".text-input");
      if (inp) {
        inp.value = E.ans[n] || "";
        inp.oninput = () => { E.ans[n] = inp.value; saveExam(); mark(); };
      }
    });
    exView.querySelector("#exExit").onclick = () => showView(el.viewSetup);
    const sb = exView.querySelector("#exSubmit");
    sb.onclick = () => {
      if (sb.dataset.sure) return submitExam();
      sb.dataset.sure = 1;
      sb.textContent = "Bấm lần nữa để nộp";
      setTimeout(() => { if (!E.done) { delete sb.dataset.sure; sb.textContent = "Nộp bài"; } }, 3000);
    };
    mark();
    showView(exView);
    const tick = () => {
      const left = E.end ? Math.max(0, Math.ceil((E.end - Date.now()) / 1000)) : null;
      exView.querySelector("#exClock").textContent = left === null ? "Không giới hạn" : `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (left === 0 && !E.done) submitExam();
    };
    tick();
    if (!E.done) exTimer = setInterval(tick, 1000);
  }

  function submitExam() {
    if (E.done) return;
    E.done = true;
    clearInterval(exTimer);
    store("sh12_exam", null);
    let got = 0, max = 0, right = 0;
    const entry = { t: Date.now(), sub: Q[E.ids[0]].sub, d: 0, n: E.ids.length };
    const show = () => {
      const { diem, msg, tier } = scoreMsg(got, max);
      entry.d = diem;
      store("sh12_history", HIS);
      exView.querySelector("#exScore").innerHTML = `<div class="score-hero ${tier}"><div class="score-num">${diem} / 10 điểm</div>` +
        `<div class="score-sub">Đúng ${right}/${E.ids.length} câu • ${vn(got)}/${vn(max)} điểm thô</div><div class="score-msg">${esc(msg)}</div></div>`;
    };
    E.ids.forEach((id, n) => {
      const q = Q[id], a = E.ans[n], box = exView.querySelector(`.ex-q[data-n="${n}"]`);
      const fb = box.querySelector(".feedback-box"), nav = exView.querySelector(`.ex-nav button[data-n="${n}"]`);
      box.querySelectorAll(".text-input").forEach(x => { x.disabled = true; });
      max += maxPts(q);
      const finish = (ok, pts, html) => {
        got += pts; right += ok;
        record(id, ok, true);
        nav.className = ok ? "ok" : "no";
        fb.className = `feedback-box ${ok ? "ok" : "no"}`;
        fb.innerHTML = html;
      };
      if (q.t == "e") {
        fb.className = "feedback-box";
        fb.innerHTML = `<b>Gợi ý đối chiếu:</b><ul>${(q.guide || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` +
          `<div class="tf-row"><button type="button" class="tf-btn" data-ok="1">Đạt</button><button type="button" class="tf-btn" data-ok="0">Chưa đạt</button></div>`;
        fb.querySelectorAll("button").forEach(b => b.onclick = () => {
          const ok = b.dataset.ok === "1";
          finish(ok, ok ? maxPts(q) : 0, `<b>${ok ? "Đạt" : "Chưa đạt"}</b> ${esc(q.e || "")}`);
          show();
        });
        return;
      }
      let ok, pts, note = "";
      if (q.t == "t") {
        let c = 0;
        box.querySelectorAll(".tf-row").forEach(row => {
          const k = row.dataset.k, key = q.st[k][1] ? 1 : 0;
          if (a?.[k] === key) c++;
          row.querySelectorAll("button").forEach(b => { b.classList.toggle("ok", +b.dataset.v === key); b.classList.toggle("no", +b.dataset.v === a?.[k] && a[k] !== key); });
        });
        ok = c === q.st.length; pts = TF_PTS[c]; note = `Đúng ${c}/4 ý. `;
      } else {
        if (q.t == "m") {
          ok = a === q.a;
          box.querySelectorAll(".opt-btn").forEach(b => { const k = +b.dataset.k; b.classList.toggle("ok", k == q.a); b.classList.toggle("no", k === a && !ok); });
        } else {
          const num = q.t == "n" && isNumericAns(q.a);
          const fix = v => num ? norm2(v).replace(",", ".") : norm2(v);
          ok = (Array.isArray(q.a) ? q.a : [q.a]).some(x => fix(x) === fix(a));
          note = `Đáp án: <b>${esc(ansT(q))}</b>. `;
        }
        pts = ok ? maxPts(q) : 0;
      }
      finish(ok, pts, `<b>${ok ? "Chính xác!" : answered(n) ? "Chưa đúng." : "Chưa làm xong."}</b> (+${vn(pts)}đ) ${note}${esc(q.e || "")}`);
    });
    HIS.push(entry);
    if (HIS.length > 50) HIS.shift();
    show();
    exView.querySelector("#exSubmit").classList.add("hidden");
    window.scrollTo(0, 0);
  }

  // --- 8. KHỞI TẠO & GẮN SỰ KIỆN ---
  try {
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
  } catch {
    applyTheme("light");
  }

  buildSubjectAndTree();
  renderHome();

  el.btnTheme?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  el.selSubject?.addEventListener("change", () => {
    curSub = el.selSubject.value;
    document.getElementById("selTime").value = ["Toán 12", "Văn 12"].includes(curSub) ? "90" : "45";
    renderTree();
    updateWrongCount();
    renderHome();
  });

  el.btnWrongMode?.addEventListener("click", () => {
    const bad = [...W].filter(i => Q[i] && (!curSub || Q[i].sub === curSub));
    if (!bad.length) {
      alert("Chưa có câu sai nào được lưu cho môn này.");
      return;
    }
    startQuiz(bad, bad, false);
  });

  el.btnStart?.addEventListener("click", () => {
    const selectedKeys = new Set([...document.querySelectorAll(".leaf:checked")].map(x => x.dataset.key));
    const ids = Q.map((q, i) => ({ q, i }))
      .filter(({ q }) => !curSub || q.sub === curSub)
      .filter(({ q }) => {
        const key = (q.g || "Nội dung ôn tập") + "||" + (q.u || "Chủ đề chung") + "||" + (q.s || "Bài luyện");
        return selectedKeys.has(key);
      })
      .map(x => x.i);

    startQuiz(ids, ids, true);
  });

  el.btnQuitQuiz?.addEventListener("click", () => {
    updateWrongCount();
    showView(el.viewSetup);
  });

  el.btnCheck?.addEventListener("click", handleCheck);
  el.btnNext?.addEventListener("click", handleNext);

  el.btnRetry?.addEventListener("click", () => startQuiz(S.base, S.base, true));
  el.btnBackMenu?.addEventListener("click", () => {
    updateWrongCount();
    showView(el.viewSetup);
  });

  el.btnOpenSgk?.addEventListener("click", () => openBook(null, false));
  el.btnCloseSgk?.addEventListener("click", () => {
    if (sgkReturnView === "quiz" && S) {
      showView(el.viewQuiz);
    } else {
      showView(el.viewSetup);
    }
  });
  el.sgkSearch?.addEventListener("input", renderSgkView);
})();
