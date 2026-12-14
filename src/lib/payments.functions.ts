import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { bookingCourses } from '@/data/booking';

const environment = z.enum(['sandbox', 'live']);
const checkoutInput = z.object({ courseId: z.enum(['bopt', 'implant-ignite', 'guided-unlocked']), environment, origin: z.string().url() });

// Only these sites may open a course checkout, so a stranger cannot borrow our payment pages.
export const ALLOWED_CHECKOUT_ORIGINS = new Set([
  'http://localhost:8080',
  'https://headrowacademy.uk',
  'https://www.headrowacademy.uk',
  'https://headrowacademy.mypreview.co.uk',
  'https://headrow-bopt-hub.lovable.app',
  'https://id-preview--3f4a5a04-86a9-4cde-92d9-d67d97bdb351.lovable.app',
  'https://project--3f4a5a04-86a9-4cde-92d9-d67d97bdb351.lovable.app',
  'https://project--3f4a5a04-86a9-4cde-92d9-d67d97bdb351-dev.lovable.app',
]);

export function isAllowedCheckoutOrigin(value: string): boolean {
  try {
    return ALLOWED_CHECKOUT_ORIGINS.has(new URL(value).origin);
  } catch {
    return false;
  }
}

export const createCourseCheckout = createServerFn({ method: 'POST' })
  .inputValidator((input: z.infer<typeof checkoutInput>) => checkoutInput.parse(input))
  .handler(async ({ data }) => {
    const { createStripeClient, getStripeErrorMessage } = await import('@/lib/stripe.server');
    try {
      const origin = new URL(data.origin).origin;
      if (!isAllowedCheckoutOrigin(data.origin)) throw new Error('Invalid checkout return address');
      const course = bookingCourses.find(item => item.id === data.courseId);
      if (course && !course.bookable) throw new Error('This course is not yet open for booking');
      if (!course) throw new Error('Course not found');
      const stripe = createStripeClient(data.environment);
      const prices = await stripe.prices.list({ lookup_keys: [course.priceId], active: true, limit: 1 });
      const price = prices.data[0];
      if (!price || price.type !== 'one_time' || price.unit_amount !== course.fee * 100 || price.currency !== 'gbp') throw new Error('Stripe course price does not match the advertised fee');
      const product = await stripe.products.retrieve(typeof price.product === 'string' ? price.product : price.product.id);
      const session = await stripe.checkout.sessions.create({
        mode: 'payment', ui_mode: 'embedded_page',
        line_items: [{ price: price.id, quantity: 1 }],
        return_url: `${origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
        customer_creation: 'always', locale: 'en-GB',
        payment_intent_data: { description: product.name },
        metadata: { courseId: course.id, environment: data.environment, vat_exempt: 'true', managed_payments: 'false', payment_option: 'full' },
        custom_fields: [{ key: 'prefix', label: { type: 'custom', custom: 'Title' }, type: 'dropdown', optional: true, dropdown: { options: ['Dr', 'Prof', 'Mr', 'Mrs', 'Ms', 'Miss', 'Mx'].map(v => ({ label: v, value: v.toLowerCase() })) } }, { key: 'gdc', label: { type: 'custom', custom: 'GDC number' }, type: 'text', optional: true }],
      });
      if (!session.client_secret) throw new Error('Stripe did not return a client secret');
      return { clientSecret: session.client_secret };
    } catch (error) { return { error: getStripeErrorMessage(error) }; }
  });

const resultInput = z.object({ sessionId: z.string().regex(/^cs_(test_|live_)?[A-Za-z0-9]+$/), environment });
export const checkCoursePayment = createServerFn({ method: 'POST' })
  .inputValidator((input: z.infer<typeof resultInput>) => resultInput.parse(input))
  .handler(async ({ data }) => {
    const { createStripeClient, getStripeErrorMessage } = await import('@/lib/stripe.server');
    try {
      const session = await createStripeClient(data.environment).checkout.sessions.retrieve(data.sessionId);
      const { recordBooking, verifiedCourse } = await import('@/lib/bookings.server');
      const course = verifiedCourse(session);
      const status = await recordBooking(session, data.environment);
      // Session IDs are bearer capabilities; never return customer data here.
      return { status: status ?? 'incomplete', course: course.title, reference: session.id.slice(-8).toUpperCase() };
    } catch (error) { return { error: getStripeErrorMessage(error) }; }
  });