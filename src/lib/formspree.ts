// Quote/contact enquiries are sent to Formspree, which emails them to the business inbox.
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xwlbvqlp";

export type LeadPayload = {
  name: string;
  phone: string;
  email?: string;
  location: string;
  service: string;
  urgency?: string;
  message?: string;
  source: string;
};

export async function submitLead(lead: LeadPayload): Promise<void> {
  const body: Record<string, string> = {
    _subject: `New plumbing lead — ${lead.service}`,
    name: lead.name,
    phone: lead.phone,
    location: lead.location,
    service: lead.service,
    source: lead.source,
  };
  if (lead.email) body.email = lead.email;
  if (lead.urgency) body.urgency = lead.urgency;
  if (lead.message) body.message = lead.message;

  const res = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Formspree error ${res.status}`);
}
