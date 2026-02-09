import { motion } from "framer-motion";
import React, { useMemo, useRef, useState, useEffect } from "react";

/* ---------- foreground floating hearts (keep as you have, unchanged) ---------- */
function FloatingHearts({ count = 35 }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.random() * 100;
      const size = 22 + Math.random() * 40;
      const duration = 7 + Math.random() * 9;
      const delay = Math.random();
      const drift = (Math.random() * 2 - 1) * 26;
      const opacity = 0.25 + Math.random() * 0.45;

      const colors = [
        "text-red-400",
        "text-rose-500",
        "text-fuchsia-500",
        "text-purple-500",
        "text-pink-500",
        "text-orange-400",
      ];

      const glows = [
        "drop-shadow-[0_10px_18px_rgba(244,63,94,0.35)]",
        "drop-shadow-[0_10px_18px_rgba(217,70,239,0.35)]",
        "drop-shadow-[0_10px_18px_rgba(168,85,247,0.35)]",
        "drop-shadow-[0_10px_18px_rgba(249,115,22,0.35)]",
      ];

      const color = colors[Math.floor(Math.random() * colors.length)];
      const glow = glows[Math.floor(Math.random() * glows.length)];

      return { id: i, left, size, duration, delay, drift, opacity, color, glow };
    });
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className={`absolute bottom-[-70px] ${h.color}`}
          style={{ left: `${h.left}vw`, width: h.size, height: h.size, opacity: h.opacity }}
          initial={{ y: 0, x: 0, rotate: 0, scale: 2 }}
          animate={{
            y: -window.innerHeight - 220,
            x: [0, h.drift, -h.drift, 0],
            rotate: [0, 10, -10, 0],
            scale: [0.92, 1.08, 0.96, 1.03],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 24 24" className={`w-full h-full ${h.glow}`}>
            <path
              d="M12 21s-7.5-4.35-10-8.85C.1 8.3 2.3 5 5.8 5c2 0 3.4 1 4.2 2.1C10.8 6 12.2 5 14.2 5 17.7 5 19.9 8.3 22 12.15 19.5 16.65 12 21 12 21z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- subtle sparkles (keep) ---------- */
function Sparkles() {
  const dots = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => {
      const top = Math.random() * 90;
      const left = Math.random() * 95;
      const size = 4 + Math.random() * 7;
      const delay = Math.random() * 2.8;
      const duration = 2.2 + Math.random() * 2.6;
      return { id: i, top, left, size, delay, duration };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full bg-white/70"
          style={{ top: `${d.top}%`, left: `${d.left}%`, width: d.size, height: d.size }}
          initial={{ opacity: 0.15, scale: 0.8 }}
          animate={{ opacity: [0.12, 0.75, 0.18], scale: [0.8, 1.25, 0.9] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ---------- static background hearts (no motion, for perf) ---------- */
function BackgroundHeartsPattern() {
  const hearts = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => {
      const top = Math.random() * 92;
      const left = Math.random() * 96;
      const size = 40 + Math.random() * 65;
      const rotate = -22 + Math.random() * 44;
      const opacity = 0.35 + Math.random() * 0.22;

      const colors = ["text-rose-200", "text-pink-200", "text-fuchsia-200"];
      const color = colors[Math.floor(Math.random() * colors.length)];

      return { id: i, top, left, size, rotate, opacity, color };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {hearts.map((h) => (
        <div
          key={h.id}
          className={`absolute ${h.color}`}
          style={{
            top: `${h.top}%`,
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            opacity: h.opacity,
            transform: `rotate(${h.rotate}deg)`,
          }}
        >
          <svg viewBox="0 0 24 24" className="h-full w-full">
            <path
              d="M12 21s-7.5-4.35-10-8.85C.1 8.3 2.3 5 5.8 5c2 0 3.4 1 4.2 2.1C10.8 6 12.2 5 14.2 5 17.7 5 19.9 8.3 22 12.15 19.5 16.65 12 21 12 21z"
              fill="currentColor"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ---------- NEW: floating bows (emoji) for page 2 ---------- */
function FloatingBows({ count = 22 }) {
  const bows = useMemo(() => {
    const emojis = ["🎀", "🎗️", "🎀", "🎀"]; // mostly bows
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.random() * 100;
      const size = 18 + Math.random() * 26; // font-size px
      const duration = 10 + Math.random() * 10;
      const delay = Math.random() * 2;
      const drift = (Math.random() * 2 - 1) * 30;
      const rotate = -10 + Math.random() * 20;
      const opacity = 0.18 + Math.random() * 0.22;
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      return { id: i, left, size, duration, delay, drift, rotate, opacity, emoji };
    });
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bows.map((b) => (
        <motion.div
          key={b.id}
          className="absolute bottom-[-40px] select-none"
          style={{ left: `${b.left}vw`, fontSize: b.size, opacity: b.opacity }}
          initial={{ y: 0, x: 0, rotate: b.rotate, scale: 1 }}
          animate={{
            y: -window.innerHeight - 180,
            x: [0, b.drift, -b.drift, 0],
            rotate: [b.rotate, b.rotate + 10, b.rotate - 8, b.rotate],
            scale: [1, 1.06, 0.98, 1.03],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {b.emoji}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- NEW: static bow background (emoji, no motion) ---------- */
function BackgroundBowsPattern() {
  const bows = useMemo(() => {
    const emojis = ["🎀", "🎀", "🎗️"];
    return Array.from({ length: 26 }).map((_, i) => {
      const top = Math.random() * 92;
      const left = Math.random() * 96;
      const size = 26 + Math.random() * 46;
      const rotate = -18 + Math.random() * 36;
      const opacity = 0.16 + Math.random() * 0.16;
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      return { id: i, top, left, size, rotate, opacity, emoji };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {bows.map((b) => (
        <div
          key={b.id}
          className="absolute select-none"
          style={{
            top: `${b.top}%`,
            left: `${b.left}%`,
            fontSize: b.size,
            opacity: b.opacity,
            transform: `rotate(${b.rotate}deg)`,
            filter: "blur(0.2px)",
          }}
        >
          {b.emoji}
        </div>
      ))}
    </div>
  );
}

/* ---------- page 1 (your landing) ---------- */
function Landing({ onNext }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-amber-50 text-slate-900">
      <BackgroundHeartsPattern />
      <Sparkles />
      <FloatingHearts />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl items-center px-6 py-14">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative rounded-[2.25rem] border-2 border-white/80 bg-white/75 p-7 shadow-xl backdrop-blur-md md:p-12"
          >
            <motion.div
              initial={{ rotate: -6, opacity: 0 }}
              animate={{ rotate: -6, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-pink-200/70 px-4 py-2 text-sm font-semibold text-pink-800 shadow-sm"
            >
              kleiner Läufer
            </motion.div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
              Willst du mein{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-rose-600">Valentinsdate</span>
                <span className="absolute -bottom-1 left-0 right-0 z-0 h-3 rounded-full bg-rose-200/80" />
              </span>{" "}
              sein?
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 md:text-lg">
              Meine Süßi bald ist Valentinstag. Ich habe dir eine kleine Einladung gebaut um zu fragen ob du mit mir gehen möchtest. 🩷
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.button
                type="button"
                onClick={onNext}
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center rounded-3xl bg-rose-500 px-7 py-3.5 text-base font-extrabold text-white shadow-lg shadow-rose-200/70"
              >
                Knopf
                <motion.span
                  className="ml-2 inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  ✨
                </motion.span>
              </motion.button>

              <div className="rounded-3xl bg-white/70 px-5 py-3 text-m text-slate-700">
                <strong>
                  <h2>&lt;----- Hier klicken</h2>
                </strong>
              </div>
            </div>

            <motion.div
              className="mt-10 h-[2px] w-full rounded-full bg-rose-200/70"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
            <div className="mt-4 text-s text-slate-600">Ich liebe dich Spatz</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ---------- page 2: empty page, nicer deco, bows instead of hearts ---------- */
// InvitePage replacement (buttons bigger, "Nein" runs across the whole page, starts only when you get close once,
// and it won't get stuck on edges/objects because it teleports to a far-enough spot within the viewport)

// Replace your ValentineInviteSite() + InvitePage() with these two parts.
// This adds a 3rd page shown after clicking "Ja" (with 😝 and a simple plan).

function InvitePage({ onBack, onYes }) {
  const [armed, setArmed] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const noBtnRef = useRef(null);

  useEffect(() => {
    const btn = noBtnRef.current;
    if (!btn) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const br = btn.getBoundingClientRect();

    setNoPos({
      x: Math.min(vw - br.width - 24, Math.max(24, vw * 0.55)),
      y: Math.min(vh - br.height - 24, Math.max(24, vh * 0.62)),
    });
  }, []);

  const clampToViewport = (x, y) => {
    const btn = noBtnRef.current;
    const br = btn?.getBoundingClientRect();
    const bw = br?.width ?? 160;
    const bh = br?.height ?? 64;

    const margin = 16;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    return {
      x: Math.min(vw - bw - margin, Math.max(margin, x)),
      y: Math.min(vh - bh - margin, Math.max(margin, y)),
    };
  };

  const distToButton = (clientX, clientY) => {
    const btn = noBtnRef.current;
    if (!btn) return Infinity;
    const br = btn.getBoundingClientRect();
    const cx = br.left + br.width / 2;
    const cy = br.top + br.height / 2;
    return Math.hypot(cx - clientX, cy - clientY);
  };

  const pickFarPosition = (clientX, clientY) => {
    const btn = noBtnRef.current;
    const br = btn?.getBoundingClientRect();
    const bw = br?.width ?? 160;
    const bh = br?.height ?? 64;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 16;

    const minDist = Math.min(260, Math.max(180, Math.min(vw, vh) * 0.28));

    let best = null;
    let bestScore = -1;

    for (let i = 0; i < 18; i++) {
      const x = margin + Math.random() * Math.max(1, vw - bw - margin * 2);
      const y = margin + Math.random() * Math.max(1, vh - bh - margin * 2);

      const bx = x + bw / 2;
      const by = y + bh / 2;
      const d = Math.hypot(bx - clientX, by - clientY);

      if (d > bestScore) {
        bestScore = d;
        best = { x, y };
      }
    }

    if (bestScore < minDist) {
      const dx = noPos.x + bw / 2 - clientX;
      const dy = noPos.y + bh / 2 - clientY;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (dx / len) * minDist;
      const ny = (dy / len) * minDist;
      return clampToViewport(clientX + nx - bw / 2, clientY + ny - bh / 2);
    }

    return clampToViewport(best.x, best.y);
  };

  const maybeRun = (clientX, clientY) => {
    const d = distToButton(clientX, clientY);

    if (!armed && d < 120) {
      setArmed(true);
      setNoPos(pickFarPosition(clientX, clientY));
      return;
    }

    if (armed && d < 220) {
      setNoPos(pickFarPosition(clientX, clientY));
    }
  };

  useEffect(() => {
    const onMove = (e) => maybeRun(e.clientX, e.clientY);
    const onTouch = (e) => {
      const t = e.touches?.[0];
      if (t) maybeRun(t.clientX, t.clientY);
    };
    const onResize = () => setNoPos((p) => clampToViewport(p.x, p.y));

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("resize", onResize);
    };
  }, [armed, noPos.x, noPos.y]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-rose-100 via-pink-50 to-amber-50 text-slate-900">
      <BackgroundBowsPattern />
      <Sparkles />
      <FloatingBows count={16} />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-6 top-10 text-5xl opacity-70">🎀</div>
        <div className="absolute right-8 top-14 text-5xl opacity-70">💐</div>
        <div className="absolute left-8 bottom-14 text-5xl opacity-70">🍓</div>
        <div className="absolute right-10 bottom-16 text-5xl opacity-70">🕯️</div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl items-center px-6 py-14">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative rounded-[2.25rem] border-2 border-white/80 bg-white/75 p-8 shadow-xl shadow-rose-200/50 backdrop-blur-md md:p-14"
          >
            <div className="inline-flex items-center gap-2 rounded-2xl bg-rose-100/80 px-4 py-2 text-sm font-semibold text-rose-800">
              <span className="text-lg">🎀</span>
              nur für dich
            </div>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight md:text-6xl">
              Möchtest du mit mir zum{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-rose-600">Valentinstag</span>
                <span className="absolute -bottom-1 left-0 right-0 z-0 h-3 rounded-full bg-rose-200/80" />
              </span>{" "}
              gehen?
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <motion.button
                type="button"
                onClick={onYes}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-[2rem] bg-rose-500 px-10 py-5 text-xl font-extrabold text-white shadow-xl shadow-rose-200/70"
              >
                Ja 💗
              </motion.button>


            </div>

            <button
              onClick={onBack}
              className="mt-12 rounded-[2rem] border border-rose-200 bg-white px-7 py-4 text-base font-extrabold text-rose-700 shadow-sm"
            >
              ← zurück
            </button>
          </motion.div>
        </div>
      </div>

      <motion.button
        ref={noBtnRef}
        type="button"
        aria-label="Nein"
        onMouseEnter={(e) => maybeRun(e.clientX, e.clientY)}
        onPointerDown={(e) => {
          if (e?.clientX && e?.clientY) maybeRun(e.clientX, e.clientY);
        }}
        onFocus={() => {
          const r = noBtnRef.current?.getBoundingClientRect();
          const cx = (r?.left ?? 0) + (r?.width ?? 0) / 2;
          const cy = (r?.top ?? 0) + (r?.height ?? 0) / 2;
          setNoPos(pickFarPosition(cx, cy));
        }}
        animate={{ x: noPos.x, y: noPos.y }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className="fixed z-50 rounded-[2rem] border-2 border-rose-200 bg-white px-10 py-5 text-xl font-extrabold text-rose-700 shadow-lg"
        style={{ left: 0, top: 0, touchAction: "none" }}
      >
        Nein 🙈
      </motion.button>
    </div>
  );
}

function PhotoPage({ onBack, imgSrc }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-amber-50 text-slate-900">
      <BackgroundHeartsPattern />
      <Sparkles />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-14">
        <div className="w-full max-w-3xl">
          <div className="rounded-[2.25rem] border-2 border-white/80 bg-white/75 p-6 shadow-xl backdrop-blur-md md:p-10">
            <img
              src={imgSrc}
              alt="Foto"
              className="w-full rounded-[1.75rem] object-cover shadow-lg"
            />
            <button
              onClick={onBack}
              className="mt-8 rounded-[2rem] border border-rose-200 bg-white px-7 py-4 text-base font-extrabold text-rose-700 shadow-sm"
            >
              ← zurück
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlanPage({ onBackToQuestion }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-amber-50 text-slate-900">
      <BackgroundBowsPattern />
      <Sparkles />
      <FloatingBows count={10} />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-6 top-10 text-5xl opacity-70">🎀</div>
        <div className="absolute right-8 top-14 text-5xl opacity-70">💐</div>
        <div className="absolute left-8 bottom-14 text-5xl opacity-70">🍓</div>
        <div className="absolute right-10 bottom-16 text-5xl opacity-70">🕯️</div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl items-center px-6 py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full rounded-[2.25rem] border-2 border-white/80 bg-white/80 p-8 shadow-xl shadow-rose-200/50 backdrop-blur-md md:p-14"
        >
          <div className="inline-flex items-center gap-2 rounded-2xl bg-rose-100/80 px-4 py-2 text-sm font-semibold text-rose-800">
            <span className="text-lg">😝</span>
            yay!
          </div>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight md:text-6xl">
            Dann ist es ein{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-rose-600">Date</span>
              <span className="absolute -bottom-1 left-0 right-0 z-0 h-3 rounded-full bg-rose-200/80" />
            </span>
            !
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 md:text-lg">
            Ich habe geplant:
          </p>

          <div className="mt-8 rounded-[2rem] border-2 border-white/70 bg-white/85 p-6 shadow-sm">
            <div className="text-sm font-extrabold text-rose-700">💗 Plan</div>

            <div className="mt-5 grid gap-4 md:grid-cols-4">
              {[
                { t: "13:30", d: "Arbeit fertig", e: "🫶" },
                { t: "14:30", d: "Spaziergang ", e: "🚶" },
                { t: "14:30", d: "Aktivität", e: "💗" },
                { t: "19:00", d: "Essen gehen", e: "🍝" },
                
              ].map((x) => (
                <div key={x.t} className="rounded-3xl bg-rose-50/60 p-5">
                  <div className="text-sm font-extrabold text-slate-900">{x.e} {x.t}</div>
                  <div className="mt-2 text-sm text-slate-700">{x.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
            <a
                href="#/foto"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-[2rem] bg-rose-500 px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-rose-200/70 transition hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
            >
                Ort öffnen 📍
            </a>
            </div>
          </div>

          <button
            onClick={onBackToQuestion}
            className="mt-10 rounded-[2rem] border border-rose-200 bg-white px-7 py-4 text-base font-extrabold text-rose-700 shadow-sm"
          >
            ← zurück zur Frage
          </button>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- app ---------- */
export default function ValentineInviteSite() {
  const getRoute = () => window.location.hash.replace("#", "") || "/";

  const [route, setRoute] = useState(getRoute()); // "/", "/invite", "/plan", "/foto"

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = (r) => (window.location.hash = r);

  if (route === "/") return <Landing onNext={() => go("/invite")} />;
  if (route === "/invite") return <InvitePage onBack={() => go("/")} onYes={() => go("/plan")} />;
  if (route === "/plan") return <PlanPage onBackToQuestion={() => go("/invite")} onGoPhoto={() => go("/foto")} />;

  // photo route
  return <PhotoPage onBack={() => go("/plan")} imgSrc="/res.png" />;
}