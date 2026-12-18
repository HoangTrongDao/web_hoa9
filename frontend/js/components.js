// Bộ render giao diện cho 7 chế độ học tập
window.Components = {
  // ===== 1. SIDEBAR TOPICS =====
  renderSidebarTopics() {
    const container = document.getElementById("sidebar-topics");
    if (!container || !AppState.catalog) return;
    const q = AppState.searchQuery.trim().toLowerCase();
    const { topics, lessons } = AppState.catalog;

    const html = topics.map(topic => {
      const topicLessons = lessons.filter(l => l.topicId === topic.id).filter(l => {
        if (!q) return true;
        return (
          l.title.toLowerCase().includes(q) ||
          l.number.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          (l.tags || []).some(t => t.toLowerCase().includes(q))
        );
      });
      if (q && !topicLessons.length) return "";
      return `
        <div class="sidebar-topic-group">
          <button class="sidebar-topic-btn" data-select-topic="${topic.id}">
            <span style="display:flex;align-items:center;min-width:0;">
              <span class="topic-dot" style="background:${topic.color}"></span>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Utils.esc(topic.shortName)}</span>
            </span>
            <span class="text-xs muted">${topicLessons.length} bài</span>
          </button>
          <div class="sidebar-lesson-list">
            ${topicLessons.map(l => {
              const pct = AppState.getLessonProgressPct(l.id);
              const isActive = (AppState.view === "learn" || AppState.view === "practice") && AppState.activeLessonId === l.id;
              return `
                <button class="sidebar-lesson-btn ${isActive ? "active" : ""}" data-open-lesson="${l.id}">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Utils.esc(l.number)}: ${Utils.esc(l.title)}</span>
                  <span class="lesson-mini-pct ${pct >= 100 ? "done" : ""}">${pct}%</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = html || `<div class="muted text-sm" style="padding:8px 10px;">Không tìm thấy bài học phù hợp.</div>`;
  },

  // ===== 2. DASHBOARD =====
  renderDashboard() {
    const { topics, lessons, examPresets } = AppState.catalog;
    const totalMcq = lessons.reduce((s, l) => s + l.mcqQuestions.length, 0);
    const totalTf = lessons.reduce((s, l) => s + l.trueFalseQuestions.length, 0);
    const totalFc = lessons.reduce((s, l) => s + l.flashcards.length, 0);
    const overallPct = AppState.getOverallProgressPct();
    const avgScore = AppState.examHistory.length
      ? (AppState.examHistory.reduce((s, r) => s + r.score10, 0) / AppState.examHistory.length).toFixed(1)
      : "—";

    const currentLesson = AppState.getLesson(AppState.activeLessonId);

    return `
      <section class="hero-card">
        <div>
          <span class="hero-pill">✨ Kho học liệu số KHTN 9 • ${Utils.esc(AppState.catalog.meta.standardNote)}</span>
          <h1>Học theo chủ đề, ôn chắc lý thuyết &amp; tự tin thi thử</h1>
          <p>Toàn bộ 3 chủ đề cốt lõi (Hóa học hữu cơ, Di truyền học Mendel, Cảm ứng điện từ) với bài giảng trực quan, thẻ Flashcard 3D, bài tập 3 phần và phòng thi thử chấm điểm tự động.</p>
          <div class="hero-actions">
            <button class="btn hero-btn-white" data-open-lesson="${currentLesson.id}">📘 Tiếp tục: ${Utils.esc(currentLesson.number)}</button>
            <button class="btn hero-btn-glass" data-goto-view="oldcheck">⚡ Kiểm tra bài cũ</button>
            <button class="btn hero-btn-glass" data-goto-view="exam">📝 Vào phòng thi thử</button>
          </div>
        </div>
        <div class="hero-progress-box">
          <div class="text-xs" style="opacity:.85;margin-bottom:4px;">TIẾN ĐỘ TOÀN KHÓA</div>
          <div class="hero-pct">${overallPct}%</div>
          <div class="progress-track" style="background:rgba(255,255,255,.22);margin:10px 0 8px;">
            <div class="progress-fill" style="width:${overallPct}%;background:#fff;"></div>
          </div>
          <div class="text-xs" style="opacity:.88;">${Object.keys(AppState.completedLessons).length}/${lessons.length} bài đã hoàn thành</div>
        </div>
      </section>

      <div class="grid-4">
        <div class="card stat-card">
          <div class="stat-ico" style="background:rgba(13,148,136,.12);color:#0d9488;">📚</div>
          <div><div class="stat-val">${topics.length} / ${lessons.length}</div><div class="stat-lbl">Chủ đề / Bài học</div></div>
        </div>
        <div class="card stat-card">
          <div class="stat-ico" style="background:rgba(37,99,235,.12);color:#2563eb;">❓</div>
          <div><div class="stat-val">${totalMcq} + ${totalTf}</div><div class="stat-lbl">Câu trắc nghiệm &amp; Đ/S</div></div>
        </div>
        <div class="card stat-card">
          <div class="stat-ico" style="background:rgba(99,102,241,.12);color:#6366f1;">🧠</div>
          <div><div class="stat-val">${totalFc}</div><div class="stat-lbl">Thẻ Flashcard 3D</div></div>
        </div>
        <div class="card stat-card">
          <div class="stat-ico" style="background:rgba(217,119,6,.12);color:#d97706;">🏆</div>
          <div><div class="stat-val">${avgScore}</div><div class="stat-lbl">Điểm TB (${AppState.examHistory.length} đề đã thi)</div></div>
        </div>
      </div>

      <div class="section-head">
        <h2>Chương trình học theo Chủ đề &amp; Bài</h2>
        <span class="text-sm muted">Chọn một bài để học lý thuyết hoặc thực hành ngay</span>
      </div>
      <div class="grid-3">
        ${topics.map(t => {
          const tLessons = lessons.filter(l => l.topicId === t.id);
          return `
            <article class="card topic-card">
              <div class="topic-card-top">
                <span class="badge" style="background:${t.colorSoft};color:${t.color};">${Utils.esc(t.code)} • ${tLessons.length} bài</span>
              </div>
              <h3>${Utils.esc(t.name)}</h3>
              <p class="text-sm muted" style="margin:0;">${Utils.esc(t.description)}</p>
              <div style="display:flex;flex-direction:column;gap:7px;margin-top:4px;">
                ${tLessons.map(l => {
                  const pct = AppState.getLessonProgressPct(l.id);
                  return `
                    <button class="lesson-row-btn" data-open-lesson="${l.id}">
                      <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                        <strong>${Utils.esc(l.number)}:</strong> ${Utils.esc(l.title)}
                      </span>
                      <span class="lesson-mini-pct ${pct >= 100 ? "done" : ""}">${pct}%</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </article>
          `;
        }).join("")}
      </div>

      <div class="section-head">
        <h2>Lối tắt Thi thử &amp; Kiểm tra nhanh</h2>
        <button class="btn btn-soft btn-sm" data-goto-view="exam">Xem tất cả đề →</button>
      </div>
      <div class="grid-3">
        ${examPresets.slice(0, 3).map(p => `
          <div class="card" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-primary">${Utils.esc(p.badge)}</span>
              <span class="text-xs muted">⏱ ${p.durationMinutes} phút</span>
            </div>
            <h3 style="margin:0;font-size:1rem;">${Utils.esc(p.title)}</h3>
            <p class="text-sm muted" style="margin:0;flex:1;">${Utils.esc(p.subtitle)}</p>
            <button class="btn btn-outline btn-sm" data-start-preset="${p.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>
    `;
  },

  // ===== 3. LEARN (HỌC BÀI MỚI) =====
  renderLessonChips(targetActionAttr) {
    const lessons = AppState.catalog.lessons;
    return `
      <div class="filter-bar">
        ${lessons.map(l => {
          const t = AppState.getTopic(l.topicId);
          return `
            <button class="chip ${AppState.activeLessonId === l.id ? "active" : ""}" ${targetActionAttr}="${l.id}">
              <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${AppState.activeLessonId === l.id ? "#fff" : t.color};margin-right:6px;"></span>
              ${Utils.esc(l.number)}: ${Utils.esc(l.title)}
            </button>
          `;
        }).join("")}
      </div>
    `;
  },

  renderLearn() {
    const lesson = AppState.getLesson(AppState.activeLessonId);
    const topic = AppState.getTopic(lesson.topicId);
    const isDone = !!AppState.completedLessons[lesson.id];
    const pct = AppState.getLessonProgressPct(lesson.id);

    return `
      <div class="page-header">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="badge" style="background:${topic.colorSoft};color:${topic.color};">${Utils.esc(topic.name)}</span>
            <span class="badge">⏱ ${lesson.durationMinutes} phút</span>
            <span class="badge">${Utils.esc(lesson.difficulty)}</span>
            ${isDone ? `<span class="badge badge-success">✓ Đã học xong lý thuyết</span>` : ""}
          </div>
          <h1>${Utils.esc(lesson.number)}: ${Utils.esc(lesson.title)}</h1>
          <p>${Utils.esc(lesson.summary)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
          ${lesson.originalPages?.length ? `<button class="btn btn-outline btn-sm" data-open-lightbox="${lesson.id}">📄 Xem tài liệu gốc (${lesson.originalPages.length} trang)</button>` : ""}
          <button class="btn btn-outline btn-sm" onclick="window.print()">🖨️ In bài học</button>
        </div>
      </div>

      ${this.renderLessonChips("data-open-lesson")}

      <div class="card" style="margin-bottom:16px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
        <div style="flex:1;min-width:200px;">
          <div class="text-xs muted" style="font-weight:600;margin-bottom:5px;">TIẾN ĐỘ BÀI HỌC (${pct}%)</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        </div>
        <button class="btn ${isDone ? "btn-success" : "btn-primary"} btn-sm" data-toggle-complete="${lesson.id}">
          ${isDone ? "✓ Đã hoàn thành lý thuyết" : "Đánh dấu đã học xong"}
        </button>
      </div>

      ${lesson.keyFormulas?.length ? `
        <div class="formula-strip">
          ${lesson.keyFormulas.map(f => `<div class="formula-box">📌 ${Utils.esc(f)}</div>`).join("")}
        </div>
      ` : ""}

      ${lesson.theorySections.map(sec => `
        <section class="card theory-section">
          <h2>${Utils.esc(sec.title)}</h2>
          ${sec.points?.length ? `
            <ul class="theory-list">
              ${sec.points.map(pt => `<li>${Utils.esc(pt)}</li>`).join("")}
            </ul>
          ` : ""}
          ${sec.table ? `
            <div class="styled-table-wrap">
              <table class="styled-table">
                <thead><tr>${sec.table.headers.map(h => `<th>${Utils.esc(h)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${Utils.esc(c)}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          ` : ""}
          ${sec.diagramSvg ? Diagrams.render(sec.diagramSvg) : ""}
          ${sec.callout ? `<div class="callout">💡 <strong>Lưu ý trọng tâm:</strong> ${Utils.esc(sec.callout)}</div>` : ""}
        </section>
      `).join("")}

      <div class="card no-print">
        <h3 style="margin:0 0 8px;">📝 Ghi chú nhanh của bạn cho ${Utils.esc(lesson.number)}</h3>
        <textarea id="quick-note-input" class="essay-textarea" placeholder="Ghi lại mẹo nhớ, công thức hay lỗi sai bạn muốn lưu ý..."></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-soft btn-sm" data-save-quick-note="${lesson.id}">Lưu ghi chú</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" data-goto-review-lesson="${lesson.id}">🧠 Ôn Flashcard bài này</button>
            <button class="btn btn-primary btn-sm" data-goto-practice-lesson="${lesson.id}">✍️ Thực hành bài tập →</button>
          </div>
        </div>
      </div>
    `;
  },

  // ===== 4. REVIEW (ÔN LUYỆN LÝ THUYẾT & FLASHCARD) =====
  getActiveFlashcards() {
    const filter = AppState.flashcardLessonFilter;
    const lessons = filter === "all"
      ? AppState.catalog.lessons
      : AppState.catalog.lessons.filter(l => l.id === filter);
    return lessons.flatMap(l =>
      l.flashcards.map((fc, idx) => ({
        ...fc,
        key: `${l.id}_${idx}`,
        lessonNumber: l.number,
        lessonTitle: l.title,
        topicColor: AppState.getTopic(l.topicId).color
      }))
    );
  },

  renderReview() {
    const cards = this.getActiveFlashcards();
    if (AppState.flashcardIdx >= cards.length) AppState.flashcardIdx = 0;
    const card = cards[AppState.flashcardIdx];
    const masteredCount = cards.filter(c => AppState.masteredFlashcards[c.key]).length;
    const isMastered = card ? !!AppState.masteredFlashcards[card.key] : false;

    return `
      <div class="page-header">
        <div>
          <h1>Ôn luyện lý thuyết &amp; Flashcard 3D</h1>
          <p>Nhấn vào thẻ (hoặc phím <span class="font-mono">Space</span>) để lật xem đáp án. Dùng phím <span class="font-mono">← / →</span> để chuyển thẻ.</p>
        </div>
        <span class="badge badge-success">Đã thuộc: ${masteredCount} / ${cards.length} thẻ</span>
      </div>

      <div class="filter-bar">
        <button class="chip ${AppState.flashcardLessonFilter === "all" ? "active" : ""}" data-fc-filter="all">Tất cả bài (${AppState.catalog.lessons.reduce((s,l)=>s+l.flashcards.length,0)})</button>
        ${AppState.catalog.lessons.map(l => `
          <button class="chip ${AppState.flashcardLessonFilter === l.id ? "active" : ""}" data-fc-filter="${l.id}">
            ${Utils.esc(l.number)} (${l.flashcards.length})
          </button>
        `).join("")}
      </div>

      ${card ? `
        <div class="flashcard-stage">
          <div class="progress-track" style="margin-bottom:6px;">
            <div class="progress-fill" style="width:${Math.round(((AppState.flashcardIdx + 1) / cards.length) * 100)}%;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:.82rem;" class="muted">
            <span>Thẻ ${AppState.flashcardIdx + 1} / ${cards.length}</span>
            <span>${Utils.esc(card.lessonNumber)}: ${Utils.esc(card.lessonTitle)}</span>
          </div>

          <div id="flashcard-scene" class="flashcard-scene" role="button" tabindex="0" aria-label="Lật thẻ ghi nhớ">
            <div class="flashcard-inner">
              <div class="flashcard-face flashcard-front">
                <span class="fc-side-tag">MẶT TRƯỚC • CÂU HỎI</span>
                <span class="badge fc-cat-tag" style="color:${card.topicColor};">${Utils.esc(card.tag)}</span>
                <div class="fc-text">${Utils.esc(card.front)}</div>
                <div class="fc-hint">Chạm để lật xem câu trả lời ↻</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <span class="fc-side-tag">MẶT SAU • TRẢ LỜI</span>
                <span class="badge badge-primary fc-cat-tag">${isMastered ? "✓ Đã thuộc" : Utils.esc(card.tag)}</span>
                <div class="fc-text">${Utils.esc(card.back)}</div>
                <div class="fc-hint">Chạm lại để quay về mặt trước</div>
              </div>
            </div>
          </div>

          <div class="fc-controls">
            <button class="btn btn-outline btn-sm" id="fc-prev">← Thẻ trước</button>
            <div style="display:flex;gap:8px;">
              <button class="btn ${isMastered ? "btn-success" : "btn-soft"} btn-sm" data-fc-master="${card.key}">
                ${isMastered ? "✓ Đã thuộc (Bỏ đánh dấu)" : "Đánh dấu Đã thuộc"}
              </button>
              <button class="btn btn-primary btn-sm" id="fc-next">Thẻ tiếp →</button>
            </div>
          </div>
        </div>
      ` : ""}

      <div class="section-head" style="margin-top:34px;">
        <h2>Bảng tổng hợp công thức &amp; kiến thức vàng</h2>
      </div>
      <div class="grid-2">
        ${AppState.catalog.lessons
          .filter(l => AppState.flashcardLessonFilter === "all" || AppState.flashcardLessonFilter === l.id)
          .map(l => {
            const t = AppState.getTopic(l.topicId);
            return `
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                  <strong style="color:${t.color};">${Utils.esc(l.number)}: ${Utils.esc(l.title)}</strong>
                  <button class="btn btn-ghost btn-sm" data-open-lesson="${l.id}">Mở bài →</button>
                </div>
                <ul class="theory-list" style="font-size:.88rem;">
                  ${l.keyFormulas.map(f => `<li>${Utils.esc(f)}</li>`).join("")}
                </ul>
              </div>
            `;
          }).join("")}
      </div>
    `;
  },

  // ===== 5. PRACTICE (THỰC HÀNH 3 PHẦN) =====
  renderPractice() {
    const lesson = AppState.getLesson(AppState.activeLessonId);
    const topic = AppState.getTopic(lesson.topicId);
    const tab = AppState.practiceTab;

    let bodyHtml = "";
    if (tab === "mcq") {
      bodyHtml = lesson.mcqQuestions.map((q, idx) => {
        const record = AppState.practiceDone[q.id];
        return `
          <div class="card q-card" id="pcard-${q.id}">
            <div class="q-meta">
              <span class="badge badge-primary">Câu ${idx + 1}</span>
              <span class="badge">${q.type === "practice" ? "Bài tập tính toán" : "Lý thuyết"}</span>
              <span class="badge">${Utils.esc(q.difficulty)}</span>
              ${record ? `<span class="badge ${record.correct ? "badge-success" : "badge-danger"}">${record.correct ? "✓ Chính xác" : "✗ Chưa đúng"}</span>` : ""}
            </div>
            <div class="q-stem">${Utils.esc(q.question)}</div>
            <div class="q-options">
              ${q.options.map((opt, oi) => {
                const letter = ["A", "B", "C", "D"][oi];
                let cls = "";
                if (record) {
                  if (oi === q.correctIndex) cls = "correct";
                  else if (oi === record.chosen && !record.correct) cls = "wrong";
                }
                return `
                  <button class="q-opt ${cls}" data-practice-answer="${q.id}" data-opt-index="${oi}">
                    <span class="opt-letter">${letter}</span>
                    <span>${Utils.esc(opt)}</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${record ? `
              <div class="q-explanation ${record.correct ? "is-correct" : "is-wrong"}">
                <strong>${record.correct ? "Chính xác! " : `Chưa đúng (Đáp án đúng: ${["A","B","C","D"][q.correctIndex]}). `}</strong>
                ${Utils.esc(q.explanation)}
              </div>
            ` : ""}
          </div>
        `;
      }).join("");
    } else if (tab === "tf") {
      bodyHtml = lesson.trueFalseQuestions.map((g, gi) => `
        <div class="card q-card">
          <div class="q-meta">
            <span class="badge badge-primary">Câu ${gi + 1} (Đúng / Sai)</span>
            <span class="text-xs muted">Chọn Đúng hoặc Sai cho từng mệnh đề để xem giải thích ngay</span>
          </div>
          <div class="q-stem">${Utils.esc(g.prompt)}</div>
          <div>
            ${g.statements.map((st, si) => {
              const key = `${g.id}_${si}`;
              const rec = AppState.practiceDone[key];
              return `
                <div class="tf-row">
                  <div><strong>${Utils.esc(st.label)}</strong> ${Utils.esc(st.text)}</div>
                  <div class="tf-btns">
                    <button class="tf-btn ${rec ? (st.correct ? "correct" : (rec.chosen === true ? "wrong" : "")) : ""}" data-tf-practice="${key}" data-tf-val="true" data-tf-correct="${st.correct}">Đúng</button>
                    <button class="tf-btn ${rec ? (!st.correct ? "correct" : (rec.chosen === false ? "wrong" : "")) : ""}" data-tf-practice="${key}" data-tf-val="false" data-tf-correct="${st.correct}">Sai</button>
                  </div>
                  ${rec ? `<div class="tf-exp">${rec.correct ? "✅" : "❌"} ${Utils.esc(st.explanation)}</div>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("");
    } else {
      bodyHtml = lesson.essayQuestions.map(es => `
        <div class="card essay-card">
          <div class="q-meta">
            <span class="badge badge-primary">Tự luận &amp; Thí nghiệm</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:1.02rem;">${Utils.esc(es.title)}</h3>
          <div class="essay-prompt">${Utils.esc(es.question)}</div>
          <textarea class="essay-textarea" placeholder="Tự viết nháp câu trả lời / phương trình hóa học của bạn tại đây trước khi mở lời giải..."></textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-soft btn-sm" data-toggle-box="hint-${es.id}">💡 Xem gợi ý</button>
            <button class="btn btn-primary btn-sm" data-toggle-box="ans-${es.id}">✅ Xem đáp án chi tiết</button>
          </div>
          <div id="hint-${es.id}" class="essay-box hidden" style="border-left-color:var(--warning);"><strong>Gợi ý:</strong> ${Utils.esc(es.hint)}</div>
          <div id="ans-${es.id}" class="essay-box hidden"><strong>Đáp án &amp; Hướng dẫn giải:</strong>\n${Utils.esc(es.sampleAnswer)}</div>
        </div>
      `).join("");
    }

    const doneMcq = lesson.mcqQuestions.filter(q => AppState.practiceDone[q.id]).length;
    return `
      <div class="page-header">
        <div>
          <span class="badge" style="background:${topic.colorSoft};color:${topic.color};margin-bottom:4px;">${Utils.esc(topic.name)}</span>
          <h1>Thực hành: ${Utils.esc(lesson.number)} — ${Utils.esc(lesson.title)}</h1>
          <p>Đã luyện ${doneMcq}/${lesson.mcqQuestions.length} câu trắc nghiệm. Đáp án &amp; lời giải hiện ngay khi bạn chọn.</p>
        </div>
        <button class="btn btn-outline btn-sm" data-reset-lesson-practice="${lesson.id}">↻ Làm lại bài này</button>
      </div>

      ${this.renderLessonChips("data-practice-lesson")}

      <div class="subtabs">
        <button class="subtab ${tab === "mcq" ? "active" : ""}" data-practice-tab="mcq">Phần I: Trắc nghiệm (${lesson.mcqQuestions.length})</button>
        <button class="subtab ${tab === "tf" ? "active" : ""}" data-practice-tab="tf">Phần II: Đúng / Sai (${lesson.trueFalseQuestions.length} câu lớn)</button>
        <button class="subtab ${tab === "essay" ? "active" : ""}" data-practice-tab="essay">Phần III: Tự luận (${lesson.essayQuestions.length})</button>
      </div>

      ${bodyHtml}
    `;
  },

  // ===== 6. OLD LESSON CHECK (KIỂM TRA BÀI CŨ) =====
  renderOldCheck() {
    const s = AppState.oldCheckSession;
    if (!s) {
      return `
        <div class="page-header">
          <div>
            <h1>⚡ Kiểm tra bài cũ</h1>
            <p>Khởi động nhanh 8 câu lý thuyết trọng tâm để rà soát lỗ hổng kiến thức trước khi học bài mới hoặc thi thử.</p>
          </div>
        </div>
        <div class="grid-3">
          <div class="card" style="display:flex;flex-direction:column;gap:10px;">
            <span class="badge badge-primary">Tổng hợp</span>
            <h3 style="margin:0;">Dò bài ngẫu nhiên cả 3 chủ đề</h3>
            <p class="text-sm muted" style="margin:0;flex:1;">10 câu lý thuyết chọn lọc trộn từ Hóa hữu cơ, Di truyền học và Điện từ học.</p>
            <button class="btn btn-primary" data-start-oldcheck="all">Bắt đầu kiểm tra (10 câu)</button>
          </div>
          ${AppState.catalog.topics.map(t => `
            <div class="card" style="display:flex;flex-direction:column;gap:10px;">
              <span class="badge" style="background:${t.colorSoft};color:${t.color};">${Utils.esc(t.code)}</span>
              <h3 style="margin:0;">${Utils.esc(t.name)}</h3>
              <p class="text-sm muted" style="margin:0;flex:1;">8 câu lý thuyết trọng tâm kiểm tra nhanh chủ đề này.</p>
              <button class="btn btn-outline" data-start-oldcheck="${t.id}">Kiểm tra 8 câu</button>
            </div>
          `).join("")}
        </div>
      `;
    }

    const total = s.questions.length;
    const answered = Object.keys(s.answers).length;
    const correctCount = s.questions.filter(q => s.answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correctCount / total) * 100);

    return `
      <div class="page-header">
        <div>
          <h1>${Utils.esc(s.title)}</h1>
          <p>Đã trả lời ${answered}/${total} câu • Đúng tạm tính: ${correctCount}/${total} câu</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" id="oldcheck-exit">← Chọn bộ khác</button>
          ${!s.finished ? `<button class="btn btn-primary btn-sm" id="oldcheck-finish">Xem kết quả</button>` : `<button class="btn btn-primary btn-sm" data-start-oldcheck="${s.scopeId}">Làm bộ đề mới</button>`}
        </div>
      </div>

      ${s.finished ? `
        <div class="result-banner">
          <div>
            <div class="text-xs" style="opacity:.85;">KẾT QUẢ KIỂM TRA BÀI CŨ</div>
            <div class="result-score">${correctCount}/${total} <span style="font-size:1.3rem;">(${pct}%)</span></div>
            <p style="margin:6px 0 0;opacity:.92;">${pct >= 80 ? "Xuất sắc! Bạn nắm rất vững lý thuyết bài cũ." : pct >= 50 ? "Khá ổn! Xem lại giải thích các câu sai để nhớ sâu hơn nhé." : "Cần ôn lại phần Flashcard và Lý thuyết của chủ đề này ngay!"}</p>
          </div>
          <button class="btn hero-btn-white" data-goto-view="review">🧠 Ôn lại Flashcard</button>
        </div>
      ` : ""}

      ${s.questions.map((q, idx) => {
        const chosen = s.answers[q.id];
        const revealed = chosen !== undefined || s.finished;
        const isCorrect = chosen === q.correctIndex;
        return `
          <div class="card q-card">
            <div class="q-meta">
              <span class="badge badge-primary">Câu ${idx + 1}</span>
              <span class="badge">${Utils.esc(q.lessonNumber)}</span>
            </div>
            <div class="q-stem">${Utils.esc(q.question)}</div>
            <div class="q-options">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (revealed) {
                  if (oi === q.correctIndex) cls = "correct";
                  else if (oi === chosen && !isCorrect) cls = "wrong";
                }
                return `
                  <button class="q-opt ${cls}" ${revealed ? "disabled" : ""} data-oldcheck-answer="${q.id}" data-opt-index="${oi}">
                    <span class="opt-letter">${["A","B","C","D"][oi]}</span>
                    <span>${Utils.esc(opt)}</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${revealed ? `
              <div class="q-explanation ${isCorrect ? "is-correct" : "is-wrong"}">
                <strong>${isCorrect ? "Chính xác! " : `Đáp án đúng là ${["A","B","C","D"][q.correctIndex]}. `}</strong>
                ${Utils.esc(q.explanation)}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    `;
  },

  // ===== 7. MOCK EXAM (THI THỬ) =====
  renderExam() {
    const s = AppState.examSession;
    if (!s) {
      return `
        <div class="page-header">
          <div>
            <h1>📝 Phòng Thi Thử Trực Tuyến</h1>
            <p>Đề thi kết hợp Phần I (Trắc nghiệm nhiều phương án – 7 điểm) &amp; Phần II (Đúng/Sai – 3 điểm), chấm điểm tự động và lưu lịch sử.</p>
          </div>
        </div>

        <div class="card" style="margin-bottom:20px;">
          <h3 style="margin:0 0 4px;">⚙️ Tự tạo đề thi thử theo ý muốn</h3>
          <p class="text-sm muted" style="margin:0;">Chọn phạm vi chủ đề/bài, số lượng câu và thời gian làm bài.</p>
          <div class="builder-grid">
            <div class="field">
              <label for="cb-scope">Phạm vi kiến thức</label>
              <select id="cb-scope">
                <option value="all:all">Tất cả 3 chủ đề (Tổng hợp)</option>
                ${AppState.catalog.topics.map(t => `<option value="topic:${t.id}">Chủ đề: ${Utils.esc(t.name)}</option>`).join("")}
                ${AppState.catalog.lessons.map(l => `<option value="lesson:${l.id}">${Utils.esc(l.number)}: ${Utils.esc(l.title)}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="cb-mcq">Số câu Trắc nghiệm (Phần I)</label>
              <select id="cb-mcq">
                <option value="10">10 câu</option>
                <option value="15" selected>15 câu</option>
                <option value="20">20 câu</option>
                <option value="25">25 câu</option>
                <option value="30">30 câu</option>
              </select>
            </div>
            <div class="field">
              <label for="cb-tf">Số câu Đúng/Sai (Phần II)</label>
              <select id="cb-tf">
                <option value="0">Không có (chỉ Trắc nghiệm)</option>
                <option value="1" selected>1 câu (4 ý)</option>
                <option value="2">2 câu (8 ý)</option>
                <option value="3">3 câu (12 ý)</option>
              </select>
            </div>
            <div class="field">
              <label for="cb-time">Thời gian làm bài</label>
              <select id="cb-time">
                <option value="15">15 phút</option>
                <option value="25" selected>25 phút</option>
                <option value="30">30 phút</option>
                <option value="45">45 phút</option>
              </select>
            </div>
          </div>
          <div style="margin-top:14px;">
            <button id="custom-exam-start-btn" class="btn btn-primary">🚀 Sinh đề &amp; Bắt đầu thi</button>
          </div>
        </div>

        <div class="section-head">
          <h2>Đề thi thử chuẩn có sẵn</h2>
        </div>
        <div class="grid-3">
          ${AppState.catalog.examPresets.map(p => `
            <div class="card topic-card">
              <div class="topic-card-top">
                <span class="badge badge-primary">${Utils.esc(p.badge)}</span>
                <span class="text-xs muted">⏱ ${p.durationMinutes} phút</span>
              </div>
              <h3>${Utils.esc(p.title)}</h3>
              <p class="text-sm muted" style="margin:0;flex:1;">${Utils.esc(p.subtitle)}</p>
              <div class="text-xs muted">${p.mcqCount} câu MCQ + ${p.tfCount} câu Đúng/Sai</div>
              <button class="btn btn-outline btn-sm" data-start-preset="${p.id}">Vào thi ngay</button>
            </div>
          `).join("")}
        </div>
      `;
    }

    const { exam, mcqAnswers, tfAnswers, flagged, remainingSeconds, result } = s;
    const mcqs = exam.mcqQuestions || [];
    const tfs = exam.trueFalseQuestions || [];

    return `
      <div class="page-header">
        <div>
          <span class="badge badge-primary" style="margin-bottom:4px;">${result ? "Đã nộp bài" : "Đang làm bài"}</span>
          <h1>${Utils.esc(exam.title)}</h1>
          <p>${mcqs.length} câu Trắc nghiệm ${tfs.length ? `+ ${tfs.length} câu Đúng/Sai` : ""} • Thời gian: ${exam.durationMinutes} phút</p>
        </div>
        <button class="btn btn-outline btn-sm" id="exam-leave-btn">← Quay lại danh sách đề</button>
      </div>

      ${result ? `
        <div class="result-banner">
          <div>
            <div class="text-xs" style="opacity:.85;">ĐIỂM TỔNG KẾT (THANG 10)</div>
            <div class="result-score">${result.score10} / 10</div>
            <p style="margin:6px 0 0;opacity:.92;">
              Phần I: <strong>${result.mcqCorrect}/${result.mcqTotal}</strong> câu đúng
              ${result.tfMax ? ` • Phần II (Đúng/Sai): <strong>${result.tfScore}/${result.tfMax}</strong>` : ""}
              • Thời gian làm: <strong>${Utils.formatClock(result.elapsedSeconds)}</strong>
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn hero-btn-white" id="exam-retry-btn">🔄 Thi lại đề tương tự</button>
            <button class="btn hero-btn-glass" data-goto-view="history">📊 Xem lịch sử thi</button>
          </div>
        </div>
      ` : ""}

      <div class="exam-layout">
        <div>
          ${mcqs.length ? `<h2 style="margin:0 0 12px;font-size:1.1rem;">Phần I. Trắc nghiệm nhiều phương án (${mcqs.length} câu)</h2>` : ""}
          ${mcqs.map((q, idx) => {
            const chosen = mcqAnswers[q.id];
            const isCorrect = result && chosen === q.correctIndex;
            return `
              <div class="card q-card" id="ex-q-${idx}">
                <div class="q-meta" style="justify-content:space-between;">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="badge badge-primary">Câu ${idx + 1}</span>
                    <span class="badge">${Utils.esc(q.lessonNumber || "")}</span>
                  </div>
                  ${!result ? `<button class="btn btn-ghost btn-sm" data-exam-flag="${idx}">${flagged[idx] ? "🚩 Đã đánh dấu" : "🏳 Đánh dấu"}</button>` : ""}
                </div>
                <div class="q-stem">${Utils.esc(q.question)}</div>
                <div class="q-options">
                  ${q.options.map((opt, oi) => {
                    let cls = "";
                    if (!result && chosen === oi) cls = "selected";
                    if (result) {
                      if (oi === q.correctIndex) cls = "correct";
                      else if (oi === chosen && !isCorrect) cls = "wrong";
                    }
                    return `
                      <button class="q-opt ${cls}" ${result ? "disabled" : ""} data-exam-mcq="${q.id}" data-opt-index="${oi}">
                        <span class="opt-letter">${["A","B","C","D"][oi]}</span>
                        <span>${Utils.esc(opt)}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
                ${result ? `
                  <div class="q-explanation ${isCorrect ? "is-correct" : "is-wrong"}">
                    <strong>${isCorrect ? "Chính xác! " : `Sai / Chưa làm (Đáp án đúng: ${["A","B","C","D"][q.correctIndex]}). `}</strong>
                    ${Utils.esc(q.explanation)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}

          ${tfs.length ? `<h2 style="margin:22px 0 12px;font-size:1.1rem;">Phần II. Trắc nghiệm Đúng / Sai (${tfs.length} câu)</h2>` : ""}
          ${tfs.map((g, gi) => `
            <div class="card q-card" id="ex-tf-${gi}">
              <div class="q-meta">
                <span class="badge badge-primary">Câu ${gi + 1} (Phần II)</span>
                <span class="badge">${Utils.esc(g.lessonNumber || "")}</span>
              </div>
              <div class="q-stem">${Utils.esc(g.prompt)}</div>
              ${g.statements.map((st, si) => {
                const key = `${g.id}_${si}`;
                const chosen = tfAnswers[key];
                const tCls = result ? (st.correct ? "correct" : (chosen === true ? "wrong" : "")) : (chosen === true ? "selected" : "");
                const fCls = result ? (!st.correct ? "correct" : (chosen === false ? "wrong" : "")) : (chosen === false ? "selected" : "");
                return `
                  <div class="tf-row">
                    <div><strong>${Utils.esc(st.label)}</strong> ${Utils.esc(st.text)}</div>
                    <div class="tf-btns">
                      <button class="tf-btn ${tCls}" ${result ? "disabled" : ""} data-exam-tf="${key}" data-tf-val="true">Đúng</button>
                      <button class="tf-btn ${fCls}" ${result ? "disabled" : ""} data-exam-tf="${key}" data-tf-val="false">Sai</button>
                    </div>
                    ${result ? `<div class="tf-exp">${chosen === st.correct ? "✅" : "❌"} ${Utils.esc(st.explanation)}</div>` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          `).join("")}
        </div>

        <aside class="card exam-sidebar-panel">
          <div class="text-xs muted" style="font-weight:700;text-align:center;margin-bottom:6px;">
            ${result ? "THỜI GIAN ĐÃ DÙNG" : "THỜI GIAN CÒN LẠI"}
          </div>
          <div id="exam-timer" class="timer-box ${!result && remainingSeconds <= 60 ? "urgent" : ""}">
            ${Utils.formatClock(result ? result.elapsedSeconds : remainingSeconds)}
          </div>
          <div class="text-xs muted" style="font-weight:700;margin-bottom:8px;">Bảng câu hỏi Phần I</div>
          <div class="q-palette">
            ${mcqs.map((q, idx) => {
              let cls = "";
              if (result) cls = mcqAnswers[q.id] === q.correctIndex ? "res-ok" : "res-bad";
              else {
                if (mcqAnswers[q.id] !== undefined) cls += " answered";
                if (flagged[idx]) cls += " flagged";
              }
              return `<button class="pal-btn ${cls}" data-scroll-q="ex-q-${idx}">${idx + 1}</button>`;
            }).join("")}
          </div>
          ${!result ? `
            <button id="exam-submit-btn" class="btn btn-primary" style="width:100%;">Nộp bài &amp; Chấm điểm</button>
            <div class="text-xs muted" style="text-align:center;margin-top:8px;">
              Đã chọn ${Object.keys(mcqAnswers).length}/${mcqs.length} câu Phần I
            </div>
          ` : `
            <div class="text-xs muted" style="text-align:center;">Đã lưu kết quả vào Lịch sử thi.</div>
          `}
        </aside>
      </div>
    `;
  },

  // ===== 8. HISTORY & NOTES =====
  renderHistory() {
    const history = AppState.examHistory;
    const notes = AppState.notes;
    return `
      <div class="page-header">
        <div>
          <h1>📊 Tiến độ học tập, Lịch sử thi &amp; Ghi chú</h1>
          <p>Dữ liệu tự động lưu trên trình duyệt và đồng bộ về Java Backend (nếu Backend đang chạy).</p>
        </div>
        <button class="btn btn-outline btn-sm" id="export-progress-btn">⬇️ Xuất dữ liệu học tập (.json)</button>
      </div>

      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <h3 style="margin:0 0 12px;">Tiến độ từng bài học</h3>
          ${AppState.catalog.lessons.map(l => {
            const pct = AppState.getLessonProgressPct(l.id);
            return `
              <div style="margin-bottom:12px;">
                <div style="display:flex;justify-content:space-between;font-size:.87rem;margin-bottom:4px;">
                  <span><strong>${Utils.esc(l.number)}:</strong> ${Utils.esc(l.title)}</span>
                  <span style="font-weight:700;">${pct}%</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="card">
          <h3 style="margin:0 0 10px;">Sổ tay ghi chú cá nhân</h3>
          <div style="display:flex;gap:8px;margin-bottom:12px;">
            <input id="history-note-input" type="text" placeholder="Thêm ghi chú mới..." style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid var(--border-strong);background:var(--bg-soft);">
            <button id="history-note-add-btn" class="btn btn-primary btn-sm">Thêm</button>
          </div>
          ${notes.length ? notes.map(n => `
            <div class="note-item">
              <div>
                <div style="font-size:.9rem;">${Utils.esc(n.text)}</div>
                <div class="text-xs muted" style="margin-top:3px;">${n.lessonId ? Utils.esc(AppState.getLesson(n.lessonId)?.number || "") + " • " : ""}${Utils.formatDate(n.createdAt)}</div>
              </div>
              <button class="btn btn-ghost btn-sm" data-delete-note="${n.id}">🗑️</button>
            </div>
          `).join("") : `<div class="muted text-sm">Chưa có ghi chú nào. Bạn có thể ghi chú ngay trong trang Học bài mới hoặc tại đây!</div>`}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 12px;">Lịch sử các lần thi thử</h3>
        ${history.length ? `
          <div class="styled-table-wrap">
            <table class="styled-table">
              <thead>
                <tr><th>Đề thi</th><th>Phần I (MCQ)</th><th>Phần II (Đ/S)</th><th>Điểm / 10</th><th>Thời gian làm</th><th>Ngày nộp</th></tr>
              </thead>
              <tbody>
                ${history.map(r => `
                  <tr>
                    <td><strong>${Utils.esc(r.examTitle)}</strong></td>
                    <td>${r.mcqCorrect}/${r.mcqTotal}</td>
                    <td>${r.tfMax ? `${r.tfScore}/${r.tfMax}` : "—"}</td>
                    <td><span class="badge ${r.score10 >= 8 ? "badge-success" : r.score10 >= 5 ? "badge-primary" : "badge-danger"}">${r.score10}</span></td>
                    <td>${Utils.formatClock(r.elapsedSeconds)}</td>
                    <td class="muted">${Utils.formatDate(r.submittedAt)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="muted text-sm">Bạn chưa hoàn thành đề thi thử nào. Hãy nhấn nút <strong>Thi thử ngay</strong> ở thanh menu trên cùng nhé!</div>`}
      </div>
    `;
  }
};
