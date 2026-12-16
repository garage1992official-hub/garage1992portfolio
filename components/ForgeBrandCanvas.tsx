"use client";

import { useEffect, useRef } from "react";
import type { ManufacturerBrand } from "@/lib/content";

type LoadedBrandAsset = {
  brand: ManufacturerBrand;
  img: HTMLImageElement;
  plate: HTMLCanvasElement | null;
  reflection: HTMLCanvasElement | null;
};

const MONOCHROME_SLUGS = new Set([
  "rolls-royce",
  "porsche",
  "bmw",
  "audi",
  "lexus",
  "volvo",
  "jaguar",
  "mini",
  "tata-motors",
  "mahindra",
  "hyundai",
  "kia",
  "toyota",
  "honda",
  "mg-motor",
  "renault",
  "nissan",
  "force-motors",
  "ashok-leyland",
]);

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Pre-renders an authentic SVG once into two cached offscreen canvases:
 * 1. `plate`: brushed-chrome / platinum metallic studio emblem with baked specular highlight & shadow
 * 2. `reflection`: pre-blurred, vertically faded reflection (so 0 blur filters run during 60fps scroll!)
 */
function buildMetallicAssets(
  img: HTMLImageElement,
  brand: ManufacturerBrand,
  compact = false,
): { plate: HTMLCanvasElement; reflection: HTMLCanvasElement } {
  const w = Math.max(1, img.naturalWidth || 300);
  const h = Math.max(1, img.naturalHeight || 150);

  const maxW = compact ? 520 : 960;
  const maxH = compact ? 260 : 480;
  const scale = Math.min(maxW / w, maxH / h);
  const drawW = Math.round(w * scale);
  const drawH = Math.round(h * scale);

  const padX = compact ? 32 : 64;
  const padY = compact ? 24 : 48;
  const plate = document.createElement("canvas");
  plate.width = drawW + padX * 2;
  plate.height = drawH + padY * 2;
  const ctx = plate.getContext("2d");

  if (ctx) {
    const isMono = MONOCHROME_SLUGS.has(brand.slug);

    if (isMono) {
      // 1. Underside bevel shadow (baked once)
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = plate.width;
      shadowCanvas.height = plate.height;
      const sCtx = shadowCanvas.getContext("2d");
      if (sCtx) {
        sCtx.drawImage(img, padX, padY + 5, drawW, drawH);
        sCtx.globalCompositeOperation = "source-in";
        sCtx.fillStyle = "rgba(0, 0, 0, 0.9)";
        sCtx.fillRect(0, 0, plate.width, plate.height);
      }

      // 2. Top highlight rim (baked once)
      const rimCanvas = document.createElement("canvas");
      rimCanvas.width = plate.width;
      rimCanvas.height = plate.height;
      const rCtx = rimCanvas.getContext("2d");
      if (rCtx) {
        rCtx.drawImage(img, padX, padY - 2.5, drawW, drawH);
        rCtx.globalCompositeOperation = "source-in";
        rCtx.fillStyle = "rgba(255, 255, 255, 0.95)";
        rCtx.fillRect(0, 0, plate.width, plate.height);
      }

      // 3. Brushed liquid-chrome gradient + specular diagonal sheen (baked once)
      const metalCanvas = document.createElement("canvas");
      metalCanvas.width = plate.width;
      metalCanvas.height = plate.height;
      const mCtx = metalCanvas.getContext("2d");
      if (mCtx) {
        mCtx.drawImage(img, padX, padY, drawW, drawH);
        mCtx.globalCompositeOperation = "source-in";
        const grad = mCtx.createLinearGradient(padX, padY, padX + drawW * 0.38, padY + drawH);
        grad.addColorStop(0.0, "#ffffff");
        grad.addColorStop(0.22, "#e8e7e2");
        grad.addColorStop(0.45, "#989792");
        grad.addColorStop(0.52, "#ffffff");
        grad.addColorStop(0.76, "#bab9b3");
        grad.addColorStop(1.0, "#f2f1ed");
        mCtx.fillStyle = grad;
        mCtx.fillRect(0, 0, plate.width, plate.height);

        mCtx.globalCompositeOperation = "source-atop";
        const shine = mCtx.createLinearGradient(padX, padY, padX + drawW, padY + drawH);
        shine.addColorStop(0.0, "rgba(255,255,255,0)");
        shine.addColorStop(0.4, "rgba(255,255,255,0.1)");
        shine.addColorStop(0.5, "rgba(255,255,255,0.58)");
        shine.addColorStop(0.6, "rgba(255,255,255,0.08)");
        shine.addColorStop(1.0, "rgba(255,255,255,0)");
        mCtx.fillStyle = shine;
        mCtx.fillRect(0, 0, plate.width, plate.height);
      }

      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 16;
      ctx.drawImage(shadowCanvas, 0, 0);
      ctx.restore();

      ctx.drawImage(rimCanvas, 0, 0);
      ctx.drawImage(metalCanvas, 0, 0);
    } else {
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.88)";
      ctx.shadowBlur = 34;
      ctx.shadowOffsetY = 16;
      ctx.filter =
        brand.slug === "land-rover"
          ? "brightness(1.42) contrast(1.12)"
          : "contrast(1.08) brightness(1.08)";
      ctx.drawImage(img, padX, padY, drawW, drawH);
      ctx.restore();

      const sheen = document.createElement("canvas");
      sheen.width = plate.width;
      sheen.height = plate.height;
      const shCtx = sheen.getContext("2d");
      if (shCtx) {
        shCtx.drawImage(img, padX, padY, drawW, drawH);
        shCtx.globalCompositeOperation = "source-in";
        const g = shCtx.createLinearGradient(padX, padY, padX + drawW, padY + drawH);
        g.addColorStop(0, "rgba(255,255,255,0.18)");
        g.addColorStop(0.45, "rgba(255,255,255,0)");
        g.addColorStop(0.52, "rgba(255,255,255,0.44)");
        g.addColorStop(0.6, "rgba(255,255,255,0)");
        g.addColorStop(1, "rgba(255,255,255,0.12)");
        shCtx.fillStyle = g;
        shCtx.fillRect(0, 0, plate.width, plate.height);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.drawImage(sheen, 0, 0);
        ctx.restore();
      }
    }
  }

  // Pre-bake flipped + blurred floor reflection ONCE (zero runtime blur cost!)
  const reflection = document.createElement("canvas");
  reflection.width = plate.width;
  reflection.height = plate.height;
  const rCtx = reflection.getContext("2d");
  if (rCtx) {
    rCtx.save();
    rCtx.filter = "blur(3px)";
    rCtx.translate(0, reflection.height);
    rCtx.scale(1, -1);
    rCtx.drawImage(plate, 0, 0);
    rCtx.restore();

    rCtx.globalCompositeOperation = "destination-in";
    const fade = rCtx.createLinearGradient(0, 0, 0, reflection.height);
    fade.addColorStop(0, "rgba(255, 255, 255, 0.34)");
    fade.addColorStop(0.65, "rgba(255, 255, 255, 0.08)");
    fade.addColorStop(1, "rgba(255, 255, 255, 0)");
    rCtx.fillStyle = fade;
    rCtx.fillRect(0, 0, reflection.width, reflection.height);
  }

  return { plate, reflection };
}

/**
 * 60fps Fixed Full-Viewport Canvas:
 * - Zero React re-renders, zero DOM queries, zero ctx.filter/shadowBlur inside rAF
 * - Cached section offsets measured only on resize / filter change
 * - Pre-baked brushed-chrome logos & reflections + smooth anamorphic light-beam wipe
 */
export function ForgeBrandCanvas({
  allBrands,
  visibleBrands,
  sectionIds,
}: {
  allBrands: ManufacturerBrand[];
  visibleBrands: ManufacturerBrand[];
  sectionIds: string[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const assetCacheRef = useRef<Map<string, LoadedBrandAsset>>(new Map());
  const visibleBrandsRef = useRef<ManufacturerBrand[]>(visibleBrands);
  visibleBrandsRef.current = visibleBrands;

  useEffect(() => {
    const compact = window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches;
    for (const brand of allBrands) {
      const existing = assetCacheRef.current.get(brand.slug);
      if (existing?.plate) continue;

      const img = new Image();
      const entry: LoadedBrandAsset = { brand, img, plate: null, reflection: null };
      assetCacheRef.current.set(brand.slug, entry);

      const finalize = () => {
        if (img.naturalWidth > 0 && !entry.plate) {
          const built = buildMetallicAssets(img, brand, compact);
          entry.plate = built.plate;
          entry.reflection = built.reflection;
        }
      };

      img.onload = finalize;
      img.src = brand.logo;
      if (img.complete) finalize();
    }
  }, [allBrands]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLiteDevice =
      window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let sectionRects: { top: number; height: number }[] = [];

    // Pre-baked offscreen sprites so zero gradient allocations happen inside rAF
    const scrimCanvas = document.createElement("canvas");
    const beamSprite = document.createElement("canvas");
    const spotSprite = document.createElement("canvas");
    spotSprite.width = 256;
    spotSprite.height = 256;
    const spCtx = spotSprite.getContext("2d");
    if (spCtx) {
      const sg = spCtx.createRadialGradient(128, 128, 4, 128, 128, 128);
      sg.addColorStop(0, "rgba(242, 241, 237, 0.16)");
      sg.addColorStop(0.5, "rgba(242, 241, 237, 0.05)");
      sg.addColorStop(1, "rgba(0, 0, 0, 0)");
      spCtx.fillStyle = sg;
      spCtx.fillRect(0, 0, 256, 256);
    }

    const measureSections = () => {
      const scrollY = window.scrollY;
      sectionRects = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el))
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { top: r.top + scrollY, height: Math.max(1, r.height) };
        });
    };

    const resize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore small mobile browser URL-bar height shifts mid-scroll to avoid canvas flicker
      if (width > 0 && nextW === width && Math.abs(nextH - height) < 110) {
        return;
      }
      dpr = 1;
      width = nextW;
      height = nextH;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      scrimCanvas.width = width;
      scrimCanvas.height = height;
      const scCtx = scrimCanvas.getContext("2d");
      if (scCtx) {
        const topScrim = scCtx.createLinearGradient(0, 0, 0, height * 0.42);
        topScrim.addColorStop(0, "rgba(0, 0, 0, 0.55)");
        topScrim.addColorStop(1, "rgba(0, 0, 0, 0)");
        scCtx.fillStyle = topScrim;
        scCtx.fillRect(0, 0, width, height * 0.42);

        const botScrim = scCtx.createLinearGradient(0, height * 0.68, 0, height);
        botScrim.addColorStop(0, "rgba(0, 0, 0, 0)");
        botScrim.addColorStop(1, "rgba(0, 0, 0, 0.5)");
        scCtx.fillStyle = botScrim;
        scCtx.fillRect(0, height * 0.68, width, height * 0.32);
      }

      // Pre-bake horizontal anamorphic transition beam once on resize
      beamSprite.width = width;
      beamSprite.height = 300;
      const bCtx = beamSprite.getContext("2d");
      if (bCtx) {
        const bloomH = 150;
        const vGrad = bCtx.createLinearGradient(0, 0, 0, bloomH * 2);
        vGrad.addColorStop(0, "rgba(255,255,255,0)");
        vGrad.addColorStop(0.42, "rgba(210, 225, 245, 0.14)");
        vGrad.addColorStop(0.5, "rgba(255, 252, 245, 0.42)");
        vGrad.addColorStop(0.58, "rgba(210, 225, 245, 0.14)");
        vGrad.addColorStop(1, "rgba(255,255,255,0)");
        bCtx.fillStyle = vGrad;
        bCtx.fillRect(0, 0, width, bloomH * 2);

        const coreGrad = bCtx.createRadialGradient(
          width * 0.5,
          bloomH,
          2,
          width * 0.5,
          bloomH,
          width * 0.55,
        );
        coreGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        coreGrad.addColorStop(0.28, "rgba(242, 241, 237, 0.65)");
        coreGrad.addColorStop(0.68, "rgba(197, 160, 100, 0.22)");
        coreGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        bCtx.fillStyle = coreGrad;
        bCtx.fillRect(0, bloomH - 2, width, 4);
      }

      measureSections();
    };

    const drawHeroBackdrop = (
      g: CanvasRenderingContext2D,
      scale: number,
      shiftY: number,
      alpha: number,
    ) => {
      g.save();
      g.globalAlpha = alpha;
      g.translate(width * 0.5, height * 0.34 + shiftY);
      g.scale(scale, scale);
      g.translate(-width * 0.5, -height * 0.34);

      const crimson = g.createRadialGradient(
        width * 0.48,
        height * 0.24,
        10,
        width * 0.5,
        height * 0.32,
        Math.max(width, height) * 0.62,
      );
      crimson.addColorStop(0.0, "rgba(155, 14, 24, 0.62)");
      crimson.addColorStop(0.38, "rgba(65, 3, 6, 0.54)");
      crimson.addColorStop(0.75, "rgba(18, 2, 4, 0.22)");
      crimson.addColorStop(1.0, "rgba(0, 0, 0, 0)");
      g.fillStyle = crimson;
      g.fillRect(0, 0, width, height);

      g.restore();
    };

    const drawIntroBackdrop = (
      g: CanvasRenderingContext2D,
      scale: number,
      shiftY: number,
      alpha: number,
    ) => {
      g.save();
      g.globalAlpha = alpha;
      const cx = width * 0.5;
      const cy = height * 0.52;

      const glow = g.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.54);
      glow.addColorStop(0, "rgba(197, 160, 100, 0.2)");
      glow.addColorStop(0.5, "rgba(65, 3, 6, 0.24)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      g.fillStyle = glow;
      g.fillRect(0, 0, width, height);

      const sample = visibleBrandsRef.current
        .map((b) => assetCacheRef.current.get(b.slug))
        .filter((a): a is LoadedBrandAsset => Boolean(a?.plate))
        .slice(0, 6);

      if (sample.length > 0) {
        const slotW = Math.min(width * 0.14, 170);
        const totalW = sample.length * slotW * 1.1;
        const startX = cx - totalW * 0.5 + slotW * 0.55;
        sample.forEach((item, idx) => {
          if (!item.plate) return;
          const x = startX + idx * slotW * 1.1;
          const ratio = item.plate.width / item.plate.height;
          const targetW = slotW * 0.85 * scale;
          const targetH = targetW / ratio;
          g.save();
          g.globalAlpha = alpha * 0.28;
          g.drawImage(
            item.plate,
            x - targetW * 0.5,
            cy + shiftY - targetH * 0.5,
            targetW,
            targetH,
          );
          g.restore();
        });
      }
      g.restore();
    };

    const drawBrandScene = (
      g: CanvasRenderingContext2D,
      brandIdx: number,
      scale: number,
      shiftY: number,
      alpha: number,
    ) => {
      const brand = visibleBrandsRef.current[brandIdx];
      if (!brand) return;
      const asset = assetCacheRef.current.get(brand.slug);
      if (!asset) return;

      if (!asset.plate && asset.img.complete && asset.img.naturalWidth > 0) {
        const built = buildMetallicAssets(asset.img, asset.brand);
        asset.plate = built.plate;
        asset.reflection = built.reflection;
      }

      g.save();
      g.globalAlpha = alpha;

      const isMobile = width < 700;
      const cx = width * 0.5;
      const logoCenterY = height * 0.5 + shiftY;
      const floorY = height * (isMobile ? 0.8 : 0.85) + shiftY;

      // 1. Lightweight pre-baked studio spotlight & floor reflection pool
      const coneSize = Math.max(width * 0.68, 560);
      g.drawImage(
        spotSprite,
        cx - coneSize * 0.5,
        logoCenterY - coneSize * 0.52,
        coneSize,
        coneSize,
      );

      const poolW = Math.min(width * 0.72, 860);
      const poolH = poolW * 0.24;
      g.drawImage(spotSprite, cx - poolW * 0.5, floorY - poolH * 0.5, poolW, poolH);

      // 3. Draw pre-baked BIG & BOLD metallic emblem + pre-baked floor reflection (fast GPU blit!)
      if (asset.plate) {
        const pw = asset.plate.width;
        const ph = asset.plate.height;
        const maxDrawW = isMobile ? width * 0.92 : Math.min(width * 0.84, 1180);
        const maxDrawH = isMobile ? height * 0.5 : Math.min(height * 0.64, 580);
        const fit = Math.min(maxDrawW / pw, maxDrawH / ph) * scale;
        const dw = pw * fit;
        const dh = ph * fit;

        if (asset.reflection) {
          g.save();
          g.globalAlpha = alpha * 0.55;
          g.drawImage(
            asset.reflection,
            cx - dw * 0.5,
            logoCenterY + dh * 0.48,
            dw,
            dh * 0.34,
          );
          g.restore();
        }

        g.save();
        g.globalAlpha = alpha * 0.96;
        g.drawImage(asset.plate, cx - dw * 0.5, logoCenterY - dh * 0.5, dw, dh);
        g.restore();
      }

      g.restore();
    };

    const drawScene = (
      g: CanvasRenderingContext2D,
      sceneIndex: number,
      scale: number,
      shiftY: number,
      alpha: number,
    ) => {
      if (alpha <= 0.005) return;
      if (sceneIndex === 0) {
        drawHeroBackdrop(g, scale, shiftY, alpha);
      } else if (sceneIndex === 1) {
        drawIntroBackdrop(g, scale, shiftY, alpha);
      } else {
        drawBrandScene(g, sceneIndex - 2, scale, shiftY, alpha);
      }
    };

    const drawAnamorphicBeam = (
      g: CanvasRenderingContext2D,
      seamY: number,
      intensity: number,
    ) => {
      if (intensity <= 0.01) return;
      g.save();
      g.globalCompositeOperation = "screen";
      g.globalAlpha = intensity;
      g.drawImage(beamSprite, 0, seamY - 150);
      g.restore();
    };

    const getContinuousIndex = () => {
      if (sectionRects.length === 0) return 0;
      const mid = window.scrollY + height * 0.5;
      for (let i = 0; i < sectionRects.length; i += 1) {
        const s = sectionRects[i];
        if (mid <= s.top + s.height) {
          const frac = (mid - (s.top + s.height * 0.5)) / s.height;
          return Math.max(0, Math.min(sectionRects.length - 1, i + frac));
        }
      }
      return sectionRects.length - 1;
    };

    const renderFrame = () => {
      raf = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      const continuousIdx = getContinuousIndex();
      const idxA = Math.floor(continuousIdx);
      const idxB = Math.min(Math.max(0, sectionRects.length - 1), idxA + 1);
      const t = continuousIdx - idxA;

      if (t <= 0.015 || idxA === idxB) {
        drawScene(ctx, idxA, 1, 0, 1);
      } else if (isLiteDevice) {
        // Zero clip-path tessellation on touch/tablet GPUs: fast alpha + vertical parallax + beam sweep
        const ease = smoothstep(0.02, 0.98, t);
        const seamY = height * (1 - ease);

        drawScene(ctx, idxA, 1 + ease * 0.06, -ease * 42, 1 - ease);
        drawScene(ctx, idxB, 0.95 + ease * 0.05, (1 - ease) * 42, ease);

        const beamIntensity = reduced ? 0 : Math.sin(ease * Math.PI) * 0.85;
        drawAnamorphicBeam(ctx, seamY, beamIntensity);
      } else {
        const ease = smoothstep(0.02, 0.98, t);
        const seamY = height * (1 - ease);

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, width, Math.min(height, seamY + 120));
        ctx.clip();
        drawScene(ctx, idxA, 1 + ease * 0.07, -ease * 48, 1 - ease * 0.85);
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, Math.max(0, seamY - 120), width, height - Math.max(0, seamY - 120));
        ctx.clip();
        drawScene(ctx, idxB, 0.94 + ease * 0.06, (1 - ease) * 48, ease);
        ctx.restore();

        const beamIntensity = reduced ? 0 : Math.sin(ease * Math.PI);
        drawAnamorphicBeam(ctx, seamY, beamIntensity);
      }

      ctx.drawImage(scrimCanvas, 0, 0);
    };

    const scheduleFrame = () => {
      if (!raf) raf = window.requestAnimationFrame(renderFrame);
    };

    // Draw initially, when images finish loading (brief warmup), and on scroll/resize
    resize();
    scheduleFrame();
    const warmup = window.setInterval(scheduleFrame, 120);
    const stopWarmup = window.setTimeout(() => window.clearInterval(warmup), 1800);

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.clearInterval(warmup);
      window.clearTimeout(stopWarmup);
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", resize);
    };
  }, [sectionIds]);

  return (
    <div className="forge-fixed-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="forge-webgl-canvas" />
    </div>
  );
}
