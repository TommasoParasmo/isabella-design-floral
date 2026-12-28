import type { Metadata } from "next";
import { getDeliverySlots } from "@/lib/catalog";
import { PauseNotice } from "@/components/pause-notice";
import { storeConfig } from "@/lib/config";
import { isOnlinePaused } from "@/lib/pause";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = { title: "Finalizar pedido" };
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  if (isOnlinePaused()) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="mb-8 text-center font-serif text-5xl">Finalizar pedido</h1>
        <PauseNotice />
      </section>
    );
  }
  const slots = await getDeliverySlots();
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-center font-serif text-5xl">Finalizar pedido</h1>
      <CheckoutForm
        slots={slots}
        cutoffHour={storeConfig.sameDayCutoffHour}
        pickupAddress={storeConfig.pickupAddress}
        maxInstallments={storeConfig.maxInstallments}
      />
    </section>
  );
}
