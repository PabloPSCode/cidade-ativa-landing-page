import type { QuestionItem } from "@/components/miscellaneous/Accordeon";

export const faqItems: QuestionItem[] = [
  {
    question: "A CidadeAtiva é gratuita para os cidadãos?",
    answer:
      "Sim. Qualquer cidadão pode criar uma conta, cadastrar solicitações e acompanhar o andamento das situações da sua cidade sem nenhum custo.",
  },
  {
    question: "Como faço para cadastrar uma solicitação?",
    answer:
      'Acesse a plataforma, clique em "Nova solicitação" e informe um título, uma descrição e ao menos uma foto que comprove a situação. Em poucos passos sua solicitação fica disponível para consulta pública.',
  },
  {
    question: "Quem resolve as situações cadastradas?",
    answer:
      "A própria prefeitura ou qualquer cidadão pode colaborar para a resolução. Basta anexar uma foto que comprove que a situação foi resolvida e marcá-la como concluída.",
  },
  {
    question: "Como funcionam os pontos do Ranking Cidadão Legal?",
    answer:
      "A cada ação resolvida a plataforma computa pontos de acordo com os valores atribuídos pela prefeitura. Os cidadãos com mais pontos sobem no ranking e podem ser premiados.",
  },
  {
    question: "O que são as enquetes da CidadeAtiva?",
    answer:
      "As enquetes são consultas públicas criadas pela prefeitura para ouvir a população nas decisões da cidade. A partir de uma pergunta com opções de resposta, cada cidadão registra seu voto e ajuda a definir as prioridades do lugar onde vive.",
  },
  {
    question: "Como participo de uma enquete?",
    answer:
      "Basta acessar a plataforma pelo celular ou computador, abrir a enquete disponível e escolher a sua opção. A participação leva apenas alguns segundos e os resultados são exibidos publicamente em tempo real, dentro do prazo definido pela prefeitura.",
  },
  {
    question: "Minhas informações ficam públicas?",
    answer:
      "O acompanhamento das solicitações é público para garantir transparência, mas seus dados pessoais são tratados conforme a nossa Política de Privacidade.",
  },
];

export interface StepItem {
  number: string;
  text: string;
}

export const solicitacoesSteps: StepItem[] = [
  {
    number: "1",
    text: "Cadastre uma nova solicitação fornecendo um título, uma descrição e pelo menos uma foto que comprove a situação. Uma situação pode ser um lote sujo, vandalismo, denúncias ou qualquer outro problema de ordem pública.",
  },
  {
    number: "2",
    text: 'A solicitação cadastrada será listada e classificada como "Não resolvida" e seu acompanhamento ficará disponível para consulta pública.',
  },
  {
    number: "3",
    text: "A plataforma começa a contabilizar há quantos dias a situação está em aberto para reforçar o compromisso público com a resolução da situação.",
  },
  {
    number: "4",
    text: 'Para resolver a situação basta anexar pelo menos uma foto que comprove que a situação foi de fato resolvida e clicar em "Resolver situação" e pronto! A situação será automaticamente classificada como resolvida.',
  },
];

export const rankingSteps: StepItem[] = [
  {
    number: "1",
    text: "Cadastre uma nova solicitação fornecendo um título, uma descrição e pelo menos uma foto que comprove a situação. Uma situação pode ser um lote sujo, vandalismo, denúncias ou qualquer outro problema de ordem pública.",
  },
  {
    number: "2",
    text: 'Colabore para a resolução da situação anexando pelo menos uma foto que comprove que a situação foi de fato resolvida e clicando em "Resolver situação" e pronto!',
  },
  {
    number: "3",
    text: "A plataforma irá computar os pontos de acordo com os valores atribuídos àquela ação, que pode variar de acordo com as necessidades da sua cidade.",
  },
  {
    number: "4",
    text: "Pronto! Os cidadãos com maiores pontuações serão classificados e posicionados de acordo com o número de ações e pontos acumulados. Opcionalmente a prefeitura poderá premiar esses cidadãos.",
  },
];

export const enquetesSteps: StepItem[] = [
  {
    number: "1",
    text: "A prefeitura cria uma enquete pública com uma pergunta clara e as opções de resposta, como “Qual área da cidade mais precisa de melhorias?”.",
  },
  {
    number: "2",
    text: "A enquete fica disponível na plataforma para toda a população, com prazo definido para participação e total transparência.",
  },
  {
    number: "3",
    text: "Cada cidadão registra o seu voto de forma simples e rápida, direto pelo celular ou pelo computador.",
  },
  {
    number: "4",
    text: "Os resultados são atualizados e exibidos publicamente em tempo real, ajudando a prefeitura a tomar decisões alinhadas com a vontade da cidade.",
  },
];

export interface InfoItem {
  title: string;
  text: string;
}

/* ----------------------------- Solicitações ----------------------------- */

/** Ciclo de vida de uma solicitação (espelha o enum SolicitationStatus da API). */
export const solicitacaoStatuses: InfoItem[] = [
  {
    title: "Não resolvida",
    text: "Status inicial de toda solicitação recém-cadastrada. A situação está registrada, é pública e aguarda uma intervenção.",
  },
  {
    title: "Em andamento",
    text: "A prefeitura ou um cidadão já está atuando na situação. O acompanhamento continua público enquanto a resolução é executada.",
  },
  {
    title: "Resolvida",
    text: "A situação foi solucionada e comprovada com pelo menos uma foto. A plataforma registra automaticamente a data da resolução.",
  },
  {
    title: "Desconsiderada",
    text: "Solicitações duplicadas, indevidas ou que não procedem podem ser desconsideradas pela administração, mantendo o histórico transparente.",
  },
];

/** Regras de negócio das solicitações (derivadas das RF/RN da API). */
export const solicitacaoRules: string[] = [
  "Cada solicitação recebe um número de protocolo único e sequencial para acompanhamento público.",
  "Toda solicitação pertence a um tipo (buraco em via pública, lote sujo, descarte incorreto, vandalismo, entre outros) com uma pontuação própria definida pela prefeitura.",
  "Cidadãos comuns podem manter até 3 solicitações em aberto ao mesmo tempo. Ao resolver uma delas, podem cadastrar novas.",
  "Para resolver uma situação é obrigatório anexar pelo menos uma foto que comprove a resolução.",
  "Ao ser resolvida, a solicitação muda automaticamente para o status “Resolvida” e tem a data da resolução registrada.",
];

/* ----------------------------- Cidadão Legal ----------------------------- */

/** Como a pontuação do ranking é construída (cool actions / done cool actions). */
export const cidadaoLegalPoints: InfoItem[] = [
  {
    title: "Cada tipo de situação vale pontos",
    text: "A prefeitura define quantos pontos cada tipo de situação resolvida vale, de acordo com as prioridades e necessidades da cidade.",
  },
  {
    title: "Resolver gera pontuação",
    text: "Ao colaborar para a resolução de uma situação e comprovar com foto, os pontos correspondentes são automaticamente creditados ao cidadão.",
  },
  {
    title: "O ranking ordena os cidadãos",
    text: "Os cidadãos são posicionados de acordo com o total de ações realizadas e pontos acumulados ao longo do tempo.",
  },
  {
    title: "Reconhecimento e premiação",
    text: "Os cidadãos mais bem colocados ganham destaque e, opcionalmente, podem ser premiados pela prefeitura.",
  },
];

/* ------------------------------- Enquetes ------------------------------- */

/** Por que as enquetes existem e o que elas trazem para a cidade. */
export const enqueteFeatures: InfoItem[] = [
  {
    title: "A população é ouvida",
    text: "As enquetes dão voz ao cidadão nas decisões da cidade, aproximando a prefeitura de quem vive o dia a dia de cada bairro.",
  },
  {
    title: "Participação simples",
    text: "Votar leva apenas alguns segundos. Sem burocracia, qualquer cidadão pode opinar direto pelo celular ou computador.",
  },
  {
    title: "Resultados transparentes",
    text: "A apuração é pública e exibida em tempo real, garantindo que todos acompanhem o que a cidade está escolhendo.",
  },
  {
    title: "Decisões mais acertadas",
    text: "Com o retorno direto da população, a prefeitura prioriza investimentos e ações de acordo com o que a cidade realmente precisa.",
  },
];

/* --------------------------------- Sobre -------------------------------- */

export interface PillarItem {
  title: string;
  text: string;
  href: string;
}

/** Os três pilares da plataforma, cada um com link para sua página detalhada. */
export const aboutPillars: PillarItem[] = [
  {
    title: "Solicitações",
    text: "Cidadãos registram publicamente problemas de ordem pública — buracos em vias, lotes sujos, descarte incorreto, vandalismo — e acompanham a resolução com total transparência.",
    href: "/solicitacoes",
  },
  {
    title: "Ranking Cidadão Legal",
    text: "Quem colabora para resolver as situações da cidade acumula pontos, sobe no ranking e pode ser reconhecido e premiado pela prefeitura.",
    href: "/cidadao-legal",
  },
  {
    title: "Enquetes",
    text: "Consultas públicas em que a prefeitura ouve a população e cada cidadão ajuda a definir, com o seu voto, as prioridades da cidade.",
    href: "/enquetes",
  },
];

/** Princípios que orientam a plataforma. */
export const aboutPrinciples: InfoItem[] = [
  {
    title: "Gratuita",
    text: "Qualquer cidadão pode criar uma conta e usar todos os recursos da plataforma sem nenhum custo.",
  },
  {
    title: "Transparente",
    text: "Solicitações, resoluções e resultados de enquetes são públicos, garantindo acompanhamento por toda a cidade.",
  },
  {
    title: "Colaborativa",
    text: "Prefeitura e cidadãos atuam juntos: qualquer pessoa pode registrar e ajudar a resolver as situações do município.",
  },
  {
    title: "Participativa",
    text: "A população tem voz ativa nas decisões, ajudando a definir para onde vão os esforços e investimentos da cidade.",
  },
];

export interface NavLinkItem {
  href: string;
  label: string;
}

export const navLinks: NavLinkItem[] = [
  { href: "/solicitacoes", label: "Solicitações" },
  { href: "/cidadao-legal", label: "Cidadão Legal" },
  { href: "/enquetes", label: "Enquetes" },
  { href: "/#duvidas", label: "Dúvidas" },
];

export const footerNavLinks = [
  { label: "O que é a CidadeAtiva?", href: "/sobre" },
  { label: "Solicitações", href: "/solicitacoes" },
  { label: "Cidadão Legal", href: "/cidadao-legal" },
  { label: "Enquetes", href: "/enquetes" },
  { label: "Dúvidas", href: "/#duvidas" },
];

export const footerLegalLinks = [
  { label: "Política de Privacidade", href: "/politica-de-privacidade" },
  { label: "Termos de Uso", href: "/termos-de-uso" },
];

export const IMAGES = {
  heroBg: "/images/hero_section.png",
  logo: "/images/logo_text.png",
  logoIcon: "/images/logo.png",
  aboutSection: "/images/about_section.png",
  solicitacoesSection: "/images/hero_section.png",
  rankingSection: "/images/ranking_section.png",
  enquetesSection: "/images/polls_section.png",
  plsLogo: "/images/logo_pls.png",
};
