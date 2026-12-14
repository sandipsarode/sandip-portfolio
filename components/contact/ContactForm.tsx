"use client";

import { startTransition, useActionState, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/ssr";
import { sendMessage, type Field } from "@/app/(editorial)/contact/actions";
import { ArrowPillSubmit } from "@/components/ui/ArrowPillButton";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { contactPage, site } from "@/content/site";

// The contact form: name, email, an optional topic, and the message. It's
// sent by a Server Action; errors show under each field, and on success the
// card turns into a short confirmation.

const MAX = 5000;
const input =
  "w-full rounded-xl border border-transparent bg-[#f4efe6] px-4 py-3 text-[16px] text-ink outline-none transition-[border-color,box-shadow,background-color] placeholder:text-ink/35 hover:bg-[#efe8dc] focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgb(51_171_156/0.18)] aria-[invalid=true]:border-[#c4462a]";
const labelCls = "mb-2 block text-[14px] font-semibold text-ink";

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} className="mt-2 text-[13.5px] font-medium text-[#b13d22]">
      {text}
    </p>
  ) : null;
}

function Form({ onSent }: { onSent: (s: { name: string; email: string }) => void }) {
  const [state, action, pending] = useActionState(sendMessage, { status: "idle" });
  const [count, setCount] = useState(0);
  const startedRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { form } = contactPage;
  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "failed" ? state.values : undefined;

  // When the form appears, for the bot check in the action.
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status === "sent") onSent(state);
    // Move to the first field that needs fixing.
    if (state.status === "invalid") {
      const first = (["name", "email", "message"] as Field[]).find((f) => state.errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }, [state, onSent]);

  // Submitted by hand rather than through the form's action prop, so React
  // doesn't clear what was typed when a field needs fixing.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  const describe = (f: Field) => (errors[f] ? `${f}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex h-full flex-col" aria-describedby="form-note">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-5">
        <h2 className="font-heading text-[1.6rem] font-semibold tracking-[-0.03em] text-ink">{form.heading}</h2>
        <p id="form-note" className="text-[13.5px] text-ink/55">
          {form.note}
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            defaultValue={values?.name}
            aria-invalid={!!errors.name}
            aria-describedby={describe("name")}
            className={input}
          />
          <FieldError id="name-error" text={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={200}
            defaultValue={values?.email}
            aria-invalid={!!errors.email}
            aria-describedby={describe("email")}
            className={input}
          />
          <FieldError id="email-error" text={errors.email} />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelCls}>
          Topic <span className="font-normal text-ink/45">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {form.topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} defaultChecked={values?.topic === t} className="peer sr-only" />
              <span className="inline-flex rounded-full border border-ink/15 px-4 py-2 text-[14px] font-medium text-ink/75 transition-colors hover:border-ink/40 hover:text-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between">
          <label htmlFor="message" className={labelCls}>
            Message
          </label>
          <span className={`font-mono text-[12px] ${count > MAX ? "text-[#b13d22]" : "text-ink/40"}`} aria-hidden>
            {count} / {MAX}
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={values?.message}
          onChange={(e) => setCount(e.target.value.length)}
          aria-invalid={!!errors.message}
          aria-describedby={describe("message")}
          placeholder="Hi Sandip, …"
          className={`${input} min-h-40 flex-1 resize-y leading-relaxed`}
        />
        <FieldError id="message-error" text={errors.message} />
      </div>

      {/* Bot traps: a field people never see, and when the form appeared. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedRef} type="hidden" name="started" />

      <div aria-live="polite">
        {state.status === "failed" && (
          <p className="mt-6 flex gap-3 rounded-xl bg-[#fbe9e3] p-4 text-[14.5px] leading-relaxed text-[#7a2b17]">
            <WarningCircle size={20} weight="fill" className="mt-0.5 shrink-0" aria-hidden />
            <span>
              {state.reason === "limited"
                ? "You've sent a few messages already, so the form is paused for a while. Please email me directly at "
                : "Something went wrong sending your message. Please email me directly at "}
              <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">
                {site.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5 font-mono text-[12px] text-ink/50">
          <p>{form.footnote}</p>
          <p>
            By sending, you agree to the{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <ArrowPillSubmit label={pending ? "Sending…" : form.button} disabled={pending} className="w-fit self-end sm:self-auto" />
      </div>
    </form>
  );
}

export default function ContactForm() {
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  const [round, setRound] = useState(0);
  // Keeps the card the height of the form while it shows the confirmation.
  const [minHeight, setMinHeight] = useState<number>();
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onSent = useCallback((s: { name: string; email: string }) => {
    setMinHeight(cardRef.current?.offsetHeight);
    setSent({ name: s.name, email: s.email });
  }, []);
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 }, transition: { duration: 0.35 } };

  return (
    <div
      ref={cardRef}
      style={{ minHeight: sent ? minHeight : undefined }}
      className="relative flex flex-col rounded-[1.75rem] border border-ink/8 bg-white p-6 shadow-[0_30px_80px_-40px_rgb(16_35_43/0.25)] sm:p-9 lg:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="sent" {...fade} role="status" className="flex min-h-[24rem] flex-1 flex-col items-start justify-center">
            <CheckCircle size={44} weight="fill" className="text-accent" aria-hidden />
            <h2 className="mt-5 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">
              Thanks{sent.name ? `, ${sent.name.split(" ")[0]}` : ""}. Your message is on its way.
            </h2>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-ink/65">
              I&apos;ll reply to <span className="font-semibold text-ink">{sent.email}</span> within one working day.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(null);
                setRound((r) => r + 1);
              }}
              className="mt-8 border-b border-ink pb-0.5 text-[14px] font-semibold text-ink"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.div key={`form-${round}`} {...fade}>
            <Form onSent={onSent} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
