"use client";

import LandingHeader from "@/components/elements/LandingHeader";
import { IMAGES, navLinks } from "@/mocks/cidadeAtiva";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/**
 * Cabeçalho compartilhado entre a landing page e as páginas internas
 * (Solicitações e Cidadão Legal). Os links de navegação apontam para as
 * âncoras da home (ex.: `/#sobre`), funcionando a partir de qualquer página.
 */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    <div className="fixed top-0 left-0 right-0 z-50">
      <LandingHeader.Root sticky={false} bordered>
        <LandingHeader.Left>
          <Link href="/" aria-label="CidadeAtiva — início" className="flex items-center">
            <Image
              src={IMAGES.logo}
              alt="CidadeAtiva"
              width={160}
              height={44}
              className="h-9 w-auto"
            />
          </Link>
        </LandingHeader.Left>

        <LandingHeader.Center>
          <LandingHeader.Nav>
            {navLinks.map((link) => (
              <LandingHeader.Nav.Item key={link.href} href={link.href}>
                {link.label}
              </LandingHeader.Nav.Item>
            ))}
          </LandingHeader.Nav>
        </LandingHeader.Center>

        <LandingHeader.Right>
          <a
            href="https://cidadeativaplataforma.plssistemas.com.br/"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-primary-500 hover:bg-primary-600 transition-colors px-4 py-2 text-sm font-semibold text-white font-secondary"
          >
            Acessar plataforma
          </a>
          <LandingHeader.MobileMenuToggle
            open={menuOpen}
            onToggle={((open: boolean) => setMenuOpen(open)) as never}
          />
        </LandingHeader.Right>
      </LandingHeader.Root>

      <LandingHeader.MobileMenuPanel
        open={menuOpen}
        cta={
          <a
            href="https://cidadeativaplataforma.plssistemas.com.br/"
            className="flex w-full items-center justify-center rounded-lg bg-primary-500 hover:bg-primary-600 transition-colors px-4 py-3 text-sm font-semibold text-white font-secondary mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Acessar plataforma
          </a>
        }
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block py-2 text-foreground/80 hover:text-foreground font-medium text-base"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </LandingHeader.MobileMenuPanel>
    </div>

    {/* Spacer mantém o conteúdo na posição original, já que o header é fixed. */}
    <div aria-hidden className="h-[72px]" />
    </>
  );
}
