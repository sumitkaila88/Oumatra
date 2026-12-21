"use client";
import { useEffect, useRef, useState } from "react";
import { money, plans, whatsapp } from "./prices";
import "./journey.css";

const scenes = [
  [
    "Build your business.",
    "Subscribe to technology.",
    "Custom-designed websites, applications and digital solutions. Built for your business and managed through a subscription.",
  ],
  [
    "Your idea.",
    "Made uniquely yours.",
    "From the first conversation to the design, we build a digital presence shaped around your brand — not a template.",
  ],
  [
    "Start with a website.",
    "Grow an ecosystem.",
    "Add e-commerce, mobile apps, business software and AI as your needs grow. Every new capability is scoped separately.",
  ],
  [
    "One partner.",
    "Built for the long run.",
    "Technology is not a one-time task. Start with an agreed plan, receive ongoing care and discuss the next step when you need it.",
  ],
];
const palettes = [
  [
    [79, 120, 111],
    [42, 82, 81],
    [16, 53, 60],
  ],
  [
    [162, 193, 173],
    [61, 119, 110],
    [24, 67, 71],
  ],
  [
    [109, 158, 147],
    [44, 83, 98],
    [11, 47, 64],
  ],
  [
    [219, 165, 120],
    [105, 130, 108],
    [17, 61, 67],
  ],
];
const bars = [12, 19, 32, 48, 30, 60, 83, 52, 33, 74, 96, 62, 48, 86, 72, 36, 61, 46, 26, 34, 18, 12, 8];
const basic = plans[0];
function Artwork() {
  return (
    <div className="art" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="orbit" />
      ))}
      <div className="arch" />
      <div className="resonance">
        {[1, 2, 3].map((i) => (
          <i key={i} className={"resonance-node n" + i} />
        ))}
        <div className="waveform">
          {["echo", "main"].map((row) => (
            <div className={"wave-row wave-" + row} key={row}>
              {bars.map((height, i) => (
                <i
                  key={i}
                  style={{
                    height: height + "%",
                    transform:
                      "translate3d(0," +
                      ((i - 11) * 0.7).toFixed(1) +
                      "px," +
                      (Math.sin(i * 0.55) * 17).toFixed(1) +
                      "px)",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="desktop device">
        <div className="browserbar">
          <i />
          <i />
          <i />
        </div>
        <div className="screen">
          <div className="mini-brand" />
          <div className="screen-copy">
            Made to
            <br />
            <em>matter.</em>
          </div>
          <div className="screen-art" />
          <div className="lines" />
        </div>
      </div>
      <div className="mobile device">
        <div className="notch" />
        <div className="mobile-art" />
        <div className="mobile-copy">
          Your world.
          <br />
          Connected.
        </div>
        <div className="lines" />
      </div>
      <div className="panel">
        <p>Business intelligence</p>
        <div className="graph">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="lines" />
      </div>
    </div>
  );
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
// Only change the copy at scene boundaries. The browser composites the layers between them.
function paint(stage: HTMLElement, p: number) {
  const position = p * 3;
  const index = Math.min(2, Math.floor(position));
  const t = position - index;
  palettes[index].forEach((color, i) => {
    const rgb = color.map((value, j) => Math.round(value + (palettes[index + 1][i][j] - value) * t));
    stage.style.setProperty(["--bg-a", "--bg-b", "--bg-c"][i], "rgb(" + rgb.join(",") + ")");
  });
  stage.style.setProperty("--progress", String(p));
  stage.style.setProperty("--site", String(clamp((p - 0.08) / 0.29)));
  stage.style.setProperty("--apps", String(clamp((p - 0.39) / 0.27)));
  stage.style.setProperty("--end", String(clamp((p - 0.76) / 0.24)));
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const stage = ref.current!;
    const story = stage.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px)");
    let frame = 0,
      previous = -1;
    function update() {
      frame = 0;
      const range = story.offsetHeight - stage.offsetHeight;
      const p = reduced.matches || range <= 0 ? 0 : clamp(stage.offsetTop / range);
      if (p === previous) return;
      previous = p;
      paint(stage, p);
      setPhase(p < 0.2 ? 0 : p < 0.51 ? 1 : p < 0.8 ? 2 : 3);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(stage);
    observer.observe(story);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  const [title, emphasis, copy] = scenes[phase];
  return (
    <>
      <section className="story" id="creation" aria-label="SRIJN creation journey">
        <div className="stage" ref={ref} data-phase={phase}>
          <div className="background" />
          <div className="texture" />
          <div className="glow" />
          <div className="ground" />
          <div className="ground-grid" />
          <div className="scene-content">
            <div className="eyebrow">
              SRIJN <span lang="sa">सृजन</span>
            </div>
            <h1 key={title}>
              <span className="sr-only">SRIJN by OUMATRA — Website development subscriptions in India. </span>
              {title}
              <br />
              <em>{emphasis}</em>
            </h1>
            <p key={copy}>{copy}</p>
            <div className="hero-price">
              Basic websites <s>{money(basic.price)}</s>
              <strong>{money(basic.launch)}</strong> /month <span className="hero-offer">Launch offer</span>
            </div>
            <div className="billing">{money(basic.launch * 12)} prepaid for year one · GST extra</div>
            <div className="button-row">
              <a href="#pricing" className="btn peach">
                Explore plans ↓
              </a>
              <a
                className="btn outline-light"
                href={whatsapp(
                  "Hi OUMATRA, I'd like to know more about SRIJN and the website subscription plans.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Let&apos;s talk ↗
              </a>
            </div>
          </div>
          <Artwork />
          <div className="scroll-tip" aria-hidden="true">
            Discover a new way to build
          </div>
          <div className="story-progress" aria-hidden="true">
            {scenes.map(([name], i) => (
              <span key={name} className={phase === i ? "current" : ""} />
            ))}
          </div>
        </div>
      </section>
      <section className="static-story section" aria-labelledby="journey-heading">
        <h2 id="journey-heading" className="sr-only">How your technology can grow</h2>
        <div className="frame">
          <div>
            <h3>Make it uniquely yours.</h3>
            <p>Custom websites and managed hosting.</p>
          </div>
          <div>
            <h3>Grow beyond a website.</h3>
            <p>Add separately scoped applications, integrations and AI solutions.</p>
          </div>
          <div>
            <h3>Start small.</h3>
            <p>Choose a starting point and build as your needs evolve.</p>
          </div>
        </div>
      </section>
    </>
  );
}
