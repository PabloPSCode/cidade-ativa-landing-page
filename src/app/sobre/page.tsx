import FadeContainer from "@/components/animations-and-loading/FadeContainer";
import RevealContainer from "@/components/animations-and-loading/RevealContainer";
import ZoomContainer from "@/components/animations-and-loading/ZoomContainer";
import { Section } from "@/components/elements/Section";
import SiteFooter from "@/components/elements/SiteFooter";
import SiteHeader from "@/components/elements/SiteHeader";
import Paragraph from "@/components/typography/Paragraph";
import Subtitle from "@/components/typography/Subtitle";
import Title from "@/components/typography/Title";
import { aboutPillars, aboutPrinciples, IMAGES } from "@/mocks/cidadeAtiva";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "O que é a CidadeAtiva? — CidadeAtiva",
  description:
    "Entenda o que é a CidadeAtiva: uma plataforma que conecta prefeituras e cidadãos para registrar problemas públicos, reconhecer quem colabora e ouvir a população nas decisões da cidade.",
};

export default function SobrePage() {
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
                href="/"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500 transition-colors mb-5 font-secondary"
              >
                ← Voltar para a página inicial
              </Link>
              <Title
                element="h1"
                content="O que é a CidadeAtiva?"
                className="font-secondary text-[clamp(32px,5vw,56px)] font-bold text-foreground"
              />
              <Paragraph
                content="A CidadeAtiva é uma plataforma web que conecta prefeituras e cidadãos com um único objetivo em comum: fazer da sua cidade um lugar melhor para se viver."
                className="mt-6 text-[#2a2f37] max-w-3xl mx-auto text-base md:text-lg"
              />
              <Paragraph
                content="Tornamos público e simples o registro de problemas urbanos, reconhecemos quem colabora com a cidade e damos voz à população nas decisões que afetam o dia a dia de cada bairro."
                className="mt-4 text-foreground/60 max-w-3xl mx-auto"
              />
            </FadeContainer>
          </div>
        </section>

        {/* ================================================================
            A PLATAFORMA / MISSÃO
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-[#F2F2F2]">
          <div className="w-full max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
              <ZoomContainer once className="rounded-2xl overflow-hidden shadow-xl border border-foreground/10 bg-primary-500 p-4">
                <Image
                  src={IMAGES.aboutSection}
                  alt="Tela da plataforma CidadeAtiva mostrando uma solicitação e o ranking Cidadão Legal"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
              </ZoomContainer>

              <div className="flex flex-col gap-5">
                <RevealContainer once>
                  <Title
                    element="h2"
                    content="Uma cidade construída em conjunto"
                    className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
                  />
                </RevealContainer>
                <RevealContainer once delay={1}>
                  <Paragraph
                    content="Muitos problemas da cidade demoram a ser resolvidos simplesmente porque não chegam a quem pode resolvê-los, ou porque o cidadão não tem como acompanhar o que está sendo feito."
                    className="text-[#2a2f37]"
                  />
                </RevealContainer>
                <RevealContainer once delay={2}>
                  <Paragraph
                    content="A CidadeAtiva resolve isso colocando prefeitura e população no mesmo lugar: tudo o que é registrado fica visível, o andamento é acompanhado por todos e a colaboração de cada cidadão é reconhecida."
                    className="text-[#2a2f37]"
                  />
                </RevealContainer>
                <RevealContainer once delay={3}>
                  <Paragraph
                    content="O resultado é uma cidade mais transparente, mais participativa e mais ativa na busca por soluções."
                    className="text-[#2a2f37]"
                  />
                </RevealContainer>
              </div>
            </div>
          </div>
        </Section>

        {/* ================================================================
            PILARES — como a plataforma funciona
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-background">
          <div className="w-full max-w-6xl mx-auto px-5">
            <RevealContainer once className="mb-3">
              <Title
                element="h2"
                content="Como a plataforma funciona"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>
            <RevealContainer once className="mb-10 max-w-3xl">
              <Subtitle
                element="h3"
                content="A CidadeAtiva reúne três recursos que se complementam para aproximar a cidade dos seus cidadãos."
                weight="regular"
                className="font-secondary text-foreground/60 text-base md:text-lg"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {aboutPillars.map((pillar, idx) => (
                <RevealContainer key={pillar.title} once delay={idx}>
                  <Link
                    href={pillar.href}
                    className="group flex h-full flex-col rounded-2xl border border-foreground/10 bg-[#F8F8F8] p-6 md:p-7 transition-colors hover:border-primary-500/40 hover:bg-white"
                  >
                    <span className="font-secondary text-3xl md:text-4xl font-bold text-primary-500 leading-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <Subtitle
                      element="h3"
                      content={pillar.title}
                      className="font-secondary text-foreground text-lg md:text-xl mt-3"
                    />
                    <Paragraph content={pillar.text} className="mt-2 text-[#2a2f37] flex-1" />
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 group-hover:text-primary-500 font-secondary">
                      Saber mais →
                    </span>
                  </Link>
                </RevealContainer>
              ))}
            </div>
          </div>
        </Section>

        {/* ================================================================
            PRINCÍPIOS
        ================================================================ */}
        <Section size="full" sectionClassName="py-14 md:py-20 bg-[#F2F2F2]">
          <div className="w-full max-w-6xl mx-auto px-5">
            <RevealContainer once className="mb-3">
              <Title
                element="h2"
                content="No que a gente acredita"
                className="font-secondary text-[clamp(24px,3.2vw,38px)] font-bold text-foreground"
              />
            </RevealContainer>
            <RevealContainer once className="mb-10 max-w-3xl">
              <Subtitle
                element="h3"
                content="Os princípios que guiam cada recurso da CidadeAtiva."
                weight="regular"
                className="font-secondary text-foreground/60 text-base md:text-lg"
              />
            </RevealContainer>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {aboutPrinciples.map((item, idx) => (
                <RevealContainer
                  key={item.title}
                  once
                  delay={idx}
                  className="rounded-2xl border border-foreground/10 bg-background p-6 md:p-7"
                >
                  <Subtitle
                    element="h3"
                    content={item.title}
                    className="font-secondary text-foreground text-lg md:text-xl"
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
              content="Faça parte da sua cidade"
              className="font-secondary text-[clamp(24px,3.2vw,40px)] font-bold text-white"
            />
            <Paragraph
              content="Cadastre situações, colabore com as soluções e participe das decisões. Ajude a fazer da sua cidade uma cidade melhor."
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
