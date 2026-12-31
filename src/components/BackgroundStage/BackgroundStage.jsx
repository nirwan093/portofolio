import { useEffect, useRef } from 'react';
import './BackgroundStage.css';

const LINK_DISTANCE = 150;
const POINTER_DISTANCE = 200;
const MAX_PACKETS = 12;

export default function BackgroundStage({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
    if (redrawRef.current) {
      redrawRef.current();
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    let pointer = null;
    let lastTime = 0;
    let rafId = null;

    const initNodes = (w, h) => {
      const count = Math.min(90, Math.round((w * h) / 14000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 22,
        vy: (Math.random() - 0.5) * 22,
      }));
      packets = [];
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = window.innerWidth !== width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (widthChanged || nodes.length === 0) {
        initNodes(width, height);
      }
      if (reducedMotionQuery.matches) {
        drawFrame(0);
      }
    };

    const drawLine = (a, b, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const drawDot = (point, radius) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawFrame = (dt) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current !== 'light';
      const blue = isDark ? '#6aaede' : '#4f93c8';
      const sun = isDark ? '#ffc53d' : '#e58a00';
      const links = [];

      ctx.strokeStyle = blue;
      ctx.fillStyle = blue;
      ctx.lineWidth = 1;

      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > width) {
          n.vx = n.x < 0 ? Math.abs(n.vx) : -Math.abs(n.vx);
        }
        if (n.y < 0 || n.y > height) {
          n.vy = n.y < 0 ? Math.abs(n.vy) : -Math.abs(n.vy);
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DISTANCE) {
            links.push([a, b]);
            drawLine(a, b, (1 - dist / LINK_DISTANCE) * 0.5);
          }
        }
        if (pointer && !reducedMotionQuery.matches) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dist < POINTER_DISTANCE) {
            drawLine(a, pointer, (1 - dist / POINTER_DISTANCE) * 0.8);
          }
        }
        ctx.globalAlpha = 0.6;
        drawDot(a, 2.2);
      }

      if (dt > 0 && packets.length < MAX_PACKETS && links.length > 0 && Math.random() < 0.08) {
        const [a, b] = links[(Math.random() * links.length) | 0];
        packets.push({ a, b, t: 0 });
      }

      ctx.strokeStyle = sun;
      ctx.fillStyle = sun;
      ctx.lineWidth = 2;

      packets = packets.filter((packet) => {
        packet.t += dt * 0.8;
        return (
          packet.t < 1 &&
          Math.hypot(packet.a.x - packet.b.x, packet.a.y - packet.b.y) < LINK_DISTANCE * 1.2
        );
      });

      for (const packet of packets) {
        const at = (u) => ({
          x: packet.a.x + (packet.b.x - packet.a.x) * u,
          y: packet.a.y + (packet.b.y - packet.a.y) * u,
        });
        const head = at(packet.t);
        const alpha = Math.sin(packet.t * Math.PI);
        drawLine(at(Math.max(0, packet.t - 0.3)), head, alpha * 0.7);
        ctx.globalAlpha = alpha;
        ctx.shadowColor = sun;
        ctx.shadowBlur = 10;
        drawDot(head, 3);
        ctx.shadowBlur = 0;
      }

      ctx.globalAlpha = 1;
    };

    const loop = (timestamp) => {
      if (reducedMotionQuery.matches) {
        rafId = null;
        drawFrame(0);
        return;
      }
      const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, 0.05) : 0;
      lastTime = timestamp;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(loop);
    };

    const startOrRenderStatic = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
      if (reducedMotionQuery.matches) {
        packets = [];
        drawFrame(0);
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    redrawRef.current = () => {
      if (reducedMotionQuery.matches) {
        drawFrame(0);
      }
    };

    const handlePointerMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
    };

    const handlePointerLeave = () => {
      pointer = null;
    };

    resize();
    startOrRenderStatic();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', startOrRenderStatic);

    return () => {
      redrawRef.current = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', startOrRenderStatic);
    };
  }, []);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="aurora-orb orb-1" />
      <div className="aurora-orb orb-2" />
      <div className="aurora-orb orb-3" />
      <div className="dot-grid" />
      <canvas ref={canvasRef} id="network-canvas" />
    </div>
  );
}
