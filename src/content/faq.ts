export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O Big Player funciona com lista M3U e API Xtream Codes?",
    a: "Sim. O aplicativo Big Player aceita login Xtream Codes (usuário, senha e servidor) e URL M3U, organizando automaticamente canais ao vivo, guia EPG, filmes e séries.",
  },
  {
    q: "Em quais aparelhos o aplicativo Big Player roda melhor?",
    a: "O Big Player é otimizado para TV Box Android, Fire TV Stick, celulares Android/iOS e Smart TVs com Android TV ou sistema compatível, mantendo troca rápida de canais.",
  },
  {
    q: "Quantas telas estão incluídas na assinatura do Big Player?",
    a: "Cada plano do Big Player libera 2 telas simultâneas inclusas (Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300).",
  },
  {
    q: "Como solicitar o teste grátis de 4 horas no Big Player?",
    a: "Clique em Fazer Teste Grátis e envie mensagem no WhatsApp. Liberamos seu acesso completo por 4 horas para você testar estabilidade, codecs e EPG sem compromisso.",
  },
  {
    q: "O Big Player suporta áudio duplo e legendas?",
    a: "Sim. No player de filmes, séries e canais compatíveis você alterna entre áudio dublado e original com legendas direto pelo controle remoto.",
  },
  {
    q: "Como renovar sem perder meus favoritos no Big Player?",
    a: "Ao renovar pelo link oficial ou WhatsApp antes do vencimento, mantemos o mesmo usuário e servidor, preservando sua lista de favoritos e histórico.",
  },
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
