import { useCallback, useEffect, useState } from 'react';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { getStripe, getStripeEnvironment } from '@/lib/stripe';
import { createCourseCheckout } from '@/lib/payments.functions';
import { Button } from '@/components/ui/button';

export function CourseCheckout({ courseId }: { courseId: 'bopt' | 'implant-ignite' | 'guided-unlocked' }) {
  const [secret, setSecret] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setSecret(null); setError('');
    async function start() {
      try {
        const result = await createCourseCheckout({ data: { courseId, environment: getStripeEnvironment(), origin: window.location.origin } });
        if ('error' in result) throw new Error(result.error);
        if (active) setSecret(result.clientSecret);
      } catch (failure) { if (active) setError(failure instanceof Error ? failure.message : 'Unable to open payment'); }
    }
    void start();
    return () => { active = false; };
  }, [courseId, attempt]);
  const fetchClientSecret = useCallback(async () => {
    if (!secret) throw new Error('Payment is not ready');
    return secret;
  }, [secret]);
  if (error) return <div role="alert"><p>{error}</p><Button variant="course" className="mt-4" onClick={() => setAttempt(value => value + 1)}>Try again</Button></div>;
  if (!secret) return <p role="status">Opening secure payment…</p>;
  return <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}><EmbeddedCheckout /></EmbeddedCheckoutProvider>;
}