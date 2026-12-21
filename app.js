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

  let W = new Set();
  try {
    W = new Set(JSON.parse(localStorage.getItem(WRONG_KEY) || "[]").map(Number));
  } catch {}

  const saveWrong = () => {
    try { localStorage.setItem(WRONG_KEY, JSON.stringify([...W])); } catch {}
    updateWrongCount();
  };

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
    [el.viewSetup, el.viewQuiz, el.viewResult, el.viewSgk].forEach(v => {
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
    "English 12": {
      vocab: "I. Từ vựng & Cụm từ trọng tâm",
      grammar: "II. Ngữ pháp & Cấu trúc câu",
      tips: "III. Ghi nhớ nhanh"
    },
    "Sinh 12": {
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
    "Tin 12": {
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
            `${esc(sName)} <span class="mut">(${cnt} câu)</span>` +
          `</label>`
        ).join("");

        return (
          `<details class="u-grp" open>` +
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
        `<details class="grp" open>` +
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
        S.r.push({ id, ok });
        if (ok) W.delete(id);
        else W.add(id);
        saveWrong();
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

    let ok = false;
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

    S.r.push({ id, ok });
    if (ok) W.delete(id);
    else W.add(id);
    saveWrong();

    const showAns = (q.t == "n" || q.t == "s") && !ok ? `Đáp án: <b>${esc(ansT(q))}</b>. ` : "";
    if (el.feedbackBox) {
      el.feedbackBox.className = `feedback-box ${ok ? "ok" : "no"}`;
      el.feedbackBox.innerHTML = `<b>${ok ? "Chính xác!" : "Chưa đúng."}</b> ${showAns}${esc(q.e || "")}`;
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
    const { diem, msg, tier } = scoreMsg(okCount, total);

    if (el.scoreHero) el.scoreHero.className = `score-hero ${tier}`;
    if (el.scoreText) el.scoreText.textContent = `${diem} / 10 điểm`;
    if (el.scoreSub) el.scoreSub.textContent = `Đúng ${okCount}/${S.r.length} câu (${Math.round((okCount * 100) / total)}%)`;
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

  // --- 8. KHỞI TẠO & GẮN SỰ KIỆN ---
  try {
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
  } catch {
    applyTheme("light");
  }

  buildSubjectAndTree();

  el.btnTheme?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  el.selSubject?.addEventListener("change", () => {
    curSub = el.selSubject.value;
    renderTree();
    updateWrongCount();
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
      renderQuizQuestion(true);
    } else {
      showView(el.viewSetup);
    }
  });
  el.sgkSearch?.addEventListener("input", renderSgkView);
})();
