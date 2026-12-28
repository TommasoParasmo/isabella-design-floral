"use client";

import { useEffect, useState } from "react";
import { isOnlinePaused, onlinePause, pauseReturnLabel, pauseWhatsappLink } from "@/lib/pause";

// Faixa no topo do site durante o recesso. Confere a data no navegador para
// sumir na hora certa mesmo nas páginas que ficam em cache.
export function PauseBanner() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!isOnlinePaused()) return;
    setPaused(true);
    // Some sozinha no prazo, mesmo com a aba aberta (setTimeout aceita no máximo ~24,8 dias).
    const ms = Math.min(new Date(onlinePause.until).getTime() - Date.now(), 2_147_483_647);
    const timer = setTimeout(() => setPaused(isOnlinePaused()), ms);
    return () => clearTimeout(timer);
  }, []);
  if (!paused) return null;
  return (
    <div className="bg-wine px-4 py-2 text-center text-sm text-cream">
      Estamos de recesso. Compras pelo site voltam {pauseReturnLabel()}.{" "}
      <a href={pauseWhatsappLink()} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
        Fale com a Isa no WhatsApp
      </a>
    </div>
  );
}
