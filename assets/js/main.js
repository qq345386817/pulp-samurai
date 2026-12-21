(function () {
  // Platform showcase tab switcher
  document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".tab-btn[data-platform]");
    const frames = document.querySelectorAll(".showcase-frame[data-platform]");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-platform");
        tabs.forEach((t) => t.classList.toggle("active", t === btn));
        frames.forEach((f) => f.classList.toggle("active", f.getAttribute("data-platform") === target));
      });
    });

    initBladeDemo();
  });

  // Interactive in-browser blade slicing canvas (inspired by fluidfriction.app's live demo)
  function initBladeDemo() {
    const canvas = document.getElementById("bladeCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const scoreEl = document.getElementById("demoScore");
    const comboEl = document.getElementById("demoCombo");

    const fruits = [];
    const halves = [];
    const particles = [];
    const trail = [];
    let score = 0;
    let combo = 0;
    let comboTimer = 0;
    let spawnTimer = 0.4;
    let dragging = false;
    let lastPt = null;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 640;
    let h = 480;

    const TYPES = [
      { name: "watermelon", r: 30, rind: "#1f7a44", flesh: "#ff4f5e", seed: "#1b2421", pts: 100 },
      { name: "lime", r: 22, rind: "#22a853", flesh: "#b8f26a", seed: "#2d521a", pts: 80 },
      { name: "peach", r: 26, rind: "#e67c22", flesh: "#ffd08c", seed: "#6b3811", pts: 120 }
    ];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(220, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function spawnFruit() {
      const spec = TYPES[Math.floor(Math.random() * TYPES.length)];
      const x = w * (0.20 + Math.random() * 0.60);
      const vx = (w * 0.5 - x) * (0.42 + Math.random() * 0.35);
      fruits.push({
        ...spec,
        x,
        y: h + spec.r + 6,
        vx,
        vy: -(h * (0.98 + Math.random() * 0.24)),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 3.5,
        sliced: false
      });
    }

    function addPoint(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const pt = { x: clientX - rect.left, y: clientY - rect.top, life: 0.22 };
      trail.push(pt);
      if (trail.length > 22) trail.shift();
      if (lastPt) {
        const dx = pt.x - lastPt.x;
        const dy = pt.y - lastPt.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= 6) {
          const angle = Math.atan2(dy, dx);
          fruits.forEach((f) => {
            if (f.sliced) return;
            const d = pointToSegmentDist(f.x, f.y, lastPt.x, lastPt.y, pt.x, pt.y);
            if (d <= f.r + 10) {
              sliceFruit(f, angle);
            }
          });
        }
      }
      lastPt = pt;
    }

    function sliceFruit(f, angle) {
      f.sliced = true;
      comboTimer = 1.8;
      combo += 1;
      const gained = f.pts + Math.min(combo - 1, 5) * 20;
      score += gained;
      if (scoreEl) scoreEl.textContent = String(score);
      if (comboEl) comboEl.textContent = `×${combo}`;

      const nx = -Math.sin(angle);
      const ny = Math.cos(angle);
      for (const side of [-1, 1]) {
        halves.push({
          ...f,
          angle,
          side,
          vx: f.vx + nx * side * 95,
          vy: f.vy - 65,
          vrot: f.vrot + side * 4.2,
          life: 1.4
        });
      }
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 80 + Math.random() * 210;
        particles.push({
          x: f.x,
          y: f.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 40,
          r: 2.5 + Math.random() * 4.5,
          color: i % 3 === 0 ? "#3be0b1" : f.flesh,
          life: 0.55 + Math.random() * 0.35
        });
      }
    }

    function pointToSegmentDist(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const l2 = dx * dx + dy * dy;
      if (l2 === 0) return Math.hypot(px - x1, py - y1);
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastPt = null;
      addPoint(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (dragging || e.pointerType === "mouse") {
        addPoint(e.clientX, e.clientY);
      }
    });
    window.addEventListener("pointerup", () => {
      dragging = false;
      lastPt = null;
    });
    canvas.addEventListener("pointerleave", () => {
      lastPt = null;
    });

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (comboTimer > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0 && combo > 0) {
          combo = 0;
          if (comboEl) comboEl.textContent = "×0";
        }
      }

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnFruit();
        if (Math.random() < 0.35) spawnFruit();
        spawnTimer = 1.25;
      }

      const gravity = h * 1.15;
      ctx.clearRect(0, 0, w, h);

      // Draw subtle golden strike ring in center
      ctx.save();
      ctx.strokeStyle = "rgba(12, 138, 108, 0.22)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.48, Math.min(w, h) * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Fruits
      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i];
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vy += gravity * dt;
        f.rot += f.vrot * dt;
        if (f.sliced || f.y > h + 90) {
          fruits.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.beginPath();
        ctx.arc(0, 0, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.rind;
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.28)";
        ctx.lineWidth = 2;
        ctx.stroke();
        // stripes
        ctx.beginPath();
        ctx.arc(0, 0, f.r * 0.72, -0.8, 0.8);
        ctx.strokeStyle = "rgba(0,0,0,0.22)";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-f.r * 0.25, -f.r * 0.25, f.r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.fill();
        ctx.restore();
      }

      // Sliced halves
      for (let i = halves.length - 1; i >= 0; i--) {
        const hf = halves[i];
        hf.x += hf.vx * dt;
        hf.y += hf.vy * dt;
        hf.vy += gravity * dt;
        hf.rot += hf.vrot * dt;
        hf.life -= dt;
        if (hf.life <= 0 || hf.y > h + 110) {
          halves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, hf.life));
        ctx.translate(hf.x, hf.y);
        ctx.rotate(hf.angle + (hf.rot * 0.25));
        ctx.beginPath();
        ctx.arc(0, 0, hf.r, hf.side > 0 ? 0 : Math.PI, hf.side > 0 ? Math.PI : Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = hf.rind;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, 0, hf.r * 0.82, hf.side > 0 ? 0 : Math.PI, hf.side > 0 ? Math.PI : Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = hf.flesh;
        ctx.fill();
        ctx.restore();
      }

      // Juice particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += gravity * 0.55 * dt;
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      // Crisp short blade trail
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= dt;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      if (trail.length >= 2) {
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1];
          const b = trail[i];
          const t = i / trail.length;
          ctx.save();
          ctx.strokeStyle = `rgba(59, 224, 177, ${Math.min(1, b.life * 4.5) * 0.9})`;
          ctx.lineWidth = 2 + t * 8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }
})();
