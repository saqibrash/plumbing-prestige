import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'

import { corsHeaders as cors } from 'npm:@supabase/supabase-js@2/cors'
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors })
  try {
    const b = await req.json()
    if (str(b.website, 100)) return Response.json({ ok: true }, { headers: cors }) // honeypot
    const data = {
      name: str(b.name, 80), phone: str(b.phone, 30), email: str(b.email, 120),
      location: str(b.location, 120), service: str(b.service, 120), urgency: str(b.urgency, 40),
      message: str(b.message, 1000), source: str(b.source, 60) || 'Website form',
    }
    if (!data.name || data.phone.length < 7 || !data.location || !data.service) {
      return Response.json({ error: 'Missing required fields' }, { status: 400, headers: cors })
    }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) data.email = ''
    await sendTemplateEmail('new-lead', 'nikos_91@live.com', {
      templateData: data,
      idempotencyKey: `new-lead-${crypto.randomUUID()}`,
      ...(data.email ? { replyTo: data.email } : {}),
    })
    return Response.json({ ok: true }, { headers: cors })
  } catch (e) {
    console.error('submit-lead failed', e)
    return Response.json({ error: 'Send failed' }, { status: 500, headers: cors })
  }
})
