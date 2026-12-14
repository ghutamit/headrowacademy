import { describe, expect, it } from 'vitest';
import { bookingCourses, bookingPaymentPolicy, instalmentQuote } from '@/data/booking';
import { verifiedCourse } from '@/lib/bookings.server';
import { isAllowedCheckoutOrigin } from '@/lib/payments.functions';

describe('course payment rules', () => {
  it('charges £1,495 for full BOPT payment', () => expect(bookingCourses.find(c => c.id === 'bopt')?.fee).toBe(1495));
  it('charges £7,795 for full Implant payment', () => expect(bookingCourses.find(c => c.id === 'implant-ignite')?.fee).toBe(7795));
  it('keeps the courses VAT exempt', () => expect(bookingPaymentPolicy.vatExempt).toBe(true));
  it('quotes three BOPT payments with exactly 50% surcharge', () => expect(instalmentQuote(1495)).toEqual({ totalPence: 224250, paymentPence: 74750 }));
  it('quotes three Implant payments with exactly 50% surcharge', () => expect(instalmentQuote(7795)).toEqual({ totalPence: 1169250, paymentPence: 389750 }));
  it('rejects payment amounts that do not match the course', () => expect(() => verifiedCourse({ metadata: { courseId: 'bopt' }, mode: 'payment', currency: 'gbp', amount_total: 1 })).toThrow('Payment does not match'));
  it('allows checkout from the Academy domains', () => {
    expect(isAllowedCheckoutOrigin('https://headrowacademy.uk/book')).toBe(true);
    expect(isAllowedCheckoutOrigin('https://www.headrowacademy.uk/book')).toBe(true);
  });
  it('refuses checkout from an unknown site', () => {
    expect(isAllowedCheckoutOrigin('https://evil.example/book')).toBe(false);
    expect(isAllowedCheckoutOrigin('https://headrowacademy.uk.evil.example/book')).toBe(false);
    expect(isAllowedCheckoutOrigin('not a url')).toBe(false);
  });
});