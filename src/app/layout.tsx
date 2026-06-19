/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
//@ts-ignore
import "../styles/globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CidadeAtiva — Uma cidade melhor depende de todos",
  description:
    "A CidadeAtiva é uma plataforma web desenvolvida para conectar prefeituras e cidadãos com um único objetivo em comum: fazer da sua cidade uma cidade melhor para se viver.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${montserrat.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
