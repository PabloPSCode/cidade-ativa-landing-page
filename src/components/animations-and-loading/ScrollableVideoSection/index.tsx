"use client";

import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ScrollFrameSequenceProps {
  /** Caminho base das imagens (ex.: "/frames/welding"). */
  basePath: string;
  /** Quantidade total de quadros. */
  frameCount: number;
  /** Prefixo dos arquivos (ex.: "frame-"). */
  filePrefix?: string;
  /** Extensão dos arquivos (ex.: "jpg"). */
  fileExtension?: string;
  /** Quantidade de dígitos do índice no nome do arquivo (ex.: 4 → 0001). */
  padLength?: number;
  /** Índice do primeiro quadro (normalmente 1). */
  startIndex?: number;
  /** Distância de rolagem da seção fixada, em múltiplos da altura da viewport. */
  scrollLength?: number;
  /** Suavização do scrub do GSAP (segundos). `true` para acompanhar 1:1. */
  scrub?: number | boolean;
  /** Classes do container fixado. */
  className?: string;
  /** Classes do canvas. */
  canvasClassName?: string;
  /** Conteúdo sobreposto à animação (textos, botões, etc.). */
  children?: ReactNode;
}

/**
 * Reproduz uma sequência de quadros (extraídos de um vídeo) controlada pela
 * rolagem do usuário. A seção é fixada na tela e o GSAP ScrollTrigger faz o
 * "scrub" suave entre os quadros enquanto o usuário rola a página.
 */
export default function ScrollFrameSequence({
  basePath,
  frameCount,
  filePrefix = "frame-",
  fileExtension = "jpg",
  padLength = 4,
  startIndex = 1,
  scrollLength = 3,
  scrub = 0.6,
  className,
  canvasClassName,
  children,
}: ScrollFrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef({ index: 0 });
  const [loadedCount, setLoadedCount] = useState(0);

  const buildSrc = useCallback(
    (offset: number) => {
      const id = String(startIndex + offset).padStart(padLength, "0");
      return `${basePath}/${filePrefix}${id}.${fileExtension}`;
    },
    [basePath, filePrefix, fileExtension, padLength, startIndex],
  );

  /** Desenha o quadro atual no canvas, ajustado para cobrir a área (cover). */
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const index = Math.min(
      frameCount - 1,
      Math.max(0, Math.round(frameRef.current.index)),
    );
    const img = imagesRef.current[index];
    if (!img || !img.complete || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let dw = cw;
    let dh = ch;
    let dx = 0;
    let dy = 0;

    if (canvasRatio > imgRatio) {
      dw = cw;
      dh = cw / imgRatio;
      dy = (ch - dh) / 2;
    } else {
      dh = ch;
      dw = ch * imgRatio;
      dx = (cw - dw) / 2;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }, [frameCount]);

  // Pré-carrega todos os quadros.
  useEffect(() => {
    let active = true;
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < frameCount; i += 1) {
      const img = new Image();
      img.src = buildSrc(i);
      const onSettle = () => {
        loaded += 1;
        if (active) setLoadedCount(loaded);
      };
      img.onload = onSettle;
      img.onerror = onSettle;
      images.push(img);
    }

    imagesRef.current = images;

    return () => {
      active = false;
    };
  }, [buildSrc, frameCount]);

  // Redesenha conforme novos quadros vão sendo carregados.
  useEffect(() => {
    if (loadedCount > 0) render();
  }, [loadedCount, render]);

  useGSAP(
    () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        render();
      };

      resizeCanvas();

      const trigger = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${window.innerHeight * scrollLength}`,
        pin: true,
        scrub,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          frameRef.current.index = self.progress * (frameCount - 1);
          render();
        },
        onRefresh: resizeCanvas,
      });

      window.addEventListener("resize", resizeCanvas);

      return () => {
        window.removeEventListener("resize", resizeCanvas);
        trigger.kill();
      };
    },
    { scope: containerRef, dependencies: [frameCount, scrollLength, scrub] },
  );

  return (
    <div
      ref={containerRef}
      className={clsx(
        "relative h-screen w-full overflow-hidden bg-black",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        className={clsx("absolute inset-0 h-full w-full", canvasClassName)}
      />
      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  );
}
