"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { sendContactMessage } from "@/app/contact/actions";
import { LIMITS, PROJECT_TYPES, PROJECT_TYPE_PHRASES, type ContactField, type ContactState } from "@/lib/contact";

const initialState: ContactState = { status: "idle" };

/** Champ « à trou » de la phrase : souligné, texte framboise (grand texte sur noir : contraste suffisant). */
const trou =
  "max-w-full rounded-none border-0 border-b-[3px] border-blanc/35 bg-transparent px-1.5 pb-1 text-framboise placeholder:text-blanc/40 transition-colors focus:border-framboise focus:outline-none aria-[invalid=true]:border-rose";

/** Ordre d'affichage des erreurs sous la phrase. */
const FIELD_LABELS: Record<ContactField, string> = {
  name: "Votre nom",
  projectType: "Type de projet",
  email: "Votre adresse email",
  message: "Votre projet",
};

/**
 * Formulaire de contact présenté comme une phrase à compléter.
 * Logique inchangée : Server Action, validation serveur, anti-spam (champ piège + délai), saisies conservées en cas d'erreur.
 */
function SentenceForm({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);

  // Horodatage anti-robot posé côté client uniquement (pas d'écart entre rendu serveur et client).
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  // Message envoyé : on place le focus sur la confirmation pour les lecteurs d'écran et le clavier.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  // Avec JavaScript, on appelle l'action nous-mêmes : React ne réinitialise alors pas le formulaire,
  // et le visiteur garde toutes ses saisies en cas d'erreur. Sans JavaScript, l'attribut `action` prend le relais.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  };

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-6 pb-[120px] pt-6">
        <p ref={successRef} tabIndex={-1} className="titre-display text-[clamp(72px,10vw,150px)] focus:outline-none">
          Message <span className="text-framboise">reçu.</span>
        </p>
        <p className="max-w-[640px] text-lg text-texte-noir-2 md:text-[22px]">
          Merci ! Je vous réponds en général sous 48 heures, avec une première estimation.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border-[1.5px] border-blanc/40 px-[26px] py-4 font-semibold transition-colors hover:border-blanc"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const values = state.status === "error" ? state.values ?? {} : {};
  const describedBy = (field: ContactField) => (errors[field] ? `${field}-error` : undefined);
  const fieldErrors = (Object.keys(FIELD_LABELS) as ContactField[]).filter((f) => f !== "message" && errors[f]);

  return (
    <form action={formAction} onSubmit={handleSubmit} noValidate className="pb-24">
      {state.status === "error" && (
        <div role="alert" className="mb-8 flex items-start gap-3 text-base text-rose">
          <FiAlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden />
          <p>{state.message}</p>
        </div>
      )}

      <p className="max-w-[1180px] text-[clamp(26px,3.6vw,52px)] font-medium leading-[1.55] tracking-[-0.5px]">
        Bonjour Mounir, je m&apos;appelle{" "}
        {/* Chaque champ reste collé à sa ponctuation : pas de point orphelin en début de ligne. */}
        <span className="whitespace-nowrap">
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={LIMITS.name}
          defaultValue={values.name}
          placeholder="votre nom"
          aria-label={FIELD_LABELS.name}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
          className={`${trou} w-[6.5em]`}
        />
        .
        </span>{" "}
        J&apos;aimerais{" "}
        <span className="whitespace-nowrap">
        <select
          name="projectType"
          required
          defaultValue={values.projectType ?? ""}
          aria-label={FIELD_LABELS.projectType}
          aria-invalid={!!errors.projectType}
          aria-describedby={describedBy("projectType")}
          className={`${trou} cursor-pointer`}
        >
          <option value="" disabled className="text-noir">
            choisir un projet
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type} className="text-noir">
              {PROJECT_TYPE_PHRASES[type]}
            </option>
          ))}
        </select>
        .
        </span>{" "}
        Vous pouvez me répondre à{" "}
        <span className="whitespace-nowrap">
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={LIMITS.email}
          defaultValue={values.email}
          placeholder="votre@email.com"
          aria-label={FIELD_LABELS.email}
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("email")}
          className={`${trou} w-[10em]`}
        />
        .
        </span>
      </p>

      {/* Erreurs des champs de la phrase, sous la phrase */}
      {fieldErrors.length > 0 && (
        <ul className="mt-6 flex flex-col gap-1.5 text-base text-rose">
          {fieldErrors.map((f) => (
            <li key={f} id={`${f}-error`}>
              {FIELD_LABELS[f]} : {errors[f]}
            </li>
          ))}
        </ul>
      )}

      <label className="mt-12 flex max-w-[1180px] flex-col gap-3.5">
        <span className="text-[13px] font-bold uppercase tracking-[2.5px] text-texte-noir-3 md:text-sm md:tracking-[3px]">
          Mon projet en quelques mots
        </span>
        <textarea
          name="message"
          required
          rows={4}
          minLength={LIMITS.messageMin}
          maxLength={LIMITS.messageMax}
          defaultValue={values.message}
          placeholder="Objectifs, fonctionnalités attendues, délais…"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          className="resize-y border-0 border-b-[3px] border-t border-b-blanc/35 border-t-blanc/20 bg-transparent py-5 text-lg leading-normal text-blanc placeholder:text-blanc/40 focus:border-b-framboise focus:outline-none aria-[invalid=true]:border-b-rose md:text-[22px]"
        />
      </label>
      {errors.message && (
        <p id="message-error" className="mt-3 text-base text-rose">
          {errors.message}
        </p>
      )}

      {/* Anti-spam : champ invisible pour les humains, rempli par les robots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {/* Sans value ni defaultValue : React ne réécrit jamais ce champ, seul l'effet ci-dessus le remplit. */}
      <input ref={startedAtRef} type="hidden" name="startedAt" />

      <div className="mt-12 flex flex-wrap items-center gap-7">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-[18px] rounded-full bg-framboise py-[18px] pl-8 pr-[18px] font-display text-[26px] tracking-[1px] text-blanc transition-colors hover:bg-[#b0003a] disabled:cursor-wait disabled:opacity-70 md:py-[22px] md:pl-9 md:pr-[22px] md:text-[30px]"
        >
          {pending ? "ENVOI…" : "ENVOYER"}
          <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-blanc text-framboise md:h-[52px] md:w-[52px]">
            <FiArrowRight size={24} />
          </span>
        </button>
        <span className="max-w-[340px] text-[15px] text-texte-noir-3">
          Aucun engagement. Je reviens vers vous avec une première estimation.
        </span>
      </div>
    </form>
  );
}

/** Conteneur : « Écrire un autre message » remonte un formulaire neuf (état de l'action remis à zéro). */
export default function ContactForm() {
  const [instance, setInstance] = useState(0);
  return <SentenceForm key={instance} onReset={() => setInstance((n) => n + 1)} />;
}
