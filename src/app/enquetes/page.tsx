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
    enqueteFeatures,
    enquetesSteps,
    IMAGES,
} from "@/mocks/cidadeAtiva";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Enquetes — CidadeAtiva",
  description:
    "Conheça as enquetes da CidadeAtiva: consultas públicas em que a prefeitura ouve a população e os cidadãos ajudam a definir as prioridades da cidade.",
};

export default function EnquetesPage() {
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
                href="/#enquetes"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500 transition-colors mb-5 font-secondary"
              >
                ← Voltar para a página inicial
              </Link>
              <Title
                element="h1"
                content="Enquetes"
                className="font-secondary text-[clamp(32px,5vw,56px)] font-bold text-foreground"
              />
              <Paragraph
                content="As enquetes são consultas públicas criadas pela prefeitura para ouvir a população nas decisões da cidade. Perguntas como “Qual área da cidade mais precisa de melhorias?” ficam abertas para que cada cidadão registre o seu voto."
                className="mt-6 text-[#2a2f37] max-w-3xl mx-auto text-base md:text-lg"
              />
              <Paragraph
                content="A participação é simples e os resultados são públicos, ajudando a cidade a decidir em conjunto o que vem primeiro."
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
                content="Como funciona uma enquete"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <StepsList steps={enquetesSteps} />
              <FadeContainer once className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={IMAGES.enquetesSection}
                  alt="Cidadãos votando em uma enquete pública da CidadeAtiva pelo celular"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
              </FadeContainer>
            </div>
          </div>
        </Section>

        {/* ================================================================
            POR QUE PARTICIPAR
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-background">
          <div className="w-full max-w-6xl mx-auto px-5">
            <RevealContainer once className="mb-3">
              <Title
                element="h2"
                content="Por que as enquetes importam"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>
            <RevealContainer once className="mb-10 max-w-3xl">
              <Subtitle
                element="h3"
                content="Quando a população participa, a cidade decide melhor. Veja o que as enquetes trazem para o seu município."
                weight="regular"
                className="font-secondary text-foreground/60 text-base md:text-lg"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {enqueteFeatures.map((item, idx) => (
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
              content="Sua opinião decide a sua cidade"
              className="font-secondary text-[clamp(24px,3.2vw,40px)] font-bold text-white"
            />
            <Paragraph
              content="Participe das enquetes, vote e ajude a definir as prioridades de quem vive a cidade todos os dias."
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
