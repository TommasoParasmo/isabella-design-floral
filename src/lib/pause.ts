import { whatsappLink } from "./site";

// Recesso: enquanto valer, o site não aceita compras online (loja, assinaturas e workshops).
// As vendas voltam sozinhas em `until` (horário de São Paulo). Dá para trocar a data pela
// variável NEXT_PUBLIC_ONLINE_PAUSE_UNTIL (ex.: 2027-01-05T00:00:00-03:00) sem mexer no código.
export const onlinePause = {
  until: process.env.NEXT_PUBLIC_ONLINE_PAUSE_UNTIL ?? "2027-01-04T00:00:00-03:00",
};

export function isOnlinePaused(now = new Date()) {
  const until = new Date(onlinePause.until);
  return !Number.isNaN(until.getTime()) && now < until;
}

// "segunda-feira, 4 de janeiro"
export function pauseReturnLabel() {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(onlinePause.until));
}

export function pauseMessage() {
  return `A Isa está de recesso e as compras pelo site voltam ${pauseReturnLabel()}. Se precisar de algo, chame no WhatsApp.`;
}

export function pauseWhatsappLink() {
  return whatsappLink("Olá, Isa! Vi que o site está em recesso e queria falar sobre um pedido.");
}
