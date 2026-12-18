window.AppState = {
  catalog: null,
  view: "dashboard",
  activeTopicId: "all",
  activeLessonId: "bai22-alkane",
  practiceTab: "mcq", // mcq | tf | essay
  searchQuery: "",
  theme: "light",

  // Persisted user data
  completedLessons: {},     // { lessonId: true }
  masteredFlashcards: {},   // { "lessonId_index": true }
  practiceDone: {},         // { "qId": { chosen, correct } }
  examHistory: [],          // [ ExamResult ]
  notes: [],                // [ { id, lessonId, text, createdAt } ]

  // Active runtime sessions
  flashcardIdx: 0,
  flashcardLessonFilter: "all",
  oldCheckSession: null,
  examSession: null,
  examTimerHandle: null,

  loadLocal() {
    try {
      const raw = localStorage.getItem(APP_CONFIG.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.completedLessons = parsed.completedLessons || {};
        this.masteredFlashcards = parsed.masteredFlashcards || {};
        this.practiceDone = parsed.practiceDone || {};
        this.examHistory = parsed.examHistory || [];
        this.notes = parsed.notes || [];
        this.theme = parsed.theme || "light";
      }
    } catch {}
    document.documentElement.setAttribute("data-theme", this.theme);
  },

  persistLocal() {
    const payload = {
      completedLessons: this.completedLessons,
      masteredFlashcards: this.masteredFlashcards,
      practiceDone: this.practiceDone,
      examHistory: this.examHistory.slice(0, 40),
      notes: this.notes,
      theme: this.theme
    };
    try {
      localStorage.setItem(APP_CONFIG.STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  },

  getTopic(id) {
    return (this.catalog?.topics || []).find(t => t.id === id) || null;
  },

  getLesson(id) {
    return (this.catalog?.lessons || []).find(l => l.id === id) || (this.catalog?.lessons || [])[0] || null;
  },

  getFilteredLessons(scopeType, scopeId) {
    const all = this.catalog?.lessons || [];
    if (!scopeType || scopeType === "all" || scopeId === "all") return all;
    if (scopeType === "topic") return all.filter(l => l.topicId === scopeId);
    if (scopeType === "lesson") return all.filter(l => l.id === scopeId);
    return all;
  },

  getLessonProgressPct(lessonId) {
    const lesson = this.getLesson(lessonId);
    if (!lesson) return 0;
    const theoryPart = this.completedLessons[lessonId] ? 40 : 0;
    const fcTotal = lesson.flashcards.length || 1;
    let fcDone = 0;
    lesson.flashcards.forEach((_, idx) => {
      if (this.masteredFlashcards[`${lessonId}_${idx}`]) fcDone++;
    });
    const fcPart = (fcDone / fcTotal) * 20;

    const qTotal = lesson.mcqQuestions.length || 1;
    let qDone = 0;
    lesson.mcqQuestions.forEach(q => {
      if (this.practiceDone[q.id]) qDone++;
    });
    const qPart = (qDone / qTotal) * 40;
    return Math.min(100, Math.round(theoryPart + fcPart + qPart));
  },

  getOverallProgressPct() {
    const lessons = this.catalog?.lessons || [];
    if (!lessons.length) return 0;
    const sum = lessons.reduce((acc, l) => acc + this.getLessonProgressPct(l.id), 0);
    return Math.round(sum / lessons.length);
  }
};
