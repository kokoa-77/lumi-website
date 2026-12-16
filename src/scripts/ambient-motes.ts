interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  square: boolean;
}

export function initAmbientMotes(): void {
  const canvas = document.getElementById("lumi-hero-motes") as HTMLCanvasElement | null;
  if (!canvas) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || document.documentElement.dataset.fx === "lite") return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const count = window.innerWidth < 768 ? 18 : 30;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let inView = true;
  let tabVisible = !document.hidden;
  let currentHue = 245;
  let targetHue = 245;
  let isDark = document.documentElement.dataset.theme === "dark";

  const motes: Mote[] = [];

  const syncThemeAndHue = () => {
    const rawHue = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--accent-h"),
    );
    if (Number.isFinite(rawHue)) targetHue = rawHue;
    isDark = document.documentElement.dataset.theme === "dark";
  };

  const spawnMote = (randomY: boolean): Mote => ({
    x: Math.random() * Math.max(width, 320),
    y: randomY ? Math.random() * Math.max(height, 320) : Math.max(height, 320) + 12,
    vx: (Math.random() - 0.5) * 0.16,
    vy: -(0.18 + Math.random() * 0.28),
    size: 1.4 + Math.random() * 2.2,
    alpha: 0.24 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    square: Math.random() < 0.28,
  });

  const resize = () => {
    const rect = canvas.parentElement?.getBoundingClientRect();
    width = Math.max(320, Math.round(rect?.width || window.innerWidth));
    height = Math.max(360, Math.round(rect?.height || 640));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (motes.length === 0) {
      for (let i = 0; i < count; i++) motes.push(spawnMote(true));
    }
  };

  let lastTs = performance.now();

  const frame = (now: number) => {
    rafId = 0;
    if (!inView || !tabVisible || document.documentElement.dataset.fx === "lite") return;

    const dt = Math.min(48, now - lastTs) / 16.67;
    lastTs = now;
    currentHue += (targetHue - currentHue) * 0.08;

    ctx.clearRect(0, 0, width, height);

    const lightness = isDark ? 78 : 54;
    const chroma = isDark ? 0.14 : 0.13;

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.phase += 0.018 * dt;
      m.x += (m.vx + Math.sin(m.phase) * 0.14) * dt;
      m.y += m.vy * dt;

      if (m.y < -16 || m.x < -20 || m.x > width + 20) {
        motes[i] = spawnMote(false);
        continue;
      }

      const edgeFade = Math.min(1, m.y / 90) * Math.min(1, (height - m.y) / 90);
      const pulse = 0.72 + 0.28 * Math.sin(m.phase * 1.4);
      const a = m.alpha * edgeFade * pulse;
      if (a <= 0.02) continue;

      ctx.fillStyle = `oklch(${lightness}% ${chroma} ${currentHue.toFixed(1)} / ${a.toFixed(3)})`;
      if (m.square) {
        const s = m.size * 1.35;
        ctx.fillRect(m.x - s / 2, m.y - s / 2, s, s);
      } else {
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (!rafId && inView && tabVisible && document.documentElement.dataset.fx !== "lite") {
      lastTs = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  };

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  resize();
  syncThemeAndHue();

  if ("ResizeObserver" in window && canvas.parentElement) {
    new ResizeObserver(resize).observe(canvas.parentElement);
  } else {
    window.addEventListener("resize", resize, { passive: true });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) start();
        else stop();
      },
      { threshold: 0.01 },
    ).observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    tabVisible = !document.hidden;
    if (tabVisible) start();
    else stop();
  });

  new MutationObserver(() => {
    syncThemeAndHue();
    if (document.documentElement.dataset.fx === "lite") {
      stop();
      ctx.clearRect(0, 0, width, height);
    }
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-fx", "style"],
  });

  start();
}
