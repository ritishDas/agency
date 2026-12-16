import { useEffect, useRef } from "react";

interface GeometricShape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  sides: number;
  rotation: number;
  vRot: number;
  perimeter: number;
  progress: number;
  speed: number;
  phase: "drawing" | "holding" | "fading";
  opacity: number;
  maxOpacity: number;
  hasInnerDetail: boolean;
}

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let logicalWidth = window.innerWidth;
    let logicalHeight = window.innerHeight;
    let animationFrameId: number;

    const SHAPE_COUNT = 16;
    const STROKE_COLOR = "148, 163, 184"; // Subtle slate tone (works on light & dark backgrounds)

    function createShape(
      w: number,
      h: number,
      stagger = false,
    ): GeometricShape {
      const sides = [3, 4, 5, 6, 8][Math.floor(Math.random() * 5)];
      const radius = 28 + Math.random() * 65;
      // Exact perimeter of a regular polygon: 2 * n * R * sin(π / n)
      const perimeter = 2 * sides * radius * Math.sin(Math.PI / sides);

      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius,
        sides,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.004,
        perimeter,
        progress: stagger ? Math.random() : 0,
        speed: 0.003 + Math.random() * 0.004,
        phase: "drawing",
        opacity: 0,
        maxOpacity: 0.14 + Math.random() * 0.16,
        hasInnerDetail: Math.random() > 0.5,
      };
    }

    const shapes: GeometricShape[] = Array.from({ length: SHAPE_COUNT }, () =>
      createShape(logicalWidth, logicalHeight, true),
    );

    function drawPolygonPath(
      context: CanvasRenderingContext2D,
      sides: number,
      radius: number,
    ) {
      context.beginPath();
      for (let i = 0; i <= sides; i++) {
        const angle = (i * 2 * Math.PI) / sides;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
    }

    function updateAndRender() {
      if (!ctx) return;
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];

        // Drift & rotate
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.vRot;

        // Lifecycle state machine: draw line -> hold -> fade out -> respawn
        if (s.phase === "drawing") {
          s.progress += s.speed;
          s.opacity = Math.min(s.maxOpacity, s.progress * s.maxOpacity * 1.5);
          if (s.progress >= 1) {
            s.progress = 1;
            s.phase = "holding";
          }
        } else if (s.phase === "holding") {
          s.progress += s.speed * 0.6;
          if (s.progress >= 1.4) {
            s.phase = "fading";
          }
        } else if (s.phase === "fading") {
          s.opacity -= 0.0015;
          if (s.opacity <= 0) {
            shapes[i] = createShape(logicalWidth, logicalHeight, false);
            continue;
          }
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);

        // Animate outer perimeter stroke using lineDashOffset
        const drawLength = s.perimeter * Math.min(s.progress, 1);
        ctx.setLineDash([s.perimeter]);
        ctx.lineDashOffset = s.perimeter - drawLength;
        ctx.strokeStyle = `rgba(${STROKE_COLOR}, ${s.opacity.toFixed(3)})`;

        drawPolygonPath(ctx, s.sides, s.radius);
        ctx.stroke();

        // Optional subtle inner counter-rotated geometry
        if (s.hasInnerDetail && s.progress > 0.35) {
          const innerAlpha = s.opacity * 0.55;
          ctx.rotate(-s.rotation * 1.5);
          ctx.setLineDash([]);
          ctx.strokeStyle = `rgba(${STROKE_COLOR}, ${innerAlpha.toFixed(3)})`;
          drawPolygonPath(ctx, s.sides, s.radius * 0.52);
          ctx.stroke();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(updateAndRender);
    }

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        let width: number;
        let height: number;
        let dpr = window.devicePixelRatio || 1;

        if (entry.devicePixelContentBoxSize?.length) {
          width = entry.devicePixelContentBoxSize[0].inlineSize;
          height = entry.devicePixelContentBoxSize[0].blockSize;
          dpr = width / Math.max(entry.contentRect.width, 1);
        } else {
          width = Math.round(entry.contentRect.width * dpr);
          height = Math.round(entry.contentRect.height * dpr);
        }

        logicalWidth = entry.contentRect.width;
        logicalHeight = entry.contentRect.height;

        canvas.width = width;
        canvas.height = height;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    });

    try {
      observer.observe(canvas, { box: "device-pixel-content-box" });
    } catch {
      observer.observe(canvas);
    }

    animationFrameId = requestAnimationFrame(updateAndRender);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="canvas"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-500"
    />
  );
}
