import * as React from 'react'
import { Body, Container, Head, Html, Preview, Text, Hr } from '@react-email/components'
import type { TemplateEntry } from './registry'
import * as s from './styles'

interface Props { form?: string; name?: string; email?: string; topic?: string; fields?: { label: string; value: string }[] }

const Email = ({ form, name, email, topic, fields = [] }: Props) => (
  <Html lang="en" dir="ltr"><Head /><Preview>{`New ${form ?? 'website'} enquiry from ${name ?? 'a visitor'}`}</Preview>
    <Body style={s.main}><Container style={s.container}>
      <Text style={s.brand}>HEADROW ACADEMY</Text><Hr style={s.rule} />
      <Text style={s.h1}>New {form ?? 'website'} enquiry</Text>
      <Text style={s.label}>Name</Text><Text style={s.text}>{name ?? '-'}</Text>
      <Text style={s.label}>Email</Text><Text style={s.text}>{email ?? '-'}</Text>
      {topic ? <><Text style={s.label}>Topic</Text><Text style={s.text}>{topic}</Text></> : null}
      {fields.map(f => <React.Fragment key={f.label}><Text style={s.label}>{f.label}</Text><Text style={{ ...s.text, whiteSpace: 'pre-wrap' }}>{f.value}</Text></React.Fragment>)}
    </Container></Body></Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `New ${d['form'] ?? 'website'} enquiry: ${d['name'] ?? 'visitor'}`,
  displayName: 'Enquiry notification (Academy)',
  to: 'info@headrowacademy.uk',
  previewData: { form: 'contact', name: 'Dr Jane Smith', email: 'jane@example.com', topic: 'IMPLANT IGNITE', fields: [{ label: 'Phone', value: '07700 900000' }, { label: 'Message', value: 'I would like to know more.' }] },
} satisfies TemplateEntry
