import { pauseMessage, pauseWhatsappLink } from "@/lib/pause";

// Aviso no lugar do formulário de compra (checkout, assinatura e workshop).
export function PauseNotice() {
  return (
    <div className="rounded-3xl border border-rose-soft p-8 text-center">
      <p className="font-serif text-2xl text-wine">Estamos de recesso</p>
      <p className="mt-3 text-muted">{pauseMessage()}</p>
      <a
        href={pauseWhatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-full bg-wine px-6 py-3 text-sm text-cream hover:opacity-90"
      >
        Chamar no WhatsApp
      </a>
    </div>
  );
}
