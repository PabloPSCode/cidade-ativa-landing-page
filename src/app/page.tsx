import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/elements/SiteHeader";
import SiteFooter from "@/components/elements/SiteFooter";
import { Section } from "@/components/elements/Section";
import FadeContainer from "@/components/animations-and-loading/FadeContainer";
import ScrollFrameSequence from "@/components/animations-and-loading/ScrollFrameSequence";
import ZoomContainer from "@/components/animations-and-loading/ZoomContainer";
import RevealContainer from "@/components/animations-and-loading/RevealContainer";
import Title from "@/components/typography/Title";
import Subtitle from "@/components/typography/Subtitle";
import Paragraph from "@/components/typography/Paragraph";
import { Accordeon } from "@/components/miscellaneous/Accordeon";
import { faqItems, IMAGES } from "@/mocks/cidadeAtiva";

const saberMaisClassName =
  "inline-flex items-center justify-center w-fit rounded-xl border-2 border-primary-500 text-primary-600 hover:bg-primary-500 hover:text-white transition-colors px-7 py-3 text-base font-semibold font-secondary";

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-background">
      <SiteHeader />

      <main id="top">
        {/* ================================================================
            HERO — sequência de quadros controlada pelo scroll (GSAP)
        ================================================================ */}
        <ScrollFrameSequence
          framesPath="/videos/citzens-frames"
          frameCount={145}
          scrollLengthVh={200}
        >
          <div className="absolute inset-0 bg-black/30" />
          <FadeContainer once className="relative z-10 w-full max-w-[840px] mx-auto">
            <div
              className="rounded-[30px] border border-white/20 px-8 py-12 md:px-20 md:py-16 text-center text-white shadow-2xl"
              style={{
                background: "rgba(8, 38, 20, 0.38)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              <Title
                element="h1"
                content="Desenvolvido para fazer da sua cidade uma cidade melhor"
                className="font-secondary text-[clamp(28px,4.5vw,52px)] font-bold leading-tight text-white"
              />
              <Paragraph
                content="Ajude a fazer da sua cidade uma cidade melhor."
                className="mt-6 mb-8 text-white/90 text-base md:text-xl max-w-[28ch] mx-auto"
              />
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-xl bg-primary-500 hover:bg-primary-600 transition-colors px-8 py-3 text-base font-semibold text-white font-secondary shadow-lg"
                >
                  Acessar plataforma
                </a>
                <Link
                  href="/#sobre"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-white/70 text-white hover:bg-white hover:text-foreground transition-colors px-8 py-3 text-base font-semibold font-secondary"
                >
                  Saber mais
                </Link>
              </div>
            </div>
          </FadeContainer>
        </ScrollFrameSequence>

        {/* ================================================================
            O QUE É A CIDADEATIVA
        ================================================================ */}
        <div id="sobre">
          <Section size="full" sectionClassName="py-16 md:py-24 bg-background">
            <div className="w-full max-w-6xl mx-auto px-5">
              <RevealContainer once className="text-center mb-12">
                <Title
                  element="h2"
                  content="O que é a CidadeAtiva?"
                  className="font-secondary text-[clamp(28px,3.8vw,46px)] font-bold text-foreground"
                />
              </RevealContainer>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
                <ZoomContainer once className="rounded-2xl overflow-hidden shadow-xl border border-foreground/10 bg-background">
                  <Image
                    src={IMAGES.aboutSection}
                    alt="Tela da plataforma CidadeAtiva mostrando uma solicitação e o ranking Cidadão Legal"
                    width={600}
                    height={450}
                    className="w-full h-auto"
                  />
                </ZoomContainer>

                <div className="flex flex-col gap-5">
                  <RevealContainer once delay={1}>
                    <Paragraph
                      content="A CidadeAtiva é uma plataforma web desenvolvida para conectar prefeituras e cidadãos com um único objetivo em comum: fazer da sua cidade uma cidade melhor para se viver."
                      className="text-[#2a2f37]"
                    />
                  </RevealContainer>
                  <RevealContainer once delay={2}>
                    <Paragraph
                      content="A plataforma torna possível e público o cadastro e acompanhamento de questões de ordem pública (solicitações) e estimula a adoção de boas práticas na sua cidade através do ranking Cidadão Legal."
                      className="text-[#2a2f37]"
                    />
                  </RevealContainer>
                  <RevealContainer once delay={3}>
                    <Paragraph
                      content="Sinta-se à vontade para cadastrar situações como lotes sujos, denúncias, insatisfações e situações semelhantes. Ajude a fazer da sua cidade uma cidade melhor."
                      className="text-[#2a2f37]"
                    />
                  </RevealContainer>
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* ================================================================
            SOLICITAÇÕES
        ================================================================ */}
        <div id="solicitacoes">
          <Section size="full" sectionClassName="py-16 md:py-24 bg-[#F2F2F2]">
            <div className="w-full max-w-6xl mx-auto px-5">
              <RevealContainer once className="text-center mb-4">
                <Title
                  element="h2"
                  content="Solicitações"
                  className="font-secondary text-[clamp(28px,3.8vw,46px)] font-bold text-foreground"
                />
              </RevealContainer>
              <RevealContainer once className="text-center mb-12 max-w-3xl mx-auto">
                <Subtitle
                  element="h3"
                  content="Solicitações funcionam como um chamado para registrar uma irregularidade ou uma situação que requer intervenção da prefeitura. Uma solicitação pode ser um buraco em via pública, denúncia de lote sujo, descarte incorreto e situações similares."
                  weight="regular"
                  className="font-secondary text-base md:text-lg leading-relaxed"
                />
              </RevealContainer>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
                <div className="flex flex-col gap-6 items-start">
                  <RevealContainer once delay={1}>
                    <Paragraph
                      content="Veja o passo a passo para cadastrar e resolver uma situação, o ciclo completo de uma solicitação e as regras que garantem transparência para toda a cidade."
                      className="text-[#2a2f37]"
                    />
                  </RevealContainer>
                  <RevealContainer once delay={2}>
                    <Link href="/solicitacoes" className={saberMaisClassName}>
                      Saber mais
                    </Link>
                  </RevealContainer>
                </div>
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
        </div>

        {/* ================================================================
            RANKING CIDADÃO LEGAL
        ================================================================ */}
        <div id="ranking">
          <Section size="full" sectionClassName="py-16 md:py-24 bg-background">
            <div className="w-full max-w-6xl mx-auto px-5">
              <RevealContainer once className="text-center mb-4">
                <Title
                  element="h2"
                  content="Ranking Cidadão Legal"
                  className="font-secondary text-[clamp(28px,3.8vw,46px)] font-bold text-foreground"
                />
              </RevealContainer>
              <RevealContainer once className="text-center mb-12 max-w-3xl mx-auto">
                <Subtitle
                  element="h3"
                  content="O Cidadão Legal é aquele cidadão que entende seu papel na sociedade e colabora com a prefeitura na missão de tornar a cidade um lugar melhor para se viver. Nada mais justo do que destacar essas pessoas, por isso desenvolvemos o Ranking Cidadão Legal."
                  weight="regular"
                  className="font-secondary text-base md:text-lg leading-relaxed"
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
                <div className="flex flex-col gap-6 items-start">
                  <RevealContainer once delay={1}>
                    <Paragraph
                      content="Entenda como os pontos são calculados, como o ranking é construído e como os cidadãos que mais colaboram são reconhecidos e premiados pela prefeitura."
                      className="text-[#2a2f37]"
                    />
                  </RevealContainer>
                  <RevealContainer once delay={2}>
                    <Link href="/cidadao-legal" className={saberMaisClassName}>
                      Saber mais
                    </Link>
                  </RevealContainer>
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* ================================================================
            ENQUETES
        ================================================================ */}
        <div id="enquetes">
          <Section size="full" sectionClassName="py-16 md:py-24 bg-[#F2F2F2]">
            <div className="w-full max-w-6xl mx-auto px-5">
              <RevealContainer once className="text-center mb-4">
                <Title
                  element="h2"
                  content="Enquetes"
                  className="font-secondary text-[clamp(28px,3.8vw,46px)] font-bold text-foreground"
                />
              </RevealContainer>
              <RevealContainer once className="text-center mb-12 max-w-3xl mx-auto">
                <Subtitle
                  element="h3"
                  content="As enquetes são consultas públicas criadas pela prefeitura para ouvir a população nas decisões da cidade. Em poucos segundos, cada cidadão dá sua opinião e ajuda a definir as prioridades do lugar onde vive."
                  weight="regular"
                  className="font-secondary text-base md:text-lg leading-relaxed"
                />
              </RevealContainer>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
                <div className="flex flex-col gap-6 items-start">
                  <RevealContainer once delay={1}>
                    <Paragraph
                      content="Veja como uma enquete é criada, como a votação acontece e como os resultados públicos ajudam a prefeitura a investir no que a cidade realmente precisa."
                      className="text-[#2a2f37]"
                    />
                  </RevealContainer>
                  <RevealContainer once delay={2}>
                    <Link href="/enquetes" className={saberMaisClassName}>
                      Saber mais
                    </Link>
                  </RevealContainer>
                </div>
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
        </div>

        {/* ================================================================
            DÚVIDAS / FAQ
        ================================================================ */}
        <div id="duvidas">
          <Section size="full" sectionClassName="py-16 md:py-24 bg-background">
            <div className="w-full max-w-5xl mx-auto px-5">
              <RevealContainer once className="text-center mb-3">
                <Title
                  element="h2"
                  content="Ficou com alguma dúvida?"
                  className="font-secondary text-[clamp(28px,3.8vw,46px)] font-bold text-foreground"
                />
              </RevealContainer>
              <RevealContainer once className="text-center mb-10">
                <Subtitle
                  element="h3"
                  content="Veja abaixo as perguntas mais comuns."
                  weight="regular"
                  className="font-secondary text-base md:text-lg"
                />
              </RevealContainer>

              <ZoomContainer once visibilityAmount={0.15}>
                <Accordeon
                  questions={faqItems}
                  allowMultiple={false}
                  defaultOpen={[0]}
                  maxWidthClassName="max-w-3xl"
                  className="mx-auto"
                />
              </ZoomContainer>
            </div>
          </Section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
