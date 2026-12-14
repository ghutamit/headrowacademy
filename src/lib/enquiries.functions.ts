import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const LABELS: Record<string, string> = {
  phone: 'Phone', gdc: 'GDC number', organisation: 'Organisation', message: 'Message', interest: 'Area of interest', enquiry: 'Enquiry type',
}

const schema = z.object({
  form: z.enum(['contact', 'course-interest', 'waitlist', 'newsletter']),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  topic: z.string().trim().max(200).optional(),
  fields: z.record(z.string().max(40), z.string().max(4000)).refine(f => Object.keys(f).length <= 12),
  website: z.string().max(0).optional(), // honeypot
})

export const submitEnquiry = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => schema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
    const { data: row, error } = await supabaseAdmin.from('enquiries')
      .insert({ form: data.form, name: data.name, email: data.email, topic: data.topic ?? null, details: data.fields })
      .select('id').single()
    if (error) throw new Error('Could not save your enquiry')
    const { sendTemplateEmail } = await import('@/lib/email-templates/send-email')
    const fields = Object.entries(data.fields).filter(([, v]) => v.trim()).map(([k, v]) => ({ label: LABELS[k] ?? k, value: v }))
    const formLabel = data.form.replace('-', ' ')
    await Promise.allSettled([
      sendTemplateEmail('enquiry-notification', 'info@headrowacademy.uk', {
        templateData: { form: formLabel, name: data.name, email: data.email, topic: data.topic, fields },
        idempotencyKey: `enquiry-notify-${row.id}`, replyTo: data.email,
      }),
      sendTemplateEmail('enquiry-confirmation', data.email, {
        templateData: { name: data.name, topic: data.topic }, idempotencyKey: `enquiry-confirm-${row.id}`, replyTo: 'info@headrowacademy.uk',
      }),
    ]).then(r => r.forEach(x => x.status === 'rejected' && console.error('enquiry email failed', x.reason)))
    return { ok: true }
  })
