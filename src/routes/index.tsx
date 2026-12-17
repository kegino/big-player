import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, ShieldCheck, Tv, Film, Trophy, Headphones, Sparkles, ArrowRight } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Big Player — Reprodutor IPTV M3U e Xtream Codes em 4K";
const DESCRIPTION =
  "Reprodutor robusto para listas M3U e login Xtream Codes: EPG, favoritos, áudio duplo e reprodução 4K H265 em 2 telas a partir de R$35. Teste grátis de 4 horas.";

const BENEFITS = [
  { icon: Zap, title: "Zapping sem espera", desc: "Troca de canal ágil e abertura rápida da lista, mesmo com a grade grande carregada." },
  { icon: Tv, title: "M3U e Xtream Codes", desc: "Entre com URL M3U ou usuário, senha e servidor Xtream; o player monta as categorias sozinho." },
  { icon: Film, title: "VOD organizado", desc: "Filmes e séries com capas, sinopses, favoritos e continuar assistindo de onde parou." },
  { icon: Trophy, title: "EPG e esportes ao vivo", desc: "Guia de programação para não perder Brasileirão, Champions, UFC e F1 em Full HD e 4K." },
  { icon: ShieldCheck, title: "Codec H265 eficiente", desc: "Decodificação por hardware alivia TV Box e Fire TV Stick, mantendo 60 fps nos canais compatíveis." },
  { icon: Headphones, title: "Suporte de configuração", desc: "EPG não carregou ou o login falhou? O WhatsApp ajuda a ajustar o player passo a passo." },
];

const STEPS = [
  { n: "01", title: "Escolha o período", desc: "Mensal R$35, trimestral R$100, semestral R$170 ou anual R$300, sempre com 2 telas." },
  { n: "02", title: "Receba os dados de acesso", desc: "Após a confirmação, enviamos servidor, usuário e senha para login Xtream ou lista M3U." },
  { n: "03", title: "Carregue e reproduza", desc: "Cole os dados no aplicativo, aguarde o EPG sincronizar e abra qualquer canal em 4K." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Big Player — IPTV Premium",
            category: "Streaming IPTV",
            brand: { "@type": "Brand", name: "Big Player" },
            description: DESCRIPTION,
            image: `${SITE_URL}/og-image.webp`,
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BRL",
              lowPrice: "35",
              highPrice: "300",
              offerCount: PLANS.length,
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
              offers: PLANS.map((p) => ({
                "@type": "Offer",
                name: `Big Player ${p.name}`,
                price: p.price.replace(/[^\d]/g, ""),
                priceCurrency: "BRL",
                url: `${SITE_URL}/planos`,
                availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Últimos artigos do blog Big Player",
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      <Hero />

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por que o Big Player"
            title={<>Um player feito para <span className="gradient-text">lista grande</span></>}
            description="Compatibilidade ampla, guia eletrônico e reprodução estável para quem quer controle total da grade."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/30">
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Assinatura com 2 telas"
            title="Mesmo player, você escolhe o período"
            description="Todos os planos liberam M3U e Xtream Codes com o catálogo completo; o anual sai mais barato por mês."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Ver detalhes completos dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Instalação"
            title="Configuração em três etapas"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="relative glass-card rounded-2xl p-7">
                <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <div className="glass-card rounded-3xl overflow-hidden relative p-10 sm:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                Teste o player por <span className="gradient-text">4 horas grátis</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Peça o acesso temporário no WhatsApp e valide zapping, EPG e reprodução 4K no seu aparelho antes de assinar.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton keyword="Teste Grátis Big Player" label="Quero Testar Grátis" variant="whatsapp" size="lg" />
                <WhatsAppButton keyword="Assinatura Big Player" href={CHECKOUT_URL} label="Assinar Agora" variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Perguntas frequentes"
            title="Perguntas sobre o reprodutor Big Player"
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Não encontrou sua dúvida?{" "}
              <Link to="/faq" className="text-primary hover:underline">Veja todas as perguntas</Link> ou{" "}
              <Link to="/contato" className="text-primary hover:underline">fale conosco</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
