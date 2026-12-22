const recipient = process.env.INQUIRY_RECIPIENT_EMAIL?.trim() || 'partners@acesintelligence.xyz';
const notificationCopyEmail = 'acesintelligenceph@gmail.com';
const fieldLimits = {
  name: 120,
  business: 160,
  email: 254,
  solution: 160,
  industry: 120,
  requestedServices: 400,
  facebookPage: 200,
  instagramProfile: 200,
  inquiryVolume: 80,
  currentTools: 240,
  budgetRange: 100,
  additionalRequirements: 1500,
  problem: 4000,
  timeZone: 100
};
const invalid = 'Please check your contact details and project notes, then try again.';
const unavailable = 'We couldn’t send your inquiry. Please try again later.';

function errorResponse(error, status) {
  return Response.json({ error }, { status });
}

export async function handleBusinessInquiry(request, { env = process.env, send = fetch } = {}) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return errorResponse('Please send your inquiry from the business website.', 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return errorResponse('Please send your inquiry from the business website.', 415);
  }

  const submissionId = request.headers.get('idempotency-key');
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(submissionId ?? '')) {
    return errorResponse(invalid, 400);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 30_000) return errorResponse(invalid, 413);
    body = JSON.parse(raw);
  } catch {
    return errorResponse(invalid, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(invalid, 400);
  }
  if (body.website) return errorResponse(invalid, 400);

  const inquiry = {};
  for (const [field, limit] of Object.entries(fieldLimits)) {
    const rawVal = body[field];
    const value = Array.isArray(rawVal) ? rawVal.filter((v) => typeof v === 'string').join(', ') : (rawVal ?? '');
    if (typeof value !== 'string' || value.trim().length > limit) {
      return errorResponse(invalid, 400);
    }
    inquiry[field] = value.trim();
  }
  const {
    name,
    business,
    email,
    solution,
    industry,
    requestedServices,
    facebookPage,
    instagramProfile,
    inquiryVolume,
    currentTools,
    budgetRange,
    additionalRequirements,
    problem,
    timeZone
  } = inquiry;
  if (!name || !business || !problem || !/^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/.test(email)) {
    return errorResponse(invalid, 400);
  }

  if (env.VERCEL_ENV === 'preview' && env.ALLOW_PREVIEW_LIVE_DELIVERY !== '1') {
    return Response.json({
      ok: true, preview: true, synthetic: true, submissionId,
      emailSent: false, leadsSynced: false,
      message: 'Preview only. No email was sent and no lead was created.'
    }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const targetRecipient = env.INQUIRY_RECIPIENT_EMAIL?.trim() || recipient;
  const apiKey = env.RESEND_API_KEY?.trim() || env.connect_RESEND_API_KEY?.trim();
  const domain = env.RESEND_EMAIL_DOMAIN?.trim() || env.connect_RESEND_EMAIL_DOMAIN?.trim();
  const from = env.RESEND_FROM_EMAIL?.trim() || (domain && `ACES Intelligence for Business <inquiries@${domain}>`);
  if (!apiKey || !from) {
    console.error('Inquiry email configuration is incomplete.');
    return errorResponse(unavailable, 503);
  }

  const lines = [
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    `Solution: ${solution || 'Not specified'}`
  ];
  if (industry) lines.push(`Industry: ${industry}`);
  if (requestedServices) lines.push(`Requested Services: ${requestedServices}`);
  if (facebookPage) lines.push(`Facebook Page: ${facebookPage}`);
  if (instagramProfile) lines.push(`Instagram Profile: ${instagramProfile}`);
  if (inquiryVolume) lines.push(`Monthly Inquiry Volume: ${inquiryVolume}`);
  if (currentTools) lines.push(`Current CRM / Automation Tools: ${currentTools}`);
  if (budgetRange) lines.push(`Budget Range: ${budgetRange}`);
  lines.push(`Time zone: ${timeZone || 'Not specified'}`);
  lines.push('', 'Project notes', problem);
  if (additionalRequirements) {
    lines.push('', 'Additional requirements', additionalRequirements);
  }

  const subject = solution
    ? `New ACES Intelligence for Business inquiry — ${solution}`
    : 'New ACES Intelligence for Business inquiry';

  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `business-inquiry/${submissionId}`
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [targetRecipient],
        ...(targetRecipient.toLowerCase() === notificationCopyEmail ? {} : { bcc: [notificationCopyEmail] }),
        reply_to: email,
        subject,
        text: lines.join('\n')
      })
    });
    if (!response.ok) {
      console.error('Resend rejected an inquiry email.', { status: response.status });
      return errorResponse(unavailable, 502);
    }
    const delivery = await response.json();
    if (!delivery?.id) {
      console.error('Resend did not return an inquiry email ID.');
      return errorResponse(unavailable, 502);
    }

    const leadsUrl = env.ACES_LEADS_WEBHOOK_URL?.trim();
    const leadsSecret = env.ACES_INBOUND_LEAD_SECRET?.trim();
    if (leadsUrl && leadsSecret) {
      try {
        const crmRes = await send(leadsUrl, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${leadsSecret}`,
            'Content-Type': 'application/json',
            'Idempotency-Key': `business-inquiry/${submissionId}`
          },
          signal: AbortSignal.timeout(6000),
          body: JSON.stringify({
            submissionId,
            sourceSite: 'business.acesintelligence.xyz',
            sourcePage: solution?.toLowerCase().includes('social') ? '/social-media-automation' : '/',
            name,
            email,
            companyName: business,
            industry,
            region: timeZone,
            serviceFocus: solution || requestedServices || 'Business Systems',
            serviceLine: 'business_systems',
            budgetRange,
            facebookUrl: facebookPage,
            instagramUrl: instagramProfile,
            message: [problem, additionalRequirements].filter(Boolean).join('\n\n'),
            metadata: {
              requestedServices,
              inquiryVolume,
              currentTools,
              timeZone
            }
          })
        });
        if (!crmRes.ok) {
          console.warn('ACES Leads sync rejected business inquiry.', { status: crmRes.status });
        }
      } catch {
        console.warn('ACES Leads sync failed for business inquiry.');
      }
    }

    return Response.json({ ok: true });
  } catch {
    console.error('Inquiry email request failed.');
    return errorResponse(unavailable, 502);
  }
}

export async function POST(request) {
  return handleBusinessInquiry(request);
}
