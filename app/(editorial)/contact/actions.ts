"use server";

import { headers } from "next/headers";
import { contactPage, site } from "@/content/site";
import { allow } from "@/lib/rate-limit";

// The contact form's Server Action: checks the fields, then emails the message
// to site.inbox through Resend (https://resend.com), with the sender as the
// reply-to address. It sends from contact@sandipsarode.in, a domain verified in
// Resend. Needs RESEND_API_KEY in the environment (see .env.example).

export type Field = "name" | "email" | "topic" | "message";
export type Values = Record<Field, string>;
export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<Field, string>>; values: Values }
  // reason "limited": too many messages from this visitor, or from everyone today.
  | { status: "failed"; values: Values; reason?: "limited" }
  | { status: "sent"; name: string; email: string };

const LIMITS = { name: 100, email: 200, message: 5000 };
// At most 5 messages per visitor an hour, and 50 a day overall, which keeps
// Resend's free daily quota (100) out of reach of a flood.
const PER_VISITOR = { limit: 5, windowMs: 60 * 60 * 1000 };
const PER_DAY = { limit: 50, windowMs: 24 * 60 * 60 * 1000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendMessage(_prev: ContactState, data: FormData): Promise<ContactState> {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const values: Values = { name: get("name"), email: get("email"), topic: get("topic"), message: get("message") };

  // Bots fill the hidden field, skip the page (no start time), or submit within
  // a moment of the page loading. Tell them it worked and send nothing.
  const startedAt = Number(get("started")) || 0;
  if (get("website") || !startedAt || Date.now() - startedAt < 2500) {
    return { status: "sent", name: values.name, email: values.email };
  }

  const errors: Partial<Record<Field, string>> = {};
  if (!values.name) errors.name = "Please tell me your name.";
  else if (values.name.length > LIMITS.name) errors.name = "That name is a little long.";
  if (!values.email) errors.email = "I need an email to reply to.";
  else if (values.email.length > LIMITS.email || !EMAIL.test(values.email)) errors.email = "That email doesn't look right.";
  if (values.topic && !contactPage.form.topics.includes(values.topic)) values.topic = "";
  if (values.message.length < 10) errors.message = "A few more words, please (at least 10 characters).";
  else if (values.message.length > LIMITS.message) errors.message = `Please keep it under ${LIMITS.message} characters.`;
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  // Vercel sets x-forwarded-for to the visitor's IP.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(`ip:${ip}`, PER_VISITOR.limit, PER_VISITOR.windowMs) || !allow("all", PER_DAY.limit, PER_DAY.windowMs)) {
    console.warn("Contact form: rate limit reached, message not sent.");
    return { status: "failed", values, reason: "limited" };
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("Contact form: RESEND_API_KEY is not set, so the message was not sent.");
    return { status: "failed", values };
  }

  const topic = values.topic || "General";
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Topic", topic],
  ];
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.55;color:#10232b">
${rows.map(([k, v]) => `<p style="margin:0 0 4px"><strong>${k}:</strong> ${escape(v)}</p>`).join("\n")}
<p style="margin:16px 0 0;white-space:pre-wrap">${escape(values.message)}</p>
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${values.message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio contact <contact@sandipsarode.in>",
        to: [site.inbox],
        reply_to: values.email,
        subject: `New message from ${values.name} · ${topic}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend answered", res.status, await res.text());
      return { status: "failed", values };
    }
  } catch (err) {
    console.error("Contact form: sending failed", err);
    return { status: "failed", values };
  }

  return { status: "sent", name: values.name, email: values.email };
}
