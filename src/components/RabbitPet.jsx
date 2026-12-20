import { useEffect, useRef, useState } from "react";

// Palette:
// . = transparent
// K = #111113 (crisp dark outline — visible on both dark & white blueprint backgrounds)
// W = #fafafa (soft white fur)
// G = #e4e4e7 (subtle fur shading)
// P = #f4a4b8 (cute pink inner ear / nose)
// E = #111113 (eye)
// B = #f9c6d3 (blush)
const PALETTE = {
  K: "#111113",
  W: "#ffffff",
  G: "#e4e4e7",
  P: "#f497b6",
  E: "#111113",
  B: "#fbcfe8",
};

// 18x16 crisp pixel-art rabbit frames (facing RIGHT by default; flipped horizontally when moving left)
const SPRITES = {
  // Mid-hop stretch: ears swept slightly back, front paws reaching, hind legs kicked back
  run0: [
    "....KK..KK........",
    "...KPK.KPK........",
    "...KWK.KWK........",
    "....KWWWK.........",
    "....KWWWWKK.......",
    "...KWWWWWEWK......",
    "..KWWWWWWWKPK.....",
    ".KWWWWWWWWWWK.....",
    "KKWWGWWWWWWGK.....",
    "KWKWWWWWWWWWK.....",
    "KK.KWWWWWWK.KK....",
    "...KWWKWWWK..KK...",
    "..KWWK..KWWK......",
    ".KKK.....KKK......",
    "..................",
    "..................",
  ],
  // Gathered hop crouch: compact body, ears bounced upright
  run1: [
    "......KK..KK......",
    ".....KWK.KWK......",
    ".....KPK.KPK......",
    ".....KWK.KWK......",
    ".....KWWWWWKK.....",
    "....KWWWWWWWEK....",
    "...KWWWWWWWWKPK...",
    "..KWWWWWWWGWWK....",
    ".KKWWGGGGGGGGK....",
    ".KWKWWWWWWWWK.....",
    ".KK.KWWWWWWK......",
    "....KWWKKWWK......",
    "....KKK..KKK......",
    "..................",
    "..................",
    "..................",
  ],
  // Mid-air tuck bounce
  run2: [
    ".....KK..KK.......",
    "....KPK.KPK.......",
    "....KWK.KWK.......",
    ".....KWWWK........",
    "....KWWWWWWK......",
    "...KWWWWWWEWK.....",
    "..KWWWWWWWWKPK....",
    ".KWWWWWWWWWWK.....",
    "KKWWWWWWWWGGK.....",
    "KWKWWWWWWWWK......",
    "KK.KKWWWWWWK......",
    "....KWWKKWWWK.....",
    "...KKK...KKKK.....",
    "..................",
    "..................",
    "..................",
  ],
  // Cute sitting idle pose
  idle0: [
    "....KK...KK.......",
    "...KWK..KWK.......",
    "...KPK..KPK.......",
    "...KWK..KWK.......",
    "...KWWWWWWK.......",
    "..KWWWWWWWWK......",
    "..KWWWEWWWEK......",
    "..KWBWWPKBWK......",
    "..KWWWWWWWWK......",
    "...KWWWWWWK.......",
    "..KWWWGWWWWK......",
    ".KKWWWWWWWWK......",
    ".KWKWWKKWWWK......",
    ".KKKWWKKWWWK......",
    "...KKKKKKKK.......",
    "..................",
  ],
  // Sitting idle blink + ear twitch
  idle1: [
    "...KK....KK.......",
    "..KWK...KWK.......",
    "..KPK...KPK.......",
    "..KWK...KWK.......",
    "...KWWWWWWK.......",
    "..KWWWWWWWWK......",
    "..KWWEEWWEEK......",
    "..KWBWWPKBWK......",
    "..KWWWWWWWWK......",
    "...KWWWWWWK.......",
    "..KWWWGWWWWK......",
    ".KKWWWWWWWWK......",
    ".KWKWWKKWWWK......",
    ".KKKWWKKWWWK......",
    "...KKKKKKKK.......",
    "..................",
  ],
  // Alert / surprised wake-up pose
  alert: [
    "....KK...KK.......",
    "...KWK..KWK.......",
    "...KPK..KPK.......",
    "...KWK..KWK.......",
    "...KWWWWWWK.......",
    "..KWWWWWWWWK......",
    "..KWWEWWWEWK......",
    "..KWWWWPKWWK......",
    "..KWWWWWWWWK......",
    "...KWWWWWWK.......",
    "..KWWWGWWWWK......",
    ".KKWWWWWWWWK......",
    ".KWKWWKKWWWK......",
    ".KKKWWKKWWWK......",
    "...KKKKKKKK.......",
    "..................",
  ],
  // Sleepy curled up loaf pose
  sleep: [
    "..................",
    "..................",
    "..................",
    "..................",
    "..................",
    "...KKKK..KKKK.....",
    "..KWPPK.KWPPK.....",
    "..KWWWWWWWWWKK....",
    ".KWWWWWWWWWWWWK...",
    "KKWWWGWEEWWEEKWK..",
    "KWKWWWWWWWWWWPKK..",
    "KKKWWWWWWGGGGWK...",
    "..KKKKKKKKKKKKK...",
    "..................",
    "..................",
    "..................",
  ],
};

function PixelSprite({ frame, flipX }) {
  const rows = SPRITES[frame] || SPRITES.idle0;
  return (
    <svg
      width="36"
      height="32"
      viewBox="0 0 18 16"
      shapeRendering="crispEdges"
      className="pixelated drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
      style={{
        transform: flipX ? "scaleX(-1)" : "scaleX(1)",
      }}
      aria-hidden="true"
    >
      {rows.map((row, y) =>
        row.split("").map((cell, x) => {
          const fill = PALETTE[cell];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
}

const RabbitPet = ({ enabled = true }) => {
  const [renderState, setRenderState] = useState({
    x: 160,
    y: 180,
    frame: "run0",
    flipX: false,
    mode: "roam", // "roam" | "chase" | "idle" | "sleep" | "alert"
    hopOffset: 0,
    dusts: [],
  });

  const posRef = useRef({ x: 140, y: 180 });
  const targetRef = useRef({ x: 420, y: 260 });
  const modeRef = useRef("roam"); // By default, runs autonomously!
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const lastMouseMoveRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const alertTimerRef = useRef(0);
  const dustIdRef = useRef(0);
  const dustsRef = useRef([]);
  const lastDustTimeRef = useRef(0);
  const flipRef = useRef(false);
  const idleStartRef = useRef(0);
  const roamWaitRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const pickRandomWaypoint = () => {
      const padX = 72;
      const padTop = 90;
      const padBottom = 110;
      const vw = Math.max(window.innerWidth, 320);
      const vh = Math.max(window.innerHeight, 320);
      // Prefer lively horizontal runs across the viewport
      const nextX = padX + Math.random() * Math.max(vw - padX * 2, 100);
      const nextY = padTop + Math.random() * Math.max(vh - padTop - padBottom, 120);
      return { x: nextX, y: nextY };
    };

    // Start nicely on the left side running right toward center-bottom on page load
    const vw = window.innerWidth || 1024;
    const vh = window.innerHeight || 768;
    posRef.current = { x: Math.min(110, vw * 0.15), y: Math.min(vh - 150, 280) };
    targetRef.current = { x: Math.min(vw * 0.72, vw - 120), y: Math.min(vh - 150, 340) };
    modeRef.current = "roam";

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
      const now = performance.now();
      lastMouseMoveRef.current = now;

      // Wake up with a tiny alert pop if sleeping
      if (modeRef.current === "sleep") {
        modeRef.current = "alert";
        alertTimerRef.current = now + 260;
      } else if (modeRef.current !== "alert") {
        modeRef.current = "chase";
      }
    };

    const handleMouseLeave = () => {
      // Gently return to autonomous roaming when cursor leaves the page
      mouseRef.current.active = false;
      if (modeRef.current !== "roam") {
        targetRef.current = pickRandomWaypoint();
        modeRef.current = "roam";
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let rafId;
    let lastTick = performance.now();
    const runFrames = ["run0", "run1", "run2"];

    const tick = (now) => {
      const dt = Math.min((now - lastTick) / 1000, 0.05);
      lastTick = now;

      const timeSinceMouse = now - lastMouseMoveRef.current;

      // If user hasn't moved the mouse in 7 seconds, resume cheerful roaming automatically!
      if (mouseRef.current.active && timeSinceMouse > 7000 && modeRef.current !== "roam") {
        mouseRef.current.active = false;
        targetRef.current = pickRandomWaypoint();
        modeRef.current = "roam";
      }

      // Transition from alert -> chase
      if (modeRef.current === "alert" && now >= alertTimerRef.current) {
        modeRef.current = "chase";
      }

      let activeTarget = targetRef.current;
      let speed = 128; // Default running speed (px/sec)

      if (modeRef.current === "chase") {
        // Aim slightly beside/below cursor so it never covers the pointer tip
        activeTarget = {
          x: mouseRef.current.x + (flipRef.current ? 26 : -26),
          y: mouseRef.current.y + 10,
        };
        speed = 185;
      } else if (modeRef.current === "idle" || modeRef.current === "sleep") {
        activeTarget = {
          x: mouseRef.current.x + (flipRef.current ? 26 : -26),
          y: mouseRef.current.y + 10,
        };
      }

      const dx = activeTarget.x - posRef.current.x;
      const dy = activeTarget.y - posRef.current.y;
      const dist = Math.hypot(dx, dy);

      let frame = "idle0";
      let hopOffset = 0;

      if (modeRef.current === "alert") {
        frame = "alert";
        hopOffset = -5;
      } else if (modeRef.current === "roam") {
        if (dist > 14) {
          const step = Math.min(dist, speed * dt);
          posRef.current.x += (dx / dist) * step;
          posRef.current.y += (dy / dist) * step;
          if (Math.abs(dx) > 1.5) flipRef.current = dx < 0;

          const frameIdx = Math.floor(now / 115) % runFrames.length;
          frame = runFrames[frameIdx];
          hopOffset = frameIdx === 2 ? -6 : frameIdx === 0 ? -3 : 0;

          // Spawn cute dust puff pixels behind paws while running
          if (now - lastDustTimeRef.current > 180) {
            lastDustTimeRef.current = now;
            dustsRef.current = [
              ...dustsRef.current.slice(-5),
              {
                id: ++dustIdRef.current,
                x: posRef.current.x + (flipRef.current ? 14 : -14),
                y: posRef.current.y + 10,
                born: now,
              },
            ];
          }
        } else {
          // Arrived at waypoint: short pause looking cute, then bound to next waypoint!
          if (roamWaitRef.current === 0) {
            roamWaitRef.current = now + 550 + Math.random() * 850;
          }
          frame = Math.floor(now / 550) % 4 === 0 ? "idle1" : "idle0";
          if (now >= roamWaitRef.current) {
            roamWaitRef.current = 0;
            targetRef.current = pickRandomWaypoint();
          }
        }
      } else if (modeRef.current === "chase") {
        if (dist > 22) {
          const chaseSpeed = dist > 260 ? 255 : speed;
          const step = Math.min(dist, chaseSpeed * dt);
          posRef.current.x += (dx / dist) * step;
          posRef.current.y += (dy / dist) * step;
          if (Math.abs(dx) > 1.5) flipRef.current = dx < 0;

          const frameIdx = Math.floor(now / 95) % runFrames.length;
          frame = runFrames[frameIdx];
          hopOffset = frameIdx === 2 ? -7 : frameIdx === 0 ? -3 : 0;

          if (now - lastDustTimeRef.current > 140) {
            lastDustTimeRef.current = now;
            dustsRef.current = [
              ...dustsRef.current.slice(-6),
              {
                id: ++dustIdRef.current,
                x: posRef.current.x + (flipRef.current ? 14 : -14),
                y: posRef.current.y + 10,
                born: now,
              },
            ];
          }
        } else {
          modeRef.current = "idle";
          idleStartRef.current = now;
        }
      } else if (modeRef.current === "idle") {
        // Re-chase if cursor moved away
        if (dist > 44) {
          modeRef.current = "chase";
        } else if (now - idleStartRef.current > 3200) {
          modeRef.current = "sleep";
          frame = "sleep";
        } else {
          frame = Math.floor(now / 700) % 3 === 0 ? "idle1" : "idle0";
        }
      } else if (modeRef.current === "sleep") {
        if (dist > 44) {
          modeRef.current = "alert";
          alertTimerRef.current = now + 240;
        }
        frame = "sleep";
      }

      // Cull expired dust puffs
      if (dustsRef.current.length > 0) {
        dustsRef.current = dustsRef.current.filter((d) => now - d.born < 420);
      }

      // Throttle React state updates slightly (~30-45fps visual smoothness, zero lag)
      if (now - lastFrameTimeRef.current >= 28) {
        lastFrameTimeRef.current = now;
        setRenderState({
          x: Math.round(posRef.current.x),
          y: Math.round(posRef.current.y),
          frame,
          flipX: flipRef.current,
          mode: modeRef.current,
          hopOffset,
          dusts: dustsRef.current.map((d) => ({
            ...d,
            alpha: Math.max(0, 1 - (now - d.born) / 420),
          })),
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      aria-hidden="true"
    >
      {/* Cute pixel dust puffs trailing behind hops */}
      {renderState.dusts.map((dust) => (
        <span
          key={dust.id}
          className="fixed rounded-[1px] bg-zinc-400/70 dark:bg-zinc-200/60"
          style={{
            left: `${dust.x}px`,
            top: `${dust.y}px`,
            width: `${4 + (1 - dust.alpha) * 4}px`,
            height: `${4 + (1 - dust.alpha) * 4}px`,
            opacity: dust.alpha * 0.7,
            transform: `translate(-50%, -50%) translateY(${-(1 - dust.alpha) * 8}px)`,
          }}
        />
      ))}

      {/* The Pixel Rabbit */}
      <div
        className="fixed will-change-transform"
        style={{
          left: `${renderState.x}px`,
          top: `${renderState.y}px`,
          transform: `translate(-50%, -50%) translateY(${renderState.hopOffset}px)`,
        }}
      >
        {/* Tiny alert ! pop on wakeup */}
        {renderState.mode === "alert" && (
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 font-mono text-xs font-bold text-zinc-900 dark:text-white bg-white dark:bg-zinc-900 border border-zinc-900/20 dark:border-white/25 rounded px-1 leading-tight shadow-sm">
            !
          </span>
        )}

        {/* Sleepy floating zZ */}
        {renderState.mode === "sleep" && (
          <>
            <span className="absolute -top-3 right-0 font-mono text-[10px] font-bold text-zinc-500 dark:text-zinc-300 animate-zzz">
              z
            </span>
            <span
              className="absolute -top-5 -right-2 font-mono text-[12px] font-bold text-zinc-400 dark:text-zinc-200 animate-zzz"
              style={{ animationDelay: "0.7s" }}
            >
              Z
            </span>
          </>
        )}

        <PixelSprite frame={renderState.frame} flipX={renderState.flipX} />
      </div>
    </div>
  );
};

export default RabbitPet;
