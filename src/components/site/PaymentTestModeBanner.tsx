import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";

/**
 * Shown only when the payment key is a test key or is missing, so nobody
 * mistakes a payment form that cannot take a card for a working one. To accept
 * real card payments, complete the payments go-live in project settings; the
 * notice then disappears on its own.
 */
export function PaymentTestModeBanner() {
  const token = import.meta.env['VITE_PAYMENTS_CLIENT_TOKEN'];
  if (token?.startsWith('pk_live_')) return null;
  return (
    <div role="status" className="w-full border-b border-border bg-muted px-4 py-3 text-center text-sm text-foreground">
      Online payments aren&rsquo;t available yet, so this form can&rsquo;t take a card payment. Please{" "}
      <Link to="/contact" className="underline underline-offset-4">contact us</Link> or call{" "}
      <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{site.phone}</a> to book your place.
    </div>
  );
}
