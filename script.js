const LANGUAGES = [
    { code: "auto", name: "Detect language", flag: "🔍" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "bn", name: "Bengali", flag: "🇧🇩" },
    { code: "af", name: "Afrikaans", flag: "🇿🇦" },
    { code: "sq", name: "Albanian", flag: "🇦🇱" },
    { code: "am", name: "Amharic", flag: "🇪🇹" },
    { code: "ar", name: "Arabic", flag: "🇸🇦" },
    { code: "hy", name: "Armenian", flag: "🇦🇲" },
    { code: "as", name: "Assamese", flag: "🇮🇳" },
    { code: "az", name: "Azerbaijani", flag: "🇦🇿" },
    { code: "eu", name: "Basque", flag: "🇪🇸" },
    { code: "be", name: "Belarusian", flag: "🇧🇾" },
    { code: "bs", name: "Bosnian", flag: "🇧🇦" },
    { code: "bg", name: "Bulgarian", flag: "🇧🇬" },
    { code: "ca", name: "Catalan", flag: "🇪🇸" },
    { code: "ceb", name: "Cebuano", flag: "🇵🇭" },
    { code: "ny", name: "Chichewa", flag: "🇲🇼" },
    { code: "zh-CN", name: "Chinese (Simplified)", flag: "🇨🇳" },
    { code: "zh-TW", name: "Chinese (Traditional)", flag: "🇹🇼" },
    { code: "co", name: "Corsican", flag: "🇫🇷" },
    { code: "hr", name: "Croatian", flag: "🇭🇷" },
    { code: "cs", name: "Czech", flag: "🇨🇿" },
    { code: "da", name: "Danish", flag: "🇩🇰" },
    { code: "nl", name: "Dutch", flag: "🇳🇱" },
    { code: "eo", name: "Esperanto", flag: "🌍" },
    { code: "et", name: "Estonian", flag: "🇪🇪" },
    { code: "tl", name: "Filipino", flag: "🇵🇭" },
    { code: "fi", name: "Finnish", flag: "🇫🇮" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "fy", name: "Frisian", flag: "🇳🇱" },
    { code: "gl", name: "Galician", flag: "🇪🇸" },
    { code: "ka", name: "Georgian", flag: "🇬🇪" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "el", name: "Greek", flag: "🇬🇷" },
    { code: "gu", name: "Gujarati", flag: "🇮🇳" },
    { code: "ht", name: "Haitian Creole", flag: "🇭🇹" },
    { code: "ha", name: "Hausa", flag: "🇳🇬" },
    { code: "haw", name: "Hawaiian", flag: "🇺🇸" },
    { code: "iw", name: "Hebrew", flag: "🇮🇱" },
    { code: "hi", name: "Hindi", flag: "🇮🇳" },
    { code: "hmn", name: "Hmong", flag: "🌐" },
    { code: "hu", name: "Hungarian", flag: "🇭🇺" },
    { code: "is", name: "Icelandic", flag: "🇮🇸" },
    { code: "ig", name: "Igbo", flag: "🇳🇬" },
    { code: "id", name: "Indonesian", flag: "🇮🇩" },
    { code: "ga", name: "Irish", flag: "🇮🇪" },
    { code: "it", name: "Italian", flag: "🇮🇹" },
    { code: "ja", name: "Japanese", flag: "🇯🇵" },
    { code: "jw", name: "Javanese", flag: "🇮🇩" },
    { code: "kn", name: "Kannada", flag: "🇮🇳" },
    { code: "kk", name: "Kazakh", flag: "🇰🇿" },
    { code: "km", name: "Khmer", flag: "🇰🇭" },
    { code: "rw", name: "Kinyarwanda", flag: "🇷🇼" },
    { code: "ko", name: "Korean", flag: "🇰🇷" },
    { code: "ku", name: "Kurdish (Kurmanji)", flag: "🇮🇶" },
    { code: "ky", name: "Kyrgyz", flag: "🇰🇬" },
    { code: "lo", name: "Lao", flag: "🇱🇦" },
    { code: "la", name: "Latin", flag: "🇻🇦" },
    { code: "lv", name: "Latvian", flag: "🇱🇻" },
    { code: "lt", name: "Lithuanian", flag: "🇱🇹" },
    { code: "lb", name: "Luxembourgish", flag: "🇱🇺" },
    { code: "mk", name: "Macedonian", flag: "🇲🇰" },
    { code: "mg", name: "Malagasy", flag: "🇲🇬" },
    { code: "ms", name: "Malay", flag: "🇲🇾" },
    { code: "ml", name: "Malayalam", flag: "🇮🇳" },
    { code: "mt", name: "Maltese", flag: "🇲🇹" },
    { code: "mi", name: "Maori", flag: "🇳🇿" },
    { code: "mr", name: "Marathi", flag: "🇮🇳" },
    { code: "mn", name: "Mongolian", flag: "🇲🇳" },
    { code: "my", name: "Myanmar (Burmese)", flag: "🇲🇲" },
    { code: "ne", name: "Nepali", flag: "🇳🇵" },
    { code: "no", name: "Norwegian", flag: "🇳🇴" },
    { code: "or", name: "Odia (Oriya)", flag: "🇮🇳" },
    { code: "ps", name: "Pashto", flag: "🇦🇫" },
    { code: "fa", name: "Persian", flag: "🇮🇷" },
    { code: "pl", name: "Polish", flag: "🇵🇱" },
    { code: "pt", name: "Portuguese", flag: "🇵🇹" },
    { code: "pa", name: "Punjabi", flag: "🇮🇳" },
    { code: "ro", name: "Romanian", flag: "🇷🇴" },
    { code: "ru", name: "Russian", flag: "🇷🇺" },
    { code: "sm", name: "Samoan", flag: "🇼🇸" },
    { code: "gd", name: "Scots Gaelic", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
    { code: "sr", name: "Serbian", flag: "🇷🇸" },
    { code: "st", name: "Sesotho", flag: "🇱🇸" },
    { code: "sn", name: "Shona", flag: "🇿🇼" },
    { code: "sd", name: "Sindhi", flag: "🇵🇰" },
    { code: "si", name: "Sinhala", flag: "🇱🇰" },
    { code: "sk", name: "Slovak", flag: "🇸🇰" },
    { code: "sl", name: "Slovenian", flag: "🇸🇮" },
    { code: "so", name: "Somali", flag: "🇸🇴" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
    { code: "su", name: "Sundanese", flag: "🇮🇩" },
    { code: "sw", name: "Swahili", flag: "🇰🇪" },
    { code: "sv", name: "Swedish", flag: "🇸🇪" },
    { code: "tg", name: "Tajik", flag: "🇹🇯" },
    { code: "ta", name: "Tamil", flag: "🇮🇳" },
    { code: "tt", name: "Tatar", flag: "🇷🇺" },
    { code: "te", name: "Telugu", flag: "🇮🇳" },
    { code: "th", name: "Thai", flag: "🇹🇭" },
    { code: "tr", name: "Turkish", flag: "🇹🇷" },
    { code: "tk", name: "Turkmen", flag: "🇹🇲" },
    { code: "uk", name: "Ukrainian", flag: "🇺🇦" },
    { code: "ur", name: "Urdu", flag: "🇵🇰" },
    { code: "ug", name: "Uyghur", flag: "🌐" },
    { code: "uz", name: "Uzbek", flag: "🇺🇿" },
    { code: "vi", name: "Vietnamese", flag: "🇻🇳" },
    { code: "cy", name: "Welsh", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿" },
    { code: "xh", name: "Xhosa", flag: "🇿🇦" },
    { code: "yi", name: "Yiddish", flag: "🌐" },
    { code: "yo", name: "Yoruba", flag: "🇳🇬" },
    { code: "zu", name: "Zulu", flag: "🇿🇦" },
];

const PLACEHOLDER_OUTPUT = "Translation appears here...";

const $ = (id) => document.getElementById(id);
const sourceSel = $("sourceLang");
const targetSel = $("targetLang");
const input = $("input");
const output = $("output");
const loader = $("loader");
const counter = $("counter");
const clearSource = $("clearSource");
const errEl = $("err");
const statusText = $("statusText");
const copyBtn = $("copy");
const copyIcon = $("copyIcon");
const copyFeedback = $("copyFeedback");
const swapBtn = $("swap");
const speakSrc = $("speakSrc");
const speakTgt = $("speakTgt");
const didYouMeanWrap = $("didYouMeanWrap");
const didYouMeanBtn = $("didYouMeanBtn");
const pronunciationWrap = $("pronunciationWrap");
const pronunciationEl = $("pronunciation");
const pronunToggle = $("pronunToggle");

function populate(sel, includeAuto) {
    sel.innerHTML = "";
    LANGUAGES.forEach((l) => {
        if (!includeAuto && l.code === "auto") return;
        const opt = document.createElement("option");
        opt.value = l.code;
        opt.textContent = `${l.flag} ${l.name}`;
        sel.appendChild(opt);
    });
}
populate(sourceSel, true);
populate(targetSel, false);
sourceSel.value = "auto";
targetSel.value = "bn";

let controller = null;
let timer = null;
let currentTranslation = "";
let detectedLangCode = "";

function resetAutoOption() {
    const autoOpt = sourceSel.querySelector('option[value="auto"]');
    if (autoOpt) autoOpt.textContent = "🔍 Detect language";
    detectedLangCode = "";
    if (typeof renderLangBars === "function") renderLangBars();

}

function setDetectedLanguage(code) {
    if (!code || code === "auto") return;
    const match =
        LANGUAGES.find((l) => l.code.toLowerCase() === code.toLowerCase()) ||
        LANGUAGES.find((l) => l.code.split("-")[0].toLowerCase() === code.split("-")[0].toLowerCase());

    const autoOpt = sourceSel.querySelector('option[value="auto"]');
    if (!autoOpt) return;

    if (match && match.code !== "auto") {
        detectedLangCode = match.code;
        autoOpt.textContent = `${match.flag} ${match.name}`;
    } else {
        detectedLangCode = code;
        let displayName = code.toUpperCase();
        try {
            if (typeof Intl !== "undefined" && Intl.DisplayNames) {
                displayName = new Intl.DisplayNames(["en"], { type: "language" }).of(code) || displayName;
            }
        } catch (_) {}
        autoOpt.textContent = `🔍 ${displayName}`;
    }
    if (typeof renderLangBars === "function") renderLangBars();

}

function clearSpellSuggestion() {
    if (!didYouMeanWrap || !didYouMeanBtn) return;
    didYouMeanWrap.hidden = true;
    didYouMeanBtn.textContent = "";
}

function setSpellSuggestion(data, originalText) {
    if (!didYouMeanWrap || !didYouMeanBtn) return false;
    const entry = data && Array.isArray(data[7]) ? data[7] : null;
    const kind = entry && Array.isArray(entry[2]) ? entry[2][0] : 1;
    if (!entry || kind !== 1) {
        clearSpellSuggestion();
        return false;
    }
    const raw = entry[1] || entry[0] || "";
    if (!raw || typeof raw !== "string") {
        clearSpellSuggestion();
        return false;
    }
    const cleaned = raw.replace(/<[^>]*>/g, "").trim();
    if (!cleaned || cleaned.toLowerCase() === originalText.trim().toLowerCase()) {
        clearSpellSuggestion();
        return false;
    }
    didYouMeanBtn.textContent = cleaned;
    didYouMeanWrap.hidden = false;
    return true;
}

let fullPronunciation = "";
let pronunExpanded = false;
const PRONUN_LIMIT = 100;

function clearPronunciation() {
    fullPronunciation = "";
    pronunExpanded = false;
    if (pronunciationWrap) pronunciationWrap.hidden = true;
    if (pronunciationEl) pronunciationEl.textContent = "";
    if (pronunToggle) pronunToggle.hidden = true;
}

function renderPronunciation() {
    if (!pronunciationWrap || !pronunciationEl) return;
    if (!fullPronunciation) {
        clearPronunciation();
        return;
    }
    const isLong = fullPronunciation.length > PRONUN_LIMIT;
    pronunciationEl.textContent = isLong && !pronunExpanded
        ? `${fullPronunciation.slice(0, PRONUN_LIMIT).trimEnd()}…`
        : fullPronunciation;
    if (pronunToggle) {
        pronunToggle.hidden = !isLong;
        pronunToggle.textContent = pronunExpanded ? "See less" : "See more";
    }
    pronunciationWrap.hidden = false;
}

function setPronunciation(data, srcText = input.value.trim(), tgtText = currentTranslation.trim()) {
    const rows = data && Array.isArray(data[0]) ? data[0] : [];
    const tgtRoman = rows
        .map((r) => (r && !r[0] && typeof r[2] === "string" ? r[2] : ""))
        .filter(Boolean)
        .join(" ")
        .trim();

    if (!tgtRoman || tgtRoman.toLowerCase() === tgtText.toLowerCase()) {
        clearPronunciation();
        return;
    }
    fullPronunciation = tgtRoman;
    pronunExpanded = false;
    renderPronunciation();
}

if (pronunToggle) {
    pronunToggle.addEventListener("click", () => {
        pronunExpanded = !pronunExpanded;
        renderPronunciation();
    });
}

async function queryGoogleSingle(sampleText, sl, tl, signal) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}&dt=t&dt=qca&dt=rm`;
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `q=${encodeURIComponent(sampleText.slice(0, 1000))}`,
        signal,
    });
    return res.json();
}

async function fetchAuxInfo(sampleText, src, tgt, signal) {
    try {
        const data = await queryGoogleSingle(sampleText, src, tgt, signal);
        if (src === "auto" && data && typeof data[2] === "string" && sourceSel.value === "auto") {
            setDetectedLanguage(data[2]);
        }

        if (setSpellSuggestion(data, sampleText)) return data;

        if (src === "auto") {
            const detected = data && typeof data[2] === "string" ? data[2] : "";
            if (detected && detected !== "auto") {
                const retryData = await queryGoogleSingle(sampleText, detected, tgt, signal);
                if (setSpellSuggestion(retryData, sampleText)) return data;
            }
            if (/^[\x00-\x7F]+$/.test(sampleText) && detected !== "en") {
                const enData = await queryGoogleSingle(sampleText, "en", tgt, signal);
                setSpellSuggestion(enData, sampleText);
            }
        }
        return data;
    } catch (_) {
        return null;
    }
}

function setOutput(text) {
    currentTranslation = text || "";
    if (!currentTranslation) {
        output.textContent = PLACEHOLDER_OUTPUT;
        output.classList.add("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        output.classList.remove("text-light-on-surface", "dark:text-dark-on-surface");
        clearPronunciation();
    } else {
        output.textContent = currentTranslation;
        output.classList.remove("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        output.classList.add("text-light-on-surface", "dark:text-dark-on-surface");
    }
    const hasOutput = Boolean(currentTranslation.trim());
    if (speakTgt) speakTgt.hidden = !hasOutput;
    if (copyBtn) copyBtn.hidden = !hasOutput;
    if (saveBtn) saveBtn.hidden = !hasOutput;
    if (typeof syncSaveButton === "function") syncSaveButton();
}

function updateInputMeta() {
    counter.textContent = `${input.value.length} / 5000`;
    clearSource.hidden = input.value.length === 0;
    if (speakSrc) speakSrc.hidden = input.value.trim().length === 0;
}

function updateStatus() {
    const t = LANGUAGES.find((l) => l.code === targetSel.value);
    if (t) statusText.textContent = `Translating to ${t.name}`;
}
updateStatus();
updateInputMeta();

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbywHlprDYYvRuv-_PukUn3IrJ8S6ofyDltBBnsS1Z0Z5Wi1_q5FPzfTY1OnHby_Rc2E_g/exec";

async function translate() {
    errEl.textContent = "";
    updateInputMeta();
    const text = input.value.trim();

    if (!text) {
        if (controller) controller.abort();
        loader.hidden = true;
        resetAutoOption();
        clearSpellSuggestion();
        clearPronunciation();
        setOutput("");
        return;
    }

    if (controller) controller.abort();
    controller = new AbortController();
    loader.hidden = false;
    clearPronunciation();

    try {
        const src = sourceSel.value === "auto" ? "auto" : sourceSel.value;
        const tgt = targetSel.value;

        const cleanedText = text
            .split(/\n\s*\n/)
            .map((p) => p.replace(/\n/g, " "))
            .join("\n\n");

        let translatedText = "";
        let auxData = null;

        if (APPS_SCRIPT_URL && APPS_SCRIPT_URL.startsWith("https://script.google.com/")) {
            clearSpellSuggestion();
            const auxPromise = fetchAuxInfo(cleanedText, src, tgt, controller.signal);
            try {
                const res = await fetch(APPS_SCRIPT_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: `q=${encodeURIComponent(cleanedText)}&sl=${encodeURIComponent(src)}&tl=${encodeURIComponent(tgt)}`,
                    signal: controller.signal,
                });
                if (res.ok) {
                    const txt = await res.text();
                    if (txt && !txt.trim().startsWith("<!DOCTYPE")) {
                        translatedText = txt;
                    }
                }
            } catch (err) {
                if (err.name === "AbortError") throw err;
            }
            auxData = await auxPromise;
        }

        if (!translatedText) {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(src)}&tl=${encodeURIComponent(tgt)}&dt=t&dt=qca&dt=rm`;

            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: `q=${encodeURIComponent(cleanedText.slice(0, 5000))}`,
                signal: controller.signal,
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();
            auxData = data;
            if (src === "auto" && data && typeof data[2] === "string") {
                setDetectedLanguage(data[2]);
            }
            setSpellSuggestion(data, cleanedText);

            if (data && data[0]) {
                translatedText = data[0]
                    .map((item) => (item && item[0] ? item[0] : ""))
                    .join("");
            }
        }

        setOutput(translatedText);
        if (auxData) setPronunciation(auxData, cleanedText, translatedText);
        if (translatedText) {
            addToHistory(text, translatedText, (auxData && auxData[2]) || detectedLangCode || src, tgt);
        }
    } catch (e) {
        if (e.name !== "AbortError") {
            errEl.textContent = "Translation failed. Please try again.";
            console.error("Translation error:", e);
        }
    } finally {
        loader.hidden = true;
    }
}

function debounceTranslate() {
    updateInputMeta();
    clearTimeout(timer);
    timer = setTimeout(translate, 1200);
}

input.addEventListener("input", debounceTranslate);
didYouMeanBtn.addEventListener("click", () => {
    const suggestion = didYouMeanBtn.textContent.trim();
    if (!suggestion) return;
    input.value = suggestion;
    clearSpellSuggestion();
    updateInputMeta();
    translate();
    input.focus();
});
sourceSel.addEventListener("change", () => {
    if (sourceSel.value !== "auto") {
        resetAutoOption();
    }
    updateStatus();
    translate();
});
targetSel.addEventListener("change", () => {
    updateStatus();
    translate();
});

clearSource.addEventListener("click", () => {
    input.value = "";
    translate();
    input.focus();
});

swapBtn.addEventListener("click", () => {
    const s = sourceSel.value;
    const t = targetSel.value;

    if (s === "auto") {
        const resolvedFrom = detectedLangCode || (t === "en" ? "bn" : "en");
        resetAutoOption();
        sourceSel.value = t;
        targetSel.value = resolvedFrom === t ? (t === "en" ? "bn" : "en") : resolvedFrom;
    } else {
        sourceSel.value = t;
        targetSel.value = s;
    }

    swapBtn.classList.toggle("rotate-180");

    const prevInput = input.value;
    const prevOutput = currentTranslation;
    if (prevOutput) {
        input.value = prevOutput;
        setOutput(prevInput);
    }

    updateInputMeta();
    updateStatus();
    translate();
});

let currentAudio = null;
let ttsSessionId = 0;
let activeSpeakBtn = null;

function setSpeakBtnState(btn, active) {
    if (!btn) return;
    const icon = btn.querySelector(".material-symbols-outlined");
    if (icon) icon.textContent = active ? "stop_circle" : "volume_up";
    btn.setAttribute("aria-pressed", String(active));
    btn.title = active ? "Stop speaking" : "Read aloud";
    btn.classList.toggle("bg-light-primary/15", active);
    btn.classList.toggle("dark:bg-dark-primary/20", active);
    btn.classList.toggle("text-light-primary", active);
    btn.classList.toggle("dark:text-dark-primary", active);
    btn.classList.toggle("ring-2", active);
    btn.classList.toggle("ring-light-primary/40", active);
    btn.classList.toggle("dark:ring-dark-primary/40", active);
    btn.classList.toggle("animate-pulse", active);
}

function stopSpeech() {
    ttsSessionId++;
    if (activeSpeakBtn) {
        setSpeakBtnState(activeSpeakBtn, false);
        activeSpeakBtn = null;
    }
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.src = "";
        currentAudio = null;
    }
    if (window.speechSynthesis) {
        speechSynthesis.cancel();
    }
}

function splitTtsChunks(text, maxLen = 180) {
    const words = text.trim().split(/\s+/);
    const chunks = [];
    let buf = "";
    for (const w of words) {
        if (w.length > maxLen) {
            if (buf) { chunks.push(buf); buf = ""; }
            for (let i = 0; i < w.length; i += maxLen) {
                chunks.push(w.slice(i, i + maxLen));
            }
            continue;
        }
        const candidate = buf ? `${buf} ${w}` : w;
        if (candidate.length > maxLen) {
            chunks.push(buf);
            buf = w;
        } else {
            buf = candidate;
        }
    }
    if (buf) chunks.push(buf);
    return chunks;
}

function speakFallback(text, lang, sessionId) {
    if (!window.speechSynthesis) {
        if (sessionId === ttsSessionId) stopSpeech();
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.onend = () => { if (sessionId === ttsSessionId) stopSpeech(); };
    utterance.onerror = () => { if (sessionId === ttsSessionId) stopSpeech(); };
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
}

async function speak(text, lang, btn) {
    const clean = (text || "").trim();
    if (!clean) return;

    if (activeSpeakBtn && activeSpeakBtn === btn) {
        stopSpeech();
        return;
    }

    stopSpeech();
    activeSpeakBtn = btn || null;
    setSpeakBtnState(activeSpeakBtn, true);
    const mySession = ttsSessionId;
    const ttsLang = !lang || lang === "auto" ? "en" : lang;
    const chunks = splitTtsChunks(clean);

    for (const chunk of chunks) {
        if (mySession !== ttsSessionId) return;
        const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(ttsLang)}&q=${encodeURIComponent(chunk)}`;
        try {
            await new Promise((resolve, reject) => {
                const audio = new Audio(url);
                currentAudio = audio;
                audio.onended = resolve;
                audio.onerror = reject;
                audio.play().catch(reject);
            });
        } catch (_) {
            if (mySession === ttsSessionId) {
                speakFallback(clean, ttsLang, mySession);
            }
            return;
        }
    }
    if (mySession === ttsSessionId) stopSpeech();
}

speakSrc.addEventListener("click", () => speak(input.value, sourceSel.value === "auto" ? (detectedLangCode || "en") : sourceSel.value, speakSrc));
speakTgt.addEventListener("click", () => speak(currentTranslation, targetSel.value, speakTgt));

async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (_) {}
    }

    try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) return true;
    } catch (_) {}

    return false;
}

copyBtn.addEventListener("click", async () => {
    const text = currentTranslation.trim();
    if (!text) return;

    const ok = await copyToClipboard(text);
    if (ok) {
        copyIcon.textContent = "check";
        copyFeedback.hidden = false;
        setTimeout(() => {
            copyIcon.textContent = "content_copy";
            copyFeedback.hidden = true;
        }, 2000);
    } else {
        errEl.textContent = "Copy failed.";
        setTimeout(() => {
            errEl.textContent = "";
        }, 1500);
    }
});

document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
        input.value = chip.textContent.trim();
        updateInputMeta();
        translate();
    });
});

document.addEventListener("click", (e) => {
    const btn = e.target.closest(".float-phrase");
    if (!btn) return;
    const phrase = btn.getAttribute("data-phrase");
    if (!phrase) return;
    sourceSel.value = "auto";
    input.value = phrase;
    updateInputMeta();
    updateStatus();
    translate();
    input.focus({ preventScroll: true });
});

const themeToggleBtn = $("themeToggle");
const themeIcon = $("themeIcon");

function syncThemeIcon() {
    const isDark = document.documentElement.classList.contains("dark");
    themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
}
syncThemeIcon();

function applyThemeToggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (_) {}
    syncThemeIcon();
}

themeToggleBtn.addEventListener("click", (event) => {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
        applyThemeToggle();
        return;
    }

    const rect = themeToggleBtn.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
        applyThemeToggle();
    });

    transition.ready.then(() => {
        document.documentElement.animate(
            {
                clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
            },
            {
                duration: 450,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
            }
        );
    });
});

const HISTORY_KEY = "polyglot_history_v1";
const SAVED_KEY = "polyglot_saved_v1";

const historyToggle = $("historyToggle");
const historyDrawer = $("historyDrawer");
const historyBackdrop = $("historyBackdrop");
const historyClose = $("historyClose");
const tabHistory = $("tabHistory");
const tabSaved = $("tabSaved");
const historyCountEl = $("historyCount");
const savedCountEl = $("savedCount");
const historyList = $("historyList");
const clearHistoryBtn = $("clearHistoryBtn");
const saveBtn = $("saveBtn");
const saveIcon = $("saveIcon");

let activeDrawerTab = "history";

function readStore(key) {
    try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

function writeStore(key, items) {
    try {
        localStorage.setItem(key, JSON.stringify(items));
    } catch (_) {}
}

function getLangName(code) {
    const found = LANGUAGES.find((l) => l.code.toLowerCase() === String(code || "").toLowerCase());
    return found ? `${found.flag} ${found.name}` : String(code || "auto").toUpperCase();
}

function isCurrentSaved() {
    const srcText = input.value.trim();
    const tgtText = currentTranslation.trim();
    if (!srcText || !tgtText) return false;
    return readStore(SAVED_KEY).some((item) => item.srcText === srcText && item.tgtText === tgtText && item.tgt === targetSel.value);
}

function syncSaveButton() {
    if (!saveBtn || !saveIcon) return;
    const saved = isCurrentSaved();
    saveIcon.textContent = saved ? "bookmark" : "star";
    saveBtn.classList.toggle("text-light-secondary", saved);
    saveBtn.classList.toggle("dark:text-dark-secondary", saved);
    saveBtn.title = saved ? "Saved" : "Save translation";
    updateStoreCounts();
}

function updateStoreCounts() {
    if (historyCountEl) historyCountEl.textContent = String(readStore(HISTORY_KEY).length);
    if (savedCountEl) savedCountEl.textContent = String(readStore(SAVED_KEY).length);
}

function addToHistory(srcText, tgtText, src, tgt) {
    if (!srcText || !tgtText) return;
    const items = readStore(HISTORY_KEY);
    if (items[0] && items[0].srcText === srcText && items[0].tgt === tgt) {
        items[0].tgtText = tgtText;
        items[0].ts = Date.now();
    } else {
        items.unshift({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            srcText,
            tgtText,
            src,
            tgt,
            ts: Date.now(),
        });
    }
    writeStore(HISTORY_KEY, items.slice(0, 30));
    syncSaveButton();
    if (!historyDrawer.hidden) renderDrawerList();
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderDrawerList() {
    updateStoreCounts();

    const key = activeDrawerTab === "saved" ? SAVED_KEY : HISTORY_KEY;
    const items = readStore(key);

    if (!items.length) {
        historyList.innerHTML = `<div class="flex-1 flex flex-col items-center justify-center text-center py-12 gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span class="material-symbols-outlined text-3xl opacity-60">${activeDrawerTab === "saved" ? "star" : "history"}</span>
            <p class="font-body text-body-md">${activeDrawerTab === "saved" ? "No saved translations yet." : "Your translation history will appear here."}</p>
        </div>`;
        return;
    }

    historyList.innerHTML = items
        .map(
            (item) => `
        <div data-id="${escapeHtml(item.id)}" class="drawer-item group p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant hover:border-light-primary/60 dark:hover:border-dark-primary/60 transition-colors cursor-pointer flex flex-col gap-1.5">
            <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${escapeHtml(getLangName(item.src))} → ${escapeHtml(getLangName(item.tgt))}</span>
                <button type="button" data-delete="${escapeHtml(item.id)}" aria-label="Delete item" class="delete-entry inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface-variant hover:text-terracotta-clay dark:hover:text-dark-secondary">
                    <span class="material-symbols-outlined text-base">close</span>
                </button>
            </div>
            <p class="font-body text-body-md text-light-on-surface dark:text-dark-on-surface line-clamp-2">${escapeHtml(item.srcText)}</p>
            <p class="font-body text-body-md text-light-primary dark:text-dark-primary line-clamp-2">${escapeHtml(item.tgtText)}</p>
        </div>`
        )
        .join("");
}

function setDrawerTab(tab) {
    activeDrawerTab = tab;
    const isHist = tab === "history";
    tabHistory.className = isHist
        ? "px-gutter-md py-1.5 rounded-full font-label text-label-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors"
        : "px-gutter-md py-1.5 rounded-full font-label text-label-lg bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/70 dark:border-dark-outline-variant transition-colors";
    tabSaved.className = !isHist
        ? "px-gutter-md py-1.5 rounded-full font-label text-label-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors"
        : "px-gutter-md py-1.5 rounded-full font-label text-label-lg bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/70 dark:border-dark-outline-variant transition-colors";
    renderDrawerList();
}

function openDrawer() {
    historyDrawer.hidden = false;
    renderDrawerList();
}

function closeDrawer() {
    historyDrawer.hidden = true;
}

if (historyToggle) historyToggle.addEventListener("click", openDrawer);
if (historyClose) historyClose.addEventListener("click", closeDrawer);
if (historyBackdrop) historyBackdrop.addEventListener("click", closeDrawer);
if (tabHistory) tabHistory.addEventListener("click", () => setDrawerTab("history"));
if (tabSaved) tabSaved.addEventListener("click", () => setDrawerTab("saved"));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && historyDrawer && !historyDrawer.hidden) closeDrawer();
});

if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener("click", () => {
        const key = activeDrawerTab === "saved" ? SAVED_KEY : HISTORY_KEY;
        writeStore(key, []);
        syncSaveButton();
        renderDrawerList();
    });
}

if (historyList) {
    historyList.addEventListener("click", (e) => {
        const delBtn = e.target.closest(".delete-entry");
        const key = activeDrawerTab === "saved" ? SAVED_KEY : HISTORY_KEY;
        const items = readStore(key);

        if (delBtn) {
            e.stopPropagation();
            const id = delBtn.getAttribute("data-delete");
            writeStore(key, items.filter((i) => i.id !== id));
            syncSaveButton();
            renderDrawerList();
            return;
        }

        const card = e.target.closest(".drawer-item");
        if (!card) return;
        const found = items.find((i) => i.id === card.getAttribute("data-id"));
        if (!found) return;

        if (LANGUAGES.some((l) => l.code === found.src)) sourceSel.value = found.src;
        if (LANGUAGES.some((l) => l.code === found.tgt)) targetSel.value = found.tgt;
        input.value = found.srcText;
        setOutput(found.tgtText);
        updateInputMeta();
        updateStatus();
        syncSaveButton();
        closeDrawer();
    });
}

if (saveBtn) {
    saveBtn.addEventListener("click", () => {
        const srcText = input.value.trim();
        const tgtText = currentTranslation.trim();
        if (!srcText || !tgtText) return;

        const saved = readStore(SAVED_KEY);
        const idx = saved.findIndex((i) => i.srcText === srcText && i.tgtText === tgtText && i.tgt === targetSel.value);
        if (idx >= 0) {
            saved.splice(idx, 1);
        } else {
            saved.unshift({
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                srcText,
                tgtText,
                src: detectedLangCode || sourceSel.value,
                tgt: targetSel.value,
                ts: Date.now(),
            });
        }
        writeStore(SAVED_KEY, saved.slice(0, 50));
        syncSaveButton();
        if (!historyDrawer.hidden) renderDrawerList();
    });
}
updateStoreCounts();

const fromTabsEl = $("fromTabs");
const toTabsEl = $("toTabs");
const fromMoreBtn = $("fromMoreBtn");
const toMoreBtn = $("toMoreBtn");
const fromMobileBtn = $("fromMobileBtn");
const toMobileBtn = $("toMobileBtn");
const fromMobileLabel = $("fromMobileLabel");
const toMobileLabel = $("toMobileLabel");
const langPickerPanel = $("langPickerPanel");
const langSearch = $("langSearch");
const langSearchClear = $("langSearchClear");
const langPickerClose = $("langPickerClose");
const langGrid = $("langGrid");

let pickerTarget = null;
let recentFromCodes = ["en", "bn"];
let recentToCodes = ["bn", "en", "es"];

function getLangDisplay(code, isFrom) {
    if (code === "auto" && isFrom) {
        if (detectedLangCode) {
            const m = LANGUAGES.find((l) => l.code === detectedLangCode);
            return m ? `${m.name} (Detected)` : `${detectedLangCode.toUpperCase()} (Detected)`;
        }
        return "Detect language";
    }
    const found = LANGUAGES.find((l) => l.code === code);
    return found ? found.name : code;
}

function buildQuickTabList(selectedCode, recents, includeAuto) {
    const list = [];
    if (includeAuto) list.push("auto");
    if (selectedCode !== "auto" && !list.includes(selectedCode)) {
        list.push(selectedCode);
    }
    for (const c of recents) {
        if (list.length >= 3) break;
        if (!list.includes(c)) list.push(c);
    }
    return list;
}

function renderTabGroup(container, codes, activeCode, isFrom) {
    if (!container) return;
    container.innerHTML = "";
    codes.forEach((code) => {
        const isActive = code === activeCode;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.code = code;
        btn.textContent = getLangDisplay(code, isFrom);
        btn.className = isActive
            ? "px-3 py-2 text-label-lg font-label text-light-primary dark:text-dark-primary border-b-2 border-light-primary dark:border-dark-primary whitespace-nowrap transition-colors"
            : "px-3 py-2 text-label-lg font-label text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-high/60 dark:hover:bg-dark-surface-container-high/60 rounded-t-md border-b-2 border-transparent whitespace-nowrap transition-colors";
        btn.addEventListener("click", () => selectLanguage(isFrom ? "from" : "to", code));
        container.appendChild(btn);
    });
}

function renderLangBars() {
    const fromCode = sourceSel.value || "auto";
    const toCode = targetSel.value || "bn";

    if (fromMobileLabel) fromMobileLabel.textContent = getLangDisplay(fromCode, true);
    if (toMobileLabel) toMobileLabel.textContent = getLangDisplay(toCode, false);

    const fromList = buildQuickTabList(fromCode, recentFromCodes, true);
    const toList = buildQuickTabList(toCode, recentToCodes, false);
    renderTabGroup(fromTabsEl, fromList, fromCode, true);
    renderTabGroup(toTabsEl, toList, toCode, false);
}

function selectLanguage(side, code) {
    if (side === "from") {
        if (code !== "auto") {
            recentFromCodes = [code, ...recentFromCodes.filter((c) => c !== code)].slice(0, 3);
            resetAutoOption();
        }
        sourceSel.value = code;
    } else {
        recentToCodes = [code, ...recentToCodes.filter((c) => c !== code)].slice(0, 3);
        targetSel.value = code;
    }
    renderLangBars();

    updateStatus();
    closeLangPicker();
    translate();
}

function renderLangGrid(query = "") {
    if (!langGrid || !pickerTarget) return;
    const isFrom = pickerTarget === "from";
    const activeCode = isFrom ? sourceSel.value : targetSel.value;
    const q = query.trim().toLowerCase();

    const filtered = LANGUAGES.filter((l) => {
        if (!isFrom && l.code === "auto") return false;
        if (!q) return true;
        return l.name.toLowerCase().includes(q) || l.code.toLowerCase().includes(q);
    });

    if (!filtered.length) {
        langGrid.innerHTML = `<p class="col-span-full text-center py-6 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">No matching languages found.</p>`;
        return;
    }

    langGrid.innerHTML = filtered
        .map((l) => {
            const isSelected = l.code === activeCode;
            return `<button type="button" role="option" aria-selected="${isSelected}" data-lang="${escapeHtml(l.code)}" class="lang-opt flex items-center justify-between gap-2 px-3 py-2 rounded-md text-left font-label text-label-lg transition-colors ${
                isSelected
                    ? "bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary"
                    : "text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
            }">
                <span class="truncate">${escapeHtml(l.flag)} ${escapeHtml(l.name)}</span>
                ${isSelected ? '<span class="material-symbols-outlined text-base shrink-0">check</span>' : ""}
            </button>`;
        })
        .join("");
}

function openLangPicker(side) {
    if (!langPickerPanel) return;
    if (pickerTarget === side && !langPickerPanel.hidden) {
        closeLangPicker();
        return;
    }
    pickerTarget = side;
    langPickerPanel.hidden = false;
    if (langSearch) {
        langSearch.value = "";
        if (langSearchClear) langSearchClear.hidden = true;
    }
    renderLangGrid("");
    if (langSearch) langSearch.focus();
}

function closeLangPicker() {
    if (!langPickerPanel) return;
    langPickerPanel.hidden = true;
    pickerTarget = null;
}

if (fromMoreBtn) fromMoreBtn.addEventListener("click", (e) => { e.stopPropagation(); openLangPicker("from"); });
if (toMoreBtn) toMoreBtn.addEventListener("click", (e) => { e.stopPropagation(); openLangPicker("to"); });
if (fromMobileBtn) fromMobileBtn.addEventListener("click", (e) => { e.stopPropagation(); openLangPicker("from"); });
if (toMobileBtn) toMobileBtn.addEventListener("click", (e) => { e.stopPropagation(); openLangPicker("to"); });
if (langPickerClose) langPickerClose.addEventListener("click", closeLangPicker);

if (langSearch) {
    langSearch.addEventListener("input", () => {
        if (langSearchClear) langSearchClear.hidden = langSearch.value.length === 0;
        renderLangGrid(langSearch.value);
    });
    langSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const first = langGrid.querySelector(".lang-opt");
            if (first) selectLanguage(pickerTarget, first.getAttribute("data-lang"));
        } else if (e.key === "Escape") {
            closeLangPicker();
        }
    });
}
if (langSearchClear) {
    langSearchClear.addEventListener("click", () => {
        langSearch.value = "";
        langSearchClear.hidden = true;
        renderLangGrid("");
        langSearch.focus();
    });
}
if (langGrid) {
    langGrid.addEventListener("click", (e) => {
        const opt = e.target.closest(".lang-opt");
        if (!opt || !pickerTarget) return;
        selectLanguage(pickerTarget, opt.getAttribute("data-lang"));
    });
}
document.addEventListener("click", (e) => {
    if (langPickerPanel && !langPickerPanel.hidden && !langPickerPanel.contains(e.target)) {
        closeLangPicker();
    }
});

if (swapBtn) swapBtn.addEventListener("click", () => setTimeout(renderLangBars, 0));
document.addEventListener("click", (e) => {
    if (e.target.closest(".float-phrase") || e.target.closest(".drawer-item")) {
        setTimeout(renderLangBars, 0);
    }
});

renderLangBars();

const handwriteToggle = $("handwriteToggle");
const handwriteWrap = $("handwriteWrap");
const handwriteCanvas = $("handwriteCanvas");
const handwriteCandidates = $("handwriteCandidates");
const hwUndo = $("hwUndo");
const hwEnter = $("hwEnter");
const hwClear = $("hwClear");
const hwClose = $("hwClose");

let hwStrokes = [];
let hwActiveStroke = null;
let hwDrawing = false;
let hwStartTime = 0;
let hwTimer = null;

function resizeHwCanvas() {
    if (!handwriteCanvas || handwriteWrap.hidden) return;
    const rect = handwriteCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    handwriteCanvas.width = Math.round(rect.width * dpr);
    handwriteCanvas.height = Math.round(rect.height * dpr);
    handwriteCanvas.dataset.sized = "1";
    redrawHwStrokes();
}

function redrawHwStrokes() {
    if (!handwriteCanvas) return;
    const ctx = handwriteCanvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, handwriteCanvas.width, handwriteCanvas.height);

    const isDark = document.documentElement.classList.contains("dark");
    ctx.strokeStyle = isDark ? "#A1D2AC" : "#144226";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const stroke of hwStrokes) {
        const [xs, ys] = stroke;
        if (!xs.length) continue;
        ctx.beginPath();
        ctx.moveTo(xs[0], ys[0]);
        for (let i = 1; i < xs.length; i++) {
            ctx.lineTo(xs[i], ys[i]);
        }
        ctx.stroke();
    }
}

function clearHandwriting() {
    hwStrokes = [];
    hwActiveStroke = null;
    if (handwriteCandidates) {
        handwriteCandidates.innerHTML = `<span class="font-mono text-mono-sm text-light-on-surface-variant/70 dark:text-dark-on-surface-variant/70">Draw letters or words above…</span>`;
    }
    redrawHwStrokes();
}

function getHwLangCode() {
    const code = sourceSel.value === "auto" ? "mul" : sourceSel.value;
    if (code === "zh-CN") return "zh-Hans";
    if (code === "zh-TW") return "zh-Hant";
    return code || "mul";
}

async function recognizeHandwriting() {
    if (!hwStrokes.length || !handwriteCanvas) return;
    const rect = handwriteCanvas.getBoundingClientRect();
    const lang = getHwLangCode();

    const payload = {
        options: "enable_pre_space",
        requests: [
            {
                writing_guide: {
                    writing_area_width: Math.round(rect.width || 300),
                    writing_area_height: Math.round(rect.height || 128),
                },
                ink: hwStrokes,
                language: lang,
            },
        ],
    };

    try {
        const res = await fetch(`https://inputtools.google.com/request?itc=${encodeURIComponent(lang)}-t-i0-handwrit&app=translate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const data = await res.json();
        const list = data && data[0] === "SUCCESS" && data[1] && data[1][0] && Array.isArray(data[1][0][1]) ? data[1][0][1] : [];
        if (!handwriteCandidates) return;
        handwriteCandidates.innerHTML = list
            .slice(0, 4)
            .map(
                (word) =>
                    `<button type="button" data-hw="${escapeHtml(word)}" class="hw-cand px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/80 dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary transition-colors">${escapeHtml(word)}</button>`
            )
            .join("");
    } catch (_) {
        if (handwriteCandidates) {
            handwriteCandidates.innerHTML = `<span class="font-mono text-mono-sm text-light-on-surface-variant">Could not recognize handwriting.</span>`;
        }
    }
}

function toggleHandwriting(forceState) {
    if (!handwriteWrap || !handwriteToggle) return;
    const show = typeof forceState === "boolean" ? forceState : handwriteWrap.hidden;
    handwriteWrap.hidden = !show;
    handwriteToggle.setAttribute("aria-pressed", String(show));
    handwriteToggle.classList.toggle("text-light-primary", show);
    handwriteToggle.classList.toggle("dark:text-dark-primary", show);
    handwriteToggle.classList.toggle("bg-light-surface-container-high", show);
    handwriteToggle.classList.toggle("dark:bg-dark-surface-container-high", show);
    if (show) {
        requestAnimationFrame(resizeHwCanvas);
    } else {
        clearTimeout(hwTimer);
        clearHandwriting();
    }
}

if (handwriteToggle) handwriteToggle.addEventListener("click", () => toggleHandwriting());
if (hwClose) hwClose.addEventListener("click", () => toggleHandwriting(false));
if (hwClear) hwClear.addEventListener("click", clearHandwriting);
if (hwUndo) {
    hwUndo.addEventListener("click", () => {
        hwStrokes.pop();
        redrawHwStrokes();
        if (hwStrokes.length) {
            clearTimeout(hwTimer);
            hwTimer = setTimeout(recognizeHandwriting, 250);
        } else if (handwriteCandidates) {
            handwriteCandidates.innerHTML = "";
        }
    });
}
if (hwEnter) {
    hwEnter.addEventListener("click", () => {
        const firstCand = handwriteCandidates ? handwriteCandidates.querySelector(".hw-cand") : null;
        if (firstCand) {
            const word = firstCand.getAttribute("data-hw");
            if (word) {
                const needsSpace = input.value.length > 0 && !/\s$/.test(input.value);
                input.value += (needsSpace ? " " : "") + word;
                clearHandwriting();
                updateInputMeta();
                translate();
                return;
            }
        }
        input.value += "\n";
        updateInputMeta();
        translate();
    });
}

if (handwriteCanvas) {
    const getPos = (e) => {
        const r = handwriteCanvas.getBoundingClientRect();
        return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)];
    };

    handwriteCanvas.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (!handwriteCanvas.dataset.sized) resizeHwCanvas();
        handwriteCanvas.setPointerCapture(e.pointerId);
        hwDrawing = true;
        if (!hwStrokes.length) hwStartTime = Date.now();
        const [x, y] = getPos(e);
        hwActiveStroke = [[x], [y], [Date.now() - hwStartTime]];
        hwStrokes.push(hwActiveStroke);
        redrawHwStrokes();
        clearTimeout(hwTimer);
    });

    handwriteCanvas.addEventListener("pointermove", (e) => {
        if (!hwDrawing || !hwActiveStroke) return;
        const [x, y] = getPos(e);
        hwActiveStroke[0].push(x);
        hwActiveStroke[1].push(y);
        hwActiveStroke[2].push(Date.now() - hwStartTime);
        redrawHwStrokes();
    });

    const endStroke = () => {
        if (!hwDrawing) return;
        hwDrawing = false;
        hwActiveStroke = null;
        clearTimeout(hwTimer);
        hwTimer = setTimeout(recognizeHandwriting, 350);
    };

    handwriteCanvas.addEventListener("pointerup", endStroke);
    handwriteCanvas.addEventListener("pointercancel", endStroke);
    window.addEventListener("resize", resizeHwCanvas);
}

if (handwriteCandidates) {
    handwriteCandidates.addEventListener("click", (e) => {
        const btn = e.target.closest(".hw-cand");
        if (!btn) return;
        const word = btn.getAttribute("data-hw");
        if (!word) return;
        const needsSpace = input.value.length > 0 && !/\s$/.test(input.value);
        input.value += (needsSpace ? " " : "") + word;
        clearHandwriting();
        updateInputMeta();
        translate();
    });
}

document.addEventListener("keydown", (e) => {
    if (!handwriteWrap || handwriteWrap.hidden) return;
    const active = document.activeElement;
    if (active === input || active === langSearch) return;

    if (e.key === "Enter") {
        e.preventDefault();
        if (hwEnter) hwEnter.click();
    } else if (e.key === "Backspace") {
        e.preventDefault();
        if (hwUndo) hwUndo.click();
    } else if (e.key === "Delete") {
        e.preventDefault();
        if (hwClear) hwClear.click();
    } else if (e.key === "Escape") {
        e.preventDefault();
        toggleHandwriting(false);
    }
});

document.addEventListener("pointerdown", (e) => {
    if (!handwriteWrap || handwriteWrap.hidden) return;
    if (handwriteWrap.contains(e.target)) return;
    if (handwriteToggle && handwriteToggle.contains(e.target)) return;
    toggleHandwriting(false);
});

const micBtn = $("micBtn");
const micIcon = $("micIcon");
let recognition = null;
let isListening = false;

function setMicState(active) {
    isListening = active;
    if (!micBtn || !micIcon) return;
    micBtn.setAttribute("aria-pressed", String(active));
    micIcon.textContent = active ? "graphic_eq" : "mic";
    micBtn.title = active ? "Listening… Click to stop" : "Translate by voice";
    micBtn.classList.toggle("animate-pulse", active);
    micBtn.classList.toggle("bg-terracotta-clay", active);
    micBtn.classList.toggle("text-white", active);
    micBtn.classList.toggle("dark:bg-dark-secondary", active);
    micBtn.classList.toggle("dark:text-dark-on-secondary", active);
    micBtn.classList.toggle("ring-4", active);
    micBtn.classList.toggle("ring-terracotta-clay/25", active);
}

if (micBtn) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    micBtn.addEventListener("click", () => {
        if (!SpeechRec) {
            errEl.textContent = "Voice input is not supported in this browser.";
            setTimeout(() => { errEl.textContent = ""; }, 2500);
            return;
        }
        if (isListening && recognition) {
            recognition.stop();
            return;
        }

        recognition = new SpeechRec();
        const srcCode = sourceSel.value === "auto" ? (detectedLangCode || navigator.language || "en-US") : sourceSel.value;
        recognition.lang = srcCode;
        recognition.interimResults = true;
        recognition.continuous = false;

        const baseText = input.value ? input.value.trimEnd() + " " : "";

        recognition.onstart = () => {
            errEl.textContent = "";
            setMicState(true);
        };
        recognition.onresult = (event) => {
            let transcript = "";
            for (let i = 0; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            input.value = (baseText + transcript).slice(0, 5000);
            updateInputMeta();
            if (event.results[event.results.length - 1].isFinal) {
                translate();
            }
        };
        recognition.onerror = (event) => {
            if (event.error !== "aborted" && event.error !== "no-speech") {
                errEl.textContent = "Microphone error. Please check permissions.";
                setTimeout(() => { errEl.textContent = ""; }, 2500);
            }
        };
        recognition.onend = () => {
            setMicState(false);
        };

        try {
            recognition.start();
        } catch (_) {
            setMicState(false);
        }
    });
}
