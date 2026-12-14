import * as React from 'react'
import { Body, Container, Head, Html, Preview, Text, Hr } from '@react-email/components'
import type { TemplateEntry } from './registry'
import * as s from './styles'

interface Props { name?: string; topic?: string }

const Email = ({ name, topic }: Props) => (
  <Html lang="en" dir="ltr"><Head /><Preview>We have received your enquiry</Preview>
    <Body style={s.main}><Container style={s.container}>
      <Text style={s.brand}>HEADROW ACADEMY</Text><Hr style={s.rule} />
      <Text style={s.h1}>Thank you for your enquiry.</Text>
      <Text style={s.text}>{name ? `Dear ${name},` : 'Hello,'}</Text>
      <Text style={s.text}>We have received your {topic ? `${topic} ` : ''}enquiry and a member of the Academy team will be in touch shortly.</Text>
      <Text style={s.text}>If your question is urgent, call us on {s.PHONE}.</Text>
      <Text style={s.small}>{s.ADDRESS}</Text>
    </Container></Body></Html>
)

export const template = {
  component: Email,
  subject: 'We have received your enquiry | Headrow Academy',
  displayName: 'Enquiry confirmation',
  previewData: { name: 'Dr Jane Smith', topic: 'IMPLANT IGNITE' },
} satisfies TemplateEntry
