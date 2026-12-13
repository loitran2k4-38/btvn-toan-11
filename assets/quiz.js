// Trang bài dùng chung: bai.html?b=<slug>
// 1) Tìm bài trong window.CATALOG  2) nạp data/<slug>.js  3) dựng trang và chấm bài.
(function () {
  const C = window.CATALOG;
  const LV = { de: ["Dễ", "lv-de"], vua: ["Vừa", "lv-vua"], kho: ["Khó", "lv-kho"] };
  const LETTERS = ["A", "B", "C", "D", "E"];
  const SUB_LETTERS = ["a", "b", "c", "d", "e", "f"];
  const TF_WEIGHTS = [0, 0.1, 0.25, 0.5, 1];
  const $ = id => document.getElementById(id);

  // ---------- Mẫu HTML cho phần lý thuyết (dùng trong data/<slug>.js)
  const thQuizzes = [];
  window.T = {
    def: (label, html) => `<div class="def"><div class="lbl">${label}</div>${html}</div>`,
    formula: tex => `<div class="formula">\\[${tex}\\]</div>`,
    note: html => `<div class="note">${html.startsWith("<b>") ? "" : "<b>Chú ý:</b> "}${html}</div>`,
    ex: (q, sol) => `<div class="ex"><div class="ex-q">${q}</div><details class="ex-d"><summary>Xem lời giải</summary><div class="ex-sol">${sol}</div></details></div>`,
    quiz: (items, title) => {
      const id = thQuizzes.length;
      thQuizzes.push({ title: title || "Trắc nghiệm nhớ kiến thức", items: items || [] });
      return `<div class="th-quiz-slot" data-thq="${id}"></div>`;
    }
  };

  // ---------- Danh sách phẳng để tìm bài trước / sau
  const flat = [];
  C.chapters.forEach(ch => ch.lessons.forEach(l => flat.push(Object.assign({ chapter: ch }, l))));
  const slug = new URLSearchParams(location.search).get("b") || "";
  const idx = flat.findIndex(l => l.slug === slug && !l.soon);

  function notFound() {
    document.title = "Không tìm thấy bài · " + C.title;
    $("app").hidden = true;
    $("missing").hidden = false;
  }
  if (idx < 0) { notFound(); return; }

  const meta = flat[idx];
  const script = document.createElement("script");
  script.src = "data/" + meta.slug + ".js?v=" + (window.APP_VERSION || Date.now());
  script.onload = () => window.LESSON ? start(window.LESSON) : notFound();
  script.onerror = notFound;
  document.body.append(script);

  // ---------- MathJax: nạp bất đồng bộ nên phải chờ cả hai phía sẵn sàng
  let rendered = false;
  window.__onMathJaxReady = () => { if (rendered) MathJax.typesetPromise().catch(() => {}); };
  function typeset(el) {
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise(el ? [el] : undefined).catch(() => {});
  }

  function parseNum(raw) {
    let s = String(raw).trim().replace(/\s+/g, "").replace(/[−–]/g, "-");
    if (!s) return NaN;
    if (s.includes("/")) {
      const p = s.split("/");
      if (p.length !== 2) return NaN;
      const a = parseNum(p[0]), b = parseNum(p[1]);
      return b ? a / b : NaN;
    }
    // 1.747.625 hoặc 1,747,625 (từ hai nhóm nghìn trở lên) -> bỏ dấu phân cách
    if (/^-?\d{1,3}([.,]\d{3}){2,}$/.test(s)) s = s.replace(/[.,]/g, "");
    s = s.replace(",", ".");
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return parseFloat(s);
  }

  function round2(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function fmtScore(x) { return String(round2(x)).replace(".", ","); }

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function start(L) {
    const PARTS = L.parts;
    const SETS = L.sets || [L.questions];
    const isPoints = L.scoring === "points";

    function qPts(q) {
      if (typeof q.pts === "number") return q.pts;
      if (!isPoints) return 1;
      if (q.type === "mc") return 0.25;
      if (q.type === "num") return 0.5;
      return 1;
    }
    function calcTfScore(nRight, nTotal, maxP) {
      if (nTotal === 4) return round2(TF_WEIGHTS[nRight] * maxP);
      return round2((nRight / Math.max(1, nTotal)) * maxP);
    }

    // ---------- Chọn mã đề: ?de=1|2|3 (đề soạn sẵn) hoặc ?de=lt1234 (luyện tập, số liệu sinh theo mã)
    const deParam = (new URLSearchParams(location.search).get("de") || "1").toLowerCase();
    let practice = null, deNo = 1;
    const mLt = deParam.match(/^lt(\d{1,6})$/);
    if (mLt && typeof L.gen === "function" && window.G) practice = +mLt[1];
    else deNo = Math.min(Math.max(parseInt(deParam, 10) || 1, 1), SETS.length);
    const QS = practice != null ? L.gen(window.G, window.G.rng(practice)) : SETS[deNo - 1];
    const maxScore = isPoints ? round2(QS.reduce((s, q) => s + qPts(q), 0)) : QS.length;
    const deLabel = practice != null ? "Luyện tập · mã " + practice : "Đề " + deNo;
    const keyFor = k => "btvn-" + meta.slug + (k === 1 ? "" : "-de" + k);
    const KEY = practice != null ? "btvn-" + meta.slug + "-lt" + practice : keyFor(deNo);
    const lessonUrl = de => "bai.html?b=" + encodeURIComponent(meta.slug) + (de ? "&de=" + de : "");

    let state = { ans: {} };
    try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.ans) state = s; } catch (e) {}

    function recScore(q, rec) {
      if (!rec || !("v" in rec)) return 0;
      if (typeof rec.score === "number") return rec.score;
      if (q.type === "tf") return calcTfScore(rec.right || 0, q.items.length, qPts(q));
      return rec.ok ? qPts(q) : 0;
    }

    function save() {
      try {
        state.total = QS.length;
        if (isPoints) {
          state.score = round2(QS.reduce((s, q) => s + recScore(q, state.ans[q.id]), 0));
          state.maxScore = maxScore;
        }
        state.updated = Date.now();
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch (e) {}
    }

    // ---------- Đầu trang
    document.title = `${meta.title} · ${deLabel} · Bài tập ${C.title}`;
    $("crumbHome").textContent = C.title;
    $("crumbChapter").textContent = meta.chapter.so;
    $("crumbLesson").textContent = `${meta.so} · ${deLabel}`;
    $("eyebrow").textContent = `${C.title} · ${meta.chapter.so} · ${meta.so}`;
    $("lessonTitle").innerHTML = meta.title + (meta.formula ? ` <span class="un">${meta.formula}</span>` : "");
    const hasTheory = Array.isArray(L.theory) && L.theory.length > 0;
    $("intro").innerHTML = L.intro
      ? L.intro
      : hasTheory
        ? `Gồm phần <b>Lý thuyết</b> và <b>${QS.length} câu bài tập</b> (khoảng ${meta.minutes || 45} phút). ` +
          `Em đọc lý thuyết, tự làm các ví dụ ra nháp rồi mới mở lời giải, sau đó chuyển sang làm bài tập.`
        : `${QS.length} câu bài tập, chia ${PARTS.length} phần từ dễ đến khó, khoảng ${meta.minutes || 45} phút.`;
    $("tabCount").textContent = QS.length + " câu";
    $("rOf").textContent = isPoints ? `/ ${fmtScore(maxScore)} điểm` : `/ ${QS.length} câu đúng`;

    // ---------- Bài trước / sau
    const prev = flat.slice(0, idx).reverse().find(l => !l.soon);
    const next = flat.slice(idx + 1).find(l => !l.soon);
    function navLink(l, dir) {
      const a = el("a", "pn " + dir);
      a.href = "bai.html?b=" + encodeURIComponent(l.slug);
      a.innerHTML = `<span class="pn-dir"></span><span class="pn-title"></span>`;
      a.querySelector(".pn-dir").textContent = dir === "prev" ? "← Bài trước" : "Bài sau →";
      a.querySelector(".pn-title").textContent = `${l.so}. ${l.title}`;
      return a;
    }
    const pn = $("prevNext");
    pn.innerHTML = "";
    if (prev) pn.append(navLink(prev, "prev")); else pn.append(el("span"));
    if (next) pn.append(navLink(next, "next"));

    // ---------- Thanh số câu
    const qnav = $("qnav");
    const qnavBtns = {};

    const cards = {};
    function buildCard(q, num, partMeta) {
      const card = el("article", "q");
      card.id = "q-" + q.id;
      const head = el("div", "q-head");
      head.append(el("span", "q-num", "Câu " + num));
      if (isPoints) head.append(el("span", "q-pts", fmtScore(qPts(q)) + "đ"));
      if (q.lv && LV[q.lv]) head.append(el("span", "chip " + LV[q.lv][1], LV[q.lv][0]));
      const status = el("span", "q-status");
      head.append(status);
      card.append(head);

      card.append(el("div", "q-text", q.text.startsWith("<p>") || q.text.startsWith("<div") ? q.text : "<p>" + q.text + "</p>"));
      if (typeof q.fig === "function") card.append(el("div", "fig", q.fig()));

      let getVal, optBtns = [], input, tfRows = [], sgRows = [], sgWrap = null, sgConfirm = null, essayOpenBtn = null;
      const checkBtn = el("button", "btn primary", "Kiểm tra");
      checkBtn.type = "button"; checkBtn.disabled = true;

      if (q.type === "mc") {
        const wrap = el("div", "opts" + (q.oneCol ? " one-col" : ""));
        wrap.setAttribute("role", "radiogroup");
        wrap.setAttribute("aria-label", "Câu " + num);
        q.opts.forEach((o, i) => {
          const b = el("button", "opt", `<span class="letter">${LETTERS[i]}</span><span>${o}</span>`);
          b.type = "button";
          b.setAttribute("role", "radio");
          b.setAttribute("aria-checked", "false");
          b.addEventListener("click", () => {
            optBtns.forEach(x => { x.classList.remove("sel"); x.setAttribute("aria-checked", "false"); });
            b.classList.add("sel"); b.setAttribute("aria-checked", "true");
            checkBtn.disabled = false;
          });
          optBtns.push(b); wrap.append(b);
        });
        card.append(wrap);
        getVal = () => optBtns.findIndex(b => b.classList.contains("sel"));
      } else if (q.type === "tf") {
        const list = el("div", "tf-list");
        const vals = q.items.map(() => null);
        q.items.forEach((item, i) => {
          const row = el("div", "tf-item");
          row.append(el("span", "tf-lbl", SUB_LETTERS[i] + ")"));
          row.append(el("div", "tf-text", item.text));
          const btns = el("div", "tf-btns");
          btns.setAttribute("role", "radiogroup");
          btns.setAttribute("aria-label", `Câu ${num} ý ${SUB_LETTERS[i]}`);
          const bT = el("button", "tf-btn", "Đúng"); bT.type = "button";
          const bF = el("button", "tf-btn", "Sai");  bF.type = "button";
          const choose = val => {
            vals[i] = val;
            bT.classList.toggle("sel", val === true);
            bF.classList.toggle("sel", val === false);
            bT.setAttribute("aria-pressed", String(val === true));
            bF.setAttribute("aria-pressed", String(val === false));
            checkBtn.disabled = vals.some(v => v === null);
          };
          bT.addEventListener("click", () => choose(true));
          bF.addEventListener("click", () => choose(false));
          btns.append(bT, bF);
          row.append(btns);
          list.append(row);
          tfRows.push({ row, bT, bF, item });
        });
        card.append(list);
        getVal = () => vals.slice();
      } else if (q.type === "essay") {
        card.append(el("div", "essay-note", "Tự luận: em trình bày chi tiết ra giấy/vở trước, sau đó bấm nút bên dưới để xem lời giải chuẩn và tự chấm điểm từng ý."));
        essayOpenBtn = el("button", "btn primary", "Đã làm xong · Mở lời giải & tự chấm");
        essayOpenBtn.type = "button";
        const subs = q.subPts && q.subPts.length ? q.subPts : [{ label: "Tự chấm điểm câu này", pts: qPts(q) }];
        const sgVals = subs.map(() => null);
        sgWrap = el("div", "self-grade");
        sgWrap.hidden = true;
        sgWrap.append(el("h4", null, "Tự chấm theo đáp án chi tiết"));
        subs.forEach((sub, i) => {
          const row = el("div", "sg-row");
          row.append(el("span", "sg-label", `${sub.label} (${fmtScore(sub.pts)}đ)`));
          const btns = el("div", "sg-btns");
          const choices = [0, round2(sub.pts / 2), round2(sub.pts)];
          const choiceBtns = choices.map(sc => {
            const b = el("button", "sg-btn", fmtScore(sc) + "đ");
            b.type = "button";
            b.addEventListener("click", () => {
              sgVals[i] = sc;
              choiceBtns.forEach(x => x.b.classList.remove("sel"));
              b.classList.add("sel");
              sgConfirm.disabled = sgVals.some(v => v === null);
            });
            btns.append(b);
            return { b, sc };
          });
          row.append(btns);
          sgWrap.append(row);
          sgRows.push({ sub, choiceBtns });
        });
        sgConfirm = el("button", "btn primary", "Xác nhận điểm tự chấm");
        sgConfirm.type = "button";
        sgConfirm.disabled = true;
        sgWrap.append(sgConfirm);
        getVal = () => sgVals.slice();
      } else {
        const row = el("div", "num-row");
        const lab = el("label", null, q.label || "Đáp số:");
        input = document.createElement("input");
        input.type = "text"; input.id = "in-" + q.id; input.inputMode = "decimal"; input.autocomplete = "off";
        input.placeholder = "Nhập số";
        lab.htmlFor = input.id;
        row.append(lab, input);
        if (q.unit) row.append(el("span", "unit", q.unit));
        card.append(row);
        card.append(el("div", "num-hint", "Nhập số nguyên, số thập phân (dấu phẩy hoặc chấm) hoặc phân số như 8/15. Số lớn viết liền, ví dụ 12800."));
        input.addEventListener("input", () => { checkBtn.disabled = !input.value.trim(); });
        input.addEventListener("keydown", e => { if (e.key === "Enter" && !checkBtn.disabled) checkBtn.click(); });
        getVal = () => input.value.trim();
      }

      const actions = el("div", "actions");
      const formulaHtml = q.formula || (partMeta && partMeta.formula) || "";
      let fBtn = null, fBox = null;
      if (formulaHtml) {
        fBtn = el("button", "btn ghost fbtn", "Công thức");
        fBtn.type = "button";
        fBtn.setAttribute("aria-expanded", "false");
        actions.append(fBtn);
      }
      const hintBtn = el("button", "btn ghost", "Gợi ý"); hintBtn.type = "button";
      const solBtn = el("button", "btn", "Xem lời giải"); solBtn.type = "button"; solBtn.hidden = true;
      if (q.type === "essay") actions.append(hintBtn, essayOpenBtn, solBtn);
      else actions.append(hintBtn, checkBtn, solBtn);
      card.append(actions);

      if (formulaHtml) { fBox = el("div", "box formula-box"); fBox.hidden = true; card.append(fBox); }
      const hintBox = el("div", "box hint"); hintBox.hidden = true;
      const fbBox = el("div", "box"); fbBox.hidden = true;
      const solBox = el("div", "box sol"); solBox.hidden = true;
      if (q.type === "essay") card.append(hintBox, solBox, sgWrap, fbBox);
      else card.append(hintBox, fbBox, solBox);

      if (fBtn && fBox) {
        fBtn.addEventListener("click", () => {
          if (!fBox.innerHTML) {
            fBox.innerHTML = "<b>Công thức cần nhớ:</b> " + formulaHtml;
            typeset(fBox);
          }
          const opening = fBox.hidden;
          fBox.hidden = !opening;
          fBtn.textContent = opening ? "Ẩn công thức" : "Công thức";
          fBtn.setAttribute("aria-expanded", String(opening));
          if (opening) {
            const rec = state.ans[q.id] || {};
            if (!rec.formula) { state.ans[q.id] = Object.assign(rec, { formula: true }); save(); updateProgress(); }
          }
        });
      }

      function showHint() {
        if (!hintBox.innerHTML) { hintBox.innerHTML = "<b>Gợi ý:</b> " + q.hint; typeset(hintBox); }
        hintBox.hidden = false; hintBtn.disabled = true;
      }
      function ensureSol() {
        if (!solBox.innerHTML) {
          solBox.innerHTML = "<h4>Lời giải</h4><ol>" + q.sol.map(s => "<li>" + s + "</li>").join("") + "</ol>";
          typeset(solBox);
        }
      }
      function toggleSol() {
        ensureSol();
        solBox.hidden = !solBox.hidden;
        solBtn.textContent = solBox.hidden ? "Xem lời giải" : "Ẩn lời giải";
      }

      function lock(rec) {
        const clsState = rec.ok ? "ok" : rec.partial ? "part" : "bad";
        card.classList.add("is-" + clsState);
        status.className = "q-status " + clsState;
        solBtn.hidden = false;

        if (q.type === "mc") {
          checkBtn.hidden = true;
          status.textContent = rec.ok
            ? (isPoints ? `✓ Đúng (+${fmtScore(qPts(q))}đ)` : "✓ Đúng")
            : "✗ Sai";
          optBtns.forEach((b, i) => {
            b.disabled = true;
            b.classList.remove("sel");
            if (i === q.correct) b.classList.add("right");
            if (i === rec.v && !rec.ok) b.classList.add("wrong");
          });
          fbBox.hidden = false;
          fbBox.className = "box " + (rec.ok ? "fb-ok" : "fb-bad");
          fbBox.textContent = rec.ok
            ? "Chính xác! Em có thể xem lời giải để đối chiếu cách làm."
            : `Chưa đúng. Đáp án đúng là ${LETTERS[q.correct]}. Xem lời giải để biết em sai ở bước nào.`;
        } else if (q.type === "tf") {
          checkBtn.hidden = true;
          const sc = recScore(q, rec);
          const nRight = rec.right != null ? rec.right : q.items.filter((it, i) => rec.v[i] === it.ans).length;
          status.textContent = isPoints
            ? `${rec.ok ? "✓" : rec.partial ? "◐" : "✗"} ${nRight}/${q.items.length} ý (+${fmtScore(sc)}đ)`
            : `${rec.ok ? "✓" : rec.partial ? "◐" : "✗"} ${nRight}/${q.items.length} ý`;
          tfRows.forEach(({ row, bT, bF, item }, i) => {
            bT.disabled = true; bF.disabled = true;
            bT.classList.remove("sel"); bF.classList.remove("sel");
            const chosen = rec.v[i];
            const isRight = chosen === item.ans;
            row.classList.add(isRight ? "is-right" : "is-wrong");
            (item.ans ? bT : bF).classList.add("right");
            if (!isRight && chosen != null) (chosen ? bT : bF).classList.add("wrong");
          });
          fbBox.hidden = false;
          fbBox.className = "box " + (rec.ok ? "fb-ok" : rec.partial ? "fb-part" : "fb-bad");
          fbBox.textContent = rec.ok
            ? `Xuất sắc! Em đúng cả ${q.items.length}/${q.items.length} ý` + (isPoints ? ` (+${fmtScore(sc)} điểm).` : ".")
            : `Em đúng ${nRight}/${q.items.length} ý` + (isPoints ? ` (+${fmtScore(sc)}/${fmtScore(qPts(q))} điểm).` : ".") + " Xem lời giải để kiểm tra các ý sai.";
        } else if (q.type === "essay") {
          essayOpenBtn.hidden = true;
          sgWrap.hidden = false;
          sgConfirm.hidden = true;
          const sc = recScore(q, rec), maxP = qPts(q);
          status.textContent = `${rec.ok ? "✓" : rec.partial ? "◐" : "✗"} Tự chấm ${fmtScore(sc)}/${fmtScore(maxP)}đ`;
          sgRows.forEach(({ sub, choiceBtns }, i) => {
            const val = Array.isArray(rec.v) ? rec.v[i] : 0;
            choiceBtns.forEach(({ b, sc: csc }) => {
              b.disabled = true;
              b.classList.remove("sel");
              if (Math.abs(csc - val) < 1e-6) {
                b.classList.add(val >= sub.pts - 1e-6 ? "locked-ok" : val > 0 ? "locked-part" : "locked-bad");
              }
            });
          });
          fbBox.hidden = false;
          fbBox.className = "box " + (rec.ok ? "fb-ok" : rec.partial ? "fb-part" : "fb-bad");
          fbBox.textContent = `Đã ghi nhận điểm tự chấm: ${fmtScore(sc)}/${fmtScore(maxP)} điểm. Em có thể bấm “Xem lời giải” để xem lại bất cứ lúc nào.`;
        } else {
          checkBtn.hidden = true;
          status.textContent = rec.ok
            ? (isPoints ? `✓ Đúng (+${fmtScore(qPts(q))}đ)` : "✓ Đúng")
            : "✗ Sai";
          input.value = rec.v; input.disabled = true;
          fbBox.hidden = false;
          fbBox.className = "box " + (rec.ok ? "fb-ok" : "fb-bad");
          fbBox.textContent = rec.ok
            ? "Chính xác! Em có thể xem lời giải để đối chiếu cách làm."
            : `Chưa đúng. Đáp số đúng là ${q.show || String(q.ans).replace(".", ",")}. Xem lời giải để biết em sai ở bước nào.`;
        }
      }

      hintBtn.addEventListener("click", () => {
        showHint();
        const rec = state.ans[q.id] || {};
        if (!("v" in rec)) { state.ans[q.id] = Object.assign(rec, { hint: true }); save(); updateProgress(); }
      });
      solBtn.addEventListener("click", toggleSol);

      if (q.type === "essay") {
        essayOpenBtn.addEventListener("click", () => {
          ensureSol();
          solBox.hidden = false;
          sgWrap.hidden = false;
          essayOpenBtn.hidden = true;
          solBtn.hidden = false;
          solBtn.textContent = "Ẩn lời giải";
        });
        sgConfirm.addEventListener("click", () => {
          const vals = getVal();
          if (vals.some(v => v === null)) return;
          const totalSub = round2(vals.reduce((s, x) => s + x, 0));
          const maxP = qPts(q);
          const prevRec = state.ans[q.id] || {};
          const rec = {
            v: vals, score: totalSub,
            ok: totalSub >= maxP - 1e-6,
            partial: totalSub > 0 && totalSub < maxP - 1e-6,
            hint: !!prevRec.hint,
            formula: !!prevRec.formula
          };
          state.ans[q.id] = rec; save();
          lock(rec);
          updateProgress();
        });
      } else {
        checkBtn.addEventListener("click", () => {
          const v = getVal();
          const prevRec = state.ans[q.id] || {};
          let rec;
          if (q.type === "mc") {
            if (v < 0) return;
            const ok = v === q.correct;
            rec = { v, ok, score: ok ? qPts(q) : 0, hint: !!prevRec.hint, formula: !!prevRec.formula };
          } else if (q.type === "tf") {
            if (v.some(x => x === null)) return;
            const nRight = q.items.filter((it, i) => v[i] === it.ans).length;
            const sc = calcTfScore(nRight, q.items.length, qPts(q));
            rec = {
              v, right: nRight, score: sc,
              ok: nRight === q.items.length,
              partial: nRight > 0 && nRight < q.items.length,
              hint: !!prevRec.hint,
              formula: !!prevRec.formula
            };
          } else {
            const x = parseNum(v);
            if (Number.isNaN(x)) {
              fbBox.hidden = false; fbBox.className = "box fb-bad";
              fbBox.textContent = "Em nhập chưa đúng dạng số. Ví dụ: 12, -4, 47,2 hoặc 8/15.";
              return;
            }
            const tol = q.tol != null ? q.tol : 1e-9;
            const ok = Math.abs(x - q.ans) <= tol + 1e-12;
            rec = { v, ok, score: ok ? qPts(q) : 0, hint: !!prevRec.hint, formula: !!prevRec.formula };
          }
          state.ans[q.id] = rec; save();
          lock(rec);
          updateProgress();
        });
      }

      const rec = state.ans[q.id];
      if (rec && rec.hint) showHint();
      if (rec && "v" in rec) lock(rec);
      cards[q.id] = card;
      return card;
    }

    function render() {
      const host = $("parts");
      host.innerHTML = "";
      qnav.innerHTML = "";
      let num = 0;
      PARTS.forEach(p => {
        const sec = el("section", "part");
        sec.id = "phan-" + p.id;
        const h = el("div", "part-head");
        h.append(el("h2", null, `<span class="tag">PHẦN ${p.id}</span>${p.title}`));
        if (p.recap) h.append(el("div", "recap", p.recap));
        sec.append(h);
        QS.filter(q => q.part === p.id).forEach(q => {
          num++; q.num = num;
          sec.append(buildCard(q, num, p));
          const b = el("button", "qdot", String(num));
          b.type = "button";
          b.title = "Câu " + num;
          b.addEventListener("click", () => {
            const c = cards[q.id];
            c.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
            const f = c.querySelector("input:not(:disabled), .opt:not(:disabled), .tf-btn:not(:disabled), .btn:not(:disabled)");
            if (f) setTimeout(() => f.focus({ preventScroll: true }), 350);
          });
          qnavBtns[q.id] = b;
          qnav.append(b);
        });
        host.append(sec);
      });
      $("pTotal").textContent = QS.length;
      updateProgress();
    }

    function updateProgress() {
      const total = QS.length;
      const done = QS.filter(q => state.ans[q.id] && "v" in state.ans[q.id]);
      const ok = done.filter(q => state.ans[q.id].ok);
      const part = done.filter(q => !state.ans[q.id].ok && state.ans[q.id].partial);
      const bad = done.filter(q => !state.ans[q.id].ok && !state.ans[q.id].partial);
      const totalScore = round2(QS.reduce((s, q) => s + recScore(q, state.ans[q.id]), 0));

      $("pDone").textContent = done.length;
      if (isPoints) {
        $("pStat").innerHTML = `Điểm: <b>${fmtScore(totalScore)}</b>/${fmtScore(maxScore)}đ · Đúng <b>${ok.length}</b>`
          + (part.length ? ` · Một phần <b>${part.length}</b>` : "") + ` · Sai <b>${bad.length}</b>`;
      } else {
        $("pStat").innerHTML = `Đúng <b>${ok.length}</b>` + (part.length ? ` · Một phần <b>${part.length}</b>` : "") + ` · Sai <b>${bad.length}</b>`;
      }
      $("barOk").style.width = (ok.length / total * 100) + "%";
      if ($("barPart")) $("barPart").style.width = (part.length / total * 100) + "%";
      $("barBad").style.width = (bad.length / total * 100) + "%";
      QS.forEach(q => {
        const r = state.ans[q.id], b = qnavBtns[q.id];
        if (!b) return;
        const st = r && "v" in r ? (r.ok ? "ok" : r.partial ? "part" : "bad") : "";
        b.className = "qdot" + (st ? " " + st : "");
        b.setAttribute("aria-label", `Câu ${q.num}: ` + (st === "ok" ? "đúng" : st === "part" ? "đúng một phần" : st === "bad" ? "sai" : "chưa làm"));
      });

      $("rScore").textContent = isPoints ? fmtScore(totalScore) : ok.length;
      const left = total - done.length;
      $("rNote").textContent = left
        ? `Em còn ${left} câu chưa làm. Làm hết rồi gửi kết quả cho thầy nhé.`
        : (ok.length === total
          ? "Xuất sắc, em đạt điểm tối đa!"
          : "Em đã hoàn thành. Hãy xem lại lời giải những câu sai/thiếu điểm rồi gửi kết quả cho thầy.");

      const nums = arr => arr.length ? arr.map(q => q.num).join(", ") : "không có";
      const hinted = QS.filter(q => state.ans[q.id] && state.ans[q.id].hint);
      const usedFormula = QS.filter(q => state.ans[q.id] && state.ans[q.id].formula);
      const notDone = QS.filter(q => !(state.ans[q.id] && "v" in state.ans[q.id]));
      const lines = [
        `${practice != null ? "LUYỆN TẬP" : isPoints ? "ĐỀ THI THỬ" : "BÀI TẬP VỀ NHÀ"}: ${meta.so.toUpperCase()}. ${meta.title.toUpperCase()}`,
        practice != null ? `Mã luyện tập: ${practice}` : `Mã đề: ${deNo}`
      ];
      if (isPoints) {
        lines.push(`Tổng điểm: ${fmtScore(totalScore)}/${fmtScore(maxScore)} điểm`);
        const partSums = PARTS.map(p => {
          const qs = QS.filter(q => q.part === p.id);
          const got = round2(qs.reduce((s, q) => s + recScore(q, state.ans[q.id]), 0));
          const max = round2(qs.reduce((s, q) => s + qPts(q), 0));
          return `Phần ${p.id}: ${fmtScore(got)}/${fmtScore(max)}đ`;
        });
        lines.push("Chi tiết: " + partSums.join(" · "));
      } else {
        lines.push(`Điểm: ${ok.length}/${total} câu đúng`);
      }
      if (part.length) lines.push("Câu đúng một phần: " + nums(part));
      lines.push("Câu sai: " + nums(bad));
      lines.push("Câu dùng gợi ý: " + nums(hinted));
      if (usedFormula.length) lines.push("Câu xem công thức: " + nums(usedFormula));
      if (notDone.length) lines.push("Chưa làm: " + nums(notDone));
      lines.push("Thời điểm: " + new Date().toLocaleString("vi-VN"));
      $("report").textContent = lines.join("\n");
    }

    $("copyBtn").addEventListener("click", () => {
      const txt = $("report").textContent;
      const msg = $("copyMsg");
      const fallback = () => {
        const r = document.createRange(); r.selectNodeContents($("report"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        msg.textContent = "Đã bôi đen kết quả. Em giữ ngón tay (hoặc bấm Ctrl+C) để sao chép rồi gửi cho thầy.";
      };
      try {
        navigator.clipboard.writeText(txt).then(
          () => { msg.textContent = "Đã sao chép. Dán vào tin nhắn gửi cho thầy nhé."; },
          fallback
        );
      } catch (e) { fallback(); }
    });

    const resetBtn = $("resetBtn");
    let armed = false, timer;
    resetBtn.addEventListener("click", () => {
      if (!armed) {
        armed = true;
        resetBtn.textContent = "Bấm lần nữa để xoá hết bài làm";
        timer = setTimeout(() => { armed = false; resetBtn.textContent = "Làm lại từ đầu"; }, 4000);
        return;
      }
      clearTimeout(timer); armed = false; resetBtn.textContent = "Làm lại từ đầu";
      state = { ans: {} }; save();
      render(); typeset($("parts"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    render();

    // ---------- Đồng hồ bấm giờ cho chế độ đề thi thử
    if (L.timer) {
      const totalSec = (meta.minutes || 90) * 60;
      let leftSec = totalSec, tickId = null;
      const tbar = el("div", "timer-bar");
      const left = el("div", "timer-left");
      const val = el("span", "timer-val");
      const btns = el("div", "timer-btns");
      const startBtn = el("button", "btn primary", "Bắt đầu bấm giờ"); startBtn.type = "button";
      const resetTBtn = el("button", "btn ghost", "Đặt lại"); resetTBtn.type = "button";
      const fmtClock = s => {
        const m = Math.floor(s / 60), r = s % 60;
        return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
      };
      function paintClock() {
        val.textContent = fmtClock(leftSec);
        val.className = "timer-val" + (leftSec <= 300 ? " urgent" : leftSec <= 900 ? " warn" : "");
      }
      function stopClock() {
        if (tickId) { clearInterval(tickId); tickId = null; }
        startBtn.textContent = leftSec < totalSec && leftSec > 0 ? "Tiếp tục" : "Bắt đầu bấm giờ";
      }
      startBtn.addEventListener("click", () => {
        if (tickId) { stopClock(); return; }
        if (leftSec <= 0) leftSec = totalSec;
        startBtn.textContent = "Tạm dừng";
        tickId = setInterval(() => {
          leftSec = Math.max(0, leftSec - 1);
          paintClock();
          if (leftSec === 0) stopClock();
        }, 1000);
      });
      resetTBtn.addEventListener("click", () => { stopClock(); leftSec = totalSec; paintClock(); });
      paintClock();
      left.append(el("span", null, `Đồng hồ thi thử (${meta.minutes || 90} phút):`), val);
      btns.append(startBtn, resetTBtn);
      tbar.append(left, btns);
      $("deBar").insertAdjacentElement("afterend", tbar);
    }

    // ---------- Lý thuyết + chuyển tab
    if (hasTheory) {
      const tv = $("theoryView");
      const toc = el("nav", "toc");
      toc.setAttribute("aria-label", "Mục lục lý thuyết");
      toc.append(el("div", "toc-h", "Nội dung"));
      const tocList = el("ol");
      toc.append(tocList);
      tv.append(toc);
      L.theory.forEach((sec, i) => {
        const id = "lt-" + sec.id;
        const box = el("section", "th-sec");
        box.id = id;
        box.append(el("h2", null, `<span class="th-n">${i + 1}</span><span></span>`));
        box.querySelector("h2 span:last-child").textContent = sec.title;
        box.append(el("div", "th-body", sec.html));
        box.querySelectorAll(".th-quiz-slot").forEach(slot => {
          const cfg = thQuizzes[+slot.getAttribute("data-thq")];
          if (!cfg || !cfg.items.length) return;
          const wrap = el("div", "th-quiz");
          const head = el("div", "th-quiz-head");
          head.append(el("span", "th-quiz-title", cfg.title));
          const scoreEl = el("span", "th-quiz-score", `0/${cfg.items.length} câu nhớ`);
          head.append(scoreEl);
          wrap.append(head);

          const solved = cfg.items.map(() => false);
          const itemCards = [];
          function paintScore() {
            const done = solved.filter(Boolean).length;
            scoreEl.textContent = done === cfg.items.length
              ? `✓ Đã nhớ ${done}/${cfg.items.length} câu`
              : `${done}/${cfg.items.length} câu nhớ`;
          }

          cfg.items.forEach((it, qi) => {
            const ic = el("div", "th-quiz-item");
            ic.append(el("div", "th-quiz-q", `<b>Câu ${qi + 1}.</b> ${it.q}`));
            const optsWrap = el("div", "opts" + (it.oneCol ? " one-col" : ""));
            const fb = el("div", "th-quiz-fb"); fb.hidden = true;
            const btns = it.opts.map((optHtml, oi) => {
              const b = el("button", "opt", `<span class="letter">${LETTERS[oi]}</span><span>${optHtml}</span>`);
              b.type = "button";
              b.addEventListener("click", () => {
                if (solved[qi]) return;
                if (oi === it.correct) {
                  solved[qi] = true;
                  ic.classList.add("done");
                  btns.forEach((x, idx) => { x.disabled = true; if (idx === oi) x.classList.add("right"); });
                  fb.className = "th-quiz-fb ok";
                  fb.innerHTML = "<b>✓ Chính xác!</b> " + (it.explain || "");
                  fb.hidden = false;
                  typeset(fb);
                  paintScore();
                } else {
                  b.classList.add("wrong");
                  b.disabled = true;
                  fb.className = "th-quiz-fb bad";
                  fb.innerHTML = "<b>✗ Chưa đúng.</b> Em xem lại khung công thức ngay phía trên rồi chọn lại nhé!";
                  fb.hidden = false;
                }
              });
              optsWrap.append(b);
              return b;
            });
            ic.append(optsWrap, fb);
            wrap.append(ic);
            itemCards.push({ ic, btns, fb });
          });

          const resetQ = el("button", "th-quiz-reset", "Làm lại để luyện trí nhớ");
          resetQ.type = "button";
          resetQ.addEventListener("click", () => {
            itemCards.forEach(({ ic, btns, fb }, qi) => {
              solved[qi] = false;
              ic.classList.remove("done");
              btns.forEach(b => { b.disabled = false; b.classList.remove("right", "wrong", "sel"); });
              fb.hidden = true;
            });
            paintScore();
          });
          wrap.append(resetQ);
          slot.replaceWith(wrap);
        });
        tv.append(box);
        const li = el("li");
        const b = el("button", "toc-link");
        b.type = "button"; b.textContent = sec.title;
        b.addEventListener("click", () => box.scrollIntoView({ behavior: "smooth", block: "start" }));
        li.append(b); tocList.append(li);
      });
      if (L.summary) {
        const sum = el("section", "th-summary");
        sum.append(el("h2", null, "Ghi nhớ"));
        sum.append(el("div", "th-body", L.summary));
        tv.append(sum);
      }
      const cta = el("button", "btn primary cta", `Làm bài tập (${QS.length} câu) →`);
      cta.type = "button";
      cta.addEventListener("click", () => { go("bai-tap"); $("tabs").scrollIntoView({ block: "start" }); });
      tv.append(cta);
      $("tabs").hidden = false;
    }

    // ---------- Thanh chọn mã đề
    (function deBar() {
      const bar = $("deBar");
      const status = k => {
        try {
          const st = JSON.parse(localStorage.getItem(keyFor(k)) || "null");
          if (!st || !st.ans || !st.total) return "";
          const done = Object.values(st.ans).filter(r => "v" in r), ok = done.filter(r => r.ok).length;
          if (!done.length) return "";
          if (done.length >= st.total) {
            return typeof st.maxScore === "number"
              ? ` ✓ ${fmtScore(st.score)}/${fmtScore(st.maxScore)}đ`
              : ` ✓ ${ok}/${st.total}`;
          }
          return ` · ${done.length}/${st.total}`;
        } catch (e) { return ""; }
      };
      const list = el("div", "de-list");
      SETS.forEach((_, i) => {
        const k = i + 1, cur = practice == null && k === deNo;
        const a = el("a", "de-chip" + (cur ? " cur" : ""));
        a.href = lessonUrl(k === 1 ? "" : k) + "#bai-tap";
        a.textContent = "Đề " + k + status(k);
        if (cur) a.setAttribute("aria-current", "page");
        list.append(a);
      });
      if (typeof L.gen === "function") {
        const a = el("a", "de-chip lt" + (practice != null ? " cur" : ""));
        const fresh = () => "lt" + (1000 + Math.floor(Math.random() * 9000));
        a.href = lessonUrl(fresh()) + "#bai-tap";
        a.textContent = practice != null ? "Luyện tập · mã " + practice : "Luyện tập";
        if (practice != null) a.setAttribute("aria-current", "page");
        list.append(a);
        if (practice != null) {
          const n = el("a", "de-chip new", "Đề luyện tập mới ↻");
          n.href = lessonUrl(fresh()) + "#bai-tap";
          list.append(n);
        }
      }
      bar.append(el("span", "de-h", "Mã đề"), list);
      const copy = el("button", "linkbtn", "Sao chép link đề này");
      copy.type = "button";
      copy.addEventListener("click", () => {
        const url = location.href.split("#")[0] + "#bai-tap";
        const done = () => { copy.textContent = "Đã sao chép link"; setTimeout(() => (copy.textContent = "Sao chép link đề này"), 2000); };
        try { navigator.clipboard.writeText(url).then(done, () => window.prompt && prompt("Link đề:", url)); } catch (e) {}
      });
      bar.append(copy);
      if (practice != null) bar.append(el("p", "de-note", "Đề luyện tập: số liệu được tạo theo mã, cùng mã thì ra cùng đề. Bấm “Đề luyện tập mới” để làm đề khác."));
    })();

    function show(view) {
      const th = hasTheory && view === "ly-thuyet";
      $("theoryView").hidden = !th;
      $("exView").hidden = th;
      $("tab-lt").setAttribute("aria-selected", String(th));
      $("tab-bt").setAttribute("aria-selected", String(!th));
      $("tab-lt").tabIndex = th ? 0 : -1;
      $("tab-bt").tabIndex = th ? -1 : 0;
    }
    function go(view) {
      try { history.replaceState(null, "", "#" + view); } catch (e) {}
      show(view);
    }
    $("tab-lt").addEventListener("click", () => go("ly-thuyet"));
    $("tab-bt").addEventListener("click", () => go("bai-tap"));
    $("tabs").addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const toTheory = $("tab-bt").getAttribute("aria-selected") === "true";
      go(toTheory ? "ly-thuyet" : "bai-tap");
      $(toTheory ? "tab-lt" : "tab-bt").focus();
    });
    window.addEventListener("hashchange", () => show(location.hash.slice(1)));
    const started = QS.some(q => state.ans[q.id] && ("v" in state.ans[q.id] || state.ans[q.id].hint));
    const h = location.hash.slice(1);
    show(h === "ly-thuyet" || h === "bai-tap" ? h : (hasTheory && !started ? "ly-thuyet" : "bai-tap"));

    $("app").hidden = false;
    rendered = true;
    typeset();
  }
})();
