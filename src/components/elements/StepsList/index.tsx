"use client";

import RevealContainer from "@/components/animations-and-loading/RevealContainer";
import Paragraph from "@/components/typography/Paragraph";
import type { StepItem } from "@/mocks/cidadeAtiva";

/**
 * Lista de passos numerados. Usada nas páginas de Solicitações e Cidadão Legal
 * para explicar, passo a passo, como cada fluxo funciona.
 */
export default function StepsList({ steps }: { steps: StepItem[] }) {
  return (
    <div className="flex flex-col gap-7">
      {steps.map((step, idx) => (
        <RevealContainer key={idx} once delay={idx} className="flex gap-5 items-start">
          <span className="font-secondary text-5xl md:text-6xl font-bold text-foreground leading-none shrink-0 w-[52px]">
            {step.number}
          </span>
          <Paragraph content={step.text} className="text-[#2a2f37] pt-2" />
        </RevealContainer>
      ))}
    </div>
  );
}
