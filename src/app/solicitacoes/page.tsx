import FadeContainer from "@/components/animations-and-loading/FadeContainer";
import RevealContainer from "@/components/animations-and-loading/RevealContainer";
import { Section } from "@/components/elements/Section";
import SiteFooter from "@/components/elements/SiteFooter";
import SiteHeader from "@/components/elements/SiteHeader";
import StepsList from "@/components/elements/StepsList";
import Paragraph from "@/components/typography/Paragraph";
import Subtitle from "@/components/typography/Subtitle";
import Title from "@/components/typography/Title";
import {
    IMAGES,
    solicitacaoRules,
    solicitacaoStatuses,
    solicitacoesSteps,
} from "@/mocks/cidadeAtiva";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Solicitações — CidadeAtiva",
  description:
    "Entenda como funcionam as solicitações na CidadeAtiva: o registro público de irregularidades e situações que precisam da intervenção da prefeitura.",
};

export default function SolicitacoesPage() {
  return (
    <div className="overflow-x-hidden bg-background">
      <SiteHeader />

      <main>
        {/* ================================================================
            INTRO
        ================================================================ */}
        <section className="bg-background px-5 pt-16 pb-10 md:pt-24 md:pb-14">
          <div className="w-full max-w-5xl mx-auto text-center">
            <FadeContainer once>
              <Link
                href="/#solicitacoes"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500 transition-colors mb-5 font-secondary"
              >
                ← Voltar para a página inicial
              </Link>
              <Title
                element="h1"
                content="Solicitações"
                className="font-secondary text-[clamp(32px,5vw,56px)] font-bold text-foreground"
              />
              <Paragraph
                content="Solicitações funcionam como um chamado para registrar uma irregularidade ou uma situação que requer a intervenção da prefeitura. Uma solicitação pode ser um buraco em via pública, denúncia de lote sujo, descarte incorreto de resíduos, vandalismo e situações similares."
                className="mt-6 text-[#2a2f37] max-w-3xl mx-auto text-base md:text-lg"
              />
              <Paragraph
                content="Cada situação registrada fica pública e rastreável por um número de protocolo, reforçando o compromisso de todos com a resolução."
                className="mt-4 text-foreground/60 max-w-3xl mx-auto"
              />
            </FadeContainer>
          </div>
        </section>

        {/* ================================================================
            COMO FUNCIONA — PASSOS
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-[#F2F2F2]">
          <div className="w-full max-w-6xl mx-auto px-5">
            <RevealContainer once className="mb-12 max-w-3xl">
              <Title
                element="h2"
                content="Como cadastrar uma solicitação"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <StepsList steps={solicitacoesSteps} />
              <FadeContainer once className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={IMAGES.solicitacoesSection}
                  alt="Cidadãos usando a plataforma CidadeAtiva ao ar livre"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
              </FadeContainer>
            </div>
          </div>
        </Section>

        {/* ================================================================
            CICLO DE VIDA
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-background">
          <div className="w-full max-w-6xl mx-auto px-5">
            <RevealContainer once className="mb-3">
              <Title
                element="h2"
                content="O ciclo de uma solicitação"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>
            <RevealContainer once className="mb-10 max-w-3xl">
              <Subtitle
                element="h3"
                content="Toda solicitação percorre etapas claras, sempre visíveis para a população."
                weight="regular"
                className="font-secondary text-foreground/60 text-base md:text-lg"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {solicitacaoStatuses.map((status, idx) => (
                <RevealContainer
                  key={status.title}
                  once
                  delay={idx}
                  className="rounded-2xl border border-foreground/10 bg-[#F8F8F8] p-6 md:p-7"
                >
                  <Subtitle
                    element="h3"
                    content={status.title}
                    className="font-secondary text-foreground text-lg md:text-xl"
                  />
                  <Paragraph content={status.text} className="mt-2 text-[#2a2f37]" />
                </RevealContainer>
              ))}
            </div>
          </div>
        </Section>

        {/* ================================================================
            REGRAS
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-[#F2F2F2]">
          <div className="w-full max-w-4xl mx-auto px-5">
            <RevealContainer once className="mb-10">
              <Title
                element="h2"
                content="Regras importantes"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>

            <ul className="flex flex-col gap-4">
              {solicitacaoRules.map((rule, idx) => (
                <RevealContainer
                  key={idx}
                  once
                  delay={idx}
                  className="flex gap-4 items-start rounded-xl bg-background border border-foreground/10 p-5"
                >
                  <span className="mt-1 shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-500 text-white text-sm font-bold font-secondary">
                    ✓
                  </span>
                  <Paragraph content={rule} className="text-[#2a2f37]" />
                </RevealContainer>
              ))}
            </ul>
          </div>
        </Section>

        {/* ================================================================
            CTA
        ================================================================ */}
        <section className="bg-primary-500 px-5 py-16 md:py-20">
          <FadeContainer once className="w-full max-w-3xl mx-auto text-center">
            <Title
              element="h2"
              content="Viu algo que precisa de atenção?"
              className="font-secondary text-[clamp(24px,3.2vw,40px)] font-bold text-white"
            />
            <Paragraph
              content="Cadastre uma solicitação e ajude a fazer da sua cidade uma cidade melhor."
              className="mt-4 mb-8 text-white/90 text-base md:text-lg"
            />
            <a
              href="https://cidadeativaplataforma.plssistemas.com.br/"
              className="inline-flex items-center justify-center rounded-xl bg-white hover:bg-white/90 transition-colors px-8 py-3 text-base font-semibold text-primary-600 font-secondary shadow-lg"
            >
              Acessar plataforma
            </a>
          </FadeContainer>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
