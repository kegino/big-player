export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    "q": "Para quem o Big Player é mais indicado?",
    "a": "O Big Player é ideal para Smart TVs de tela grande (4K/HDR), Android TV e TV Box de sala, entregando imagem nítida em H265 e navegação confortável pelo controle remoto."
  },
  {
    "q": "Posso testar o Big Player antes de pagar?",
    "a": "Sim. Oferecemos teste gratuito de 4 horas pelo WhatsApp, sem necessidade de cartão, para você comprovar a qualidade 4K na sua própria TV."
  },
  {
    "q": "Quais formatos e protocolos o Big Player aceita?",
    "a": "Suporta listas M3U, API Xtream, portal MAG, HLS, MPEGTS e RTMP, além de áudio multi-idioma e legendas em filmes e séries."
  },
  {
    "q": "O Big Player trava em transmissões 4K?",
    "a": "Quando utilizado com conexão recomendada (30 Mbps+ em cabo ou Wi-Fi 5 GHz), os servidores H265 mantêm a reprodução estável sem quedas."
  },
  {
    "q": "Quanto tempo leva para ativar após o pagamento?",
    "a": "A liberação costuma acontecer em poucos minutos após a confirmação, com envio imediato dos dados de acesso e tutorial pelo WhatsApp."
  },
  {
    "q": "Tem suporte para Smart TV Samsung e LG no Big Player?",
    "a": "Sim. Indicamos o melhor aplicativo compatível para Tizen (Samsung) e webOS (LG) e ajudamos na ativação passo a passo."
  }
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  ...[
  {
    "q": "Como funciona o uso em mais de uma TV com Big Player?",
    "a": "Os planos promocionais já contemplam 2 telas simultâneas ativas ao mesmo tempo."
  },
  {
    "q": "Há controle parental para conteúdo adulto (+18)?",
    "a": "Sim, a categoria +18 pode ser protegida por PIN ou ocultada diretamente nas configurações do player."
  }
]
];
