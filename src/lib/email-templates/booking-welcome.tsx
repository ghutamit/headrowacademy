import * as React from 'react'
import { Body, Container, Head, Html, Preview, Text, Hr, Link } from '@react-email/components'
import { bookingAgreement as b } from '../../data/booking-terms'
import type { TemplateEntry } from './registry'
import * as s from './styles'

const SITE = 'https://headrowacademy.uk'

interface Props { name?: string; course?: string; date?: string; venue?: string }

const Email = ({ name, course, date, venue }: Props) => (
  <Html lang="en" dir="ltr"><Head /><Preview>{`Welcome to Headrow Academy${course ? `: ${course}` : ''}`}</Preview>
    <Body style={s.main}><Container style={s.container}>
      <Text style={s.brand}>HEADROW ACADEMY</Text><Hr style={s.rule} />
      <Text style={s.h1}>Welcome to Headrow Academy.</Text>
      <Text style={s.text}>{name ? `Dear ${name},` : 'Hello,'}</Text>
      <Text style={s.text}>Thank you for booking on to {course ?? 'your course'}. We look forward to seeing you there.</Text>
      <Text style={s.label}>Course</Text><Text style={s.text}>{course ?? 'Your course'}</Text>
      <Text style={s.label}>Date</Text><Text style={s.text}>{date ?? 'To be confirmed'}</Text>
      <Text style={s.label}>Venue</Text><Text style={s.text}>{venue ?? s.ADDRESS}</Text>
      <Text style={s.label}>Nearest car park</Text><Text style={s.text}>NCP Leeds Market</Text>
      <Text style={s.label}>Nearest hotel</Text><Text style={s.text}>Hampton by Hilton Leeds City Centre</Text>
      <Text style={s.label}>Your booking terms</Text>
      <Text style={s.text}>{b.agree}</Text>
      <Text style={s.text}>{b.refund}</Text>
      <Text style={s.text}>Read the <Link href={`${SITE}${b.termsPath}`} style={s.link}>{b.termsLabel}</Link> and the <Link href={`${SITE}${b.cancellationPath}`} style={s.link}>{b.cancellationLabel}</Link>.</Text>
      <Text style={s.small}>Questions? Call {s.PHONE} or reply to info@headrowacademy.uk.</Text>
    </Container></Body></Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `Welcome to Headrow Academy${d['course'] ? `: ${d['course']}` : ''}`,
  displayName: 'Booking welcome',
  previewData: { name: 'Dr Jane Smith', course: 'IMPLANT IGNITE', date: 'Wednesday 27 and Thursday 28 January 2027', venue: s.ADDRESS },
} satisfies TemplateEntry
