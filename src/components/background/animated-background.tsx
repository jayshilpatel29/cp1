"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  pulse: number;
  pulseSpeed: number;
}

const PETAL_COLORS = [
  "rgba(244, 143, 177, 0.5)",   // Rose
  "rgba(248, 187, 208, 0.4)",   // Blush
  "rgba(216, 180, 254, 0.4)",   // Lavender
  "rgba(255, 218, 185, 0.4)",   // Peach
  "rgba(214, 179, 122, 0.3)",   // Gold
];

/**
 * AnimatedBackground — Creates an immersive premium animated background
 * with floating sakura petals, light particles, and subtle depth effects.
 * Uses HTML Canvas for performance-optimized rendering.
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const petalsRef = useRef<Petal[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  const createPetal = useCallback((canvas: HTMLCanvasElement): Petal => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 100,
    size: 4 + Math.random() * 8,
    speedX: 0.2 + Math.random() * 0.8,
    speedY: 0.5 + Math.random() * 1.2,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 2,
    opacity: 0.3 + Math.random() * 0.5,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
  }), []);

  const createParticle = useCallback((canvas: HTMLCanvasElement): Particle => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: 1 + Math.random() * 2.5,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
    opacity: 0.1 + Math.random() * 0.4,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.01 + Math.random() * 0.02,
  }), []);

  const drawPetal = useCallback((ctx: CanvasRenderingContext2D, petal: Petal) => {
    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate((petal.rotation * Math.PI) / 180);
    ctx.globalAlpha = petal.opacity;

    // Draw petal shape (elongated ellipse)
    ctx.beginPath();
    ctx.ellipse(0, 0, petal.size * 0.5, petal.size, 0, 0, Math.PI * 2);
    ctx.fillStyle = petal.color;
    ctx.fill();

    // Inner highlight
    ctx.beginPath();
    ctx.ellipse(-petal.size * 0.1, -petal.size * 0.2, petal.size * 0.2, petal.size * 0.5, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.fill();

    ctx.restore();
  }, []);

  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    const glowOpacity = particle.opacity * (0.5 + 0.5 * Math.sin(particle.pulse));

    ctx.save();
    ctx.globalAlpha = glowOpacity;

    // Outer glow
    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.size * 3
    );
    gradient.addColorStop(0, "rgba(244, 143, 177, 0.4)");
    gradient.addColorStop(0.5, "rgba(216, 180, 254, 0.15)");
    gradient.addColorStop(1, "transparent");

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Inner core
    ctx.globalAlpha = glowOpacity * 1.5;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.fill();

    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    // Initialize petals
    const petalCount = Math.min(25, Math.floor(window.innerWidth / 60));
    for (let i = 0; i < petalCount; i++) {
      const petal = createPetal(canvas);
      petal.y = Math.random() * canvas.height; // Start scattered
      petalsRef.current.push(petal);
    }

    // Initialize particles
    const particleCount = Math.min(30, Math.floor(window.innerWidth / 50));
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(createParticle(canvas));
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update and draw petals
      petalsRef.current.forEach((petal) => {
        // Mouse interaction — gentle push
        const dx = petal.x - mx;
        const dy = petal.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120 * 0.5;
          petal.x += (dx / dist) * force;
          petal.y += (dy / dist) * force;
        }

        petal.x += petal.speedX + Math.sin(petal.rotation * 0.02) * 0.3;
        petal.y += petal.speedY;
        petal.rotation += petal.rotationSpeed;

        // Reset petal when it goes below screen
        if (petal.y > canvas.height + 20) {
          petal.y = -20;
          petal.x = Math.random() * canvas.width;
          petal.opacity = 0.3 + Math.random() * 0.5;
        }
        if (petal.x > canvas.width + 20) {
          petal.x = -20;
        }

        drawPetal(ctx, petal);
      });

      // Update and draw particles
      particlesRef.current.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.pulse += particle.pulseSpeed;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        drawParticle(ctx, particle);
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [createPetal, createParticle, drawPetal, drawParticle]);

  return (
    <>
      {/* Canvas layer */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      {/* Aurora ribbons — CSS-based for performance */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }} aria-hidden="true">
        {/* Ribbon 1 — Rose */}
        <div
          className="absolute -top-1/4 -left-1/4 w-[150%] h-[60%] opacity-[0.04] rounded-full blur-3xl"
          style={{
            background: "linear-gradient(135deg, #F48FB1, #D8B4FE)",
            animation: "butterfly-drift 20s ease-in-out infinite",
          }}
        />
        {/* Ribbon 2 — Lavender */}
        <div
          className="absolute top-1/3 -right-1/4 w-[120%] h-[50%] opacity-[0.04] rounded-full blur-3xl"
          style={{
            background: "linear-gradient(225deg, #D8B4FE, #FFDAB9)",
            animation: "butterfly-drift 25s ease-in-out infinite reverse",
          }}
        />
        {/* Ribbon 3 — Peach */}
        <div
          className="absolute -bottom-1/4 left-1/4 w-[100%] h-[40%] opacity-[0.03] rounded-full blur-3xl"
          style={{
            background: "linear-gradient(45deg, #FFDAB9, #F48FB1)",
            animation: "butterfly-drift 30s ease-in-out infinite",
          }}
        />
        {/* Warm sunlight top-right */}
        <div
          className="absolute -top-20 right-0 w-96 h-96 opacity-[0.06] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, #D6B37A, transparent 70%)",
          }}
        />
      </div>
    </>
  );
}
