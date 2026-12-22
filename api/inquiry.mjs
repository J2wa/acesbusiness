const serviceCodes = new Map([
  ['I need help deciding', 'business-systems'],
  ['Lead Generation & CRM System (ACES Leads Pilot)', 'lead-generation-system'],
  ['Social Media & Lead Automation', 'social-media-automation'],
  ['Education Portal & LMS', 'education-portal'],
  ['ACES Spaces — Virtual Property Tours', 'virtual-tours'],
  ['Sports Booking System', 'sports-booking'],
  ['Salon Booking System', 'salon-booking'],
  ['Retail POS & Inventory System', 'retail-pos'],
  ['Payroll System', 'payroll-system'],
  ['Wholesale & B2B Website', 'wholesale-b2b'],
  ['Hire AI Employees (Aces Agents)', 'ai-operations'],
  ['Custom AI-powered solution', 'custom'],
]);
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
  if (body.website || body.consent !== true) return errorResponse(invalid, 400);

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

  const leadsUrl = env.ACES_LEADS_WEBHOOK_URL?.trim();
  const secret = env.ACES_INBOUND_LEAD_SECRET?.trim();
  if (!leadsUrl || !secret) return errorResponse(unavailable, 503);
  const serviceCode = serviceCodes.get(solution) || 'business-systems';
  try {
    const response = await send(leadsUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json',
        'Idempotency-Key': `aces/${submissionId}`
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        submissionId, serviceCode, consent: true, notifyEmail: true,
        sourceSite: 'business.acesintelligence.xyz',
        sourcePage: serviceCode === 'virtual-tours' ? '/virtual-tours' : serviceCode === 'social-media-automation' ? '/social-media-automation' : '/',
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
    if (!response.ok) return errorResponse(unavailable, 503);
    const receipt = await response.json();
    if (receipt?.ok !== true || receipt.submissionId !== submissionId ||
        typeof receipt.opportunityId !== 'string' || !receipt.opportunityId.trim() ||
        typeof receipt.emailQueued !== 'boolean') return errorResponse(unavailable, 503);
    return Response.json({ ok: true, submissionId, opportunityId: receipt.opportunityId, emailQueued: receipt.emailQueued });
  } catch {
    return errorResponse(unavailable, 503);
  }
}

export async function POST(request) {
  return handleBusinessInquiry(request);
}
