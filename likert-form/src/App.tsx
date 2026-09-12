import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/* ===================== THEME (UVic brighter) ===================== */
const THEME = {
  blueBright: "#197BBD",
  blue: "#005493",
  gold: "#F5AA1C",
  navy: "#002754",
  sky: "#57B7E7",
  skyLight: "#BEE7F9",
  textOnLight: "#0f172a",
} as const;

/* ===================== SURVEY DATA ===================== */
type SectionId = "community" | "social" | "preferences" | "motivation";

type Section = {
  id: SectionId;
  title: string;
  desc: string;
  questions: string[];
};

const SECTIONS: Section[] = [
  {
    id: "community",
    title: "Community and Support Networks",
    desc: "Understanding how you engage with support in learning and work.",
    questions: [
      "I thrive with structured, external support (mentors, tutors, formal programs).",
      "I feel confident navigating learning/work independently without much guidance.",
      "I benefit most from informal, community-based support (family, friends, peers).",
      "I regularly use assistive tools (e.g., speech-to-text, screen readers).",
      "When faced with challenges, I rely on trusted relationships for guidance.",
      "I do well in structured environments where accommodations and tools are readily available.",
      "I prefer to seek support from formal systems rather than personal relationships.",
    ],
  },
  {
    id: "social",
    title: "Social and Cultural Learning",
    desc: "Exploring how you interact with learning in social environments.",
    questions: [
      "I prefer to work independently rather than in groups.",
      "I learn best when collaborating with others to share ideas and knowledge.",
      "I value learning through storytelling, lived experiences, and community-based discussions.",
      "I learn best when information is structured and follows a clear logical sequence.",
      "I find structured group projects more engaging than working alone.",
      "I enjoy learning environments where knowledge is passed down through stories and discussions.",
      "I thrive in structured classroom or workplace settings with clearly defined roles.",
    ],
  },
  {
    id: "preferences",
    title: "Learning Preferences",
    desc: "Identifying how you engage best with new information and tasks.",
    questions: [
      "I retain information best when I actively engage with tasks (hands-on learning).",
      "I absorb knowledge best through observation, reading, or listening rather than direct hands-on engagement.",
      "I thrive in environments that provide clear structure and set expectations.",
      "I prefer learning environments that allow for flexible, open-ended exploration.",
      "I feel most engaged when I can experiment and adapt my learning process freely.",
      "I prefer to follow a step-by-step process when learning something new.",
      "I thrive in environments where I can explore topics at my own pace and structure.",
    ],
  },
  {
    id: "motivation",
    title: "Motivation and Problem-Solving",
    desc: "Exploring what drives you in learning and work environments.",
    questions: [
      "I am motivated by personal curiosity and love of learning (intrinsic motivation).",
      "I am motivated by external rewards like grades, recognition, or financial incentives.",
      "I prefer to solve problems by breaking them down into small, logical steps.",
      "I enjoy finding creative and intuitive solutions to problems.",
      "I set personal learning goals that guide my development.",
      "I need external accountability (deadlines, structured goals) to stay motivated.",
      "I thrive when I can take ownership of my learning or work process.",
    ],
  },
];

type Option = { value: 1 | 2 | 3 | 4 | 5; short: string; long: string };
const OPTIONS: Option[] = [
  { value: 1, short: "1", long: "Strongly Disagree" },
  { value: 2, short: "2", long: "Disagree" },
  { value: 3, short: "3", long: "Neutral" },
  { value: 4, short: "4", long: "Agree" },
  { value: 5, short: "5", long: "Strongly Agree" },
];

/* ===================== HELPERS ===================== */
function splitIntoChunks(text: string, maxLen = 180): string[] {
  const parts = text
    .replace(/\s+/g, " ")
    .split(/([.?!;:])\s+/)
    .reduce<string[]>(
      (arr: string[], cur: string, idx: number, src: string[]) => {
        if (idx % 2 === 0) {
          const punct = src[idx + 1] || "";
          const sentence = (cur + (punct ? punct + " " : " ")).trim();
          if (!sentence) return arr;
          if (sentence.length <= maxLen) {
            arr.push(sentence);
          } else {
            let s = sentence;
            while (s.length > maxLen) {
              let cut = s.lastIndexOf(",", maxLen);
              if (cut < maxLen * 0.6) cut = s.lastIndexOf(" ", maxLen);
              if (cut <= 0) cut = maxLen;
              arr.push(s.slice(0, cut).trim());
              s = s.slice(cut).trim();
            }
            if (s) arr.push(s);
          }
        }
        return arr;
      },
      []
    );
  return parts;
}

/* ============ TTS ============ */
function useTTS(defaults = { rate: 1.0, pitch: 1.0, volume: 1.0 }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const speakingRef = useRef<boolean>(false);

  useEffect(() => {
    const load = () =>
      setVoices(
        "speechSynthesis" in window ? window.speechSynthesis.getVoices() : []
      );
    load();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }, []);

  const preferredVoice = useMemo<SpeechSynthesisVoice | null>(() => {
    if (!voices.length) return null;
    const targetName = "English (Great Britain) + Robert";
    const v =
      voices.find((voice) => voice.name === targetName) ||
      voices.find(
        (voice) =>
          /robert/i.test(voice.name) && /^en-GB/i.test(voice.lang || "")
      ) ||
      voices.find(
        (voice) =>
          /^en-GB/i.test(voice.lang || "") &&
          /Google|Microsoft|Apple|Neural|Premium/i.test(voice.name)
      ) ||
      voices.find((voice) => /^en-GB/i.test(voice.lang || "")) ||
      voices.find(
        (voice) =>
          /^en/i.test(voice.lang || "") &&
          /Google|Microsoft|Apple|Neural|Premium/i.test(voice.name)
      ) ||
      voices.find((voice) => /^en/i.test(voice.lang || "")) ||
      voices[0];
    return v || null;
  }, [voices]);

  const cancel = useCallback((): void => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      speakingRef.current = false;
    }
  }, []);

  const speak = useCallback(
    async (text: string): Promise<void> => {
      if (!("speechSynthesis" in window) || !text?.trim()) return;
      window.speechSynthesis.cancel();
      const chunks = splitIntoChunks(text);
      speakingRef.current = true;
      await new Promise<void>((resolve) => {
        let idx = 0;
        const next = () => {
          if (!speakingRef.current || idx >= chunks.length) {
            speakingRef.current = false;
            resolve();
            return;
          }
          const u = new SpeechSynthesisUtterance(chunks[idx]);
          if (preferredVoice) u.voice = preferredVoice;
          u.lang = preferredVoice?.lang || "en-GB";
          u.rate = defaults.rate;
          u.pitch = defaults.pitch;
          u.volume = defaults.volume;
          u.onend = () => {
            idx += 1;
            next();
          };
          u.onerror = () => {
            idx += 1;
            next();
          };
          window.speechSynthesis.speak(u);
        };
        next();
      });
    },
    [preferredVoice, defaults.rate, defaults.pitch, defaults.volume]
  );

  return { speak, cancel };
}

/* ===================== LIKERT ROW ===================== */
interface LikertRowProps {
  index: number;
  name: string;
  statement: string;
  value: number | null;
  onChange: (value: number) => void;
  required?: boolean;
  scaleDescId: string;
  onSpeak?: (text: string) => void;
}

function LikertRow({
  index,
  name,
  statement,
  value,
  onChange,
  required = true,
  scaleDescId,
  onSpeak,
}: LikertRowProps) {
  const groupRef = useRef<HTMLDivElement | null>(null);

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next =
        e.key === "ArrowRight"
          ? Math.min(5, (value ?? 0) + 1)
          : Math.max(1, (value ?? 6) - 1);
      onChange(next);
      const nextId = `${name}-${next}`;
      const input =
        groupRef.current?.querySelector<HTMLInputElement>(`#${CSS.escape(nextId)}`);
      input?.focus();
    }
  }

  const selectedClasses =
    "ring-2 ring-offset-2 ring-[color:var(--gold)] border-[color:var(--gold)] bg-[color:var(--skyLight)]/70";
  const baseClasses =
    "bg-white hover:bg-[color:var(--skyLight)]/40 border-[color:var(--blue)]/20";

  return (
    <section id={`q-${index}`} data-qindex={index} className="scroll-mt-28">
      <fieldset className="mb-6">
        <legend className="mb-2 font-semibold text-[color:var(--navy)]">
          <span className="inline-block rounded-md px-2 py-0.5 text-xs mr-2 font-bold bg-[color:var(--sky)]/30 text-[color:var(--navy)]">
            Question {index}:
          </span>
          {statement}
          {required ? " *" : ""}
        </legend>

        <div className="hidden md:grid grid-cols-5 text-xs text-[color:var(--blue)]/90 mb-2">
          {OPTIONS.map((o) => (
            <div key={o.value} className="text-center">
              {o.long}
            </div>
          ))}
        </div>

        <div
          ref={groupRef}
          role="radiogroup"
          aria-labelledby={`${name}-legend`}
          aria-describedby={scaleDescId}
          className="grid grid-cols-5 gap-2 sm:gap-3"
          onKeyDown={handleKeyDown}
        >
          {OPTIONS.map((opt) => {
            const id = `${name}-${opt.value}`;
            const selected = value === opt.value;
            return (
              <label
                key={opt.value}
                htmlFor={id}
                className={`relative flex flex-col items-center rounded-lg py-3 cursor-pointer select-none border transition ${
                  selected ? selectedClasses : baseClasses
                }`}
                title={`${opt.long} (value ${opt.value})`}
              >
                <input
                  id={id}
                  type="radio"
                  name={name}
                  className="sr-only"
                  value={opt.value}
                  checked={selected}
                  onChange={() => onChange(opt.value)}
                  required={required}
                  aria-checked={selected}
                  aria-label={`${statement}: ${opt.long}`}
                />
                <span className="text-sm font-medium text-[color:var(--navy)]">
                  {opt.short}
                </span>
                <span className="text-[11px] text-[color:var(--blue)]/85 hidden sm:block">
                  {opt.long}
                </span>
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1 right-1 text-[color:var(--navy)]"
                  >
                    ✓
                  </span>
                )}
              </label>
            );
          })}
        </div>

        <div className="mt-2">
          <button
            type="button"
            onClick={() =>
              onSpeak?.(
                `Question ${index}. ${statement}. Scale: 1 strongly disagree, 5 strongly agree.`
              )
            }
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border bg-white hover:bg-[color:var(--skyLight)]/50"
            style={{ color: THEME.navy, borderColor: `${THEME.blue}33` }}
            aria-label={`Read aloud question ${index}`}
            title="Read aloud"
          >
            🔊 Read aloud
          </button>
        </div>
      </fieldset>
    </section>
  );
}

/* ===================== MAIN APP ===================== */
type Answers = Record<string, number | null>;
type QMetaItem = { number: number; text: string; section: SectionId };
type QMeta = Record<string, QMetaItem>;

export default function App(): JSX.Element {
  const cssVars: React.CSSProperties & Record<string, string> = {
    ["--blueBright"]: THEME.blueBright,
    ["--blue"]: THEME.blue,
    ["--gold"]: THEME.gold,
    ["--navy"]: THEME.navy,
    ["--sky"]: THEME.sky,
    ["--skyLight"]: THEME.skyLight,
    ["--textOnLight"]: THEME.textOnLight,
  };

  const qMeta: QMeta = useMemo(() => {
    const map: QMeta = {};
    let i = 1;
    for (const sec of SECTIONS) {
      for (const q of sec.questions) {
        const key = `q${i}`;
        map[key] = { number: i, text: q, section: sec.id };
        i++;
      }
    }
    return map;
  }, []);
  const totalQuestions = Object.keys(qMeta).length;

  const [answers, setAnswers] = useState<Answers>(() => {
    const init: Answers = {};
    for (const key of Object.keys(qMeta)) init[key] = null;
    return init;
  });
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [currentInView, setCurrentInView] = useState<number>(1);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-qindex]")
    );
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = Number(
            (visible.target as HTMLElement).getAttribute("data-qindex")
          );
          if (idx) setCurrentInView(idx);
        }
      },
      { root: null, rootMargin: "0px 0px -40% 0px", threshold: [0.25, 0.5, 0.75] }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const allAnswered = useMemo(
    () =>
      Object.values(answers).every(
        (v) => typeof v === "number" && v >= 1 && v <= 5
      ),
    [answers]
  );
  const answeredCount = Object.values(answers).filter(
    (v): v is number => typeof v === "number"
  ).length;

  const onSelect = (key: string, val: number) =>
    setAnswers((prev) => ({ ...prev, [key]: val }));

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!allAnswered) {
      setError("Please answer all questions.");
      return;
    }
    setError(null);

    // Backend expects exactly 28 responses shaped as {question_id: "Q1".."Q28", response_value: 1-5},
    // ordered by question number (matches qMeta, built in section order: community, social, preferences, motivation).
    const responses = Object.keys(qMeta)
      .sort((a, b) => qMeta[a].number - qMeta[b].number)
      .map((key) => ({
        question_id: `Q${qMeta[key].number}`,
        response_value: answers[key],
      }));

    localStorage.setItem(
      "likert-uvic-a11y",
      JSON.stringify({ name, email, answers, at: Date.now() })
    );

    setSubmitting(true);
    try {
      const res = await fetch(import.meta.env.VITE_N8N_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), responses }),
      });
      if (!res.ok) {
        throw new Error(`Submission failed (status ${res.status}).`);
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} Please try again in a moment.`
          : "Something went wrong submitting your responses. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const tts = useTTS({ rate: 1.0, pitch: 1.0, volume: 1.0 });
  const scaleDescId = "scale-desc";

  const [zoom, setZoom] = useState<number>(1);
  const ZMIN = 1;
  const ZMAX = 2;
  const stepZoom = (d: number) =>
    setZoom((z) => Math.min(ZMAX, Math.max(ZMIN, +(z + d).toFixed(2))));
  const resetZoom = () => setZoom(1);

  let cursor = 1;

  return (
    <div
      className="min-h-screen"
      style={{ ...cssVars, background: "var(--blueBright)", color: "white" }}
    >
      <a
        href="#form-start"
        className="sr-only focus:not-sr-only absolute left-2 top-2 bg-white text-[color:var(--blue)] px-3 py-2 rounded"
      >
        Skip to survey
      </a>

      <header className="w-full bg-white/10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <h1 id="survey-title" className="text-lg sm:text-xl font-semibold">
            The University of Victoria - Job Readiness Form
          </h1>
        </div>
      </header>

      <div className="sticky top-0 z-40 border-b border-white/20 bg-[color:var(--blueBright)]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center gap-3 text-sm">
          <div className="font-semibold">
            Viewing: <span className="underline">Question {currentInView}</span> of {totalQuestions}
          </div>
          <div className="opacity-90">•</div>
          <div aria-live="polite">
            Answered: {answeredCount}/{totalQuestions}
          </div>
        </div>
      </div>

      <main role="main" className="max-w-6xl mx-auto p-4 sm:p-6">
        <div
          className="rounded-2xl mb-6 p-4 border shadow-sm bg-white text-[color:var(--textOnLight)]"
          style={{ borderColor: "#ffffff22" }}
        >
          <p id={scaleDescId} className="text-sm">
            Scale: <strong>1</strong> = Strongly Disagree … <strong>5</strong> = Strongly Agree
          </p>
          <p className="text-xs mt-1" style={{ color: THEME.blue }}>
            Tip: Each choice shows a number and a label; selection adds a ✓ and thicker border for clarity.
          </p>
        </div>

        <div className="sr-only" aria-live="assertive">
          {error || ""}
        </div>
        <div className="sr-only" aria-live="polite">
          {submitted ? "Thanks! Your responses were submitted." : ""}
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl mb-4 p-4 border bg-white text-[color:var(--textOnLight)]"
            style={{ borderColor: "#dc2626" }}
          >
            {error}
          </div>
        )}

        {submitted ? (
          <div
            className="rounded-2xl shadow-sm p-6 border bg-white text-[color:var(--textOnLight)]"
            style={{ borderColor: "#ffffff22" }}
          >
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--blue)" }}>
              Thanks, {name}!
            </h2>
            <p>
              Your responses were submitted. Your results and recommendations will be emailed
              to <strong>{email}</strong> shortly.
            </p>
          </div>
        ) : (
        <div
          className="relative"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
            width: `${100 / zoom}%`,
          }}
        >
          <form
            id="form-start"
            role="form"
            aria-labelledby="survey-title"
            aria-describedby={scaleDescId}
            onSubmit={onSubmit}
            noValidate
            className="rounded-2xl shadow-sm p-6 space-y-8 border bg-white text-[color:var(--textOnLight)]"
            style={{ borderColor: "#ffffff22" }}
          >
            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="text-xl font-bold mb-4" style={{ color: "var(--blue)" }}>
                Your Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="taker-name" className="block text-sm font-medium mb-1" style={{ color: THEME.navy }}>
                    Full name *
                  </label>
                  <input
                    id="taker-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-lg border px-3 py-2 bg-white"
                    style={{ borderColor: `${THEME.blue}33` }}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="taker-email" className="block text-sm font-medium mb-1" style={{ color: THEME.navy }}>
                    Email *
                  </label>
                  <input
                    id="taker-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-lg border px-3 py-2 bg-white"
                    style={{ borderColor: `${THEME.blue}33` }}
                    autoComplete="email"
                  />
                </div>
              </div>
            </section>

            {SECTIONS.map((sec, sIdx) => (
              <section
                key={sec.id}
                className={sIdx > 0 ? "pt-6 mt-2 border-t" : ""}
                style={{ borderColor: "#e5e7eb" }}
                aria-labelledby={`${sec.id}-heading`}
              >
                <h2
                  id={`${sec.id}-heading`}
                  className="text-xl font-bold mb-1"
                  style={{ color: "var(--blue)" }}
                >
                  {sec.title}
                </h2>
                <p className="text-sm mb-4" style={{ color: "var(--navy)" }}>
                  {sec.desc}
                </p>

                {sec.questions.map((qText) => {
                  const key = `q${cursor}`;
                  const thisIndex = cursor;
                  cursor += 1;
                  return (
                    <LikertRow
                      key={key}
                      index={thisIndex}
                      name={key}
                      statement={qText}
                      value={answers[key]}
                      onChange={(v) => onSelect(key, v)}
                      required
                      scaleDescId={scaleDescId}
                      onSpeak={(txt) => tts.speak(txt)}
                    />
                  );
                })}
              </section>
            ))}

            <div className="mt-4">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-xl font-semibold shadow-md transition hover:opacity-95 active:opacity-90 focus:outline-none focus-visible:ring-4 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ backgroundColor: "var(--gold)", color: "#1a1a1a", boxShadow: "0 4px 14px rgba(0,0,0,.15)" }}
              >
                {submitting ? "Submitting…" : "Submit"}
              </button>
            </div>
          </form>
        </div>
        )}

        <div
          className="fixed bottom-4 right-4 z-50 bg-white/95 text-[color:var(--textOnLight)] border rounded-xl shadow-lg"
          role="group"
          aria-label="Magnifier controls"
        >
          <div className="flex items-stretch">
            <button
              type="button"
              onClick={() => stepZoom(-0.1)}
              className="px-3 py-2 hover:bg-[color:var(--skyLight)]/60 focus:outline-none focus-visible:ring-2 rounded-l-xl"
              aria-label="Zoom out"
              disabled={zoom <= ZMIN}
              title="Zoom out"
            >
              −
            </button>
            <div className="px-3 py-2 border-l border-r select-none" aria-live="polite" title="Current zoom">
              {Math.round(zoom * 100)}%
            </div>
            <button
              type="button"
              onClick={() => stepZoom(+0.1)}
              className="px-3 py-2 hover:bg-[color:var(--skyLight)]/60 focus:outline-none focus-visible:ring-2"
              aria-label="Zoom in"
              disabled={zoom >= ZMAX}
              title="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              onClick={resetZoom}
              className="px-3 py-2 hover:bg-[color:var(--skyLight)]/60 focus:outline-none focus-visible:ring-2 rounded-r-xl"
              aria-label="Reset zoom"
              title="Reset zoom"
            >
              Reset
            </button>
          </div>
        </div>

        <footer className="text-xs mt-6 text-white/90">
          Sticky progress follows your scroll. Magnifier controls are at the bottom-right. Use ←/→ to adjust a question’s choice. Use “🔊 Read aloud” for TTS.
        </footer>
      </main>
    </div>
  );
}
