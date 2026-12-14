import type Stripe from 'stripe';
import { bookingCourses } from '@/data/booking';
import type { StripeEnv } from './stripe.server';

export function verifiedCourse(session: Pick<Stripe.Checkout.Session, 'metadata' | 'mode' | 'currency' | 'amount_total'>) {
  const course = bookingCourses.find(item => item.id === session.metadata?.['courseId']);
  if (!course || session.mode !== 'payment' || session.currency !== 'gbp' || session.amount_total !== course.fee * 100) {
    throw new Error('Payment does not match a course booking');
  }
  return course;
}

export async function recordBooking(session: Stripe.Checkout.Session, environment: StripeEnv, failed = false) {
  const course = verifiedCourse(session);
  const confirmed = session.status === 'complete' && (session.payment_status === 'paid' || session.payment_status === 'no_payment_required');
  if (!confirmed && !failed && session.status !== 'complete') return null;
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  // A delayed pending event must never overwrite an already confirmed booking.
  const { data: existing, error: readError } = await supabaseAdmin.from('course_bookings').select('status').eq('checkout_session_id', session.id).eq('environment', environment).maybeSingle();
  if (readError) throw readError;
  if (existing?.status === 'confirmed') return 'confirmed';
  const status = confirmed ? 'confirmed' : failed ? 'failed' : 'pending';
  const { error } = await supabaseAdmin.from('course_bookings').upsert({
    checkout_session_id: session.id, environment, course_id: course.id, course_title: course.title,
    amount_paid: confirmed ? session.amount_total ?? 0 : 0, currency: 'gbp',
    customer_email: session.customer_details?.email ?? null, customer_name: session.customer_details?.name ?? null,
    gdc_number: session.custom_fields?.find(field => field.key === 'gdc')?.text?.value ?? null,
    status, updated_at: new Date().toISOString(),
  }, { onConflict: 'checkout_session_id' });
  if (error) throw error;
  if (status === 'confirmed' && session.customer_details?.email) {
    try {
      const { sendTemplateEmail } = await import('@/lib/email-templates/send-email');
      await sendTemplateEmail('booking-welcome', session.customer_details.email, {
        templateData: { name: [session.custom_fields?.find(f => f.key === 'prefix')?.dropdown?.value?.replace(/^./, c => c.toUpperCase()), session.customer_details.name].filter(Boolean).join(' ') || undefined, course: course.title, date: course.when, venue: course.venue },
        idempotencyKey: `booking-welcome-${session.id}`,
        replyTo: 'info@headrowacademy.uk',
      });
      await supabaseAdmin.from('course_bookings').update({ welcome_sent_at: new Date().toISOString() }).eq('checkout_session_id', session.id);
    } catch (e) { console.error('booking welcome email failed', e); }
  }
  return status;
}
