import Image from "next/image";
import Link from "next/link";
import {
  FooterRoot,
  FooterTop,
  FooterColumn,
  FooterBottom,
} from "@/components/elements/Footer";
import { footerNavLinks, footerLegalLinks, IMAGES } from "@/mocks/cidadeAtiva";

/**
 * Rodapé compartilhado entre a landing page e as páginas internas.
 *
 * Usa os exports nomeados do Footer (FooterRoot, FooterTop, ...) em vez do
 * objeto composto `Footer.Root`. O Footer é um módulo "use client" e suas
 * propriedades estáticas não sobrevivem à fronteira server/client quando
 * importadas a partir de um Server Component.
 */
export default function SiteFooter() {
  return (
    <FooterRoot bordered={false} className="max-w-6xl mx-auto">
      <FooterTop columns={3}>
        <FooterColumn>
          <div className="flex flex-col gap-4 items-center sm:items-start">
            <Link href="/" aria-label="CidadeAtiva">
              <Image
                src={IMAGES.logo}
                alt="CidadeAtiva"
                width={160}
                height={44}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-foreground/90 text-xs max-w-[22ch] text-center sm:text-left">
              Uma cidade melhor depende de todos.
            </p>
          </div>
        </FooterColumn>

        <FooterColumn title="Navegue" items={footerNavLinks} />

        <FooterColumn title="Termos e políticas" items={footerLegalLinks} />
      </FooterTop>

      <FooterBottom bordered>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 w-full">
          <span className="text-foreground/90 text-xs">
            2026, Desenvolvido por 
          </span>
          <a
            href="https://www.plssistemas.com.br"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="PLS Sistemas"
            className="inline-flex items-center gap-1 text-xs text-primary-500 hover:text-primary-600 transition-colors"
          >
            PLS Sistemas
          </a>
        </div>
      </FooterBottom>
    </FooterRoot>
  );
}
