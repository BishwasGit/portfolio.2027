"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { Resend } from "resend";
import { profile } from "@/content/profile";
const buckets = new Map<string, { count: number; until: number }>();
export async function send(_: string, data: FormData) {
  if (data.get("website")) return "Submission rejected.";
  const check = z
    .object({
      name: z.string().trim().min(2).max(80),
      email: z.email().max(254),
      message: z.string().trim().min(10).max(3000),
    })
    .safeParse(Object.fromEntries(data));
  if (!check.success)
    return "Check your name and email and enter at least ten characters in your message.";
  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM;
  if (!key || !from)
    return "Delivery is disabled. Please use the email link above.";
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] || "local";
  const now = Date.now();
  for (const [k, v] of buckets) if (v.until <= now) buckets.delete(k);
  const entry = buckets.get(ip) || { count: 0, until: now + 600000 };
  if (entry.count >= 3 || buckets.size >= 5000)
    return "Too many messages. Try again in ten minutes.";
  entry.count++;
  buckets.set(ip, entry);
  const { name, email, message } = check.data;
  try {
    const result = await new Resend(key).emails.send({
      from,
      to: process.env.CONTACT_TO || profile.email,
      replyTo: email,
      subject: "Portfolio enquiry",
      text: name + " <" + email + ">\n\n" + message,
    });
    if (result.data?.id) return "Message sent. Thank you!";
  } catch {}
  return "Delivery failed. Please use the email link above.";
}
