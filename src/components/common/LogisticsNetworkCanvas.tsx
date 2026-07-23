import React, { useEffect, useRef } from "react";

interface LogisticsNetworkCanvasProps {
  className?: string;
  particleCount?: number;
}

export const LogisticsNetworkCanvas: React.FC<LogisticsNetworkCanvasProps> = ({
  className = "",
  particleCount = 45,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // Nodes representing Indian logistics hubs
    const nodes: { x: number; y: number; vx: number; vy: number; radius: number; pulse: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    // Glowing freight routes pulsing along paths
    const routePaths = [
      { start: { x: 0.15, y: 0.25 }, end: { x: 0.75, y: 0.65 }, progress: 0.2, speed: 0.003 },
      { start: { x: 0.8, y: 0.2 }, end: { x: 0.3, y: 0.7 }, progress: 0.6, speed: 0.002 },
      { start: { x: 0.2, y: 0.75 }, end: { x: 0.85, y: 0.35 }, progress: 0.8, speed: 0.0025 },
    ];

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Subtle background glow radial gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        50,
        width * 0.5,
        height * 0.5,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, "rgba(11, 31, 58, 0.4)");
      bgGrad.addColorStop(1, "rgba(5, 14, 28, 0.95)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw thin glowing route lines between nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.22;
            ctx.strokeStyle = `rgba(255, 122, 0, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw animated freight pulses along main routes
      routePaths.forEach((path) => {
        path.progress += path.speed;
        if (path.progress > 1) path.progress = 0;

        const sx = path.start.x * width;
        const sy = path.start.y * height;
        const ex = path.end.x * width;
        const ey = path.end.y * height;

        // Draw background line
        ctx.strokeStyle = "rgba(255, 122, 0, 0.12)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Draw pulse particle
        const px = sx + (ex - sx) * path.progress;
        const py = sy + (ey - sy) * path.progress;

        const pulseGlow = ctx.createRadialGradient(px, py, 0, px, py, 12);
        pulseGlow.addColorStop(0, "rgba(255, 122, 0, 0.9)");
        pulseGlow.addColorStop(0.5, "rgba(255, 122, 0, 0.3)");
        pulseGlow.addColorStop(1, "rgba(255, 122, 0, 0)");

        ctx.fillStyle = pulseGlow;
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FF7A00";
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Update and draw node particles
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        node.pulse += 0.03;
        const currentRadius = node.radius + Math.sin(node.pulse) * 0.5;

        ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(1, currentRadius), 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleCount]);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
};
