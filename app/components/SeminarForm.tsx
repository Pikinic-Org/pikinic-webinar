"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type FieldPath, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { track } from "@vercel/analytics";
import { calendarHref, event, shareHref, whatsappHref } from "../lib/event";
import Pass from "./Pass";
import Socials from "./Socials";
import { START_EVENT } from "./StartForm";
import {
  consultations,
  normalisePhone,
  roles,
  seminarSchema,
  type SeminarInput,
  type SeminarOutput,
} from "../schemas/seminar";

// The registration API lives in the Pikinic.ng project, e.g. https://www.pikinic.ng
const API_URL = process.env.NEXT_PUBLIC_REGISTRATION_API_URL;

const inputClass =
  "block h-12 w-full rounded-sm border border-line bg-white px-3.5 text-base text-ink placeholder:text-body/60 hover:border-leaf aria-[invalid=true]:border-error";

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-error">
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-medium">
        {label}
      </label>
      {children}
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function Choices({
  legend,
  options,
  field,
  error,
}: {
  legend: string;
  options: readonly string[];
  field: UseFormRegisterReturn;
  error?: string;
}) {
  const errorId = `${field.name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-1.5 text-[15px] font-medium">{legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-sm border border-line px-3 py-2 text-[15px] leading-tight hover:border-leaf has-checked:border-leaf has-checked:bg-mist"
          >
            <input type="radio" value={option} {...field} className="size-4 shrink-0 accent-leaf" />
            {option}
          </label>
        ))}
      </div>
      <ErrorText id={errorId} message={error} />
    </fieldset>
  );
}

export default function SeminarForm() {
  const [status, setStatus] = useState<"idle" | "failed" | "done">("idle");
  const heading = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<SeminarInput, unknown, SeminarOutput>({
    resolver: zodResolver(seminarSchema),
    defaultValues: { name: "", email: "", whatsapp: "" },
  });

  // Once saved, take the reader (and screen readers) to the confirmation.
  useEffect(() => {
    if (status !== "done") return;
    heading.current?.focus({ preventScroll: true });
    document.getElementById("register")?.scrollIntoView({ block: "start" });
  }, [status]);

  // The hero asks for the name first; pick it up and move on to the next question.
  useEffect(() => {
    const start = (e: Event) => {
      const name = (e as CustomEvent<string>).detail.trim();
      if (name) setValue("name", name);
      document.getElementById("register")?.scrollIntoView({ block: "start" });
      setFocus(name ? "whatsapp" : "name", { shouldSelect: false });
    };
    window.addEventListener(START_EVENT, start);
    return () => window.removeEventListener(START_EVENT, start);
  }, [setValue, setFocus]);

  const [passName, passRole] = watch(["name", "role"]);
  const pass = <Pass name={passName?.trim()} role={passRole} />;

  const submit = async (data: SeminarOutput) => {
    setStatus("idle");
    const source = new URLSearchParams(window.location.search).get("src") ?? undefined;
    const payload = {
      ...data,
      whatsapp: normalisePhone(data.whatsapp),
      edition: event.edition,
      source,
    };
    try {
      if (!API_URL) {
        // Lets the design be reviewed locally. A live site with no API must never claim success.
        if (process.env.NODE_ENV !== "development") throw new Error("Registration API is not configured.");
        console.warn("Preview only: no registration API is set, so nothing was saved.");
      } else {
        const response = await fetch(`${API_URL}/api/seminar/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error(`Registration failed: ${response.status}`);
      }
      track("Registration completed", { source: source ?? "website" });
      setStatus("done");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const primary =
    "flex h-13 flex-1 cursor-pointer items-center justify-center bg-leaf px-6 text-base font-semibold text-white hover:bg-pine disabled:cursor-wait disabled:opacity-70";

  if (status === "done") {
    return (
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {pass}
        <div>
          <h2 ref={heading} tabIndex={-1} className="text-5xl font-bold leading-none outline-none md:text-6xl">
            You&apos;re in!
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-body">
            Your free seat for the {event.seriesName} on {event.dateLong} at {event.timeStart}{" "}
            is saved. We&apos;ll
            send your Zoom link by email and WhatsApp before the session. See you there.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={shareHref} target="_blank" rel="noreferrer" className={primary}>
              Invite a friend on WhatsApp
            </a>
            <a
              href={calendarHref}
              target="_blank"
              rel="noreferrer"
              className="flex h-13 items-center justify-center border border-line px-6 font-medium hover:border-leaf"
            >
              Add to Google Calendar
            </a>
          </div>
          <div className="mt-8 border-t border-line pt-4">
            <p className="text-body">Follow us for study abroad tips before the day.</p>
            <Socials />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="hidden self-start lg:sticky lg:top-24 lg:block">{pass}</div>
    <form
      noValidate
      onChange={(e) => {
        // Clear a mistake as soon as it is fixed, without nagging before the form is sent.
        const field = (e.target as unknown as HTMLInputElement).name as FieldPath<SeminarInput>;
        if (errors[field as keyof SeminarInput]) setTimeout(() => void trigger(field));
      }}
      onSubmit={handleSubmit(submit)}
    >
      <h2 ref={heading} tabIndex={-1} className="text-3xl font-bold leading-tight outline-none md:text-4xl">
        Save your free seat
      </h2>

      <div className="mt-7 space-y-6">
        <Field id="name" label="Full name" error={errors.name?.message}>
          <input
            id="name"
            autoComplete="name"
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby="name-error"
            {...register("name")}
          />
        </Field>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
          <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp?.message}>
            <input
              id="whatsapp"
              type="tel"
              autoComplete="tel"
              placeholder="+234 803 123 4567"
              className={inputClass}
              aria-invalid={!!errors.whatsapp}
              aria-describedby="whatsapp-error"
              {...register("whatsapp")}
            />
          </Field>
          <Field id="email" label="Email address" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className={inputClass}
              aria-invalid={!!errors.email}
              aria-describedby="email-error"
              {...register("email")}
            />
          </Field>
        </div>
        <Choices
          legend="Which best describes you?"
          options={roles}
          field={register("role")}
          error={errors.role?.message}
        />
        <Choices
          legend="Would you like a free 1-on-1 consultation after the seminar?"
          options={consultations}
          field={register("consultation")}
          error={errors.consultation?.message}
        />
        <div>
          <label className="flex cursor-pointer gap-3 text-[15px] leading-snug">
            <input
              type="checkbox"
              className="mt-0.5 size-5 shrink-0 accent-leaf"
              aria-describedby="consent-error"
              {...register("consent")}
            />
            I agree to receive the Zoom link, reminders and follow-up messages from Pikinic Edu Consult by email and
            WhatsApp.
          </label>
          <ErrorText id="consent-error" message={errors.consent?.message} />
        </div>
      </div>

      <div role="alert">
        {status === "failed" && (
          <p className="mt-5 border border-error p-3 text-[15px] text-error">
            We couldn&apos;t save your seat. Your answers are still here, so please try again, or{" "}
            <a href={whatsappHref} className="font-semibold underline">
              message us on WhatsApp
            </a>
            .
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className={`${primary} mt-6 w-full`}>
        {isSubmitting ? "Saving your seat…" : "Save my seat"}
      </button>
    </form>
    </div>
  );
}
