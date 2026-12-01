"use server";

/**
 * Sends the contact-form brief through Formspree, the same way Sahil's portfolio does.
 * Formspree emails each submission to the address the form is set up with (Astha's inbox).
 *
 * Setup: create a form at formspree.io, then set FORMSPREE_FORM_ID (the id at the end of
 * https://formspree.io/f/<id>) in .env.local and in the Vercel project's environment variables.
 */

export type BriefInput = {
  reason: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  /** Honeypot: real visitors never see or fill this field. */
  website?: string;
};

export type BriefResult = { ok: true } | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendBrief(input: BriefInput): Promise<BriefResult> {
  // Bots fill every field; pretend it worked so they don't retry.
  if (input.website) return { ok: true };

  const name = input.name?.trim().slice(0, 120) ?? "";
  const email = input.email?.trim().slice(0, 200) ?? "";
  const company = input.company?.trim().slice(0, 120) ?? "";
  const message = input.message?.trim().slice(0, 5000) ?? "";
  const reason = input.reason?.trim().slice(0, 60) || "New message";

  if (!name) return { ok: false, error: "Please add your name." };
  if (!EMAIL.test(email)) return { ok: false, error: "Please add a valid email so Astha can reply." };
  if (message.length < 2) return { ok: false, error: "Please write a short message." };

  const formId = process.env.FORMSPREE_FORM_ID;
  if (!formId) {
    console.error("FORMSPREE_FORM_ID is not set; the contact form can't send.");
    return { ok: false, error: "The form isn't set up yet." };
  }

  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        email,
        company: company || "Not given",
        reason,
        message,
        // Formspree uses _subject for the notification's subject and _replyto for Reply.
        _subject: `Portfolio: ${reason} from ${name}${company ? ` (${company})` : ""}`,
        _replyto: email,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      console.error("Formspree error:", res.status, body);
      return { ok: false, error: "The message couldn't be sent." };
    }
    return { ok: true };
  } catch (err) {
    console.error("Formspree request failed:", err);
    return { ok: false, error: "The message couldn't be sent." };
  }
}
