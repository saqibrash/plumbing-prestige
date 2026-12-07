/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string; phone?: string; email?: string; location?: string
  service?: string; urgency?: string; message?: string; source?: string
}

const Row = ({ label, value }: { label: string; value?: string }) => (
  <Text style={row}><strong style={lbl}>{label}:</strong> {value || '—'}</Text>
)

const Email = (p: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New enquiry from {p.name || 'website visitor'} — {p.service || 'plumbing'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New website enquiry</Heading>
        <Text style={sub}>Flush Away Plumbing Ltd — {p.source || 'Website form'}</Text>
        <Section style={box}>
          <Row label="Name" value={p.name} />
          <Row label="Phone" value={p.phone} />
          <Row label="Email" value={p.email} />
          <Row label="Location" value={p.location} />
          <Row label="Service" value={p.service} />
          {p.urgency ? <Row label="Urgency" value={p.urgency} /> : null}
          {p.message ? <Row label="Message" value={p.message} /> : null}
        </Section>
        <Text style={sub}>Call the customer back as soon as possible.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (d: Record<string, any>) => `New plumbing lead — ${d.service || 'Enquiry'}${d.urgency ? ` (${d.urgency})` : ''}`,
  displayName: 'New lead notification',
  to: 'nikos_91@live.com',
  previewData: { name: 'John Smith', phone: '07123 456789', email: 'john@example.com', location: 'Cardiff', service: 'Burst Pipes', urgency: 'Emergency', message: 'Pipe leaking under sink', source: 'Contact page' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px', maxWidth: '560px' }
const h1 = { color: '#0b2545', fontSize: '22px', margin: '0 0 6px' }
const sub = { color: '#55575d', fontSize: '14px' }
const box = { border: '1px solid #e5e7eb', borderRadius: '8px', padding: '12px 16px', margin: '16px 0' }
const row = { fontSize: '15px', color: '#111827', margin: '6px 0' }
const lbl = { color: '#0b2545' }
