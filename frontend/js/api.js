// Lớp giao tiếp REST API với Java Backend
// Tự động chuyển sang chế độ Offline (seed-data.js + localStorage) nếu Backend chưa khởi động.
window.ApiClient = {
  online: false,
  backendInfo: null,

  async fetchJson(path, options = {}) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), APP_CONFIG.REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(APP_CONFIG.API_BASE_URL + path, {
        ...options,
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
        signal: ctrl.signal
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  },

  async checkHealth() {
    try {
      const info = await this.fetchJson("/health");
      this.online = true;
      this.backendInfo = info;
    } catch {
      this.online = false;
      this.backendInfo = null;
    }
    return this.online;
  },

  async loadCatalog() {
    if (this.online) {
      try {
        const [topics, lessons, examPresets, meta] = await Promise.all([
          this.fetchJson("/topics"),
          this.fetchJson("/lessons"),
          this.fetchJson("/exams/presets"),
          this.fetchJson("/meta")
        ]);
        return { topics, lessons, examPresets, meta };
      } catch {
        this.online = false;
      }
    }
    // Fallback dữ liệu local
    return window.KHTN_SEED_DATA;
  },

  async generateExam(payload) {
    if (this.online) {
      try {
        return await this.fetchJson("/exams/generate", {
          method: "POST",
          body: JSON.stringify(payload)
        });
      } catch {
        this.online = false;
      }
    }
    // Sinh đề cục bộ (cùng cấu trúc phản hồi với Java Backend)
    return this.localGenerateExam(payload);
  },

  async submitExam(submission) {
    if (this.online) {
      try {
        return await this.fetchJson("/exams/submit", {
          method: "POST",
          body: JSON.stringify(submission)
        });
      } catch {
        this.online = false;
      }
    }
    return this.localGradeExam(submission);
  },

  async saveProgress(progressPayload) {
    if (this.online) {
      try {
        await this.fetchJson("/progress", {
          method: "POST",
          body: JSON.stringify(progressPayload)
        });
      } catch {
        this.online = false;
      }
    }
  },

  async loadRemoteProgress() {
    if (!this.online) return null;
    try {
      return await this.fetchJson("/progress");
    } catch {
      return null;
    }
  },

  async saveNote(note) {
    if (this.online) {
      try {
        return await this.fetchJson("/notes", {
          method: "POST",
          body: JSON.stringify(note)
        });
      } catch {
        this.online = false;
      }
    }
    return note;
  },

  async deleteNote(id) {
    if (this.online) {
      try {
        await this.fetchJson(`/notes/${encodeURIComponent(id)}`, { method: "DELETE" });
      } catch {
        this.online = false;
      }
    }
  },

  async loadNotes() {
    if (!this.online) return null;
    try {
      return await this.fetchJson("/notes");
    } catch {
      return null;
    }
  },

  async loadExamHistory() {
    if (!this.online) return null;
    try {
      return await this.fetchJson("/exams/history");
    } catch {
      return null;
    }
  },

  // --- Local fallback implementations mirroring Java ExamService ---
  localGenerateExam({ title, scopeType, scopeId, mcqCount = 15, tfCount = 1, durationMinutes = 25, typeFilter = "all" }) {
    const lessons = window.AppState.getFilteredLessons(scopeType, scopeId);
    let mcqPool = lessons.flatMap(l => l.mcqQuestions.map(q => ({ ...q, lessonId: l.id, lessonNumber: l.number })));
    if (typeFilter === "theory") mcqPool = mcqPool.filter(q => q.type === "theory");
    if (typeFilter === "practice") mcqPool = mcqPool.filter(q => q.type === "practice");
    const tfPool = lessons.flatMap(l => l.trueFalseQuestions.map(g => ({ ...g, lessonId: l.id, lessonNumber: l.number })));

    return {
      examId: "ex-" + Date.now(),
      title: title || "Đề thi thử KHTN",
      durationMinutes,
      createdAt: new Date().toISOString(),
      mcqQuestions: Utils.shuffle(mcqPool).slice(0, Math.min(mcqCount, mcqPool.length)),
      trueFalseQuestions: Utils.shuffle(tfPool).slice(0, Math.min(tfCount, tfPool.length))
    };
  },

  localGradeExam({ exam, mcqAnswers, tfAnswers, elapsedSeconds }) {
    const mcqs = exam.mcqQuestions || [];
    const tfs = exam.trueFalseQuestions || [];
    let mcqCorrect = 0;
    mcqs.forEach(q => {
      if (mcqAnswers[q.id] === q.correctIndex) mcqCorrect++;
    });

    // Thang điểm chuẩn: nếu có cả Đúng/Sai thì 70% MCQ + 30% Đúng/Sai; nếu chỉ MCQ thì 100%
    let tfPoints = 0;
    let tfMax = 0;
    tfs.forEach(g => {
      let matched = 0;
      g.statements.forEach((st, idx) => {
        if (tfAnswers[`${g.id}_${idx}`] === st.correct) matched++;
      });
      // Quy ước điểm gần chuẩn GDPT 2018 (4 ý: 0,1 / 0,25 / 0,5 / 1,0)
      const table = [0, 0.1, 0.25, 0.5, 1.0];
      tfPoints += table[matched] ?? (matched / 4);
      tfMax += 1.0;
    });

    let score10 = 0;
    if (mcqs.length && tfs.length) {
      score10 = (mcqCorrect / mcqs.length) * 7.0 + (tfPoints / tfMax) * 3.0;
    } else if (mcqs.length) {
      score10 = (mcqCorrect / mcqs.length) * 10.0;
    } else if (tfs.length) {
      score10 = (tfPoints / tfMax) * 10.0;
    }
    score10 = Math.round(score10 * 100) / 100;

    return {
      id: "res-" + Date.now(),
      examTitle: exam.title,
      submittedAt: new Date().toISOString(),
      elapsedSeconds: elapsedSeconds || 0,
      mcqCorrect,
      mcqTotal: mcqs.length,
      tfScore: Math.round(tfPoints * 100) / 100,
      tfMax,
      score10
    };
  }
};
