"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { FiAlertCircle, FiCheckCircle, FiSend } from "react-icons/fi";
import { sendContactMessage } from "@/app/contact/actions";
import { LIMITS, PROJECT_TYPES, type ContactField, type ContactState } from "@/lib/contact";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "w-full border border-white/15 bg-white/[0.03] px-5 py-4 text-white placeholder:text-white/30 transition-colors focus:border-[#0066FF] focus:outline-none aria-[invalid=true]:border-[#FF0033]";

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-3 bg-[#0066FF] px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] text-white transition-colors hover:bg-white hover:text-black disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? "Envoi en cours…" : "Envoyer le message"} <FiSend size={14} aria-hidden />
    </button>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: ContactField;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-[#FF4D6D]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Horodatage anti-robot posé côté client uniquement (pas d'écart entre rendu serveur et client).
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  // Avec JavaScript, on appelle l'action nous-mêmes : React ne réinitialise alors pas le formulaire,
  // et le visiteur garde toutes ses saisies (liste déroulante comprise) en cas d'erreur.
  // Sans JavaScript, l'attribut `action` du <form> prend le relais.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  };

  if (state.status === "success") {
    return (
      <div role="status" className="space-y-6 border border-[#0066FF]/40 bg-[#0066FF]/5 p-10">
        <FiCheckCircle size={40} className="text-[#0066FF]" aria-hidden />
        <h2 className="text-3xl font-bold tracking-tight">Message envoyé.</h2>
        <p className="font-light text-white/70">Merci ! Je vous réponds en général sous 48 heures.</p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const values = state.status === "error" ? state.values ?? {} : {};
  const describedBy = (field: ContactField) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form action={formAction} onSubmit={handleSubmit} noValidate className="space-y-8">
      {state.status === "error" && (
        <div role="alert" className="flex items-start gap-3 border border-[#FF0033]/40 bg-[#FF0033]/5 p-5 text-sm text-white/80">
          <FiAlertCircle size={18} className="mt-0.5 shrink-0 text-[#FF4D6D]" aria-hidden />
          <p>{state.message}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Field id="name" label="Nom" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            defaultValue={values.name}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            defaultValue={values.email}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="projectType" label="Type de projet" error={errors.projectType}>
        <select
          id="projectType"
          name="projectType"
          required
          defaultValue={values.projectType ?? ""}
          aria-invalid={!!errors.projectType}
          aria-describedby={describedBy("projectType")}
          className={`${inputClass} appearance-none`}
        >
          <option value="" disabled>
            Choisissez…
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type} className="bg-black">
              {type}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Votre projet" error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          minLength={LIMITS.messageMin}
          maxLength={LIMITS.messageMax}
          defaultValue={values.message}
          placeholder="Objectifs, fonctionnalités attendues, délais…"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          className={`${inputClass} resize-y`}
        />
      </Field>

      {/* Anti-spam : champ invisible pour les humains, rempli par les robots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {/* Sans value ni defaultValue : React ne réécrit jamais ce champ, seul l'effet ci-dessus le remplit. */}
      <input ref={startedAtRef} type="hidden" name="startedAt" />

      <SubmitButton pending={pending} />
    </form>
  );
}
