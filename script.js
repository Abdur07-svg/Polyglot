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

async function queryGoogleSingle(sampleText, sl, tl, signal) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}&dt=t&dt=qca`;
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

        if (setSpellSuggestion(data, sampleText)) return;

        // When source is 'auto', Google often skips spell-check or returns transliteration ([6]);
        // retry with the detected language or 'en' for Latin text.
        if (src === "auto") {
            const detected = data && typeof data[2] === "string" ? data[2] : "";
            if (detected && detected !== "auto") {
                const retryData = await queryGoogleSingle(sampleText, detected, tgt, signal);
                if (setSpellSuggestion(retryData, sampleText)) return;
            }
            if (/^[\x00-\x7F]+$/.test(sampleText) && detected !== "en") {
                const enData = await queryGoogleSingle(sampleText, "en", tgt, signal);
                setSpellSuggestion(enData, sampleText);
            }
        }
    } catch (_) {}
}

function setOutput(text) {
    currentTranslation = text || "";
    if (!currentTranslation) {
        output.textContent = PLACEHOLDER_OUTPUT;
        output.classList.add("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        output.classList.remove("text-light-on-surface", "dark:text-dark-on-surface");
    } else {
        output.textContent = currentTranslation;
        output.classList.remove("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        output.classList.add("text-light-on-surface", "dark:text-dark-on-surface");
    }
}

function updateInputMeta() {
    counter.textContent = `${input.value.length} / 5000`;
    clearSource.hidden = input.value.length === 0;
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
        setOutput("");
        return;
    }

    if (controller) controller.abort();
    controller = new AbortController();
    loader.hidden = false;

    try {
        const src = sourceSel.value === "auto" ? "auto" : sourceSel.value;
        const tgt = targetSel.value;

        const cleanedText = text
            .split(/\n\s*\n/)
            .map((p) => p.replace(/\n/g, " "))
            .join("\n\n");

        if (APPS_SCRIPT_URL && APPS_SCRIPT_URL.startsWith("https://script.google.com/")) {
            clearSpellSuggestion();
            fetchAuxInfo(cleanedText, src, tgt, controller.signal);
            const res = await fetch(APPS_SCRIPT_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: `q=${encodeURIComponent(cleanedText)}&sl=${encodeURIComponent(src)}&tl=${encodeURIComponent(tgt)}`,
                signal: controller.signal,
            });

            const translatedText = await res.text();
            setOutput(translatedText);
        } else {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(src)}&tl=${encodeURIComponent(tgt)}&dt=t&dt=qca`;

            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: `q=${encodeURIComponent(cleanedText.slice(0, 5000))}`,
                signal: controller.signal,
            });

            const data = await res.json();
            if (src === "auto" && data && typeof data[2] === "string") {
                setDetectedLanguage(data[2]);
            }
            setSpellSuggestion(data, cleanedText);

            if (data && data[0]) {
                setOutput(
                    data[0]
                        .map((item) => (item && item[0] ? item[0] : ""))
                        .join("")
                );
            } else {
                setOutput("");
            }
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

function speak(text, lang) {
    if (!text || !window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === "auto" ? "en" : lang;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
}

speakSrc.addEventListener("click", () => speak(input.value, sourceSel.value === "auto" ? (detectedLangCode || "en") : sourceSel.value));
speakTgt.addEventListener("click", () => speak(currentTranslation, targetSel.value));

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
