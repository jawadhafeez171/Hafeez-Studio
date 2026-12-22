import { NextResponse } from 'next/server';

const STUDIO_SCRIPT_FALLBACK =
  'https://script.google.com/macros/s/AKfycbwc_lx2-RVD-RHBmewMYQFyZbI_6l99B_ibxbUv3qP_1ITISFYVMjVXjGbMzxMVrBra/exec';
const TUTOR_SCRIPT_FALLBACK =
  'https://script.google.com/macros/s/AKfycbx4c0cQGOjm3OPMTrgsjJB0AeQh0sdgC4r8-n3mvy10P7dai07kex51KjKANRAooCNr/exec';

// The bot is shared across businesses, so every message leads with the business name
const SOURCE: Record<string, { business: string; form: string }> = {
  studio: { business: 'Hafeez Studio', form: 'Studio enquiry' },
  website: { business: 'Hafeez Studio', form: 'Website plan enquiry' },
  tutor: { business: 'Hafeez Tutor', form: 'Tutoring enquiry' },
};

type Lead = { name: string; phone: string; email?: string; message?: string; plan?: string; type: string };

// Saves the lead to the Google Sheet for that form
async function saveToSheet(lead: Lead): Promise<boolean> {
  const scriptUrl =
    lead.type === 'tutor'
      ? process.env.GOOGLE_SCRIPT_URL_TUTOR || TUTOR_SCRIPT_FALLBACK
      : process.env.GOOGLE_SCRIPT_URL || STUDIO_SCRIPT_FALLBACK;

  const formData = new URLSearchParams();
  formData.append('name', lead.name);
  formData.append('phone', lead.phone);
  if (lead.email) formData.append('email', lead.email);
  if (lead.message) formData.append('message', lead.message);
  if (lead.plan) formData.append('plan', lead.plan);
  formData.append('timestamp', new Date().toISOString());
  formData.append('type', lead.type);

  try {
    const res = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) console.error('Lead sheet rejected inquiry:', res.status);
    return res.ok;
  } catch (err) {
    console.error('Failed to reach lead sheet:', err);
    return false;
  }
}

// Sends the lead to a Telegram chat via a bot. Returns null when Telegram isn't configured.
async function sendToTelegram(lead: Lead): Promise<boolean | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;

  const digits = lead.phone.replace(/\D/g, '');
  const intl = digits.length === 10 ? `91${digits}` : digits;
  const text = [
    `[${(SOURCE[lead.type] ?? SOURCE.studio).business}] New ${(SOURCE[lead.type] ?? SOURCE.studio).form}`,
    '',
    `Name: ${lead.name}`,
    `Phone: +${intl}`,
    lead.email && `Email: ${lead.email}`,
    lead.plan && `Plan: ${lead.plan}`,
    lead.message && `Message: ${lead.message}`,
    '',
    `WhatsApp: https://wa.me/${intl}`,
  ]
    .filter((line): line is string => typeof line === 'string')
    .join('\n');

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) console.error('Telegram rejected inquiry:', res.status, await res.text().catch(() => ''));
    return res.ok;
  } catch (err) {
    console.error('Failed to reach Telegram:', err);
    return false;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'That request could not be read.' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const { email, message, type, plan } = body as Record<string, string | undefined>;

  if (!name || !phone) {
    return NextResponse.json({ success: false, error: 'Please add your name and phone number.' }, { status: 400 });
  }
  if (!/^\d{10,13}$/.test(phone.replace(/[\s\-()+]/g, ''))) {
    return NextResponse.json(
      { success: false, error: 'That phone number looks incomplete — please use a 10-digit mobile number.' },
      { status: 400 }
    );
  }

  const lead: Lead = {
    name,
    phone,
    email: email?.trim() || undefined,
    message: message?.trim() || undefined,
    plan: plan || undefined,
    type: type || 'studio',
  };

  // Both run at once. The visitor sees success once at least one of them has the lead.
  const [sheet, telegram] = await Promise.all([saveToSheet(lead), sendToTelegram(lead)]);
  if (!sheet && !telegram) {
    return NextResponse.json({ success: false, error: "We couldn't save your details just now." }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
