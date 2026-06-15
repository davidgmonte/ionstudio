/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {
  MonitorSmartphone,
  LayoutTemplate,
  Zap,
  Rocket,
  PenTool,
  BarChart3,
  ChevronRight,
  CheckCircle2,
  Star,
  StarHalf,
} from "lucide-react";

const REVIEWS = [
  {
    text: "Gostei muito do trabalho. Entenderam bem o que a gente precisava e entregaram no prazo. O site novo ficou bem mais rápido e com uma cara muito profissional.",
    author: "Caio V.",
    img: "men/32.jpg",
    rating: 5,
  },
  {
    text: "Excelente equipe. O atendimento foi super transparente. Conseguiram modernizar nosso site inteiro sem perder a essência da marca que a gente já tinha há quase 10 anos.",
    author: "Mariana S.",
    img: "women/44.jpg",
    rating: 5,
  },
  {
    text: "Trabalho impecável. A gente estava com muita dificuldade de aprovar o design das nossas páginas com outras agências porque ninguém pegava a ideia do nicho, mas aqui foi bem rápido.",
    author: "Pedro M.",
    img: "men/46.jpg",
    rating: 4.5,
  },
  {
    text: "O site institucional ficou ótimo e o suporte deles pós-entrega ajuda bastante. Indico para qualquer empreendedor que precise de um trabalho sério e sem enrolação.",
    author: "Joana B.",
    img: "women/68.jpg",
    rating: 5,
  },
  {
    text: "Eles dão muita atenção aos detalhes, percebe-se que a equipe é capacitada. Nossa loja virtual melhorou a usabilidade drasticamente e os clientes elogiaram bastante.",
    author: "Lucas R.",
    img: "men/22.jpg",
    rating: 5,
  },
  {
    text: "Sem dúvida, um investimento que valeu a pena. Fizeram o redesign completo do nosso site e a melhora na navegação e velocidade é sentida no mesmo dia.",
    author: "Rafael C.",
    img: "men/85.jpg",
    rating: 4.5,
  },
  {
    text: "São muito profissionais na condução. Entregaram exatamente o que prometeram desde a primeira reunião e o visual das páginas ficou nota 10. Foi uma ótima escolha.",
    author: "Camila T.",
    img: "women/33.jpg",
    rating: 5,
  },
  {
    text: "Parceria muito firme. A comunicação sempre foi direta e o desenvolvimento da nossa página saiu redondinho. O layout superou a expectativa da diretoria aqui dentro.",
    author: "Gabriel L.",
    img: "men/60.jpg",
    rating: 5,
  },
  {
    text: "Gostei da agilidade deles em resolver os poucos ajustes que a gente pediu ao longo da entrega. Acabaram o site alguns dias antes do prazo estipulado no cronograma.",
    author: "Fernanda P.",
    img: "women/25.jpg",
    rating: 4.5,
  },
  {
    text: "O pessoal é muito atencioso. Tiveram paciência para explicar cada etapa da criação do nosso site pra gente. O resultado final ficou muito funcional, limpo e atrativo.",
    author: "Thiago H.",
    img: "men/11.jpg",
    rating: 5,
  },
  {
    text: "O que eu valorizo mais é quem cumpre prazo, e eles fizeram isso muito bem. A estrutura do nosso catálogo online ficou limpa e intuitiva. Estão de parabéns de verdade.",
    author: "Beatriz M.",
    img: "women/14.jpg",
    rating: 5,
  },
  {
    text: "Sinceramente, no começo achei o processo diferente do padrão que tem por aí, mas o resultado fala sozinho. A landing page nova que eles fizeram já rendeu bons frutos comerciais.",
    author: "Vitor S.",
    img: "men/55.jpg",
    rating: 4.5,
  },
];

const PORTFOLIO_ITEMS = [
  {
    name: "Nexus CRM",
    bgImg:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    description:
      "Modernizamos o painel de controle e a landing page dessa startup. Reduzimos a poluição visual, o que ajudou estruturalmente a aumentar a taxa de geração de leads no primeiro mês de lançamento.",
    category: "Plataforma SaaS",
    tags: ["Site Institucional", "UI/UX"],
  },
  {
    name: "Lumina Bank",
    bgImg:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    description:
      "Uma fintech emergente que precisava de uma vitrine digital que passasse total confiança. Entregamos um site premium para captação, comunicando solidez e tecnologia de ponta aos novos clientes.",
    category: "Fintech Premium",
    tags: ["Web Design", "Conversão"],
  },
  {
    name: "Haus Arquitetura",
    bgImg:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    description:
      "Para este escritório boutique, nosso foco foi criar um portfólio digital veloz que refletisse a elegância de seus projetos físicos. Minimalismo puro com foco total em tipografia fina e fotografia.",
    category: "Escritório de Design",
    tags: ["Institucional", "Branding"],
  },
  {
    name: "Aura Beauty",
    bgImg:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    description:
      "Redesenhamos a loja virtual dessa marca de cosméticos independente buscando alta performance. O tempo de carregamento no celular despencou e a conversão de vendas diretas aumentou em 35%.",
    category: "E-Commerce",
    tags: ["UX Strategy", "E-commerce"],
  },
  {
    name: "Carbon Logística",
    bgImg:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    description:
      "Transformamos a presença digital deles com um site institucional robusto focado em autoridade corporativa B2B. O design agora reflete perfeitamente a capacidade operacional em larga escala da empresa.",
    category: "Logística SaaS",
    tags: ["UX Strategy", "B2B Website"],
  },
  {
    name: "Elevate Software",
    bgImg:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    description:
      "Atuamos na reestruturação completa da página de vendas desse software de gestão. Criamos módulos detalhados de features e reescrevemos o fluxo para direcionar o cliente direto para o agendamento.",
    category: "Software B2B",
    tags: ["Landing Page", "Performance"],
  },
];

export default function App() {
  return (
    <div className="bg-gray-950 text-white overflow-x-hidden relative font-sans selection:bg-[#ad5afe]/30">
      {/* Background ambient light */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-violet-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* HERO WRAPPER */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col min-h-screen relative z-10 w-full mb-12 lg:mb-0">
        {/* Navbar */}
        <nav className="flex items-center justify-between py-6 lg:py-8 opacity-0 animate-fade-in">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-8 h-8 rounded-md bg-gradient-to-tr from-[#00f2fe] to-violet-500 p-[1px] shadow-lg group-hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] transition-all">
              <div className="w-full h-full bg-gray-950 rounded-[5px] flex items-center justify-center">
                <div className="w-4 h-4 bg-gradient-to-tr from-[#00f2fe] to-violet-500 rounded-sm"></div>
              </div>
            </div>
            <div className="text-xl md:text-2xl font-heading font-black tracking-tight leading-none flex items-center gap-1.5 mt-1 uppercase">
              ÍON <span className="text-violet-500 italic">STUDIO</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-[0.7rem] font-bold tracking-widest uppercase text-gray-400">
            <a
              href="#portfolio"
              className="hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-violet-500 after:transition-all hover:after:w-full"
            >
              Portfólio
            </a>
            <a
              href="#servicos"
              className="hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-violet-500 after:transition-all hover:after:w-full"
            >
              Serviços
            </a>
            <a
              href="#metodo"
              className="hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-violet-500 after:transition-all hover:after:w-full"
            >
              Método
            </a>
          </div>

          <a
            href="https://wa.me/5511914786350?text=Ol%C3%A1%2C%20%C3%8Don%20Studio.%20Meu%20neg%C3%B3cio%20precisa%20de%20um%20design%20%C3%A0%20altura%20da%20minha%20autoridade%20no%20mercado.%20Prontos%20para%20estruturar%20meu%20projeto%20premium%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex rounded-full border border-gray-700 bg-transparent px-6 py-2.5 text-[0.7rem] font-bold uppercase tracking-widest text-white transition-all hover:bg-white/10 hover:border-gray-500 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Fale Conosco
          </a>
        </nav>

        {/* Hero Section */}
        <main className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-6 md:gap-8 items-center sm:items-start lg:items-center pt-6 md:pt-10 pb-12 sm:pb-16">
          {/* Left Column - Content */}
          <div className="flex flex-col items-start xl:max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-3 sm:px-4 py-1.5 backdrop-blur-sm mb-6 sm:mb-8 opacity-0 animate-fade-in-up delay-100 hover:border-violet-500/30 transition-colors cursor-default">
              <div className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa] animate-pulse"></div>
              <span className="text-[0.6rem] sm:text-[0.65rem] md:text-xs font-bold uppercase tracking-wider text-violet-400">
                Líder em alta performance na américa latina
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-heading flex flex-col text-[3rem] leading-[0.95] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6rem] xl:text-[7rem] font-black uppercase sm:leading-[0.9] tracking-tighter mb-6 sm:mb-8 opacity-0 animate-fade-in-up delay-200">
              <span className="text-white hover:text-gray-200 transition-colors">
                Design
              </span>
              <span className="text-white hover:text-gray-200 transition-colors">
                Que Vende.
              </span>
              <span className="text-violet-500 italic drop-shadow-[0_0_25px_rgba(139,92,246,0.4)] pr-2 sm:pr-4">
                Autoridade
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mb-8 sm:mb-10 font-medium opacity-0 animate-fade-in-up delay-300">
              Mais do que estética, entregamos conversão implacável. Criamos
              experiências digitais premium que posicionam sua marca como a
              única escolha lógica do seu mercado.
            </p>

            {/* CTA & Stats */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-8 w-full sm:w-auto opacity-0 animate-fade-in-up delay-400">
              <a
                href="https://wa.me/5511914786350?text=Ol%C3%A1%2C%20%C3%8Don%20Studio.%20Meu%20neg%C3%B3cio%20precisa%20de%20um%20design%20%C3%A0%20altura%20da%20minha%20autoridade%20no%20mercado.%20Prontos%20para%20estruturar%20meu%20projeto%20premium%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-700 px-6 sm:px-10 py-4 sm:py-5 text-[0.8rem] sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.6)] transition-all hover:-translate-y-1 duration-300 active:scale-95"
              >
                Inicie seu projeto premium
              </a>

              <div className="flex flex-row sm:flex-col justify-center sm:justify-start items-center sm:items-start text-xs text-gray-400 font-medium text-center sm:text-left leading-relaxed gap-3 sm:gap-1 w-full sm:w-auto mt-4 sm:mt-0">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]"></div>
                  +500 Projetos Entregues
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]"></div>
                  Satisfação 99.8%
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Graphic */}
          <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[450px] mx-auto sm:ml-auto sm:mr-0 aspect-[9/13] mt-10 sm:mt-0 opacity-0 animate-fade-in-up delay-500">
            {/* Glow behind dashboard */}
            <div className="absolute top-1/4 left-5 sm:left-10 w-48 sm:w-64 h-48 sm:h-64 bg-violet-600/20 blur-[80px] sm:blur-[100px] -z-10 rounded-full pointer-events-none"></div>

            {/* Main Dark Dashboard Card */}
            <div className="absolute inset-y-6 sm:inset-y-8 right-2 sm:right-4 left-6 sm:left-12 rounded-[1.5rem] sm:rounded-[2rem] bg-[#0f111a] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden z-10 animate-float transition-colors hover:bg-[#151828] hover:border-violet-500/40 will-change-transform">
              {/* Fake Window Header */}
              <div className="px-4 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5 flex gap-2 border-b border-white/5 bg-white/[0.01]">
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-red-400/80 border border-red-500/40 shadow-[0_0_8px_rgba(248,113,113,0.3)] hover:scale-110 transition-transform"></div>
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-yellow-400/80 border border-yellow-500/40 shadow-[0_0_8px_rgba(250,204,21,0.3)] hover:scale-110 transition-transform"></div>
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-green-400/80 border border-green-500/40 shadow-[0_0_8px_rgba(74,222,128,0.3)] hover:scale-110 transition-transform"></div>
              </div>

              {/* Wireframe UI Elements */}
              <div className="flex-1 px-4 sm:px-6 pt-6 sm:pt-8 pb-5 sm:pb-6 flex flex-col gap-3 sm:gap-4">
                {/* Top Hero block */}
                <div className="w-full h-24 sm:h-36 rounded-[1rem] sm:rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.02] shadow-inner relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
                </div>

                {/* Data bars */}
                <div className="flex items-end gap-1.5 sm:gap-2 h-16 sm:h-20 px-1 sm:px-2 mt-2">
                  <div className="w-full bg-violet-500/20 border-t-2 border-violet-500 rounded-t-sm h-[40%] hover:h-[50%] transition-all duration-300"></div>
                  <div className="w-full bg-violet-500/20 border-t-2 border-violet-500 rounded-t-sm h-[65%] hover:h-[70%] transition-all duration-300 delay-75"></div>
                  <div className="w-full bg-violet-500/20 border-t-2 border-violet-500 rounded-t-sm h-[50%] hover:h-[80%] transition-all duration-300 delay-100"></div>
                  <div className="w-full bg-blue-500/20 border-t-2 border-blue-500 rounded-t-sm h-[90%] hover:h-[95%] transition-all duration-300 delay-150"></div>
                  <div className="w-full bg-violet-500/20 border-t-2 border-violet-500 rounded-t-sm h-[75%] hover:h-[85%] transition-all duration-300 delay-200"></div>
                  <div className="w-full bg-cyan-500/20 border-t-2 border-cyan-400 rounded-t-sm h-[100%] shadow-[0_0_15px_rgba(34,211,238,0.4)]"></div>
                </div>

                {/* Three small columns */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-3 sm:mt-4">
                  <div className="h-14 sm:h-20 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/[0.03] hover:bg-white/[0.04] transition-colors"></div>
                  <div className="h-14 sm:h-20 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/[0.03] hover:bg-white/[0.04] transition-colors"></div>
                  <div className="h-14 sm:h-20 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/[0.03] hover:bg-white/[0.04] transition-colors"></div>
                </div>
              </div>
            </div>

            {/* Overlapping Glass Element (Left) */}
            <div className="absolute left-8 sm:left-6 lg:left-4 top-1/2 -translate-y-[60%] z-20">
              <div className="w-16 sm:w-20 lg:w-24 h-48 sm:h-56 lg:h-64 bg-[#0f111a] border border-white/10 shadow-2xl rounded-2xl animate-float-delayed will-change-transform flex flex-col items-center py-4 sm:py-6 gap-3 sm:gap-4 transition-colors hover:bg-[#151828] hover:border-violet-500/40">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/30 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <div className="w-3 h-3 sm:w-5 sm:h-5 rounded-sm bg-white/80"></div>
                </div>
                <div className="w-6 sm:w-10 h-1.5 sm:h-2 rounded-full bg-white/20 mt-2 sm:mt-4"></div>
                <div className="w-10 sm:w-14 h-1.5 sm:h-2 rounded-full bg-white/10"></div>
                <div className="w-5 sm:w-8 h-1.5 sm:h-2 rounded-full bg-white/10"></div>
              </div>
            </div>

            {/* Real Time Analytics Small Card */}
            <div className="absolute space-y-1 sm:space-y-0 right-0 sm:-right-4 lg:-right-8 bottom-6 sm:bottom-10 lg:bottom-16 rounded-xl sm:rounded-2xl bg-[#0f111a] border border-white/10 p-3 sm:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.8)] z-30 w-[140px] sm:w-[170px] lg:w-[190px] opacity-0 animate-fade-in-right transition-all duration-200 hover:bg-[#151828] hover:border-violet-500/40 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] hover:z-40">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 animate-pulse"></div>
                <h3 className="text-gray-400 text-[0.55rem] sm:text-[0.6rem] font-bold tracking-widest uppercase">
                  Live Data
                </h3>
              </div>
              <div className="text-[1.8rem] sm:text-[2.6rem] font-heading font-black text-white leading-none tracking-tighter sm:mb-1 relative inline-block">
                +148
                <span className="text-sm sm:text-xl text-violet-400 absolute top-0.5 sm:top-1 -right-3 sm:-right-4">
                  %
                </span>
              </div>
              <div className="text-[0.55rem] sm:text-[0.65rem] text-gray-400 font-medium mt-1 sm:mt-2 border-t border-white/5 pt-1 sm:pt-2 leading-tight">
                Aumento em conversão.
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Avaliações de Clientes VIP */}
      <section className="relative w-full py-24 sm:py-32 z-20 overflow-hidden flex flex-col opacity-0 animate-fade-in-up [animation-delay:800ms] [animation-fill-mode:forwards] border-t border-white/10">
        {/* Fade out edges */}
        <div className="absolute inset-y-0 left-0 w-8 sm:w-20 lg:w-32 bg-gradient-to-r from-gray-950 to-transparent z-30 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-8 sm:w-20 lg:w-32 bg-gradient-to-l from-gray-950 to-transparent z-30 pointer-events-none"></div>

        <style>{`
            @keyframes scroll-reviews {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll-reviews {
              animation: scroll-reviews 60s linear infinite;
              will-change: transform;
            }
            .animate-scroll-reviews:hover {
              animation-play-state: paused;
            }
          `}</style>

        <div className="flex w-max animate-scroll-reviews">
          {[...REVIEWS, ...REVIEWS].map((review, idx) => (
            <div
              key={idx}
              className="shrink-0 w-[260px] sm:w-[320px] p-5 sm:p-6 rounded-3xl mx-2 sm:mx-3 border border-white/10 bg-[#0f111a] flex flex-col shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:bg-[#151828] hover:border-violet-500/40 hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] hover:-translate-y-2 cursor-default whitespace-normal"
            >
              <div className="flex gap-[3px] mb-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={`star-${i}`} className="relative">
                    {/* Empty star as a gray base */}
                    <Star className="w-3.5 h-3.5 text-gray-700 fill-gray-700" />

                    {/* Full star overlay */}
                    {review.rating >= i + 1 && (
                      <div className="absolute top-0 left-0 overflow-hidden w-full">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 max-w-none" />
                      </div>
                    )}

                    {/* Half star overlay using width 50% & overflow hidden */}
                    {review.rating > i && review.rating < i + 1 && (
                      <div className="absolute top-0 left-0 overflow-hidden w-[50%]">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 max-w-none" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-gray-300 text-xs sm:text-[13px] font-medium leading-relaxed italic flex-1 flex items-start">
                "{review.text}"
              </p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/5">
                <img
                  src={`https://randomuser.me/api/portraits/${review.img}`}
                  alt={review.author}
                  className="w-9 h-9 rounded-full border border-white/10 object-cover shadow-inner bg-slate-800"
                />
                <span className="text-xs sm:text-[13px] font-bold text-white tracking-wide">
                  {review.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section
        id="portfolio"
        className="relative py-24 sm:py-32 w-full z-10 overflow-hidden bg-transparent border-t border-white/10"
      >
        <div className="flex flex-col items-center mb-16 px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-3 py-1 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
            <span className="text-[0.65rem] font-bold uppercase tracking-widest text-violet-400">
              Casos de Sucesso Reais
            </span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-center">
            Nosso{" "}
            <span className="text-violet-500 italic drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              Portfólio
            </span>
          </h2>
          <p className="text-gray-400 mt-6 text-center max-w-2xl text-sm sm:text-base leading-relaxed font-medium">
            Trabalhamos com marcas que revolucionaram seus setores. Aplicamos
            engenharia de conversão e web design premium para elevar o padrão
            dos gigantes do mercado global.
          </p>
        </div>

        <div className="relative w-full overflow-hidden flex flex-col pb-4">
          <div className="absolute inset-y-0 left-0 w-12 sm:w-24 lg:w-40 bg-gradient-to-r from-gray-950 to-transparent z-30 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-12 sm:w-24 lg:w-40 bg-gradient-to-l from-gray-950 to-transparent z-30 pointer-events-none"></div>

          <style>{`
            @keyframes scroll-portfolio {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll-portfolio {
              animation: scroll-portfolio 80s linear infinite;
              will-change: transform;
            }
            .animate-scroll-portfolio:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="flex w-max animate-scroll-portfolio py-4">
            {[...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS].map((item, idx) => (
              <div
                key={idx}
                className="shrink-0 w-[280px] sm:w-[420px] group/item relative rounded-[2rem] bg-[#0f111a] border border-white/10 overflow-hidden hover:border-violet-500/40 transition-all duration-300 hover:bg-[#151828] shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] hover:-translate-y-2 flex flex-col mx-3 sm:mx-4 cursor-default whitespace-normal"
              >
                <div className="h-48 sm:h-64 w-full relative overflow-hidden flex items-center justify-center bg-gray-900 border-b border-white/5">
                  <img
                    src={item.bgImg}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover/item:scale-110 transition-transform duration-700 group-hover/item:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <div className="p-6 sm:p-8 z-10 flex-1 flex flex-col relative bg-transparent">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-[0.65rem] text-violet-500 font-bold uppercase tracking-widest mb-1.5">
                        {item.category}
                      </div>
                      <h3 className="font-heading font-black text-xl sm:text-2xl uppercase tracking-tight text-white mb-2 group-hover/item:text-violet-400 transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center -mt-2">
                      <LayoutTemplate className="w-4 h-4 text-violet-300 opacity-80" />
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-[13px] leading-relaxed mb-6 mt-2 flex-1">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full border border-white/[0.03] bg-white/[0.02] text-[0.6rem] font-bold text-gray-400 uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS SECTION */}
      <section
        id="servicos"
        className="relative py-24 sm:py-32 border-t border-white/10 bg-transparent z-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 w-full">
          <div className="flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-3 py-1 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-violet-400">
                Expertise
              </span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-center">
              Nossos{" "}
              <span className="text-violet-500 italic drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                Serviços
              </span>
            </h2>
            <p className="text-gray-400 mt-6 text-center max-w-2xl text-sm sm:text-base leading-relaxed font-medium">
              Soluções de ponta a ponta projetadas para marcas que não aceitam o
              medíocre. Transformamos visões audaciosas em ecossistemas digitais
              que dominam mercados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Service 1 */}
            <div className="p-8 rounded-3xl bg-[#0f111a] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 relative group overflow-hidden flex flex-col hover:bg-[#151828] hover:border-violet-500/40 hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 blur-[40px] rounded-full group-hover:bg-violet-500/20 transition-colors"></div>
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <PenTool className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wider mb-4 relative z-10">
                Design Sensorial Absoluto
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium relative z-10">
                Materializamos sonhos em interfaces inquestionáveis. Mais do que
                estética, criamos experiências cinemáticas e luxuosas que
                cativam seus clientes de forma magnética desde o primeiro
                milissegundo.
              </p>
              <ul className="space-y-3 mt-auto relative z-10 text-xs font-semibold text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> Web
                  Design Premium e Envolvente
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> App
                  Interfaces de Elite (iOS/Android)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Experiências Visuais Inesquecíveis
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="p-8 rounded-3xl bg-[#0f111a] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 relative group overflow-hidden flex flex-col hover:bg-[#151828] hover:border-violet-500/40 hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] hover:-translate-y-2">
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-violet-500/10 blur-[40px] rounded-full group-hover:bg-violet-500/20 transition-colors"></div>
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wider mb-4 relative z-10 text-white">
                Engenharia de Alta Performance
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 font-medium relative z-10">
                A força brutal por trás do sucesso. Desenvolvemos ecossistemas
                digitais potentes, ultrarrápidos e blindados. Transformamos sua
                visão mais insana em uma máquina implacável de crescimento e
                escala.
              </p>
              <ul className="space-y-3 mt-auto relative z-10 text-xs font-semibold text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Plataformas Escalonáveis e Seguras
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Páginas de Alta Velocidade e Conversão
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Ecossistemas Completos e Inteligentes
                </li>
              </ul>
              <div className="absolute inset-0 border border-violet-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Service 3 */}
            <div className="p-8 rounded-3xl bg-[#0f111a] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 relative group overflow-hidden flex flex-col hover:bg-[#151828] hover:border-violet-500/40 hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] hover:-translate-y-2">
              <div className="absolute top-1/2 left-0 w-32 h-32 bg-violet-500/10 blur-[40px] rounded-full group-hover:bg-violet-500/20 transition-colors"></div>
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Rocket className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wider mb-4 relative z-10">
                Autoridade e Posicionamento
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium relative z-10">
                Marcas impossíveis de serem ignoradas. Aliamos psicologia,
                design persuasivo e estratégia agressiva para destacar sua
                empresa como a única escolha lógica, premium e intocável do seu
                mercado.
              </p>
              <ul className="space-y-3 mt-auto relative z-10 text-xs font-semibold text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Posicionamento Estratégico de Elite
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Arquitetura de Conversão (CRO)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />{" "}
                  Construção de Marcas Dominantes
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTODO SECTION */}
      <section
        id="metodo"
        className="relative py-24 sm:py-32 w-full z-10 border-t border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 w-full">
          <div className="flex flex-col items-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-3 py-1 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-violet-400">
                Processo
              </span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-center">
              O{" "}
              <span className="text-violet-500 italic drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                Método
              </span>{" "}
              Íon
            </h2>
            <p className="text-gray-400 mt-6 text-center max-w-2xl text-sm sm:text-base leading-relaxed font-medium">
              Nosso framework restrito de 4 etapas, desenhado para precisão
              absoluta e velocidade de entrega no seu projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mt-16">
            {/* Step 1 */}
            <div className="relative group">
              <div className="hidden lg:block absolute top-10 left-[70%] w-full h-[2px] bg-gradient-to-r from-violet-500/30 to-transparent"></div>
              <div className="w-20 h-20 bg-[#0f111a] border border-white/10 rounded-2xl flex items-center justify-center font-heading font-black text-3xl text-gray-500 group-hover:border-violet-500/40 group-hover:text-violet-400 group-hover:-translate-y-2 group-hover:bg-[#151828] group-hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-6 relative z-10">
                01
              </div>
              <h3 className="font-bold text-lg uppercase tracking-widest mb-3">
                Inteligência Estratégica
              </h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">
                Analisamos seu mercado e público-alvo com rigor técnico
                absoluto. Transformamos dados e insights valiosos em um escopo
                sólido, preparando o terreno perfeito para um projeto
                incontestável.
              </p>
            </div>
            {/* Step 2 */}
            <div className="relative group lg:mt-12">
              <div className="hidden lg:block absolute top-10 left-[70%] w-full h-[2px] bg-gradient-to-r from-violet-500/30 to-transparent"></div>
              <div className="w-20 h-20 bg-[#0f111a] border border-white/10 rounded-2xl flex items-center justify-center font-heading font-black text-3xl text-gray-500 group-hover:border-violet-500/40 group-hover:text-violet-400 group-hover:-translate-y-2 group-hover:bg-[#151828] group-hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-6 relative z-10">
                02
              </div>
              <h3 className="font-bold text-lg uppercase tracking-widest mb-3">
                Arquitetura de Conversão
              </h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">
                Desenhamos fluxos lógicos e jornadas de usuário (UX)
                irretocáveis. Estruturamos toda a inteligência da plataforma
                para fisgar a atenção do cliente e eliminar atritos rumo à
                decisão.
              </p>
            </div>
            {/* Step 3 */}
            <div className="relative group lg:mt-24">
              <div className="hidden lg:block absolute top-10 left-[70%] w-full h-[2px] bg-gradient-to-r from-violet-500/30 to-transparent"></div>
              <div className="w-20 h-20 bg-[#0f111a] border border-white/10 rounded-2xl flex items-center justify-center font-heading font-black text-3xl text-gray-500 group-hover:border-violet-500/40 group-hover:text-violet-400 group-hover:-translate-y-2 group-hover:bg-[#151828] group-hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-6 relative z-10">
                03
              </div>
              <h3 className="font-bold text-lg uppercase tracking-widest mb-3">
                Design & Engenharia Premium
              </h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">
                O encontro magistral entre uma direção de arte de luxo e a
                programação super-rápida. Desenvolvemos o código perfeito para
                dar vida a interfaces exclusivas e de classe mundial.
              </p>
            </div>
            {/* Step 4 */}
            <div className="relative group lg:mt-32">
              <div className="w-20 h-20 bg-[#0f111a] border border-white/10 rounded-2xl flex items-center justify-center font-heading font-black text-3xl text-gray-500 group-hover:border-violet-500/40 group-hover:text-violet-400 group-hover:-translate-y-2 group-hover:bg-[#151828] group-hover:shadow-[0_15px_40px_rgba(139,92,246,0.15)] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-6 relative z-10">
                04
              </div>
              <h3 className="font-bold text-lg uppercase tracking-widest mb-3">
                Entrega e Escala Dominante
              </h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">
                O lançamento da sua nova era no digital. Entregamos uma
                plataforma impecável, blindada e preparada para aguentar o peso
                do seu crescimento, garantindo total supremacia no seu setor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA & FOOTER BASE */}
      <footer className="relative bg-transparent border-t border-white/10 pt-24 pb-12 z-10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 relative flex flex-col items-center">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-center max-w-4xl mb-10 leading-[0.9]">
            Pronto para dominar o mercado com a{" "}
            <span className="text-violet-500 italic drop-shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              Íon Studio?
            </span>
          </h2>
          <a
            href="https://wa.me/5511914786350?text=Ol%C3%A1%2C%20%C3%8Don%20Studio.%20Meu%20neg%C3%B3cio%20precisa%20de%20um%20design%20%C3%A0%20altura%20da%20minha%20autoridade%20no%20mercado.%20Prontos%20para%20estruturar%20meu%20projeto%20premium%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-700 px-8 sm:px-12 py-5 text-sm sm:text-base font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all hover:-translate-y-1 active:scale-95 mb-24"
          >
            Inicie seu projeto premium
          </a>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10"></div>

          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            <div className="flex items-center gap-2 group cursor-pointer grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
              <div className="w-6 h-6 rounded bg-gradient-to-tr from-[#00f2fe] to-violet-500 p-[1px]">
                <div className="w-full h-full bg-gray-950 rounded-[3px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-gradient-to-tr from-[#00f2fe] to-violet-500 rounded-sm"></div>
                </div>
              </div>
              <div className="text-lg font-heading font-black tracking-tight leading-none uppercase">
                ÍON <span className="text-white italic">STUDIO</span>
              </div>
            </div>

            <div className="text-gray-600 text-xs font-bold uppercase tracking-widest text-center">
              © 2026 Íon Studio. Elevating digital presence.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
