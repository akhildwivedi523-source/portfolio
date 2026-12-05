import fs from 'node:fs/promises';
import path from 'node:path';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request payload.' };
  }

  // Honeypot check: silently accept bots without storing
  if (typeof body.company === 'string' && body.company.trim().length > 0) {
    return { valid: true, spam: true };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return { valid: false, error: 'Please enter a valid name (2–100 characters).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (message.length < 10 || message.length > 3000) {
    return {
      valid: false,
      error: 'Please enter a message between 10 and 3000 characters.',
    };
  }

  return {
    valid: true,
    spam: false,
    entry: {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    },
  };
}

export async function processContactSubmission(body, storageDir = process.cwd()) {
  const result = validateContactPayload(body);
  if (!result.valid) {
    return { status: 400, payload: { ok: false, error: result.error } };
  }

  if (result.spam) {
    return {
      status: 200,
      payload: { ok: true, message: 'Thank you! Your message has been received.' },
    };
  }

  // Persist locally when filesystem is writable (dev / Node server)
  try {
    const outFile = path.join(storageDir, 'server', 'messages.jsonl');
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.appendFile(outFile, JSON.stringify(result.entry) + '\n', 'utf8');
  } catch {
    // Serverless read-only filesystems may disallow local writes; continue gracefully
  }

  // Optional webhook forwarding (e.g., Discord, Slack, or custom email bridge)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'akhil-dwivedi-portfolio',
          ...result.entry,
        }),
      });
    } catch {
      // Non-fatal if optional webhook fails
    }
  }

  return {
    status: 200,
    payload: {
      ok: true,
      message: `Thanks, ${result.entry.name}! Your message has been sent successfully.`,
      id: result.entry.id,
    },
  };
}
