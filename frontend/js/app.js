// Bộ điều khiển chính của ứng dụng (Router & Event Delegation)
window.App = {
  lbPages: [],
  lbIdx: 0,

  async init() {
    AppState.loadLocal();
    this.updateThemeIcon();
    this.bindGlobalEvents();

    // Kiểm tra kết nối Java Backend (nếu chưa chạy sẽ tự fallback mượt mà sang chế độ Offline)
    const online = await ApiClient.checkHealth();
    this.renderApiStatus(online);

    AppState.catalog = await ApiClient.loadCatalog();
    if (online) {
      const [remoteHist, remoteNotes, remoteProg] = await Promise.all([
        ApiClient.loadExamHistory(),
        ApiClient.loadNotes(),
        ApiClient.loadRemoteProgress()
      ]);
      if (Array.isArray(remoteHist) && remoteHist.length) AppState.examHistory = remoteHist;
      if (Array.isArray(remoteNotes) && remoteNotes.length) AppState.notes = remoteNotes;
      if (remoteProg && typeof remoteProg === "object") {
        if (remoteProg.completedLessons) AppState.completedLessons = { ...AppState.completedLessons, ...remoteProg.completedLessons };
        if (remoteProg.masteredFlashcards) AppState.masteredFlashcards = { ...AppState.masteredFlashcards, ...remoteProg.masteredFlashcards };
      }
      AppState.persistLocal();
    }

    Components.renderSidebarTopics();
    this.navigate("dashboard");
  },

  renderApiStatus(online) {
    const btn = document.getElementById("api-status-btn");
    const txt = document.getElementById("api-status-text");
    if (!btn || !txt) return;
    btn.classList.toggle("online", online);
    btn.classList.toggle("offline", !online);
    txt.textContent = online ? "Đã kết nối Java API" : "Chế độ Offline (Local)";
  },

  updateThemeIcon() {
    const el = document.getElementById("theme-icon");
    if (el) el.textContent = AppState.theme === "dark" ? "☀️" : "🌙";
  },

  navigate(view) {
    if (AppState.view === "exam" && view !== "exam") {
      this.stopExamTimer();
    }
    AppState.view = view;
    this.syncNavActive();
    this.closeMobileSidebar();
    this.renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  syncNavActive() {
    const v = AppState.view;
    document.querySelectorAll(".sidebar-link").forEach(b => b.classList.toggle("active", b.dataset.view === v));
    document.querySelectorAll(".top-tab").forEach(b => b.classList.toggle("active", b.dataset.view === v));

    const labels = {
      dashboard: "Trang chủ",
      learn: "Học bài mới",
      review: "Ôn luyện lý thuyết",
      practice: "Thực hành bài tập",
      oldcheck: "Kiểm tra bài cũ",
      exam: "Thi thử",
      history: "Tiến độ & Ghi chú"
    };
    const bc = document.getElementById("breadcrumb");
    if (bc) {
      if ((v === "learn" || v === "practice") && AppState.catalog) {
        const l = AppState.getLesson(AppState.activeLessonId);
        bc.textContent = `${labels[v]} / ${l.number}`;
      } else {
        bc.textContent = labels[v] || "KHTN StudyHub";
      }
    }
    Components.renderSidebarTopics();
  },

  renderMain() {
    const main = document.getElementById("main-content");
    if (!main || !AppState.catalog) return;
    const views = {
      dashboard: () => Components.renderDashboard(),
      learn: () => Components.renderLearn(),
      review: () => Components.renderReview(),
      practice: () => Components.renderPractice(),
      oldcheck: () => Components.renderOldCheck(),
      exam: () => Components.renderExam(),
      history: () => Components.renderHistory()
    };
    main.innerHTML = (views[AppState.view] || views.dashboard)();
  },

  closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-backdrop")?.classList.remove("open");
  },

  openLightbox(lessonId) {
    const lesson = AppState.getLesson(lessonId);
    if (!lesson?.originalPages?.length) return;
    this.lbPages = lesson.originalPages;
    this.lbIdx = 0;
    document.getElementById("lightbox-title").textContent = `${lesson.number}: ${lesson.title}`;
    document.getElementById("lightbox-sub").textContent = "Trang tài liệu lý thuyết gốc trích xuất từ file .docx";
    this.updateLightbox();
    document.getElementById("lightbox-modal").classList.remove("hidden");
  },

  updateLightbox() {
    document.getElementById("lb-img").src = this.lbPages[this.lbIdx];
    document.getElementById("lb-counter").textContent = `Trang ${this.lbIdx + 1} / ${this.lbPages.length}`;
    const thumbs = document.getElementById("lb-thumbs");
    thumbs.innerHTML = this.lbPages.map((src, i) => `
      <img src="${src}" class="lb-thumb ${i === this.lbIdx ? "active" : ""}" data-lb-idx="${i}" alt="Trang ${i+1}">
    `).join("");
  },

  openApiModal() {
    const body = document.getElementById("api-modal-body");
    const online = ApiClient.online;
    body.innerHTML = `
      <div style="margin-bottom:12px;">
        <strong>Trạng thái hiện tại:</strong>
        <span class="badge ${online ? "badge-success" : "badge-warning"}" style="margin-left:6px;">
          ${online ? "● Đã kết nối Java Backend" : "● Chế độ Offline (Local)"}
        </span>
      </div>
      <p class="text-sm" style="margin:0 0 10px;">
        API endpoint đang dùng: <span class="font-mono">${Utils.esc(APP_CONFIG.API_BASE_URL)}</span>
      </p>
      ${online
        ? `<p class="text-sm muted">Frontend đang lấy dữ liệu và lưu tiến độ trực tiếp qua Java REST API (${Utils.esc(ApiClient.backendInfo?.engine || "Java Server")}).</p>`
        : `<p class="text-sm muted">Ứng dụng vẫn chạy đầy đủ 100% tính năng bằng dữ liệu dự phòng cục bộ. Để kết nối Backend Java thật, hãy mở terminal tại thư mục dự án và chạy 1 trong 2 lệnh:</p>
           <div class="code-block"># Cách 1: Chạy ngay bằng JDK thuần (không cần Maven)
java backend/simple-server/SimpleJavaServer.java

# Cách 2: Chạy Spring Boot 3 (khi có Maven)
cd backend && mvn spring-boot:run</div>
           <p class="text-xs muted" style="margin-top:8px;">Sau đó truy cập <strong>http://localhost:8080</strong> hoặc bấm "Kiểm tra lại kết nối".</p>`
      }
    `;
    document.getElementById("api-modal").classList.remove("hidden");
  },

  async startExam(params) {
    this.stopExamTimer();
    const exam = await ApiClient.generateExam(params);
    AppState.examSession = {
      params,
      exam,
      mcqAnswers: {},
      tfAnswers: {},
      flagged: {},
      startedAt: Date.now(),
      remainingSeconds: exam.durationMinutes * 60,
      result: null
    };
    this.navigate("exam");
    this.startExamTimer();
  },

  startExamTimer() {
    this.stopExamTimer();
    AppState.examTimerHandle = setInterval(() => {
      const s = AppState.examSession;
      if (!s || s.result) { this.stopExamTimer(); return; }
      s.remainingSeconds -= 1;
      const el = document.getElementById("exam-timer");
      if (el) {
        el.textContent = Utils.formatClock(s.remainingSeconds);
        el.classList.toggle("urgent", s.remainingSeconds <= 60);
      }
      if (s.remainingSeconds <= 0) {
        Utils.toast("Hết giờ! Hệ thống tự động nộp bài.");
        this.submitExam();
      }
    }, 1000);
  },

  stopExamTimer() {
    if (AppState.examTimerHandle) {
      clearInterval(AppState.examTimerHandle);
      AppState.examTimerHandle = null;
    }
  },

  async submitExam() {
    const s = AppState.examSession;
    if (!s || s.result) return;
    this.stopExamTimer();
    const elapsedSeconds = Math.round((Date.now() - s.startedAt) / 1000);
    const result = await ApiClient.submitExam({
      exam: s.exam,
      mcqAnswers: s.mcqAnswers,
      tfAnswers: s.tfAnswers,
      elapsedSeconds
    });
    s.result = result;
    AppState.examHistory.unshift(result);
    AppState.persistLocal();
    this.renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
    Utils.toast(`Đã chấm xong! Điểm của bạn: ${result.score10}/10`);
  },

  bindGlobalEvents() {
    // Mobile sidebar
    document.getElementById("menu-toggle-btn")?.addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebar-backdrop").classList.add("open");
    });
    document.getElementById("sidebar-close-btn")?.addEventListener("click", () => this.closeMobileSidebar());
    document.getElementById("sidebar-backdrop")?.addEventListener("click", () => this.closeMobileSidebar());

    // Theme toggle
    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      AppState.theme = AppState.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", AppState.theme);
      AppState.persistLocal();
      this.updateThemeIcon();
    });

    // Quick exam CTA
    document.getElementById("quick-exam-btn")?.addEventListener("click", () => this.navigate("exam"));

    // API status modal
    document.getElementById("api-status-btn")?.addEventListener("click", () => this.openApiModal());
    document.getElementById("api-retry-btn")?.addEventListener("click", async () => {
      const ok = await ApiClient.checkHealth();
      this.renderApiStatus(ok);
      this.openApiModal();
      Utils.toast(ok ? "Kết nối Java Backend thành công!" : "Chưa phát hiện Java Backend tại cổng 8080.");
    });

    // Global search
    document.getElementById("global-search")?.addEventListener("input", e => {
      AppState.searchQuery = e.target.value;
      Components.renderSidebarTopics();
    });

    // Lightbox buttons
    document.getElementById("lb-prev")?.addEventListener("click", () => {
      if (!this.lbPages.length) return;
      this.lbIdx = (this.lbIdx - 1 + this.lbPages.length) % this.lbPages.length;
      this.updateLightbox();
    });
    document.getElementById("lb-next")?.addEventListener("click", () => {
      if (!this.lbPages.length) return;
      this.lbIdx = (this.lbIdx + 1) % this.lbPages.length;
      this.updateLightbox();
    });

    // Keyboard shortcuts for Flashcard
    document.addEventListener("keydown", e => {
      if (AppState.view !== "review") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        document.getElementById("flashcard-scene")?.classList.toggle("flipped");
      } else if (e.code === "ArrowRight") {
        const cards = Components.getActiveFlashcards();
        if (cards.length) {
          AppState.flashcardIdx = (AppState.flashcardIdx + 1) % cards.length;
          this.renderMain();
        }
      } else if (e.code === "ArrowLeft") {
        const cards = Components.getActiveFlashcards();
        if (cards.length) {
          AppState.flashcardIdx = (AppState.flashcardIdx - 1 + cards.length) % cards.length;
          this.renderMain();
        }
      }
    });

    // Unified click delegation
    document.addEventListener("click", async e => {
      const t = e.target;

      // Close modals
      const closeModalBtn = t.closest("[data-close-modal]");
      if (closeModalBtn) {
        document.getElementById(closeModalBtn.dataset.closeModal)?.classList.add("hidden");
        return;
      }

      // Lightbox thumb
      const thumb = t.closest("[data-lb-idx]");
      if (thumb) {
        this.lbIdx = Number(thumb.dataset.lbIdx);
        this.updateLightbox();
        return;
      }

      // View navigation (sidebar + topbar + inner CTA)
      const viewBtn = t.closest("[data-view], [data-goto-view]");
      if (viewBtn) {
        this.navigate(viewBtn.dataset.view || viewBtn.dataset.gotoView);
        return;
      }

      // Select topic in sidebar
      const topicBtn = t.closest("[data-select-topic]");
      if (topicBtn) {
        const firstLesson = AppState.catalog.lessons.find(l => l.topicId === topicBtn.dataset.selectTopic);
        if (firstLesson) {
          AppState.activeLessonId = firstLesson.id;
          this.navigate("learn");
        }
        return;
      }

      // Open lesson in learn view
      const lessonBtn = t.closest("[data-open-lesson]");
      if (lessonBtn) {
        AppState.activeLessonId = lessonBtn.dataset.openLesson;
        this.navigate("learn");
        return;
      }

      // Jump to review/practice for a specific lesson
      const revL = t.closest("[data-goto-review-lesson]");
      if (revL) {
        AppState.flashcardLessonFilter = revL.dataset.gotoReviewLesson;
        AppState.flashcardIdx = 0;
        this.navigate("review");
        return;
      }
      const prL = t.closest("[data-goto-practice-lesson]");
      if (prL) {
        AppState.activeLessonId = prL.dataset.gotoPracticeLesson;
        AppState.practiceTab = "mcq";
        this.navigate("practice");
        return;
      }

      // Open lightbox
      const lbBtn = t.closest("[data-open-lightbox]");
      if (lbBtn) {
        this.openLightbox(lbBtn.dataset.openLightbox);
        return;
      }

      // Mark lesson completed
      const compBtn = t.closest("[data-toggle-complete]");
      if (compBtn) {
        const id = compBtn.dataset.toggleComplete;
        if (AppState.completedLessons[id]) delete AppState.completedLessons[id];
        else AppState.completedLessons[id] = true;
        AppState.persistLocal();
        ApiClient.saveProgress({ completedLessons: AppState.completedLessons, masteredFlashcards: AppState.masteredFlashcards });
        Components.renderSidebarTopics();
        this.renderMain();
        Utils.toast(AppState.completedLessons[id] ? "Đã đánh dấu hoàn thành bài học!" : "Đã bỏ đánh dấu hoàn thành.");
        return;
      }

      // Save quick note in lesson
      const qnBtn = t.closest("[data-save-quick-note]");
      if (qnBtn) {
        const input = document.getElementById("quick-note-input");
        const text = input?.value.trim();
        if (!text) return Utils.toast("Hãy nhập nội dung ghi chú trước nhé.");
        const note = { id: "n-" + Date.now(), lessonId: qnBtn.dataset.saveQuickNote, text, createdAt: new Date().toISOString() };
        AppState.notes.unshift(note);
        AppState.persistLocal();
        await ApiClient.saveNote(note);
        input.value = "";
        Utils.toast("Đã lưu ghi chú!");
        return;
      }

      // Flashcard flip & controls
      if (t.closest("#flashcard-scene")) {
        document.getElementById("flashcard-scene").classList.toggle("flipped");
        return;
      }
      if (t.closest("#fc-prev")) {
        const cards = Components.getActiveFlashcards();
        AppState.flashcardIdx = (AppState.flashcardIdx - 1 + cards.length) % cards.length;
        this.renderMain();
        return;
      }
      if (t.closest("#fc-next")) {
        const cards = Components.getActiveFlashcards();
        AppState.flashcardIdx = (AppState.flashcardIdx + 1) % cards.length;
        this.renderMain();
        return;
      }
      const fcFilter = t.closest("[data-fc-filter]");
      if (fcFilter) {
        AppState.flashcardLessonFilter = fcFilter.dataset.fcFilter;
        AppState.flashcardIdx = 0;
        this.renderMain();
        return;
      }
      const fcMaster = t.closest("[data-fc-master]");
      if (fcMaster) {
        const key = fcMaster.dataset.fcMaster;
        if (AppState.masteredFlashcards[key]) delete AppState.masteredFlashcards[key];
        else AppState.masteredFlashcards[key] = true;
        AppState.persistLocal();
        ApiClient.saveProgress({ completedLessons: AppState.completedLessons, masteredFlashcards: AppState.masteredFlashcards });
        Components.renderSidebarTopics();
        this.renderMain();
        return;
      }

      // Practice selectors
      const pracLesson = t.closest("[data-practice-lesson]");
      if (pracLesson) {
        AppState.activeLessonId = pracLesson.dataset.practiceLesson;
        this.syncNavActive();
        this.renderMain();
        return;
      }
      const pracTab = t.closest("[data-practice-tab]");
      if (pracTab) {
        AppState.practiceTab = pracTab.dataset.practiceTab;
        this.renderMain();
        return;
      }
      const pracAns = t.closest("[data-practice-answer]");
      if (pracAns) {
        const qId = pracAns.dataset.practiceAnswer;
        const chosen = Number(pracAns.dataset.optIndex);
        const lesson = AppState.getLesson(AppState.activeLessonId);
        const q = lesson.mcqQuestions.find(x => x.id === qId);
        if (q) {
          AppState.practiceDone[qId] = { chosen, correct: chosen === q.correctIndex };
          AppState.persistLocal();
          Components.renderSidebarTopics();
          this.renderMain();
        }
        return;
      }
      const tfPrac = t.closest("[data-tf-practice]");
      if (tfPrac) {
        const key = tfPrac.dataset.tfPractice;
        const val = tfPrac.dataset.tfVal === "true";
        const correct = tfPrac.dataset.tfCorrect === "true";
        AppState.practiceDone[key] = { chosen: val, correct: val === correct };
        AppState.persistLocal();
        this.renderMain();
        return;
      }
      const resetPrac = t.closest("[data-reset-lesson-practice]");
      if (resetPrac) {
        const l = AppState.getLesson(resetPrac.dataset.resetLessonPractice);
        l.mcqQuestions.forEach(q => delete AppState.practiceDone[q.id]);
        l.trueFalseQuestions.forEach(g => g.statements.forEach((_, i) => delete AppState.practiceDone[`${g.id}_${i}`]));
        AppState.persistLocal();
        Components.renderSidebarTopics();
        this.renderMain();
        Utils.toast("Đã làm mới kết quả thực hành của bài này.");
        return;
      }
      const toggleBox = t.closest("[data-toggle-box]");
      if (toggleBox) {
        document.getElementById(toggleBox.dataset.toggleBox)?.classList.toggle("hidden");
        return;
      }

      // Old lesson check
      const ocStart = t.closest("[data-start-oldcheck]");
      if (ocStart) {
        const scopeId = ocStart.dataset.startOldcheck;
        const lessons = scopeId === "all"
          ? AppState.catalog.lessons
          : AppState.catalog.lessons.filter(l => l.topicId === scopeId);
        const pool = lessons.flatMap(l => l.mcqQuestions.filter(q => q.type === "theory").map(q => ({ ...q, lessonNumber: l.number })));
        const count = scopeId === "all" ? 10 : 8;
        AppState.oldCheckSession = {
          scopeId,
          title: scopeId === "all" ? "Kiểm tra bài cũ tổng hợp (3 chủ đề)" : `Kiểm tra bài cũ: ${AppState.getTopic(scopeId)?.name || ""}`,
          questions: Utils.shuffle(pool).slice(0, Math.min(count, pool.length)),
          answers: {},
          finished: false
        };
        this.navigate("oldcheck");
        return;
      }
      const ocAns = t.closest("[data-oldcheck-answer]");
      if (ocAns && AppState.oldCheckSession) {
        AppState.oldCheckSession.answers[ocAns.dataset.oldcheckAnswer] = Number(ocAns.dataset.optIndex);
        if (Object.keys(AppState.oldCheckSession.answers).length === AppState.oldCheckSession.questions.length) {
          AppState.oldCheckSession.finished = true;
        }
        this.renderMain();
        return;
      }
      if (t.closest("#oldcheck-exit")) {
        AppState.oldCheckSession = null;
        this.renderMain();
        return;
      }
      if (t.closest("#oldcheck-finish") && AppState.oldCheckSession) {
        AppState.oldCheckSession.finished = true;
        this.renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // Exam presets & custom builder
      const presetBtn = t.closest("[data-start-preset]");
      if (presetBtn) {
        const p = AppState.catalog.examPresets.find(x => x.id === presetBtn.dataset.startPreset);
        if (p) this.startExam(p);
        return;
      }
      if (t.closest("#custom-exam-start-btn")) {
        const [scopeType, scopeId] = document.getElementById("cb-scope").value.split(":");
        const mcqCount = Number(document.getElementById("cb-mcq").value);
        const tfCount = Number(document.getElementById("cb-tf").value);
        const durationMinutes = Number(document.getElementById("cb-time").value);
        const label = document.getElementById("cb-scope").selectedOptions[0].text;
        this.startExam({ title: `Đề tùy chọn — ${label}`, scopeType, scopeId, mcqCount, tfCount, durationMinutes });
        return;
      }
      const exMcq = t.closest("[data-exam-mcq]");
      if (exMcq && AppState.examSession && !AppState.examSession.result) {
        AppState.examSession.mcqAnswers[exMcq.dataset.examMcq] = Number(exMcq.dataset.optIndex);
        this.renderMain();
        return;
      }
      const exTf = t.closest("[data-exam-tf]");
      if (exTf && AppState.examSession && !AppState.examSession.result) {
        AppState.examSession.tfAnswers[exTf.dataset.examTf] = exTf.dataset.tfVal === "true";
        this.renderMain();
        return;
      }
      const exFlag = t.closest("[data-exam-flag]");
      if (exFlag && AppState.examSession) {
        const idx = Number(exFlag.dataset.examFlag);
        AppState.examSession.flagged[idx] = !AppState.examSession.flagged[idx];
        this.renderMain();
        return;
      }
      const scrollQ = t.closest("[data-scroll-q]");
      if (scrollQ) {
        document.getElementById(scrollQ.dataset.scrollQ)?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (t.closest("#exam-submit-btn")) {
        if (confirm("Bạn chắc chắn muốn nộp bài và xem điểm?")) this.submitExam();
        return;
      }
      if (t.closest("#exam-leave-btn")) {
        if (!AppState.examSession?.result && !confirm("Đang làm bài thi, thoát ra sẽ mất lượt làm này. Tiếp tục?")) return;
        this.stopExamTimer();
        AppState.examSession = null;
        this.renderMain();
        return;
      }
      if (t.closest("#exam-retry-btn") && AppState.examSession) {
        this.startExam(AppState.examSession.params);
        return;
      }

      // History Notes & Export
      if (t.closest("#history-note-add-btn")) {
        const input = document.getElementById("history-note-input");
        const text = input?.value.trim();
        if (!text) return Utils.toast("Hãy nhập nội dung ghi chú.");
        const note = { id: "n-" + Date.now(), lessonId: "", text, createdAt: new Date().toISOString() };
        AppState.notes.unshift(note);
        AppState.persistLocal();
        await ApiClient.saveNote(note);
        this.renderMain();
        Utils.toast("Đã thêm ghi chú!");
        return;
      }
      const delNote = t.closest("[data-delete-note]");
      if (delNote) {
        const id = delNote.dataset.deleteNote;
        AppState.notes = AppState.notes.filter(n => n.id !== id);
        AppState.persistLocal();
        await ApiClient.deleteNote(id);
        this.renderMain();
        return;
      }
      if (t.closest("#export-progress-btn")) {
        const blob = new Blob([JSON.stringify({
          completedLessons: AppState.completedLessons,
          masteredFlashcards: AppState.masteredFlashcards,
          examHistory: AppState.examHistory,
          notes: AppState.notes
        }, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "khtn-studyhub-progress.json";
        a.click();
        Utils.toast("Đã tải xuống file tiến độ học tập!");
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
