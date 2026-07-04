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
    cidadaoLegalPoints,
    IMAGES,
    rankingSteps,
} from "@/mocks/cidadeAtiva";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cidadão Legal — CidadeAtiva",
  description:
    "Conheça o Ranking Cidadão Legal: o reconhecimento para quem colabora com a prefeitura e ajuda a tornar a cidade um lugar melhor para se viver.",
};

export default function CidadaoLegalPage() {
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
                href="/#ranking"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500 transition-colors mb-5 font-secondary"
              >
                ← Voltar para a página inicial
              </Link>
              <Title
                element="h1"
                content="Ranking Cidadão Legal"
                className="font-secondary text-[clamp(32px,5vw,56px)] font-bold text-foreground"
              />
              <Paragraph
                content="O Cidadão Legal é aquele cidadão que entende seu papel na sociedade e colabora com a prefeitura na missão de tornar a cidade um lugar melhor para se viver. Nada mais justo do que destacar essas pessoas, por isso desenvolvemos o Ranking Cidadão Legal."
                className="mt-6 text-[#2a2f37] max-w-3xl mx-auto text-base md:text-lg"
              />
              <Paragraph
                content="Quanto mais situações você ajuda a resolver, mais pontos acumula e mais alto fica no ranking da sua cidade."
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
                content="Como funciona o ranking"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <FadeContainer once className="rounded-2xl overflow-hidden shadow-xl order-last md:order-first">
                <Image
                  src={IMAGES.rankingSection}
                  alt="Premiação de cidadãos no Ranking Cidadão Legal"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
              </FadeContainer>
              <StepsList steps={rankingSteps} />
            </div>
          </div>
        </Section>

        {/* ================================================================
            COMO OS PONTOS SÃO CALCULADOS
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-background">
          <div className="w-full max-w-6xl mx-auto px-5">
            <RevealContainer once className="mb-3">
              <Title
                element="h2"
                content="Como os pontos são calculados"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>
            <RevealContainer once className="mb-10 max-w-3xl">
              <Subtitle
                element="h3"
                content="A pontuação é simples e transparente, e cada cidade pode adaptá-la às suas prioridades."
                weight="regular"
                className="font-secondary text-foreground/60 text-base md:text-lg"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cidadaoLegalPoints.map((item, idx) => (
                <RevealContainer
                  key={item.title}
                  once
                  delay={idx}
                  className="rounded-2xl border border-foreground/10 bg-[#F8F8F8] p-6 md:p-7"
                >
                  <span className="font-secondary text-3xl md:text-4xl font-bold text-primary-500 leading-none">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Subtitle
                    element="h3"
                    content={item.title}
                    className="font-secondary text-foreground text-lg md:text-xl mt-3"
                  />
                  <Paragraph content={item.text} className="mt-2 text-[#2a2f37]" />
                </RevealContainer>
              ))}
            </div>
          </div>
        </Section>

        {/* ================================================================
            CTA
        ================================================================ */}
        <section className="bg-primary-500 px-5 py-16 md:py-20">
          <FadeContainer once className="w-full max-w-3xl mx-auto text-center">
            <Title
              element="h2"
              content="Faça parte do Cidadão Legal"
              className="font-secondary text-[clamp(24px,3.2vw,40px)] font-bold text-white"
            />
            <Paragraph
              content="Resolva situações, acumule pontos e seja reconhecido por ajudar a transformar a sua cidade."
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
