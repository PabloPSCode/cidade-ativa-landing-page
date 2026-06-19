"use client";

import { useRef } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ScrollFrameSequenceProps {
  /** Pasta pública onde estão os quadros (ex.: "/videos/citzens-frames"). */
  framesPath: string;
  /** Quantidade total de quadros. */
  frameCount: number;
  /** Prefixo dos arquivos de quadro. Padrão: "frame-". */
  framePrefix?: string;
  /** Extensão dos quadros (sem ponto). Padrão: "jpg". */
  extension?: string;
  /** Número de dígitos do índice no nome do arquivo. Padrão: 4. */
  padLength?: number;
  /** Índice do primeiro quadro no nome do arquivo. Padrão: 1. */
  startIndex?: number;
  /**
   * Distância de scroll, em viewport heights, durante a qual o herói fica
   * fixo (pinned) e os quadros avançam. Quanto maior, mais "devagar" a
   * animação acontece. Padrão: 200 (2x a altura da tela).
   */
  scrollLengthVh?: number;
  /** Suavização do scrub do GSAP (segundos). Padrão: 0.5. */
  scrub?: number;
  /** Classe extra para o contêiner externo (a tela fixa). */
  className?: string;
  /** Classe extra para a camada de conteúdo sobreposta aos quadros. */
  contentClassName?: string;
  /** Conteúdo sobreposto aos quadros (título, subtítulo, CTAs...). */
  children?: React.ReactNode;
}

/**
 * Sequência de quadros controlada pelo scroll (estilo "scroll-driven video").
 *
 * Os quadros — extraídos previamente de um vídeo — são pré-carregados e
 * desenhados em um <canvas> de fundo. O GSAP ScrollTrigger fixa (pin) a seção
 * na viewport e faz o "scrub" do índice do quadro conforme o usuário rola,
 * trocando as imagens de forma suave. Como o pin usa posicionamento fixo, ele
 * funciona mesmo dentro de ancestrais com `overflow` (que quebram `sticky`), e
 * o `pinSpacing` reserva exatamente o espaço da rolagem — sem vãos extras.
 *
 * O conteúdo passado via `children` fica centralizado por cima, funcionando
 * como uma seção de herói com vídeo de fundo.
 */
export default function ScrollFrameSequence({
  framesPath,
  frameCount,
  framePrefix = "frame-",
  extension = "jpg",
  padLength = 4,
  startIndex = 1,
  scrollLengthVh = 200,
  scrub = 0.5,
  className,
  contentClassName,
  children,
}: ScrollFrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Estado mutável do quadro atual (animado pelo GSAP).
  const state = useRef({ frame: 0 });

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const frameSrc = (i: number) =>
        `${framesPath}/${framePrefix}${String(startIndex + i).padStart(
          padLength,
          "0"
        )}.${extension}`;

      // Pré-carrega todos os quadros. Cada quadro que termina de carregar
      // redesenha o canvas caso seja o quadro corrente (pintura progressiva).
      const images: HTMLImageElement[] = [];
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.decoding = "async";
        img.src = frameSrc(i);
        img.onload = () => render(state.current.frame);
        images.push(img);
      }

      const isReady = (img?: HTMLImageElement) =>
        !!img && img.complete && img.naturalWidth > 0;

      /** Desenha o quadro `frame` cobrindo o canvas (object-fit: cover). */
      const render = (frame: number) => {
        const target = Math.max(0, Math.min(frameCount - 1, Math.round(frame)));

        // Se o quadro alvo ainda não carregou, usa o vizinho carregado mais
        // próximo para evitar telas em branco durante o pré-carregamento.
        let img = images[target];
        if (!isReady(img)) {
          for (let d = 1; d < frameCount; d++) {
            if (isReady(images[target - d])) {
              img = images[target - d];
              break;
            }
            if (isReady(images[target + d])) {
              img = images[target + d];
              break;
            }
          }
        }
        if (!isReady(img)) return;

        const cw = container.clientWidth;
        const ch = container.clientHeight;
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = cw / ch;

        let dw: number;
        let dh: number;
        if (boxRatio > imgRatio) {
          dw = cw;
          dh = cw / imgRatio;
        } else {
          dh = ch;
          dw = ch * imgRatio;
        }

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      };

      /** Ajusta o canvas ao tamanho exibido (considerando devicePixelRatio). */
      const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(container.clientWidth * dpr);
        canvas.height = Math.round(container.clientHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        render(state.current.frame);
      };

      gsap.to(state.current, {
        frame: frameCount - 1,
        ease: "none",
        snap: "frame",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => "+=" + window.innerHeight * (scrollLengthVh / 100),
          scrub,
          // Fixa a seção na viewport durante toda a animação. O pinSpacing
          // reserva exatamente o espaço rolado, evitando vãos após o herói.
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // Dispara na criação e a cada resize — redimensiona o canvas sem
          // precisar de um listener manual.
          onRefresh: resizeCanvas,
        },
        onUpdate: () => render(state.current.frame),
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={clsx(
        "relative h-screen w-full overflow-hidden",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
      <div
        className={clsx(
          "relative z-10 flex h-full w-full items-center justify-center px-5",
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
