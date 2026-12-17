/* ==========================================================================
   SALA — app.js
   Lógica de navegación accesible, persistencia en localStorage,
   traducción instantánea (ES/EN/PT/IT), tarjetas visuales por materia,
   acordeón opcional de edición, lectura en párrafo continuo con detección
   táctil de cualquier palabra, Web Speech API (0.5x–1.25x y voz),
   cámara web / carga de imagen y evaluación opcional sin presión.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "sala_educa_state_v1";
  const I18N = window.SALA_I18N;
  const DICT = window.SALA_DICT;

  const DEFAULT_STATE = {
    theme: "high-contrast",
    dyslexic: false,
    speechRate: 0.9,
    lang: "es",
    savedWords: [],
    stats: {
      textsRead: 0,
      glossaryViews: 0,
      quizSuccesses: 0
    },
    activeLesson: {
      sampleId: "ciencias-fotosintesis",
      subject: "",
      title: "",
      originalText: "",
      easyText: "",
      mode: "easy",
      isCustom: false
    }
  };

  const SUBJECT_ICONS = {
    ciencias:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>' +
      '<path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>' +
      '</svg>',
    sociales:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>' +
      '<circle cx="9" cy="7" r="4"/>' +
      '<path d="M23 21v-2a4 4 0 0 0-3-3.87"/>' +
      '<path d="M16 3.13a4 4 0 0 1 0 7.75"/>' +
      '</svg>',
    ecologia:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/>' +
      '<path d="M2 12h20"/>' +
      '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' +
      '</svg>',
    lengua:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>' +
      '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' +
      '</svg>'
  };

  let state = loadState();
  let currentScreen = "home";
  let navHistory = [];
  let scannerSelectedSampleId = null;
  let capturedPages = [];
  let samplesDrawerOpen = false;
  let editorAccordionOpen = false;
  let cameraNoticeVisible = false;
  let lastCaptureStatusKey = "";
  let activeToastWord = null;
  let activeGlossaryId = "fotosintesis";
  let glossaryReturnScreen = "lesson";

  // Estado de audio (speechSynthesis)
  let speechState = "idle"; // "idle" | "playing" | "paused"
  let availableVoices = [];

  // Estado de cámara
  let cameraStream = null;

  // Estado de evaluación opcional
  let quizState = {
    mode: "visual", // "visual" | "voice"
    deck: [],
    index: 0,
    answered: false,
    choices: [],
    recognition: null,
    isListening: false
  };

  let snackbarTimer = null;

  /* ==================== PERSISTENCIA EN LOCALSTORAGE ==================== */
  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return cloneDefaultState();
      }
      const parsed = JSON.parse(raw);
      const merged = cloneDefaultState();
      if (parsed.theme) merged.theme = parsed.theme;
      if (typeof parsed.dyslexic === "boolean") merged.dyslexic = parsed.dyslexic;
      if (typeof parsed.speechRate === "number") {
        merged.speechRate = clamp(parsed.speechRate, 0.5, 1.25);
      }
      if (parsed.lang && I18N.languages.indexOf(parsed.lang) !== -1) {
        merged.lang = parsed.lang;
      }
      if (Array.isArray(parsed.savedWords)) {
        merged.savedWords = parsed.savedWords;
      }
      if (parsed.stats && typeof parsed.stats === "object") {
        merged.stats.textsRead = Number(parsed.stats.textsRead) || 0;
        merged.stats.glossaryViews = Number(parsed.stats.glossaryViews) || 0;
        merged.stats.quizSuccesses = Number(parsed.stats.quizSuccesses) || 0;
      }
      if (parsed.activeLesson && typeof parsed.activeLesson === "object") {
        merged.activeLesson = Object.assign(merged.activeLesson, parsed.activeLesson);
      }
      return merged;
    } catch (e) {
      return cloneDefaultState();
    }
  }

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Silencioso en WebViews con almacenamiento restringido
    }
  }

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function t(key, params) {
    return I18N.t(state.lang, key, params);
  }

  /* ==================== ELEMENTOS DEL DOM ==================== */
  const el = {
    btnBack: document.getElementById("btn-back"),
    btnBrandHome: document.getElementById("btn-brand-home"),
    btnOpenSettings: document.getElementById("btn-open-settings"),
    mainContent: document.getElementById("main-content"),
    snackbar: document.getElementById("status-snackbar"),

    // Home
    autonomyPercent: document.getElementById("autonomy-percent"),
    autonomyProgressbar: document.getElementById("autonomy-progressbar"),
    autonomyFill: document.getElementById("autonomy-fill"),
    autonomyCaption: document.getElementById("autonomy-caption"),
    homeSavedSummary: document.getElementById("home-saved-summary"),
    btnGoScanner: document.getElementById("btn-go-scanner"),
    btnGoRepository: document.getElementById("btn-go-repository"),
    btnGoQuiz: document.getElementById("btn-go-quiz"),

    // Settings
    themeButtons: document.querySelectorAll("[data-theme-choice]"),
    toggleDyslexic: document.getElementById("toggle-dyslexic"),
    speechRateSlider: document.getElementById("speech-rate-slider"),
    speechRateValue: document.getElementById("speech-rate-value"),
    btnTestVoice: document.getElementById("btn-test-voice"),
    langButtons: document.querySelectorAll("[data-lang-choice]"),

    // Scanner
    btnStartCamera: document.getElementById("btn-start-camera"),
    inputImageUpload: document.getElementById("input-image-upload"),
    cameraFriendlyNotice: document.getElementById("camera-friendly-notice"),
    cameraPanel: document.getElementById("camera-panel"),
    cameraVideo: document.getElementById("camera-video"),
    btnTakePhoto: document.getElementById("btn-take-photo"),
    takePhotoLabel: document.getElementById("take-photo-label"),
    btnStopCamera: document.getElementById("btn-stop-camera"),
    captureCanvas: document.getElementById("capture-canvas"),
    captureReadyPanel: document.getElementById("capture-ready-panel"),
    pagesSummaryCard: document.getElementById("pages-summary-card"),
    pagesCountLabel: document.getElementById("pages-count-label"),
    captureStatusMsg: document.getElementById("capture-status-msg"),
    pagesStrip: document.getElementById("pages-strip"),
    selectedSamplePill: document.getElementById("selected-sample-pill"),
    selectedSampleTitle: document.getElementById("selected-sample-title"),
    btnStartLesson: document.getElementById("btn-start-lesson"),
    btnToggleEditor: document.getElementById("btn-toggle-editor"),
    editorToggleLabel: document.getElementById("editor-toggle-label"),
    editorAccordion: document.getElementById("editor-accordion"),
    scannerEditor: document.getElementById("scanner-editor"),
    btnToggleSamples: document.getElementById("btn-toggle-samples"),
    samplesToggleLabel: document.getElementById("samples-toggle-label"),
    samplesDrawer: document.getElementById("samples-drawer"),
    sampleList: document.getElementById("sample-list"),

    // Lesson
    btnModeOriginal: document.getElementById("btn-mode-original"),
    btnModeEasy: document.getElementById("btn-mode-easy"),
    btnAudioPlay: document.getElementById("btn-audio-play"),
    audioPlayLabel: document.getElementById("audio-play-label"),
    btnAudioStop: document.getElementById("btn-audio-stop"),
    lessonSpeedChip: document.getElementById("lesson-speed-chip"),
    lessonSubjectBadge: document.getElementById("lesson-subject-badge"),
    lessonTitle: document.getElementById("lesson-title"),
    lessonParagraph: document.getElementById("lesson-paragraph"),
    btnLessonComplete: document.getElementById("btn-lesson-complete"),
    btnLessonToRepo: document.getElementById("btn-lesson-to-repo"),
    lessonSavedCount: document.getElementById("lesson-saved-count"),

    // Toast
    toastBackdrop: document.getElementById("toast-backdrop"),
    wordToast: document.getElementById("word-toast"),
    toastCategory: document.getElementById("toast-category"),
    toastWord: document.getElementById("toast-word"),
    toastDefinition: document.getElementById("toast-definition"),
    btnToastClose: document.getElementById("btn-toast-close"),
    btnToastAudio: document.getElementById("btn-toast-audio"),
    btnToastGlossary: document.getElementById("btn-toast-glossary"),
    btnToastSave: document.getElementById("btn-toast-save"),
    toastSaveLabel: document.getElementById("toast-save-label"),

    // Glossary
    glossaryWordTitle: document.getElementById("glossary-word-title"),
    glossaryDefinition: document.getElementById("glossary-definition"),
    btnGlossaryAudio: document.getElementById("btn-glossary-audio"),
    glossarySvgNo: document.getElementById("glossary-svg-no"),
    glossaryCaptionNo: document.getElementById("glossary-caption-no"),
    glossarySvgYes: document.getElementById("glossary-svg-yes"),
    glossaryCaptionYes: document.getElementById("glossary-caption-yes"),
    glossaryMemoryTip: document.getElementById("glossary-memory-tip"),
    glossaryDailyExample: document.getElementById("glossary-daily-example"),
    btnGlossarySave: document.getElementById("btn-glossary-save"),
    btnGlossaryReturn: document.getElementById("btn-glossary-return"),

    // Repository
    repoSummary: document.getElementById("repo-summary"),
    repoList: document.getElementById("repo-list"),
    repoEmpty: document.getElementById("repo-empty"),
    btnRepoRead: document.getElementById("btn-repo-read"),
    btnRepoQuiz: document.getElementById("btn-repo-quiz"),

    // Quiz
    quizProgressBadge: document.getElementById("quiz-progress-badge"),
    quizModeBar: document.getElementById("quiz-mode-bar"),
    btnQuizModeVisual: document.getElementById("btn-quiz-mode-visual"),
    btnQuizModeVoice: document.getElementById("btn-quiz-mode-voice"),
    quizEmptyState: document.getElementById("quiz-empty-state"),
    btnQuizGoRead: document.getElementById("btn-quiz-go-read"),
    quizActiveArea: document.getElementById("quiz-active-area"),
    quizInstruction: document.getElementById("quiz-instruction"),
    quizTargetWord: document.getElementById("quiz-target-word"),
    btnQuizListen: document.getElementById("btn-quiz-listen"),
    quizVisualPanel: document.getElementById("quiz-visual-panel"),
    quizChoiceA: document.getElementById("quiz-choice-a"),
    quizChoiceB: document.getElementById("quiz-choice-b"),
    quizSvgA: document.getElementById("quiz-svg-a"),
    quizSvgB: document.getElementById("quiz-svg-b"),
    quizCaptionA: document.getElementById("quiz-caption-a"),
    quizCaptionB: document.getElementById("quiz-caption-b"),
    quizVoicePanel: document.getElementById("quiz-voice-panel"),
    btnQuizMic: document.getElementById("btn-quiz-mic"),
    quizMicLabel: document.getElementById("quiz-mic-label"),
    quizTranscript: document.getElementById("quiz-transcript"),
    quizTextFallback: document.getElementById("quiz-text-fallback"),
    quizFallbackInput: document.getElementById("quiz-fallback-input"),
    btnQuizFallbackCheck: document.getElementById("btn-quiz-fallback-check"),
    quizFeedbackCard: document.getElementById("quiz-feedback-card"),
    quizFeedbackBox: document.getElementById("quiz-feedback-box"),
    quizFeedbackText: document.getElementById("quiz-feedback-text"),
    btnQuizNext: document.getElementById("btn-quiz-next"),
    btnQuizFinish: document.getElementById("btn-quiz-finish")
  };

  /* ==================== UTILIDADES DE NOTIFICACIÓN ==================== */
  function showSnackbar(message) {
    if (!el.snackbar) return;
    el.snackbar.textContent = message;
    el.snackbar.classList.add("show");
    if (snackbarTimer) window.clearTimeout(snackbarTimer);
    snackbarTimer = window.setTimeout(function () {
      el.snackbar.classList.remove("show");
    }, 2600);
  }

  /* ==================== ACCESIBILIDAD Y PERFILES VISUALES ==================== */
  function applyVisualPreferences() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-dyslexic", state.dyslexic ? "true" : "false");

    el.themeButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-theme-choice") === state.theme;
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });

    el.toggleDyslexic.checked = state.dyslexic;
    el.speechRateSlider.value = String(state.speechRate);
    const rateLabel = state.speechRate.toFixed(2) + "x";
    el.speechRateValue.textContent = rateLabel;
    el.lessonSpeedChip.textContent = rateLabel;

    el.langButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-lang-choice") === state.lang;
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });
  }

  /* ==================== TRADUCCIÓN DINÁMICA INSTANTÁNEA ==================== */
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    el.lessonParagraph.setAttribute("lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      node.textContent = t(key);
    });

    el.quizFallbackInput.setAttribute("placeholder", t("quiz.placeholderFallback"));
    updateEditorToggleUI();
    updateSamplesToggleUI();

    if (!state.activeLesson.isCustom && state.activeLesson.sampleId) {
      const sample = getSampleById(state.activeLesson.sampleId);
      if (sample) {
        state.activeLesson.subject = sample.subject;
        state.activeLesson.title = sample.title;
        state.activeLesson.originalText = sample.originalText;
        state.activeLesson.easyText = sample.easyText;
      }
    }

    renderHome();
    renderScanner();
    renderLesson();
    if (currentScreen === "glossary") renderGlossary();
    if (currentScreen === "repository") renderRepository();
    if (currentScreen === "quiz") renderQuizQuestion();
    if (activeToastWord && el.wordToast.classList.contains("open")) {
      openWordToast(activeToastWord.rawWord, activeToastWord.dictId, true);
    }
  }

  /* ==================== NAVEGACIÓN ENTRE PANTALLAS ==================== */
  function navigateTo(screenId, options) {
    const opts = options || {};
    stopSpeech();
    stopRecognition();
    if (currentScreen === "scanner" && screenId !== "scanner") {
      stopCamera();
    }
    if (screenId !== "lesson") {
      closeWordToast();
    }

    if (!opts.skipHistory && currentScreen !== screenId) {
      navHistory.push(currentScreen);
      if (navHistory.length > 20) navHistory.shift();
    }

    currentScreen = screenId;

    document.querySelectorAll(".screen").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "screen-" + screenId);
    });

    el.btnBack.classList.toggle("hidden", screenId === "home");

    if (screenId === "home") {
      navHistory = [];
      renderHome();
    } else if (screenId === "scanner") {
      resetScannerView();
      renderScanner();
    } else if (screenId === "lesson") {
      renderLesson();
    } else if (screenId === "glossary") {
      renderGlossary();
    } else if (screenId === "repository") {
      renderRepository();
    } else if (screenId === "quiz") {
      startQuizSession();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    if (navHistory.length > 0) {
      const prev = navHistory.pop();
      navigateTo(prev, { skipHistory: true });
    } else {
      navigateTo("home", { skipHistory: true });
    }
  }

  /* ==================== NIVEL DE AUTONOMÍA Y PANTALLA INICIO ==================== */
  function computeAutonomyLevel() {
    const base = 15;
    const fromReads = Math.min(35, state.stats.textsRead * 10);
    const fromWords = Math.min(25, state.savedWords.length * 5);
    const fromGlossary = Math.min(10, state.stats.glossaryViews * 2);
    const fromQuiz = Math.min(15, state.stats.quizSuccesses * 5);
    return clamp(base + fromReads + fromWords + fromGlossary + fromQuiz, 15, 100);
  }

  function renderHome() {
    const percent = computeAutonomyLevel();
    el.autonomyPercent.textContent = percent + "%";
    el.autonomyFill.style.width = percent + "%";
    el.autonomyProgressbar.setAttribute("aria-valuenow", String(percent));
    el.autonomyCaption.textContent =
      percent >= 85 ? t("home.autonomyMaster") : t("home.autonomyHint");

    const count = state.savedWords.length;
    if (count === 0) {
      el.homeSavedSummary.textContent = t("home.savedZero");
    } else if (count === 1) {
      el.homeSavedSummary.textContent = t("home.savedOne");
    } else {
      el.homeSavedSummary.textContent = t("home.savedMany", { count: count });
    }
    el.lessonSavedCount.textContent = String(count);
  }

  /* ==================== WEB SPEECH API: SÍNTESIS DE VOZ ==================== */
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    availableVoices = window.speechSynthesis.getVoices() || [];
  }

  function pickVoiceForLang(bcp47) {
    if (!availableVoices.length) loadVoices();
    const prefix = bcp47.split("-")[0].toLowerCase();
    return (
      availableVoices.find(function (v) {
        return v.lang && v.lang.toLowerCase() === bcp47.toLowerCase();
      }) ||
      availableVoices.find(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0;
      }) ||
      null
    );
  }

  function speakText(text, callbacks) {
    if (!("speechSynthesis" in window)) {
      showSnackbar(t("lesson.speechNotSupported"));
      return;
    }
    const cleanText = String(text || "").trim();
    if (!cleanText) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleanText);
    const bcp47 = I18N.getSpeechLang(state.lang);
    utter.lang = bcp47;
    utter.rate = clamp(state.speechRate, 0.5, 1.25);

    const voice = pickVoiceForLang(bcp47);
    if (voice) utter.voice = voice;

    if (callbacks && typeof callbacks.onStart === "function") {
      utter.onstart = callbacks.onStart;
    }
    if (callbacks && typeof callbacks.onEnd === "function") {
      utter.onend = callbacks.onEnd;
      utter.onerror = callbacks.onEnd;
    }

    window.speechSynthesis.speak(utter);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speechState = "idle";
    updateLessonAudioUI();
  }

  function updateLessonAudioUI() {
    if (speechState === "playing") {
      el.audioPlayLabel.textContent = t("lesson.pauseAudio");
      el.btnAudioStop.classList.remove("hidden");
    } else if (speechState === "paused") {
      el.audioPlayLabel.textContent = t("lesson.resumeAudio");
      el.btnAudioStop.classList.remove("hidden");
    } else {
      el.audioPlayLabel.textContent = t("lesson.listenParagraph");
      el.btnAudioStop.classList.add("hidden");
    }
  }

  function toggleParagraphAudio() {
    if (!("speechSynthesis" in window)) {
      showSnackbar(t("lesson.speechNotSupported"));
      return;
    }

    if (speechState === "playing") {
      window.speechSynthesis.pause();
      speechState = "paused";
      updateLessonAudioUI();
      return;
    }

    if (speechState === "paused") {
      window.speechSynthesis.resume();
      speechState = "playing";
      updateLessonAudioUI();
      return;
    }

    const activeText = getActiveLessonText();
    speechState = "playing";
    updateLessonAudioUI();

    speakText(activeText, {
      onEnd: function () {
        speechState = "idle";
        updateLessonAudioUI();
      }
    });
  }

  /* ==================== PANTALLA CAPTURA / ESCÁNER ==================== */
  function getSampleById(sampleId) {
    const samples = I18N.getSamples(state.lang);
    return (
      samples.find(function (s) {
        return s.id === sampleId;
      }) || samples[0]
    );
  }

  function resetScannerView() {
    capturedPages = [];
    scannerSelectedSampleId = null;
    lastCaptureStatusKey = "";
    el.scannerEditor.value = "";
    el.scannerEditor.dataset.sourceSampleId = "";
    setCameraNoticeVisible(false);
    setSamplesDrawerOpen(false);
    setEditorAccordionOpen(false);
  }

  function setCameraNoticeVisible(visible) {
    cameraNoticeVisible = Boolean(visible);
    if (el.cameraFriendlyNotice) {
      el.cameraFriendlyNotice.classList.toggle("hidden", !cameraNoticeVisible);
    }
  }

  function updateSamplesToggleUI() {
    if (!el.btnToggleSamples || !el.samplesToggleLabel) return;
    el.btnToggleSamples.setAttribute("aria-expanded", samplesDrawerOpen ? "true" : "false");
    el.samplesToggleLabel.textContent = samplesDrawerOpen
      ? t("scanner.samplesHide")
      : t("scanner.samplesToggle");
    el.samplesDrawer.classList.toggle("hidden", !samplesDrawerOpen);
  }

  function setSamplesDrawerOpen(open) {
    samplesDrawerOpen = Boolean(open);
    updateSamplesToggleUI();
  }

  function updateEditorToggleUI() {
    if (!el.btnToggleEditor || !el.editorToggleLabel) return;
    el.btnToggleEditor.setAttribute("aria-expanded", editorAccordionOpen ? "true" : "false");
    el.editorToggleLabel.textContent = editorAccordionOpen
      ? t("scanner.editHide")
      : t("scanner.editToggle");
    el.editorAccordion.classList.toggle("hidden", !editorAccordionOpen);
  }

  function setEditorAccordionOpen(open) {
    editorAccordionOpen = Boolean(open);
    updateEditorToggleUI();
  }

  function syncEditorFromCapturedPages() {
    const detectedParts = capturedPages
      .map(function (page) {
        return page.text;
      })
      .filter(Boolean);

    if (detectedParts.length > 0) {
      el.scannerEditor.value = detectedParts.join("\n\n");
      el.scannerEditor.dataset.sourceSampleId = "";
    }
  }

  function renderScanner() {
    const samples = I18N.getSamples(state.lang);

    // 1. Renderizar tarjetas de ejemplo dentro del desplegable discreto
    el.sampleList.innerHTML = "";
    samples.forEach(function (sample) {
      const isSelected = scannerSelectedSampleId === sample.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "subject-card" + (isSelected ? " selected" : "");
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", isSelected ? "true" : "false");

      const iconWrap = document.createElement("span");
      iconWrap.className = "subject-card-icon";
      iconWrap.innerHTML = SUBJECT_ICONS[sample.subjectId] || SUBJECT_ICONS.lengua;

      const checkWrap = document.createElement("span");
      checkWrap.className = "subject-check";
      checkWrap.setAttribute("aria-hidden", "true");
      checkWrap.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

      const tagEl = document.createElement("span");
      tagEl.className = "subject-card-tag";
      tagEl.textContent = sample.subject;

      const titleEl = document.createElement("strong");
      titleEl.className = "subject-card-title";
      titleEl.textContent = sample.title;

      card.appendChild(iconWrap);
      card.appendChild(checkWrap);
      card.appendChild(tagEl);
      card.appendChild(titleEl);

      card.addEventListener("click", function () {
        capturedPages = [];
        lastCaptureStatusKey = "";
        scannerSelectedSampleId = sample.id;
        el.scannerEditor.value = sample.easyText;
        el.scannerEditor.dataset.sourceSampleId = sample.id;
        setCameraNoticeVisible(false);
        setEditorAccordionOpen(false);
        renderScanner();
        el.captureReadyPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      el.sampleList.appendChild(card);
    });

    // Sincronizar texto de ejemplo si se cambió el idioma con un ejemplo seleccionado
    if (scannerSelectedSampleId) {
      const selectedSample = getSampleById(scannerSelectedSampleId);
      if (el.scannerEditor.dataset.sourceSampleId === selectedSample.id) {
        el.scannerEditor.value = selectedSample.easyText;
      }
      el.selectedSampleTitle.textContent = selectedSample.title;
    }

    // 2. Actualizar etiqueta del botón de captura en cámara
    if (el.takePhotoLabel) {
      el.takePhotoLabel.textContent =
        capturedPages.length > 0 ? t("scanner.addAnotherPage") : t("scanner.takePhoto");
    }

    // 3. Renderizar miniaturas de páginas capturadas
    const hasPages = capturedPages.length > 0;
    const hasSample = Boolean(scannerSelectedSampleId);
    const hasManualText = Boolean(el.scannerEditor.value.trim());
    const hasReadyContent = hasPages || hasSample || hasManualText;

    el.captureReadyPanel.classList.toggle("hidden", !hasReadyContent);
    el.pagesSummaryCard.classList.toggle("hidden", !hasPages);
    el.selectedSamplePill.classList.toggle("hidden", !hasSample || hasPages);

    if (hasPages) {
      el.pagesCountLabel.textContent =
        capturedPages.length === 1
          ? t("scanner.pagesCountOne")
          : t("scanner.pagesCountMany", { count: capturedPages.length });
      el.captureStatusMsg.textContent = lastCaptureStatusKey ? t(lastCaptureStatusKey) : "";

      el.pagesStrip.innerHTML = "";
      capturedPages.forEach(function (page, idx) {
        const thumb = document.createElement("div");
        thumb.className = "page-thumb";

        const img = document.createElement("img");
        img.src = page.dataUrl;
        img.alt = t("scanner.pageTag", { num: idx + 1 });

        const badge = document.createElement("span");
        badge.className = "page-thumb-badge";
        badge.textContent = t("scanner.pageTag", { num: idx + 1 });

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "page-thumb-remove";
        removeBtn.setAttribute("aria-label", t("scanner.removePage"));
        removeBtn.innerHTML =
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
        removeBtn.addEventListener("click", function () {
          capturedPages.splice(idx, 1);
          if (capturedPages.length === 0) {
            el.scannerEditor.value = "";
            lastCaptureStatusKey = "";
            setEditorAccordionOpen(false);
          } else {
            syncEditorFromCapturedPages();
          }
          renderScanner();
        });

        thumb.appendChild(img);
        thumb.appendChild(badge);
        thumb.appendChild(removeBtn);
        el.pagesStrip.appendChild(thumb);
      });
    }

    updateSamplesToggleUI();
    updateEditorToggleUI();
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraNoticeVisible(true);
      return;
    }
    try {
      stopCamera();
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      setCameraNoticeVisible(false);
      el.cameraVideo.srcObject = cameraStream;
      el.cameraPanel.classList.remove("hidden");
    } catch (err) {
      setCameraNoticeVisible(true);
    }
  }

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (track) {
        track.stop();
      });
      cameraStream = null;
    }
    el.cameraVideo.srcObject = null;
    el.cameraPanel.classList.add("hidden");
  }

  async function detectTextFromDataUrl(dataUrl) {
    if (!("TextDetector" in window)) return "";
    return new Promise(function (resolve) {
      const img = new Image();
      img.onload = async function () {
        try {
          const detector = new window.TextDetector();
          const blocks = await detector.detect(img);
          const text = blocks
            .map(function (b) {
              return b.rawValue;
            })
            .join(" ")
            .trim();
          resolve(text);
        } catch (e) {
          resolve("");
        }
      };
      img.onerror = function () {
        resolve("");
      };
      img.src = dataUrl;
    });
  }

  async function addCapturedPage(dataUrl, statusKey) {
    scannerSelectedSampleId = null;
    el.scannerEditor.dataset.sourceSampleId = "";
    setCameraNoticeVisible(false);

    const detectedText = await detectTextFromDataUrl(dataUrl);
    capturedPages.push({
      id: "page-" + Date.now() + "-" + Math.random().toString(16).slice(2, 6),
      dataUrl: dataUrl,
      text: detectedText
    });

    lastCaptureStatusKey = statusKey;
    syncEditorFromCapturedPages();
    renderScanner();
  }

  function takeCameraPhoto() {
    if (!el.cameraVideo.videoWidth) return;
    const canvas = el.captureCanvas;
    canvas.width = el.cameraVideo.videoWidth;
    canvas.height = el.cameraVideo.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(el.cameraVideo, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    addCapturedPage(dataUrl, "scanner.cameraCaptured");
  }

  function handleImageUpload(event) {
    const files = event.target.files ? Array.from(event.target.files) : [];
    if (!files.length) return;

    stopCamera();
    files.forEach(function (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        if (e.target && e.target.result) {
          addCapturedPage(e.target.result, "scanner.imageLoaded");
        }
      };
      reader.readAsDataURL(file);
    });
    event.target.value = "";
  }

  function buildEasyReadFallback(rawText) {
    const clean = rawText.replace(/\s+/g, " ").trim();
    return clean.replace(/;\s*/g, ". ").replace(/:\s*/g, ". ");
  }

  function startLessonFromScanner() {
    const editedText = el.scannerEditor.value.trim();

    // Si eligió un texto de ejemplo y no lo modificó
    if (scannerSelectedSampleId) {
      const matchedSample = getSampleById(scannerSelectedSampleId);
      const unchangedSample =
        matchedSample &&
        (!editedText ||
          editedText === matchedSample.easyText ||
          editedText === matchedSample.originalText);

      if (unchangedSample) {
        state.activeLesson = {
          sampleId: matchedSample.id,
          subject: matchedSample.subject,
          title: matchedSample.title,
          originalText: matchedSample.originalText,
          easyText: matchedSample.easyText,
          mode: "easy",
          isCustom: false
        };
        saveState();
        navigateTo("lesson");
        return;
      }
    }

    // Si hay texto detectado o corregido manualmente
    if (editedText) {
      state.activeLesson = {
        sampleId: "",
        subject: t("scanner.customSubject"),
        title: t("scanner.customTitle"),
        originalText: editedText,
        easyText: buildEasyReadFallback(editedText),
        mode: "easy",
        isCustom: true
      };
      saveState();
      navigateTo("lesson");
      return;
    }

    // Si capturó/subió páginas pero el navegador no cuenta con OCR automático
    if (capturedPages.length > 0) {
      const fallbackSample = getSampleById("ciencias-fotosintesis");
      state.activeLesson = {
        sampleId: fallbackSample.id,
        subject: t("scanner.customSubject"),
        title: t("scanner.customTitle"),
        originalText: fallbackSample.originalText,
        easyText: fallbackSample.easyText,
        mode: "easy",
        isCustom: false
      };
      saveState();
      navigateTo("lesson");
      return;
    }

    showSnackbar(t("scanner.emptyTextError"));
  }

  /* ==================== PANTALLA LECCIÓN (PÁRRAFO CONTINUO) ==================== */
  function getActiveLessonText() {
    if (!state.activeLesson.originalText && !state.activeLesson.easyText) {
      const sample = getSampleById("ciencias-fotosintesis");
      state.activeLesson.sampleId = sample.id;
      state.activeLesson.subject = sample.subject;
      state.activeLesson.title = sample.title;
      state.activeLesson.originalText = sample.originalText;
      state.activeLesson.easyText = sample.easyText;
    }
    return state.activeLesson.mode === "original"
      ? state.activeLesson.originalText
      : state.activeLesson.easyText;
  }

  /**
   * Renderiza el texto estrictamente como PÁRRAFO CONTINUO dentro de <p>.
   * Nunca crea botones ni cajas por palabra.
   */
  function renderContinuousParagraph(text) {
    const paragraph = el.lessonParagraph;
    paragraph.innerHTML = "";

    const fragment = document.createDocumentFragment();
    const tokenRegex = /([\p{L}\p{N}]+|[^\p{L}\p{N}]+)/gu;
    const tokens = String(text || "").match(tokenRegex) || [];
    let plainBuffer = "";

    function flushPlain() {
      if (plainBuffer) {
        fragment.appendChild(document.createTextNode(plainBuffer));
        plainBuffer = "";
      }
    }

    tokens.forEach(function (token) {
      const dictEntry = DICT.findByWord(token);
      if (dictEntry) {
        flushPlain();
        const span = document.createElement("span");
        span.className = "glossary-hit";
        span.setAttribute("data-dict-id", dictEntry.id);
        span.textContent = token;
        fragment.appendChild(span);
      } else {
        plainBuffer += token;
      }
    });

    flushPlain();
    paragraph.appendChild(fragment);
  }

  function renderLesson() {
    const text = getActiveLessonText();
    el.lessonSubjectBadge.textContent = state.activeLesson.subject;
    el.lessonTitle.textContent = state.activeLesson.title;

    const isOriginal = state.activeLesson.mode === "original";
    el.btnModeOriginal.classList.toggle("active", isOriginal);
    el.btnModeOriginal.setAttribute("aria-selected", isOriginal ? "true" : "false");
    el.btnModeEasy.classList.toggle("active", !isOriginal);
    el.btnModeEasy.setAttribute("aria-selected", !isOriginal ? "true" : "false");

    el.lessonSpeedChip.textContent = state.speechRate.toFixed(2) + "x";
    el.lessonSavedCount.textContent = String(state.savedWords.length);

    renderContinuousParagraph(text);
    updateLessonAudioUI();
  }

  function extractWordAtPoint(clientX, clientY) {
    let textNode = null;
    let offset = 0;

    if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(clientX, clientY);
      if (pos && pos.offsetNode && pos.offsetNode.nodeType === Node.TEXT_NODE) {
        textNode = pos.offsetNode;
        offset = pos.offset;
      }
    } else if (document.caretRangeFromPoint) {
      const range = document.caretRangeFromPoint(clientX, clientY);
      if (range && range.startContainer && range.startContainer.nodeType === Node.TEXT_NODE) {
        textNode = range.startContainer;
        offset = range.startOffset;
      }
    }

    if (!textNode || !el.lessonParagraph.contains(textNode)) {
      return "";
    }

    const content = textNode.textContent || "";
    if (!content.trim()) return "";

    const wordChar = /[\p{L}\p{N}]/u;
    let start = Math.min(offset, content.length - 1);

    if (start > 0 && !wordChar.test(content[start]) && wordChar.test(content[start - 1])) {
      start -= 1;
    }

    if (!wordChar.test(content[start])) {
      return "";
    }

    let end = start;
    while (start > 0 && wordChar.test(content[start - 1])) {
      start -= 1;
    }
    while (end < content.length && wordChar.test(content[end])) {
      end += 1;
    }

    return content.slice(start, end).trim();
  }

  function handleParagraphTap(event) {
    el.lessonParagraph.querySelectorAll(".active-word").forEach(function (node) {
      node.classList.remove("active-word");
    });

    const hitSpan = event.target.closest ? event.target.closest(".glossary-hit") : null;
    if (hitSpan && el.lessonParagraph.contains(hitSpan)) {
      hitSpan.classList.add("active-word");
      const dictId = hitSpan.getAttribute("data-dict-id");
      openWordToast(hitSpan.textContent.trim(), dictId);
      return;
    }

    const tappedWord = extractWordAtPoint(event.clientX, event.clientY);
    if (!tappedWord) return;

    const entry = DICT.findByWord(tappedWord);
    openWordToast(tappedWord, entry ? entry.id : null);
  }

  /* ==================== TOAST INFERIOR MODERNO ==================== */
  function getWordStorageKey(rawWord, dictId) {
    return dictId ? "dict:" + dictId : "custom:" + DICT.normalizeText(rawWord);
  }

  function isWordSaved(key) {
    return state.savedWords.some(function (item) {
      return item.key === key;
    });
  }

  function openWordToast(rawWord, dictId, keepSilent) {
    const localized = dictId ? DICT.getLocalizedEntry(dictId, state.lang) : null;
    const displayWord = localized ? localized.word : capitalize(rawWord);
    const key = getWordStorageKey(rawWord, dictId);

    activeToastWord = {
      key: key,
      rawWord: rawWord,
      dictId: dictId || null,
      displayWord: displayWord
    };

    el.toastCategory.textContent = localized ? t("toast.glossaryTag") : t("toast.generalTag");
    el.toastWord.textContent = displayWord;
    el.toastDefinition.textContent = localized
      ? localized.shortDef
      : t("toast.genericDef", { word: displayWord });

    el.btnToastGlossary.classList.toggle("hidden", !localized);
    updateToastSaveButton();

    el.toastBackdrop.classList.add("open");
    el.toastBackdrop.setAttribute("aria-hidden", "false");
    el.wordToast.classList.add("open");
    el.wordToast.setAttribute("aria-hidden", "false");

    if (!keepSilent) {
      stopSpeech();
    }
  }

  function closeWordToast() {
    el.toastBackdrop.classList.remove("open");
    el.toastBackdrop.setAttribute("aria-hidden", "true");
    el.wordToast.classList.remove("open");
    el.wordToast.setAttribute("aria-hidden", "true");
    el.lessonParagraph.querySelectorAll(".active-word").forEach(function (node) {
      node.classList.remove("active-word");
    });
  }

  function updateToastSaveButton() {
    if (!activeToastWord) return;
    const saved = isWordSaved(activeToastWord.key);
    el.toastSaveLabel.textContent = saved ? t("toast.savedWord") : t("toast.saveWord");
    el.btnToastSave.classList.toggle("btn-success", saved);
    el.btnToastSave.classList.toggle("btn-primary", !saved);
  }

  function toggleSaveWord(wordObj) {
    const idx = state.savedWords.findIndex(function (item) {
      return item.key === wordObj.key;
    });

    if (idx === -1) {
      state.savedWords.unshift({
        key: wordObj.key,
        dictId: wordObj.dictId || null,
        label: wordObj.displayWord,
        savedAt: Date.now()
      });
      showSnackbar(t("toast.wordAddedNotice", { word: wordObj.displayWord }));
    } else {
      state.savedWords.splice(idx, 1);
      showSnackbar(t("toast.wordRemovedNotice", { word: wordObj.displayWord }));
    }

    saveState();
    renderHome();
    updateToastSaveButton();
    if (currentScreen === "glossary") updateGlossarySaveButton();
    if (currentScreen === "repository") renderRepository();
  }

  function capitalize(word) {
    const str = String(word || "").trim();
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /* ==================== PANTALLA GLOSARIO VISUAL ==================== */
  function openVisualGlossary(dictId, returnTo) {
    activeGlossaryId = dictId;
    glossaryReturnScreen = returnTo || "lesson";
    state.stats.glossaryViews += 1;
    saveState();
    navigateTo("glossary");
  }

  function renderGlossary() {
    const entry = DICT.getLocalizedEntry(activeGlossaryId, state.lang);
    if (!entry) return;

    el.glossaryWordTitle.textContent = entry.word;
    el.glossaryDefinition.textContent = entry.shortDef;
    el.glossarySvgNo.innerHTML = entry.svgNo;
    el.glossarySvgNo.setAttribute("aria-label", t("glossary.noCaptionPrefix") + entry.noCaption);
    el.glossaryCaptionNo.textContent = entry.noCaption;

    el.glossarySvgYes.innerHTML = entry.svgYes;
    el.glossarySvgYes.setAttribute("aria-label", t("glossary.yesCaptionPrefix") + entry.yesCaption);
    el.glossaryCaptionYes.textContent = entry.yesCaption;

    el.glossaryMemoryTip.textContent = entry.memoryTip;
    el.glossaryDailyExample.textContent = entry.dailyExample;

    updateGlossarySaveButton();
  }

  function updateGlossarySaveButton() {
    const key = "dict:" + activeGlossaryId;
    const saved = isWordSaved(key);
    el.btnGlossarySave.textContent = saved ? t("toast.savedWord") : t("toast.saveWord");
    el.btnGlossarySave.classList.toggle("btn-success", saved);
    el.btnGlossarySave.classList.toggle("btn-surface", !saved);
  }

  /* ==================== PANTALLA MIS PALABRAS ==================== */
  function renderRepository() {
    const list = state.savedWords;
    const count = list.length;

    if (count === 0) {
      el.repoSummary.textContent = t("repo.summaryZero");
      el.repoList.innerHTML = "";
      el.repoEmpty.classList.remove("hidden");
      el.btnRepoQuiz.disabled = true;
      return;
    }

    el.repoEmpty.classList.add("hidden");
    el.btnRepoQuiz.disabled = false;
    el.repoSummary.textContent =
      count === 1 ? t("repo.summaryOne") : t("repo.summaryMany", { count: count });

    el.repoList.innerHTML = "";

    list.forEach(function (saved) {
      const entry = saved.dictId ? DICT.getLocalizedEntry(saved.dictId, state.lang) : null;
      const wordTitle = entry ? entry.word : saved.label;
      const wordDef = entry ? entry.shortDef : t("repo.customWordNote");

      const item = document.createElement("article");
      item.className = "repo-item";

      const top = document.createElement("div");
      top.className = "repo-item-top";
      const h3 = document.createElement("h3");
      h3.className = "repo-word";
      h3.textContent = wordTitle;
      top.appendChild(h3);

      const defP = document.createElement("p");
      defP.className = "repo-def";
      defP.textContent = wordDef;

      const actions = document.createElement("div");
      actions.className = "repo-item-actions";

      const btnListen = document.createElement("button");
      btnListen.type = "button";
      btnListen.className = "btn btn-soft btn-sm";
      btnListen.textContent = t("toast.listen");
      btnListen.addEventListener("click", function () {
        speakText(wordTitle + ". " + wordDef);
      });
      actions.appendChild(btnListen);

      if (entry) {
        const btnVisual = document.createElement("button");
        btnVisual.type = "button";
        btnVisual.className = "btn btn-primary btn-sm";
        btnVisual.textContent = t("repo.viewVisual");
        btnVisual.addEventListener("click", function () {
          openVisualGlossary(entry.id, "repository");
        });
        actions.appendChild(btnVisual);
      }

      const btnRemove = document.createElement("button");
      btnRemove.type = "button";
      btnRemove.className = "btn btn-surface btn-sm";
      btnRemove.textContent = t("repo.remove");
      btnRemove.addEventListener("click", function () {
        toggleSaveWord({
          key: saved.key,
          dictId: saved.dictId,
          displayWord: wordTitle
        });
      });
      actions.appendChild(btnRemove);

      item.appendChild(top);
      item.appendChild(defP);
      item.appendChild(actions);
      el.repoList.appendChild(item);
    });
  }

  /* ==================== PANTALLA PONERME A PRUEBA (OPCIONAL) ==================== */
  function startQuizSession() {
    stopRecognition();
    quizState.deck = state.savedWords.slice();
    quizState.index = 0;
    quizState.answered = false;
    renderQuizQuestion();
  }

  function getCurrentQuizItem() {
    return quizState.deck[quizState.index] || null;
  }

  function renderQuizQuestion() {
    const hasWords = quizState.deck.length > 0;
    el.quizEmptyState.classList.toggle("hidden", hasWords);
    el.quizActiveArea.classList.toggle("hidden", !hasWords);
    el.quizModeBar.classList.toggle("hidden", !hasWords);
    el.quizFeedbackCard.classList.toggle("hidden", !hasWords);

    if (!hasWords) {
      el.quizProgressBadge.textContent = "0 / 0";
      return;
    }

    const item = getCurrentQuizItem();
    const entry = item.dictId ? DICT.getLocalizedEntry(item.dictId, state.lang) : null;
    const displayWord = entry ? entry.word : item.label;

    el.quizProgressBadge.textContent = quizState.index + 1 + " / " + quizState.deck.length;
    el.quizTargetWord.textContent = displayWord;

    const effectiveMode = !entry ? "voice" : quizState.mode;
    quizState.mode = effectiveMode;

    el.btnQuizModeVisual.classList.toggle("active", effectiveMode === "visual");
    el.btnQuizModeVisual.setAttribute("aria-selected", effectiveMode === "visual" ? "true" : "false");
    el.btnQuizModeVisual.disabled = !entry;

    el.btnQuizModeVoice.classList.toggle("active", effectiveMode === "voice");
    el.btnQuizModeVoice.setAttribute("aria-selected", effectiveMode === "voice" ? "true" : "false");

    el.quizVisualPanel.classList.toggle("hidden", effectiveMode !== "visual");
    el.quizVoicePanel.classList.toggle("hidden", effectiveMode !== "voice");

    el.quizFeedbackBox.classList.remove("positive", "gentle");
    el.quizFeedbackText.textContent = !entry
      ? t("quiz.customQuizHint")
      : t("quiz.readyHint");

    if (effectiveMode === "visual" && entry) {
      el.quizInstruction.textContent = t("quiz.promptVisual");
      const yesOption = { isCorrect: true, svg: entry.svgYes, caption: entry.yesCaption };
      const noOption = { isCorrect: false, svg: entry.svgNo, caption: entry.noCaption };
      quizState.choices = Math.random() < 0.5 ? [yesOption, noOption] : [noOption, yesOption];
      quizState.answered = false;

      [
        { card: el.quizChoiceA, svg: el.quizSvgA, cap: el.quizCaptionA, data: quizState.choices[0] },
        { card: el.quizChoiceB, svg: el.quizSvgB, cap: el.quizCaptionB, data: quizState.choices[1] }
      ].forEach(function (slot) {
        slot.card.disabled = false;
        slot.card.classList.remove("is-correct", "is-wrong");
        slot.svg.innerHTML = slot.data.svg;
        slot.cap.textContent = slot.data.caption;
      });
    } else {
      el.quizInstruction.textContent = t("quiz.promptVoice");
      el.quizTranscript.textContent = "";
      el.quizFallbackInput.value = "";
      el.quizMicLabel.textContent = t("quiz.tapToSpeak");
      el.btnQuizMic.classList.remove("listening");
      el.btnQuizMic.setAttribute("aria-pressed", "false");

      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      el.quizTextFallback.classList.toggle("hidden", Boolean(SpeechRec));
      if (!SpeechRec) {
        el.quizTranscript.textContent = t("quiz.micUnavailable");
      }
    }
  }

  function handleVisualQuizChoice(choiceIndex) {
    if (quizState.answered) return;
    const item = getCurrentQuizItem();
    const entry = item && item.dictId ? DICT.getLocalizedEntry(item.dictId, state.lang) : null;
    if (!entry) return;

    quizState.answered = true;
    const picked = quizState.choices[choiceIndex];
    const cards = [el.quizChoiceA, el.quizChoiceB];

    cards.forEach(function (card, idx) {
      card.disabled = true;
      if (quizState.choices[idx].isCorrect) {
        card.classList.add("is-correct");
      } else if (idx === choiceIndex) {
        card.classList.add("is-wrong");
      }
    });

    if (picked.isCorrect) {
      state.stats.quizSuccesses += 1;
      saveState();
      renderHome();
      const msg = t("quiz.correctVisual", { word: entry.word });
      el.quizFeedbackBox.classList.add("positive");
      el.quizFeedbackText.textContent = msg;
      speakText(msg);
    } else {
      const msg = t("quiz.gentleVisual", { yesCaption: entry.yesCaption });
      el.quizFeedbackBox.classList.add("gentle");
      el.quizFeedbackText.textContent = msg;
      speakText(msg);
    }
  }

  /* ==================== WEB SPEECH API: SPEECHRECOGNITION ==================== */
  function stopRecognition() {
    if (quizState.recognition) {
      try {
        quizState.recognition.stop();
      } catch (e) {
        // Ignorar si ya estaba detenido
      }
      quizState.recognition = null;
    }
    quizState.isListening = false;
    el.btnQuizMic.classList.remove("listening");
    el.btnQuizMic.setAttribute("aria-pressed", "false");
    el.quizMicLabel.textContent = t("quiz.tapToSpeak");
  }

  function startVoiceAnswer() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      el.quizTextFallback.classList.remove("hidden");
      el.quizTranscript.textContent = t("quiz.micUnavailable");
      el.quizFallbackInput.focus();
      return;
    }

    if (quizState.isListening) {
      stopRecognition();
      return;
    }

    stopSpeech();
    const rec = new SpeechRec();
    rec.lang = I18N.getSpeechLang(state.lang);
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    quizState.recognition = rec;
    quizState.isListening = true;
    el.btnQuizMic.classList.add("listening");
    el.btnQuizMic.setAttribute("aria-pressed", "true");
    el.quizMicLabel.textContent = t("quiz.listening");
    el.quizTranscript.textContent = t("quiz.listening");

    rec.onresult = function (event) {
      const transcript =
        event.results && event.results[0] && event.results[0][0]
          ? event.results[0][0].transcript
          : "";
      stopRecognition();
      evaluateSpokenExplanation(transcript);
    };

    rec.onerror = function () {
      stopRecognition();
      el.quizTextFallback.classList.remove("hidden");
      el.quizTranscript.textContent = t("quiz.micUnavailable");
    };

    rec.onend = function () {
      if (quizState.isListening) {
        stopRecognition();
      }
    };

    try {
      rec.start();
    } catch (e) {
      stopRecognition();
      el.quizTextFallback.classList.remove("hidden");
    }
  }

  function evaluateSpokenExplanation(rawAnswer) {
    const text = String(rawAnswer || "").trim();
    if (!text) return;

    el.quizTranscript.textContent = t("quiz.youSaid", { text: text });

    const item = getCurrentQuizItem();
    const entry = item && item.dictId ? DICT.getLocalizedEntry(item.dictId, state.lang) : null;
    const displayWord = entry ? entry.word : item.label;

    const normalizedAnswer = DICT.normalizeText(text);
    const wordTokens = text
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    let matched = false;
    if (entry && Array.isArray(entry.speechKeywords)) {
      matched = entry.speechKeywords.some(function (kw) {
        return normalizedAnswer.indexOf(DICT.normalizeText(kw)) !== -1;
      });
    } else {
      matched = wordTokens.length >= 2;
    }

    el.quizFeedbackBox.classList.remove("positive", "gentle");
    if (matched) {
      state.stats.quizSuccesses += 1;
      saveState();
      renderHome();
      const msg = t("quiz.correctVoice", { word: displayWord });
      el.quizFeedbackBox.classList.add("positive");
      el.quizFeedbackText.textContent = msg;
      speakText(msg);
    } else {
      const tip = entry ? entry.memoryTip : displayWord;
      const msg = t("quiz.gentleVoice", { tip: tip });
      el.quizFeedbackBox.classList.add("gentle");
      el.quizFeedbackText.textContent = msg;
      speakText(msg);
    }
  }

  function nextQuizWord() {
    stopRecognition();
    stopSpeech();
    if (quizState.deck.length === 0) return;

    if (quizState.index + 1 < quizState.deck.length) {
      quizState.index += 1;
      renderQuizQuestion();
    } else {
      el.quizFeedbackBox.classList.remove("gentle");
      el.quizFeedbackBox.classList.add("positive");
      const msg = t("quiz.completedRound");
      el.quizFeedbackText.textContent = msg;
      speakText(msg);
      quizState.index = 0;
    }
  }

  /* ==================== EVENTOS E INICIALIZACIÓN ==================== */
  function bindEvents() {
    // Cabecera
    el.btnBack.addEventListener("click", goBack);
    el.btnBrandHome.addEventListener("click", function () {
      navigateTo("home");
    });
    el.btnOpenSettings.addEventListener("click", function () {
      if (currentScreen === "settings") {
        goBack();
      } else {
        navigateTo("settings");
      }
    });

    // Inicio
    el.btnGoScanner.addEventListener("click", function () {
      navigateTo("scanner");
    });
    el.btnGoRepository.addEventListener("click", function () {
      navigateTo("repository");
    });
    el.btnGoQuiz.addEventListener("click", function () {
      navigateTo("quiz");
    });

    // Ajustes
    el.themeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.theme = btn.getAttribute("data-theme-choice");
        saveState();
        applyVisualPreferences();
        showSnackbar(t("settings.savedNotice"));
      });
    });

    el.toggleDyslexic.addEventListener("change", function () {
      state.dyslexic = el.toggleDyslexic.checked;
      saveState();
      applyVisualPreferences();
      showSnackbar(t("settings.savedNotice"));
    });

    el.speechRateSlider.addEventListener("input", function () {
      state.speechRate = clamp(parseFloat(el.speechRateSlider.value) || 0.9, 0.5, 1.25);
      saveState();
      applyVisualPreferences();
    });

    el.btnTestVoice.addEventListener("click", function () {
      speakText(t("settings.testVoiceSample"));
    });

    el.langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lang = btn.getAttribute("data-lang-choice");
        saveState();
        applyVisualPreferences();
        applyTranslations();
        showSnackbar(t("settings.savedNotice"));
      });
    });

    // Escáner / Captura
    el.btnStartCamera.addEventListener("click", startCamera);
    el.btnTakePhoto.addEventListener("click", takeCameraPhoto);
    el.btnStopCamera.addEventListener("click", stopCamera);
    el.inputImageUpload.addEventListener("change", handleImageUpload);
    el.btnToggleSamples.addEventListener("click", function () {
      setSamplesDrawerOpen(!samplesDrawerOpen);
    });
    el.btnToggleEditor.addEventListener("click", function () {
      setEditorAccordionOpen(!editorAccordionOpen);
      if (editorAccordionOpen) {
        el.scannerEditor.focus();
      }
    });
    el.scannerEditor.addEventListener("input", function () {
      el.scannerEditor.dataset.sourceSampleId = "";
    });
    el.btnStartLesson.addEventListener("click", startLessonFromScanner);

    // Lección (Texto original vs Texto fácil en párrafo continuo)
    el.btnModeOriginal.addEventListener("click", function () {
      stopSpeech();
      closeWordToast();
      state.activeLesson.mode = "original";
      saveState();
      renderLesson();
    });

    el.btnModeEasy.addEventListener("click", function () {
      stopSpeech();
      closeWordToast();
      state.activeLesson.mode = "easy";
      saveState();
      renderLesson();
    });

    el.btnAudioPlay.addEventListener("click", toggleParagraphAudio);
    el.btnAudioStop.addEventListener("click", stopSpeech);
    el.lessonParagraph.addEventListener("click", handleParagraphTap);

    // Sin examen automático: celebra y sube el Nivel de autonomía
    el.btnLessonComplete.addEventListener("click", function () {
      state.stats.textsRead += 1;
      saveState();
      renderHome();
      showSnackbar(t("lesson.readCompleted"));
      speakText(t("lesson.readCompleted"));
    });

    el.btnLessonToRepo.addEventListener("click", function () {
      navigateTo("repository");
    });

    // Toast inferior
    el.toastBackdrop.addEventListener("click", closeWordToast);
    el.btnToastClose.addEventListener("click", closeWordToast);
    el.btnToastAudio.addEventListener("click", function () {
      if (!activeToastWord) return;
      speakText(el.toastWord.textContent + ". " + el.toastDefinition.textContent);
    });
    el.btnToastGlossary.addEventListener("click", function () {
      if (activeToastWord && activeToastWord.dictId) {
        closeWordToast();
        openVisualGlossary(activeToastWord.dictId, "lesson");
      }
    });
    el.btnToastSave.addEventListener("click", function () {
      if (!activeToastWord) return;
      toggleSaveWord(activeToastWord);
    });

    // Glosario Visual
    el.btnGlossaryAudio.addEventListener("click", function () {
      const entry = DICT.getLocalizedEntry(activeGlossaryId, state.lang);
      if (!entry) return;
      speakText(entry.word + ". " + entry.shortDef + " " + entry.memoryTip);
    });

    el.btnGlossarySave.addEventListener("click", function () {
      const entry = DICT.getLocalizedEntry(activeGlossaryId, state.lang);
      if (!entry) return;
      toggleSaveWord({
        key: "dict:" + entry.id,
        dictId: entry.id,
        displayWord: entry.word
      });
    });

    el.btnGlossaryReturn.addEventListener("click", function () {
      navigateTo(glossaryReturnScreen || "lesson", { skipHistory: true });
    });

    // Repositorio
    el.btnRepoRead.addEventListener("click", function () {
      navigateTo("scanner");
    });
    el.btnRepoQuiz.addEventListener("click", function () {
      navigateTo("quiz");
    });

    // Evaluación Opcional
    el.btnQuizGoRead.addEventListener("click", function () {
      navigateTo("scanner");
    });
    el.btnQuizModeVisual.addEventListener("click", function () {
      stopRecognition();
      quizState.mode = "visual";
      renderQuizQuestion();
    });
    el.btnQuizModeVoice.addEventListener("click", function () {
      quizState.mode = "voice";
      renderQuizQuestion();
    });
    el.btnQuizListen.addEventListener("click", function () {
      speakText(el.quizInstruction.textContent + " " + el.quizTargetWord.textContent);
    });
    el.quizChoiceA.addEventListener("click", function () {
      handleVisualQuizChoice(0);
    });
    el.quizChoiceB.addEventListener("click", function () {
      handleVisualQuizChoice(1);
    });
    el.btnQuizMic.addEventListener("click", startVoiceAnswer);
    el.btnQuizFallbackCheck.addEventListener("click", function () {
      evaluateSpokenExplanation(el.quizFallbackInput.value);
    });
    el.quizFallbackInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        evaluateSpokenExplanation(el.quizFallbackInput.value);
      }
    });
    el.btnQuizNext.addEventListener("click", nextQuizWord);
    el.btnQuizFinish.addEventListener("click", function () {
      navigateTo("home");
    });

    // Tecla Escape para cerrar Toast
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && el.wordToast.classList.contains("open")) {
        closeWordToast();
      }
    });

    // Cargar voces cuando estén listas
    if ("speechSynthesis" in window) {
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function init() {
    applyVisualPreferences();
    applyTranslations();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
