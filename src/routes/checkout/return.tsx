import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { seo } from '@/lib/seo';
import { checkCoursePayment } from '@/lib/payments.functions';
import { getStripeEnvironment } from '@/lib/stripe';
import { PaymentTestModeBanner } from '@/components/site/PaymentTestModeBanner';
import { BookingAgreement } from '@/components/site/BookingAgreement';

export const Route = createFileRoute('/checkout/return')({
  validateSearch: (search: Record<string, unknown>) => ({ session_id: typeof search['session_id'] === 'string' ? search['session_id'] : undefined }),
  head: () => seo({ title: 'Course booking confirmation | HEADROW Academy', description: 'Check the payment and booking status of your HEADROW Academy course.', path: '/checkout/return', noindex: true }),
  component: CheckoutReturn,
});

function CheckoutReturn() {
  const { session_id } = Route.useSearch();
  const [result, setResult] = useState<{ status: string; course: string; reference: string } | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    async function check() {
      if (!session_id) { setError('No payment information was found.'); return; }
      try {
        const response = await checkCoursePayment({ data: { sessionId: session_id, environment: getStripeEnvironment() } });
        if ('error' in response) throw new Error(response.error);
        if (active) setResult(response);
      } catch (failure) { if (active) setError(failure instanceof Error ? failure.message : 'Unable to verify payment'); }
    }
    void check();
    return () => { active = false; };
  }, [session_id]);
  return <section className="surface-ink min-h-screen pt-28"><PaymentTestModeBanner /><div className="container-x py-16" aria-live="polite">
    <p className="eyebrow text-course-highlight">HEADROW Academy</p>
    <h1 className="display-md mt-6">{result?.status === 'confirmed' ? 'Your booking is confirmed.' : result?.status === 'pending' ? 'Your payment is pending.' : result ? 'Payment not completed.' : error ? 'Payment could not be verified.' : 'Checking your payment.'}</h1>
    {result && <><p className="mt-6 text-2xl">{result.course}</p><p className="mt-4">Booking reference: {result.reference}</p><p className="mt-4 text-muted-foreground">{result.status === 'confirmed' ? 'Your course booking has been recorded. A welcome email with your course details and booking terms is on its way.' : 'Your place is not confirmed until payment has successfully completed.'}</p></>}
    {result?.status === 'confirmed' && <BookingAgreement heading="Your booking terms" className="mt-10 max-w-2xl" />}
    {error && <p role="alert" className="mt-6">{error}</p>}
    <Link to="/book" className="link-arrow mt-8 inline-flex">Back to courses</Link>
  </div></section>;
}