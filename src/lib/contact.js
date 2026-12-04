// One place for every contact link, so all buttons on the site stay in sync with src/data/portfolio.js
import { profile } from "@/data/portfolio";
import { toast } from "@/lib/effects";

const digits = (s) => (s || "").replace(/\D/g, "");

export const DEFAULT_MESSAGE = `Hi ${profile.firstName}, I saw your portfolio and I'd like to discuss a project.`;

export const mailHref = (subject = "New project enquiry") => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export const telHref = profile.phone ? `tel:+${digits(profile.phone)}` : "";

export const whatsappHref = (text = DEFAULT_MESSAGE) =>
  profile.whatsapp ? `https://wa.me/${digits(profile.whatsapp)}?text=${encodeURIComponent(text)}` : "";

export async function copyText(text, message = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
    return true;
  } catch {
    return false;
  }
}

export async function copyEmail() {
  const ok = await copyText(profile.email, "Email copied to clipboard");
  if (!ok) window.location.href = mailHref();
  return ok;
}
