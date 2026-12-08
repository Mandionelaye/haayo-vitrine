import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Profile = "passager" | "chauffeur";
type Status = "idle" | "sending" | "sent" | "error";

/** Message prêt à être renvoyé par WhatsApp ou email si l'envoi échoue. */
type Fallback = { subject: string; body: string };

/** Délai maximal d'attente de FormSubmit avant de proposer une autre voie. */
const TIMEOUT_MS = 15_000;

const SUBJECTS: Record<Profile, string[]> = {
  passager: ["Réservation", "Paiement ou remboursement", "Mon compte", "Signaler un problème", "Autre"],
  chauffeur: ["Inscription et documents", "Abonnement", "Portefeuille et retraits", "Mon compte", "Autre"],
};

const ENDPOINT = `https://formsubmit.co/ajax/${siteConfig.contactFormEmail}`;

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-[border-color,box-shadow] focus:border-brand-blue focus:outline-none focus:ring-4 focus:ring-brand-blue/15";

function text(form: FormData, key: string) {
  const v = form.get(key);
  return typeof v === "string" ? v.trim() : "";
}

/** Réponse FormSubmit : `success` vaut "true" (chaîne) ou true. */
function isSuccess(body: unknown) {
  if (body == null || typeof body !== "object" || !("success" in body)) return false;
  const { success } = body;
  return success === true || success === "true";
}

/** Formulaire de contact, envoyé par FormSubmit vers l'adresse de `siteConfig`. */
export function ContactForm() {
  const [profile, setProfile] = useState<Profile>("passager");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState<Fallback | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);

    // Champ piège : rempli seulement par les robots.
    if (text(form, "_honey")) return;

    const name = text(form, "nom");
    const phone = text(form, "telephone");
    const email = text(form, "email");
    const subject = text(form, "sujet");
    const message = text(form, "message");

    if (!name || !message || (!phone && !email)) {
      setStatus("error");
      setError("Indiquez votre nom, votre message, et un téléphone ou un email pour vous répondre.");
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("L'adresse email ne semble pas valide.");
      return;
    }

    const profileLabel = profile === "chauffeur" ? "Chauffeur" : "Passager";
    const fields: Record<string, string> = {
      Profil: profileLabel,
      Nom: name,
      Téléphone: phone || "non renseigné",
      Email: email || "non renseigné",
      Sujet: subject,
      Message: message,
    };

    // Envoi en multipart (FormData) sans en-tête Content-Type personnalisé :
    // c'est une requête CORS « simple », sans appel préalable OPTIONS.
    const payload = new FormData();
    payload.append("_subject", `[Site Haayo] ${profileLabel} : ${subject}`);
    payload.append("_template", "table");
    payload.append("_captcha", "false");
    if (email) payload.append("_replyto", email);
    for (const [key, value] of Object.entries(fields)) payload.append(key, value);

    setStatus("sending");
    setError("");
    setFallback(null);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const body: unknown = await response.json().catch(() => null);
      if (!response.ok || !isSuccess(body)) throw new Error("envoi refusé");
      setStatus("sent");
      formEl.reset();
    } catch {
      // Service indisponible, hors ligne ou trop lent : on garde le message et
      // on propose de l'envoyer par WhatsApp ou par email, déjà rédigé.
      setStatus("error");
      setError("Le formulaire est momentanément indisponible. Votre message est prêt : envoyez-le en un geste.");
      setFallback({
        subject: `[Site Haayo] ${profileLabel} : ${subject}`,
        body: Object.entries(fields)
          .map(([key, value]) => `${key} : ${value}`)
          .join("\n"),
      });
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-surface p-10 text-center" role="status">
        <CheckCircle2 className="size-14 text-brand-green" />
        <h2 className="mt-5 text-2xl font-bold text-navy">Message envoyé</h2>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Merci ! Notre équipe vous répond au plus vite, en général dans la journée.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="press mt-8 rounded-full bg-navy px-6 py-3 font-semibold text-navy-foreground"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} noValidate className="rounded-3xl bg-surface p-6 sm:p-10">
      <fieldset>
        <legend className="text-sm font-semibold text-navy">Vous êtes</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl bg-background p-1.5 ring-1 ring-border">
          {(["passager", "chauffeur"] as const).map((p) => (
            <label
              key={p}
              className={cn(
                "cursor-pointer rounded-xl px-4 py-3 text-center font-semibold transition-colors",
                profile === p ? "bg-navy text-navy-foreground" : "text-navy hover:bg-surface",
              )}
            >
              <input
                type="radio"
                name="profil"
                value={p}
                checked={profile === p}
                onChange={() => setProfile(p)}
                className="sr-only"
              />
              {p === "passager" ? "Passager" : "Chauffeur"}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold text-navy">Nom complet *</span>
          <input name="nom" required autoComplete="name" className={fieldClass} placeholder="Prénom et nom" />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-navy">Téléphone</span>
          <input name="telephone" type="tel" inputMode="tel" autoComplete="tel" className={fieldClass} placeholder="77 000 00 00" />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-navy">Email</span>
          <input name="email" type="email" autoComplete="email" className={fieldClass} placeholder="vous@exemple.com" />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold text-navy">Sujet</span>
          <select key={profile} name="sujet" className={fieldClass} defaultValue={SUBJECTS[profile][0]}>
            {SUBJECTS[profile].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold text-navy">Message *</span>
          <textarea name="message" required rows={5} className={fieldClass} placeholder="Comment pouvons-nous vous aider ?" />
        </label>
        {/* Piège anti-robots, invisible pour les personnes. */}
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        * Obligatoire. Laissez au moins un téléphone ou un email pour que nous puissions vous répondre.
      </p>

      {status === "error" && (
        <p className="mt-4 rounded-xl bg-brand-red/10 px-4 py-3 text-sm font-medium text-[#b0002a]" role="alert">
          {error}
        </p>
      )}
      {status === "error" && fallback && (
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(`${fallback.subject}\n\n${fallback.body}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex items-center gap-2 rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="size-4" /> Envoyer par WhatsApp
          </a>
          <a
            href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(fallback.subject)}&body=${encodeURIComponent(fallback.body)}`}
            className="press inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-navy"
          >
            <Mail className="size-4" /> Envoyer par email
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-5 animate-spin" /> Envoi en cours…
          </>
        ) : (
          <>
            <Send className="size-5" /> Envoyer le message
          </>
        )}
      </button>
    </form>
  );
}
