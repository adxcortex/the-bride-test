import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import letterImage from "@/assets/love-letter.jpg";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EVALUATION_MESSAGES, GROOM_NAME, QUESTIONS, SURPRISE_VIDEO_URL } from "@/content/quiz";
import { cn } from "@/lib/utils";

type Screen = "intro" | "quiz" | "evaluating" | "final";

const LETTERS = ["A", "B", "C", "D"];
const TOTAL = QUESTIONS.length;

const labelClass = "text-[0.7rem] font-medium uppercase tracking-[0.32em] text-muted-foreground";
const focusRing =
  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden";

// Fixed values so the server and the browser draw the same petals.
const PETALS = [
  { left: 4, size: 16, delay: 0, duration: 15, drift: 6 },
  { left: 12, size: 11, delay: -6, duration: 19, drift: -4 },
  { left: 21, size: 14, delay: -11, duration: 16, drift: 8 },
  { left: 30, size: 9, delay: -3, duration: 21, drift: 3 },
  { left: 39, size: 13, delay: -14, duration: 17, drift: -6 },
  { left: 48, size: 10, delay: -8, duration: 22, drift: 5 },
  { left: 57, size: 15, delay: -1, duration: 18, drift: -3 },
  { left: 66, size: 10, delay: -12, duration: 20, drift: 7 },
  { left: 74, size: 13, delay: -5, duration: 16, drift: -7 },
  { left: 83, size: 9, delay: -16, duration: 23, drift: 4 },
  { left: 90, size: 15, delay: -9, duration: 17, drift: -5 },
  { left: 96, size: 11, delay: -2, duration: 20, drift: -8 },
];

const STARS = [
  { left: 8, top: 18, delay: 0 },
  { left: 18, top: 72, delay: 1.2 },
  { left: 31, top: 9, delay: 2.1 },
  { left: 68, top: 12, delay: 0.6 },
  { left: 86, top: 26, delay: 1.8 },
  { left: 93, top: 64, delay: 0.3 },
  { left: 76, top: 88, delay: 2.6 },
  { left: 42, top: 92, delay: 1.5 },
];

function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {STARS.map((star) => (
        <svg
          key={`${star.left}-${star.top}`}
          viewBox="0 0 24 24"
          className="absolute size-3 animate-twinkle fill-gold motion-reduce:animate-none"
          style={{ left: `${star.left}%`, top: `${star.top}%`, animationDelay: `${star.delay}s` }}
        >
          <path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.800-12 12-.9-7.200-4.800-11.100-12-12 7.200-.9 11.100-4.800 12-12Z" />
        </svg>
      ))}
      {PETALS.map((petal) => (
        <svg
          key={petal.left}
          viewBox="0 0 24 24"
          className="absolute top-0 animate-fall fill-primary/70 motion-reduce:hidden"
          style={
            {
              left: `${petal.left}%`,
              width: petal.size,
              height: petal.size,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
              "--drift": `${petal.drift}vw`,
            } as CSSProperties
          }
        >
          <path d="M12 2c7 4 9 11 0 20C3 13 5 6 12 2Z" />
        </svg>
      ))}
    </div>
  );
}

function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center justify-center gap-3", className)}>
      <span className="h-px w-12 bg-gold/50" />
      <span className="size-1 rotate-45 bg-gold/70" />
      <span className="size-2 rotate-45 border border-gold" />
      <span className="size-1 rotate-45 bg-gold/70" />
      <span className="h-px w-12 bg-gold/50" />
    </div>
  );
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={cn(
        "relative w-full animate-rise overflow-hidden rounded-[2rem] border border-border bg-card shadow-card backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </section>
  );
}

function SidePicture({
  src,
  alt,
  priority,
  position,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  position: "top" | "center";
}) {
  return (
    <div className="relative h-56 sm:h-64 lg:h-auto">
      <img
        src={src}
        alt={alt}
        width={1104}
        height={1472}
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className={cn(
          "fade-edge absolute inset-0 size-full animate-unveil object-cover",
          position === "top" ? "object-top" : "object-center",
        )}
      />
    </div>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function PrimaryButton({
  children,
  onClick,
  className,
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex min-h-13 items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-button transition duration-300 hover:-translate-y-0.5 hover:bg-primary/90",
        focusRing,
        className,
      )}
    >
      {children}
    </button>
  );
}

const FILE = [
  { label: "Candidate", value: "Lachu" },
  { label: "Examiner", value: GROOM_NAME },
  { label: "Questions", value: String(TOTAL) },
];

function Intro({ onBegin }: { onBegin: () => void }) {
  return (
    <Card className="max-w-2xl [&_.size-28]:size-16 [&_.text-5xl]:text-3xl [&_.mt-5]:mt-2">
      <div className="mx-auto max-w-xl px-6 py-9 text-center sm:px-8 sm:py-12">
        <div className="mb-8 text-center">
          <div className="text-center">
            <div className="mx-auto flex size-28 items-center justify-center rounded-full border border-primary/30 bg-background/70 text-5xl shadow-sm">♡</div>
            <p className="mt-5 font-serif text-2xl italic text-primary">Lachu &amp; her groom</p>
            <p className="mt-1 text-[0.65rem] font-medium tracking-[0.24em] text-muted-foreground uppercase">A little test of love</p>
          </div>
          <span className="absolute left-12 top-12 text-2xl text-primary/60">✦</span>
          <span className="absolute bottom-16 right-12 text-xl text-accent-foreground/50">✧</span>
        </div>
        <div className="min-w-0">
          <p className={labelClass}>A very important assessment</p>
          <h1 className="mt-5 font-serif text-3xl leading-[1.05] text-foreground sm:text-4xl lg:text-5xl">
            Lachu vs.
            <span className="block text-primary italic">The Bride Test</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-foreground/85">
            10 questions stand between you and your happily ever after. Unfortunately.
          </p>

          <dl className="mt-7 grid grid-cols-3 divide-x divide-border rounded-2xl border border-border">
            {FILE.map((item) => (
              <div key={item.label} className="min-w-0 px-3 py-3 text-center">
                <dt className="text-[0.62rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 truncate font-serif text-lg text-foreground italic">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col items-center gap-x-4 gap-y-2 sm:flex-row sm:justify-center">
            <PrimaryButton onClick={onBegin}>Begin the test →</PrimaryButton>
            <p className="font-hand text-xl text-gold">No pressure. (A little pressure.)</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Quiz({
  index,
  direction,
  selected,
  locked,
  onSelect,
  onBack,
}: {
  index: number;
  direction: "forward" | "back";
  selected: number | undefined;
  locked: boolean;
  onSelect: (option: number) => void;
  onBack: () => void;
}) {
  const question = QUESTIONS[index];
  if (!question) return null;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Card className="max-w-5xl p-7 sm:p-10 lg:p-12">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className={cn(
            "inline-flex min-h-10 items-center rounded-full border border-border px-4 text-[0.7rem] font-medium tracking-[0.22em] text-foreground uppercase transition-colors hover:border-primary/60 hover:bg-primary/10",
            focusRing,
          )}
        >
          ← Back
        </button>
        <p className={labelClass}>
          Question {index + 1} / {TOTAL}
        </p>
      </div>

      <div
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={TOTAL}
        aria-valuenow={index + 1}
        className="mt-5 flex items-center gap-2"
      >
        <div className="h-px flex-1 overflow-hidden bg-border">
          <div
            className="h-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${((index + 1) / TOTAL) * 100}%` }}
          />
        </div>
        <div className="flex gap-1">
          {QUESTIONS.map((q, i) => (
            <Heart
              key={q.title}
              className={cn(
                "size-3 transition-colors duration-500",
                i <= index ? "fill-primary" : "fill-border",
              )}
            />
          ))}
        </div>
      </div>

      <div
        key={index}
        className={cn(
          "mt-8 grid gap-8 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-12",
          direction === "forward" ? "animate-slide-forward" : "animate-slide-back",
        )}
      >
        <div className="min-w-0">
          <p
            aria-hidden="true"
            className="font-serif text-6xl leading-none text-primary/45 italic sm:text-7xl"
          >
            {number}
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
            {question.title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-foreground/85 sm:text-xl">{question.text}</p>
          <p className="mt-5 border-l border-gold/50 pl-4 font-hand text-2xl leading-snug text-gold">
            {question.note}
            <span className="mt-1 block text-[0.62rem] font-medium tracking-[0.2em] text-muted-foreground uppercase [font-family:var(--font-sans)]">
              — {GROOM_NAME}
            </span>
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {question.options.map((option, i) => {
            const isSelected = selected === i;
            return (
              <li key={option}>
                <button
                  type="button"
                  disabled={locked}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(i)}
                  className={cn(
                    "group flex min-h-16 w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition duration-300 sm:px-5",
                    focusRing,
                    isSelected
                      ? "border-primary bg-primary/15"
                      : "border-answer-border bg-answer hover:translate-x-1.5 hover:border-primary/50",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors duration-300",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-primary group-hover:border-primary/60",
                    )}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="min-w-0 text-base leading-snug text-foreground sm:text-lg">
                    {option}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
}

function Evaluation({ onDone }: { onDone: () => void }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const preload = new Image();
    preload.src = letterImage;
    const timer = setInterval(() => {
      setPercent((p) => Math.min(100, p + 1));
    }, 52);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (percent < 100) return;
    const timer = setTimeout(onDone, 700);
    return () => clearTimeout(timer);
  }, [percent, onDone]);

  const messageIndex = Math.min(
    EVALUATION_MESSAGES.length - 1,
    Math.floor((percent / 100) * EVALUATION_MESSAGES.length),
  );

  return (
    <Card className="max-w-md p-8 text-center sm:p-10">
      <p className={labelClass}>Examiner: {GROOM_NAME}</p>
      <h2 className="mt-4 font-serif text-3xl text-foreground italic">
        Evaluation in progress...
      </h2>

      {/* Two wedding rings draw themselves as the count rises, inside a turning dotted circle. */}
      <div className="relative mx-auto mt-8 size-36">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 animate-spin-slow">
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray="0.5 6"
            className="stroke-gold"
          />
        </svg>
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 -rotate-90">
          <circle cx="50" cy="40" r="20" fill="none" strokeWidth="2" className="stroke-border" />
          <circle cx="50" cy="60" r="20" fill="none" strokeWidth="2" className="stroke-border" />
          <circle
            cx="50"
            cy="40"
            r="20"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - percent}
            className="stroke-gold"
          />
          <circle
            cx="50"
            cy="60"
            r="20"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - percent}
            className="stroke-primary"
          />
        </svg>
      </div>

      <p className="mt-5 font-serif text-5xl text-foreground lining-nums tabular-nums" aria-hidden="true">
        {percent}%
      </p>

      <div
        role="progressbar"
        aria-label="Evaluation progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-6 h-1 w-full overflow-hidden rounded-full bg-border"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>

      <p
        key={messageIndex}
        aria-live="polite"
        className="mt-5 min-h-8 animate-rise font-hand text-2xl text-gold"
      >
        {EVALUATION_MESSAGES[messageIndex]}
      </p>
    </Card>
  );
}

function youtubeEmbed(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  return match?.[1] ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0` : null;
}

function cloudinaryEmbed(url: string): string | null {
  return url.includes("player.cloudinary.com/embed/") ? url : null;
}

function VideoModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const embed = youtubeEmbed(SURPRISE_VIDEO_URL);
  const cloudinary = cloudinaryEmbed(SURPRISE_VIDEO_URL);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-4xl gap-4 rounded-3xl border-gold/30 bg-popover p-4 text-popover-foreground sm:max-w-4xl sm:rounded-3xl sm:p-6">
        <DialogTitle className="pr-8 font-serif text-2xl leading-tight font-normal text-primary italic sm:text-3xl">
          A message from your soon-to-be husband
        </DialogTitle>
        <DialogDescription className="sr-only">Your surprise video</DialogDescription>
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-border bg-video">
          {embed || cloudinary ? (
            <iframe
              src={embed || cloudinary || ""}
              title="Your surprise video"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          ) : SURPRISE_VIDEO_URL ? (
            <video src={SURPRISE_VIDEO_URL} controls autoPlay muted playsInline className="size-full object-contain">
              <track kind="captions" />
            </video>
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 px-6 text-center">
              <Ornament />
              <p className="font-serif text-2xl text-foreground italic sm:text-3xl">
                The surprise is on its way
              </p>
              <p className="max-w-xs text-sm text-muted-foreground">
                The video hasn't been added yet. It will play right here.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Final({ onRestart }: { onRestart: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="max-w-5xl">
      <div className="grid lg:grid-cols-[2fr_3fr]">
        <SidePicture
          src={letterImage}
          alt="An ivory envelope sealed with a blush wax heart and tied with gold ribbon"
          position="center"
        />
        <div className="min-w-0 px-7 pt-2 pb-9 text-center sm:px-10 lg:py-12 lg:pr-14 lg:pl-4 lg:text-left">
          <p className="inline-flex -rotate-3 items-center gap-2 rounded-md border-2 border-gold px-3 py-1 text-xs font-semibold tracking-[0.24em] text-gold uppercase">
            Result: passed
            <Heart className="size-3.5 fill-gold" />
          </p>
          <h2 className="mt-6 font-serif text-5xl leading-tight text-foreground italic sm:text-6xl">
            One last thing...
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted-foreground lg:mx-0">
            You’ve passed all the tests. But there’s someone who has something to tell you.
          </p>
          <p className="mt-7 font-serif text-3xl leading-tight text-primary sm:text-4xl">
            A message from your soon-to-be husband ❤️
          </p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              "mt-8 inline-flex min-h-14 w-full animate-glow items-center justify-center rounded-full bg-primary px-6 py-4 text-xs font-semibold tracking-[0.2em] text-primary-foreground uppercase transition duration-300 hover:-translate-y-0.5 hover:bg-primary/90 motion-reduce:animate-none sm:w-auto sm:px-9 sm:text-sm",
              focusRing,
            )}
          >
            [ Click to watch your surprise ]
          </button>
          <div>
            <button
              type="button"
              onClick={onRestart}
              className={cn(
                "mt-4 inline-flex min-h-11 items-center px-3 text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground lg:px-0",
                focusRing,
              )}
            >
              Take it again
            </button>
          </div>
        </div>
      </div>
      <VideoModal open={open} onOpenChange={setOpen} />
    </Card>
  );
}

export function BrideTest() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [locked, setLocked] = useState(false);

  const restart = () => {
    setAnswers({});
    setIndex(0);
    setDirection("forward");
    setScreen("intro");
  };

  const select = (option: number) => {
    if (locked) return;
    setAnswers((prev) => ({ ...prev, [index]: option }));
    setLocked(true);
    setTimeout(() => {
      setLocked(false);
      setDirection("forward");
      if (index + 1 >= TOTAL) setScreen("evaluating");
      else setIndex(index + 1);
    }, 320);
  };

  const back = () => {
    if (locked) return;
    if (index === 0) {
      setScreen("intro");
      return;
    }
    setDirection("back");
    setIndex(index - 1);
  };

  return (
    <main className="relative flex min-h-dvh items-center justify-center px-4 py-8 sm:px-8 sm:py-10">
      <Atmosphere />

      <div key={screen} className="relative flex w-full justify-center">
        {screen === "intro" && (
          <Intro
            onBegin={() => {
              setDirection("forward");
              setScreen("quiz");
            }}
          />
        )}
        {screen === "quiz" && (
          <Quiz
            index={index}
            direction={direction}
            selected={answers[index]}
            locked={locked}
            onSelect={select}
            onBack={back}
          />
        )}
        {screen === "evaluating" && <Evaluation onDone={() => setScreen("final")} />}
        {screen === "final" && <Final onRestart={restart} />}
      </div>
    </main>
  );
}
