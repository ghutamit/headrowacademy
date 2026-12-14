import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/public/payments/webhook')({
  server: { handlers: { POST: async ({ request }) => {
    const environment = new URL(request.url).searchParams.get('env');
    if (environment !== 'sandbox' && environment !== 'live') return new Response('Invalid payment environment', { status: 400 });
    const { verifyWebhook, createStripeClient } = await import('@/lib/stripe.server');
    let event;
    try { event = await verifyWebhook(request, environment); }
    catch { return new Response('Invalid payment signature', { status: 400 }); }
    try {
      if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded' || event.type === 'checkout.session.async_payment_failed') {
        const session = await createStripeClient(environment).checkout.sessions.retrieve(event.data.object.id);
        if (session.metadata?.['courseId']) {
          const { recordBooking } = await import('@/lib/bookings.server');
          await recordBooking(session, environment, event.type === 'checkout.session.async_payment_failed');
        }
      }
      return Response.json({ received: true });
    } catch { return new Response('Booking processing failed', { status: 500 }); }
  } } },
});