"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import styles from "./HashtagField.module.scss";

const rand = (a, b) => Math.random() * (b - a) + a;
const randDeg = (a, b) => rand(a, b) * (Math.PI / 180);

const HASHTAGS = [
  { text: "#UX_Driven_Frontend", variant: "outlineGreen" },
  { text: "#Clean_Interaction", variant: "solidWhite" },
  { text: "#Build_With_Intent", variant: "solidGray" },
  { text: "#Crafted_Interfaces", variant: "outlineGreen" },
  { text: "#User_Flow_Focused", variant: "solidWhite" },
  { text: "#Interface_Logic", variant: "outlineGreen" },
  { text: "#Design_Thinking", variant: "solidGray" },
];

function useDeviceTier() {
  const [tier, setTier] = useState("mobile"); // mobile | tablet | desktop

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 768px)");

    const on = () => {
      if (mqDesktop.matches) setTier("desktop");
      else if (mqTablet.matches) setTier("tablet");
      else setTier("mobile");
    };

    on();
    mqDesktop.addEventListener?.("change", on);
    mqTablet.addEventListener?.("change", on);

    return () => {
      mqDesktop.removeEventListener?.("change", on);
      mqTablet.removeEventListener?.("change", on);
    };
  }, []);

  return tier;
}

export default function HashtagField() {
  const trackRef = useRef(null);
  const contentRef = useRef(null);

  const rootRef = useRef(null);
  const tagAreaRef = useRef(null);
  const sceneRef = useRef(null);

  const overlayRef = useRef(null);
  const overlayChipRefs = useRef([]);

  const chipRefs = useRef([]);
  const rowRefs = useRef([]);

  const tier = useDeviceTier();
  const inView = useInView(rootRef, { amount: 0.35, once: true });

  const rowD1 = useMemo(() => HASHTAGS.slice(0, 3), []);
  const rowD2 = useMemo(() => HASHTAGS.slice(3), []);

  const rowM1 = useMemo(() => HASHTAGS.slice(0, 2), []);
  const rowM2 = useMemo(() => HASHTAGS.slice(2, 5), []);
  const rowM3 = useMemo(() => HASHTAGS.slice(5, 7), []);

  const renderRow = (tags, startIndex, rowIndex) => (
    <div
      className={styles.tagRow}
      ref={(el) => {
        rowRefs.current[rowIndex] = el;
      }}
    >
      {tags.map((tag, i) => (
        <span
          key={tag.text}
          ref={(el) => {
            chipRefs.current[startIndex + i] = el;
          }}
          className={`${styles.tagChip} ${styles[tag.variant]}`}
        >
          {tag.text}
        </span>
      ))}
    </div>
  );

  useLayoutEffect(() => {
    const area = tagAreaRef.current;
    if (!area) return;

    const getMinScale = () => {
      if (tier === "mobile") return 0.62;
      if (tier === "tablet") return 0.72;
      return 0.78;
    };

    const update = () => {
      const rows = rowRefs.current.filter(Boolean);
      if (!rows.length) return;

      const containerW = area.clientWidth;
      if (!containerW) return;

      const minScale = getMinScale();

      rows.forEach((row) => {
        const needed = row.scrollWidth;
        const available = containerW - 8;

        let scale = 1;
        if (needed > available && available > 0) {
          scale = available / needed;
        }

        scale = Math.max(minScale, Math.min(1, scale));
        row.style.setProperty("--row-scale", String(scale));
      });
    };

    update();
    requestAnimationFrame(update);

    const ro = new ResizeObserver(() => update());
    ro.observe(area);
    rowRefs.current.forEach((r) => r && ro.observe(r));

    window.addEventListener("load", update);
    window.addEventListener("resize", update);

    return () => {
      ro.disconnect();
      window.removeEventListener("load", update);
      window.removeEventListener("resize", update);
    };
  }, [tier]);

  useEffect(() => {
    const track = trackRef.current;
    const content = contentRef.current;
    if (!track || !content) return;

    const build = () => {
      Array.from(track.children).forEach((c, i) => i && track.removeChild(c));

      const cw = content.offsetWidth;
      const vw = track.parentElement?.offsetWidth ?? 0;

      if (!cw || !vw) {
        track.style.setProperty("--content-width", `0px`);
        return;
      }

      track.style.setProperty("--content-width", `${cw}px`);
      const n = Math.ceil(vw / cw) + 2;

      for (let i = 1; i < n; i++) {
        const clone = content.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      }
    };

    build();
    window.addEventListener("resize", build);
    return () => window.removeEventListener("resize", build);
  }, []);

  useLayoutEffect(() => {
    if (!inView) return;
    if (!rootRef.current || !sceneRef.current || !trackRef.current || !overlayRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReducedMotion) return;

    let cancelled = false;
    let cleanup = () => {};

    const physicsConfig = {
      desktop: {
        gravitySteps: [0.35, 0.75, 1.1],
        gravityTimes: [0, 200, 520],
        stagger: 110,
        vxMin: 0.45,
        vxMax: 0.85,
        angleMin: -15,
        angleMax: 15,
        angularMin: -0.12,
        angularMax: 0.12,
        frictionAir: 0.02,
        density: 0.0022,
        chamferMax: 24,
      },
      tablet: {
        gravitySteps: [0.3, 0.65, 0.95],
        gravityTimes: [0, 180, 420],
        stagger: 95,
        vxMin: 0.38,
        vxMax: 0.7,
        angleMin: -12,
        angleMax: 12,
        angularMin: -0.1,
        angularMax: 0.1,
        frictionAir: 0.025,
        density: 0.002,
        chamferMax: 20,
      },
      mobile: {
        gravitySteps: [0.24, 0.52, 0.8],
        gravityTimes: [0, 140, 320],
        stagger: 80,
        vxMin: 0.28,
        vxMax: 0.56,
        angleMin: -10,
        angleMax: 10,
        angularMin: -0.08,
        angularMax: 0.08,
        frictionAir: 0.03,
        density: 0.0019,
        chamferMax: 18,
      },
    }[tier];

    const run = async () => {
      await new Promise((r) => requestAnimationFrame(r));
      if (cancelled) return;

      const MatterMod = await import("matter-js");
      const Matter = MatterMod.default ?? MatterMod;
      const { Engine, Runner, Bodies, Body, Composite } = Matter;

      const rootRect = rootRef.current.getBoundingClientRect();
      const lineRect = trackRef.current.getBoundingClientRect();

      const W = Math.max(1, Math.floor(rootRect.width));
      const H = Math.max(1, Math.floor(rootRect.height));
      const groundY = lineRect.top - rootRect.top;

      const engine = Engine.create();
      engine.gravity.x = 0;
      engine.gravity.y = 0;

      const t = 30;
      const ground = Bodies.rectangle(W / 2, groundY + t / 2, W + 400, t, { isStatic: true });
      const wallL = Bodies.rectangle(-t / 2, H / 2, t, H + 400, { isStatic: true });
      const wallR = Bodies.rectangle(W + t / 2, H / 2, t, H + 400, { isStatic: true });
      const ceiling = Bodies.rectangle(W / 2, -t / 2, W + 400, t, { isStatic: true });

      const all = chipRefs.current.filter(Boolean);
      if (all.length !== HASHTAGS.length) return;

      overlayChipRefs.current = [];
      overlayRef.current.innerHTML = "";

      all.forEach((originalEl, i) => {
        originalEl.style.visibility = "hidden";

        const clone = originalEl.cloneNode(true);
        clone.style.visibility = "visible";
        clone.style.position = "absolute";
        clone.style.left = "0px";
        clone.style.top = "0px";
        clone.style.margin = "0";
        clone.style.pointerEvents = "none";
        clone.style.willChange = "transform";
        clone.style.transformOrigin = "50% 50%";

        overlayRef.current.appendChild(clone);
        overlayChipRefs.current[i] = clone;
      });

      const bodies = all.map((el, i) => {
        const r = el.getBoundingClientRect();
        const w = Math.ceil(r.width);
        const h = Math.ceil(r.height);

        const x = r.left - rootRect.left + w / 2;
        let y = r.top - rootRect.top + h / 2;

        const minY = h / 2 + 8;
        y = Math.max(y, minY);
        const maxY = groundY - h / 2 - 20;
        y = Math.min(y, maxY);

        const body = Bodies.rectangle(x, y, w, h, {
          restitution: 0.02,
          friction: 0.72,
          frictionAir: physicsConfig.frictionAir,
          density: physicsConfig.density,
          chamfer: { radius: Math.min(h / 2, physicsConfig.chamferMax) },
          render: { visible: false },
        });

        body.plugin = { index: i, w, h };
        return body;
      });

      Composite.add(engine.world, [ground, ceiling, wallL, wallR, ...bodies]);

      const runner = Runner.create();
      Runner.run(runner, engine);

      let domRaf = 0;
      const syncAll = () => {
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const el = overlayChipRefs.current[i];
          if (!b || !el) continue;

          el.style.transform =
            `translate3d(${b.position.x}px, ${b.position.y}px, 0) ` +
            `translate(-50%, -50%) rotate(${b.angle}rad)`;
        }
        domRaf = requestAnimationFrame(syncAll);
      };
      domRaf = requestAnimationFrame(syncAll);

      const timers = [];

      const startTimer = window.setTimeout(() => {
        physicsConfig.gravitySteps.forEach((g, idx) => {
          const timerId = window.setTimeout(() => {
            engine.gravity.y = g;
          }, physicsConfig.gravityTimes[idx]);
          timers.push(timerId);
        });

        bodies.forEach((body, i) => {
          const tId = window.setTimeout(() => {
            const dir = i <= 2 ? -1 : 1;

            Body.setAngle(body, randDeg(physicsConfig.angleMin, physicsConfig.angleMax));
            Body.setAngularVelocity(body, rand(physicsConfig.angularMin, physicsConfig.angularMax));

            const vx = dir * rand(physicsConfig.vxMin, physicsConfig.vxMax);
            Body.setVelocity(body, { x: vx, y: 0 });
          }, i * physicsConfig.stagger);

          timers.push(tId);
        });
      }, 500);

      timers.push(startTimer);

      cleanup = () => {
        timers.forEach((id) => window.clearTimeout(id));
        if (domRaf) cancelAnimationFrame(domRaf);

        all.forEach((el) => {
          if (el) el.style.visibility = "";
        });

        overlayChipRefs.current = [];
        if (overlayRef.current) overlayRef.current.innerHTML = "";

        Runner.stop(runner);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    run();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [tier, inView]);

  return (
    <div ref={rootRef} className={styles.hashtagField}>
      <div ref={sceneRef} className={styles.debugCanvasRoot} aria-hidden="true" />
      <div ref={overlayRef} className={styles.domOverlay} aria-hidden="true" />

      <div ref={tagAreaRef} className={styles.tagArea}>
        {tier === "mobile" ? (
          <>
            {renderRow(rowM1, 0, 0)}
            {renderRow(rowM2, 2, 1)}
            {renderRow(rowM3, 5, 2)}
          </>
        ) : (
          <>
            {renderRow(rowD1, 0, 0)}
            {renderRow(rowD2, 3, 1)}
          </>
        )}
      </div>

      <div className={styles.lineArea}>
        <div className={styles.polyLine}>
          <div ref={trackRef} className={styles.lineTrack}>
            <div ref={contentRef} className={styles.lineContent}>
              <span className={styles.lineText}>NOTHING IS ACCIDENTAL</span>
              <span className={styles.lineText}>DECISIONS DEFINE DIRECTION</span>
              <span className={styles.lineText}>THIS IS NOT BY CHANCE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
