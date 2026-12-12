import { useEffect } from "react";

function canvasLogic() {
  const canvas = document.querySelector("canvas");
  if (!canvas) throw Error("Canvas element not found");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas context couldn't be generated");

  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      let width, height;
      let dpr = window.devicePixelRatio || 1;

      if (entry.devicePixelContentBoxSize) {
        width = entry.devicePixelContentBoxSize[0].inlineSize;
        height = entry.devicePixelContentBoxSize[0].blockSize;
        dpr = width / entry.contentRect.width;
      } else {
        width = Math.round(entry.contentRect.width * dpr);
        height = Math.round(entry.contentRect.height * dpr);
      }

      canvas.width = width;
      canvas.height = height;

      ctx.scale(dpr, dpr);

      render();
    }
  });

  try {
    observer.observe(canvas, { box: "device-pixel-content-box" });
  } catch {
    observer.observe(canvas);
  }

  function render() {
    if (!canvas) throw Error("Canvas element not found");
    if (!ctx) throw Error("Canvas context couldn't be generated");
  }
}

export default function canvas() {
  useEffect(canvasLogic, []);
  return (
    <canvas
      id="canvas"
      className="w-screen h-screen absolute top-0 m-0"
    ></canvas>
  );
}
