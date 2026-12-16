"use client";

import { useEffect, useRef } from "react";

/**
 * A field of flat square cards flying through 3D space toward the viewer,
 * fading in out of the white "fog" in the distance. Mostly black, white and
 * greys, with exactly one red, one green and one blue card mixed in.
 *
 * - On load the cards burst outward fast, then settle to a slow cruise.
 * - Scrolling speeds them up briefly.
 * - The vanishing point drifts slightly with the cursor.
 */

const GREYS = ["#000000", "#1a1a1a", "#2b2b2b", "#3a3a3a", "#4b4b4b", "#808080", "#989898", "#b2b2b2", "#bfbfbf", "#d9d9d9", "#e4e4e4"];
const SPLASHES = ["#c04038", "#50b070", "#284070"];

const COUNT = 64;
const FAR = -1800; // where cards spawn
const NEAR = 700; // where they get recycled (just past the camera)

type Card = {
  el: HTMLDivElement;
  x: number;
  y: number;
  z: number;
  size: number;
  speed: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function CardField() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards: Card[] = [];

    const place = (c: Card, z: number) => {
      const spread = Math.max(window.innerWidth, window.innerHeight) * 0.9;
      c.x = rand(-spread, spread);
      c.y = rand(-spread * 0.6, spread * 0.6);
      c.z = z;
    };

    for (let i = 0; i < COUNT; i++) {
      const el = document.createElement("div");
      el.className = "card3d";
      const splash = i < SPLASHES.length;
      el.style.background = splash ? SPLASHES[i] : GREYS[i % GREYS.length];
      const size = splash ? rand(28, 44) : rand(20, 96);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.marginLeft = `${-size / 2}px`;
      el.style.marginTop = `${-size / 2}px`;
      stage.appendChild(el);
      const c: Card = {
        el,
        x: 0,
        y: 0,
        z: 0,
        size,
        speed: rand(90, 170),
        rx: rand(0, 360),
        ry: rand(0, 360),
        rz: rand(0, 360),
        vrx: rand(-40, 40),
        vry: rand(-50, 50),
        vrz: rand(-30, 30),
      };
      // spread the starting depths so the field is full from the first frame
      place(c, rand(FAR, NEAR - 300));
      cards.push(c);
    }

    const draw = (c: Card) => {
      // fade in out of the fog, and out again just before passing the camera
      const fromFar = (c.z - FAR) / 500;
      const toNear = (NEAR - c.z) / 250;
      const o = Math.max(0, Math.min(1, fromFar, toNear));
      c.el.style.opacity = o.toFixed(3);
      c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, ${c.z.toFixed(1)}px) rotateX(${c.rx.toFixed(1)}deg) rotateY(${c.ry.toFixed(1)}deg) rotateZ(${c.rz.toFixed(1)}deg)`;
    };

    if (reduce) {
      cards.forEach(draw);
      return () => cards.forEach((c) => c.el.remove());
    }

    // intro burst: start fast and ease down to cruising speed
    let boost = 9;
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const d = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      boost = Math.min(boost + d * 0.04, 6);
    };

    let mx = 50;
    let my = 40;
    let tx = 50;
    let ty = 40;
    const onMove = (e: PointerEvent) => {
      tx = 50 + (e.clientX / window.innerWidth - 0.5) * 16;
      ty = 40 + (e.clientY / window.innerHeight - 0.5) * 16;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      boost += (0 - boost) * Math.min(1, dt * 1.6);
      const mult = 1 + boost;

      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      root.style.perspectiveOrigin = `${mx.toFixed(2)}% ${my.toFixed(2)}%`;

      for (const c of cards) {
        c.z += c.speed * mult * dt;
        c.rx += c.vrx * mult * dt;
        c.ry += c.vry * mult * dt;
        c.rz += c.vrz * mult * dt;
        if (c.z > NEAR) place(c, FAR);
        draw(c);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      cards.forEach((c) => c.el.remove());
    };
  }, []);

  return (
    <div ref={rootRef} className="card-field" aria-hidden="true">
      <div ref={stageRef} className="card-field__stage" />
    </div>
  );
}
