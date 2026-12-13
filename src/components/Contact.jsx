import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { FiArrowLeft, FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import useContactForm from "../hooks/useContactForm";
import LoadingOverlay from "./common/LoadingOverlay";
import Notification from "./common/Notification";
import AsciiField from "./common/AsciiField";
import SectionHeader from "./common/SectionHeader";
import Magnetic from "./motion/Magnetic";
import Reveal from "./motion/Reveal";
import RollText from "./motion/RollText";
import { useLanguage } from "../context/LanguageContext";
import { useResumeModal } from "../context/ResumeModalContext";
import { contactLinks, EMAIL } from "../data/contactLinks";
import { DUR, EASE } from "../lib/motion";

// Copies the address and confirms in place for 2s (icon swap + a polite live region)
const CopyEmail = ({ label, doneLabel }) => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const swap = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: DUR.fast * 1.5, ease: EASE },
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={label}
      className={`grid h-11 shrink-0 grid-cols-[auto] place-items-center overflow-hidden rounded-full px-3 font-mono text-[0.72rem] transition-colors duration-fast ${
        copied ? "text-live" : "text-muted hover:text-accent"
      }`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {copied ? (
          <m.span key="done" {...swap} className="inline-flex items-center gap-1.5">
            <FiCheck aria-hidden="true" />
            {/* Icon only on phones, where the text would squeeze the address */}
            <span className="hidden sm:inline" aria-hidden="true">{doneLabel}</span>
          </m.span>
        ) : (
          <m.span key="copy" {...swap} className="inline-flex">
            <FiCopy aria-hidden="true" />
          </m.span>
        )}
      </AnimatePresence>
      <span className="sr-only" role="status">
        {copied ? doneLabel : ""}
      </span>
    </button>
  );
};

const LINK_ICONS = { LinkedIn: FiLinkedin, GitHub: FiGithub };

const inputClass = (hasError) =>
  `w-full rounded-sm border bg-canvas px-4 py-3 text-fg placeholder-muted/60 transition-colors duration-fast focus:outline-none focus:ring-2 focus:ring-accent/25 ${
    hasError ? "border-danger focus:border-danger" : "border-line hover:border-line-strong focus:border-accent"
  }`;

// A choice shown as a chip: a real checkbox or radio underneath (keyboard and
// screen readers get native behaviour), the chip drawn on the span after it
const Choice = ({ type, name, value, checked, onChange }) => (
  <label className="relative">
    <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
    <span className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-[0.95rem] text-fg/85 transition-colors duration-fast hover:border-line-strong peer-checked:border-accent peer-checked:bg-accent-soft peer-checked:text-fg peer-focus-visible:ring-2 peer-focus-visible:ring-accent/60">
      {checked && <FiCheck className="text-accent" aria-hidden="true" />}
      {value}
    </span>
  </label>
);

// The receipt shown once the message is sent: what was ordered, and who replies
const Confirmation = ({ sent, t, onAgain }) => {
  const lines = [
    [t("contact.summaryLabels.need"), sent.need.join(", ")],
    [t("contact.summaryLabels.timeline"), sent.timeline],
    [t("contact.summaryLabels.name"), sent.name],
  ].filter(([, value]) => value);
  return (
    <div className="card p-6 md:p-10" role="status" aria-labelledby="contact-sent">
      <h3 id="contact-sent" className="text-[1.6rem] tracking-[-0.03em]">
        {t("contact.confirmed.heading")}
      </h3>
      <div className="receipt mt-6 max-w-[26rem]">
        <p className="receipt-head">
          <span>{t("contact.confirmed.title")}</span>
        </p>
        <ul className="receipt-lines">
          {lines.map(([label, value]) => (
            <li key={label}>
              <span>{label}</span>
              <span className="receipt-leader" aria-hidden="true" />
              <span>{value}</span>
            </li>
          ))}
        </ul>
        <p className="receipt-total">
          <span>{t("contact.confirmed.reply")}</span>
          <span className="receipt-leader" aria-hidden="true" />
          <span>{t("contact.confirmed.replyValue")}</span>
        </p>
      </div>
      <button type="button" onClick={onAgain} className="btn-secondary mt-8">
        {t("contact.confirmed.again")}
      </button>
    </div>
  );
};

const Contact = () => {
  const { formData, formErrors, isLoading, notification, handleChange, handleSubmit, setNotification, sent, reset } =
    useContactForm();
  const { t } = useLanguage();
  const { open: openResume } = useResumeModal();

  // The form as a three-step checkout. The stepper is also navigation: any step
  // can be opened directly, and only the details (step 3) are required.
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const moved = useRef(false);
  const focusedStep = useRef(0);
  const go = (next) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
    moved.current = true;
  };
  // Focus follows the visitor to the new step's heading, once it has mounted (the
  // old step leaves first), once per step so typing is never interrupted, and
  // never on the first render
  const legendRef = (el) => {
    if (!el || !moved.current || focusedStep.current === step) return;
    focusedStep.current = step;
    el.focus({ preventScroll: true });
  };

  const onSubmit = async (e) => {
    if (step < 2) {
      e.preventDefault();
      return go(step + 1);
    }
    const errors = await handleSubmit(e);
    // Land on the first field with an error
    if (errors) document.getElementById(`contact-${["name", "email", "message"].find((f) => errors[f])}`)?.focus();
  };
  const again = () => {
    reset();
    setStep(0);
    moved.current = false;
    focusedStep.current = 0;
  };

  const steps = t("contact.steps");
  const value = (v) => v || <span className="text-muted">{t("contact.notSet")}</span>;
  const summary = [
    ["need", formData.need.join(", ")],
    ["timeline", formData.timeline],
    ["budget", formData.budget],
    ["name", formData.name.trim()],
    ["email", formData.email.trim()],
  ];
  const slide = {
    initial: (d) => ({ opacity: 0, x: 24 * d }),
    animate: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: -24 * d }),
  };

  // Called as a function (not <Field/>) so inputs keep focus between renders
  const Field = ({ id, name, label, children }) => (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.9rem] text-muted">
        {label}
      </label>
      {children}
      {formErrors[name] && (
        <p role="alert" id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {t(`contact.errors.${name}`)}
        </p>
      )}
    </div>
  );

  const rowBase = "group flex min-h-[56px] items-center gap-4 py-3 text-fg transition-colors duration-fast hover:text-accent";
  const rowClass = `${rowBase} border-b border-line`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_50%_60%_at_20%_0%,rgb(var(--accent)/0.08),transparent)]" aria-hidden="true" />
      <div className="page grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] xl:gap-16">
        <div>
          <SectionHeader id="contact-title" title={t("contact.title")} intro={t("contact.subtitle")} />

          <p className="eyebrow mt-12">{t("contact.direct")}</p>
          <ul className="mt-3 border-t border-line">
            <li className="flex items-center border-b border-line">
              <a href={`mailto:${EMAIL}`} className={`${rowBase} min-w-0 flex-1`}>
                <FiMail className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                <span className="break-all">{EMAIL}</span>
              </a>
              <CopyEmail label={t("contact.copyEmail")} doneLabel={t("contact.copied")} />
            </li>
            {contactLinks.map(({ label, href }) => {
              const Icon = LINK_ICONS[label];
              return (
                <li key={label}>
                  <a href={href} target="_blank" rel="me noreferrer" className={rowClass}>
                    {Icon && <Icon className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />}
                    <span className="flex-1">{label}</span>
                    <FiArrowUpRight className="text-muted transition-transform duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
            <li>
              <button onClick={openResume} className={`${rowClass} w-full text-left`}>
                <FiDownload className="shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                {t("contact.resume")}
              </button>
            </li>
          </ul>
        </div>

        <Reveal delay={0.1} className="lg:mt-[4.5rem]">
          {sent ? (
            <Confirmation sent={sent} t={t} onAgain={again} />
          ) : (
            <form onSubmit={onSubmit} noValidate className="card p-6 md:p-10">
              {/* Checkout progress: three steps, the bar fills as they're reached */}
              <ol className="grid grid-cols-3 gap-3">
                {steps.map((label, i) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={step === i ? "step" : undefined}
                      className={`w-full text-left text-[0.85rem] leading-snug transition-colors duration-fast ${
                        step === i ? "text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      <span className="block font-mono text-[0.72rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                      {label}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="relative mt-3 h-px bg-line" aria-hidden="true">
                <m.div
                  className="absolute inset-0 origin-left bg-accent"
                  initial={false}
                  animate={{ scaleX: (step + 1) / 3 }}
                  transition={{ duration: DUR.base, ease: EASE }}
                />
              </div>
              <p className="sr-only" aria-live="polite">
                {t("contact.stepOf").replace("{n}", step + 1)}
              </p>

              <div className="mt-8 grid gap-10 xl:grid-cols-[minmax(0,1fr)_12rem]">
                <div className="min-w-0 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false} custom={dir}>
                    <m.fieldset
                      key={step}
                      custom={dir}
                      variants={slide}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: DUR.fast * 1.6, ease: EASE }}
                      className="min-w-0"
                    >
                      <legend ref={legendRef} tabIndex={-1} className="text-[1.25rem] tracking-[-0.02em] outline-none">
                        {[t("contact.needLegend"), t("contact.planLegend"), t("contact.detailsLegend")][step]}
                      </legend>

                      {step === 0 && (
                        <>
                          <p className="mt-2 text-[0.9rem] text-muted">{t("contact.needHint")}</p>
                          <div className="mt-5 flex flex-wrap gap-2.5">
                            {t("contact.needs").map((need) => (
                              <Choice
                                key={need}
                                type="checkbox"
                                name="need"
                                value={need}
                                checked={formData.need.includes(need)}
                                onChange={handleChange}
                              />
                            ))}
                          </div>
                        </>
                      )}

                      {step === 1 && (
                        <>
                          <p className="mt-2 text-[0.9rem] text-muted">{t("contact.optional")}</p>
                          {[
                            ["timeline", t("contact.timelineLabel"), t("contact.timelines")],
                            ["budget", t("contact.budgetLabel"), t("contact.budgets")],
                          ].map(([name, label, options]) => (
                            <div key={name} role="radiogroup" aria-labelledby={`contact-${name}-label`} className="mt-6">
                              <p id={`contact-${name}-label`} className="mb-3 text-[0.9rem] text-muted">
                                {label}
                              </p>
                              <div className="flex flex-wrap gap-2.5">
                                {options.map((option) => (
                                  <Choice
                                    key={option}
                                    type="radio"
                                    name={name}
                                    value={option}
                                    checked={formData[name] === option}
                                    onChange={handleChange}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </>
                      )}

                      {step === 2 && (
                        <div className="mt-6 flex flex-col gap-6">
                          {Field({
                            id: "contact-name",
                            name: "name",
                            label: t("contact.nameLabel"),
                            children: (
                              <input
                                id="contact-name"
                                type="text"
                                name="name"
                                autoComplete="name"
                                value={formData.name}
                                onChange={handleChange}
                                aria-invalid={!!formErrors.name}
                                aria-describedby={formErrors.name ? "contact-name-error" : undefined}
                                className={inputClass(formErrors.name)}
                              />
                            ),
                          })}
                          {Field({
                            id: "contact-email",
                            name: "email",
                            label: t("contact.emailLabel"),
                            children: (
                              <input
                                id="contact-email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                inputMode="email"
                                placeholder="name@company.com"
                                value={formData.email}
                                onChange={handleChange}
                                aria-invalid={!!formErrors.email}
                                aria-describedby={formErrors.email ? "contact-email-error" : undefined}
                                className={inputClass(formErrors.email)}
                              />
                            ),
                          })}
                          {Field({
                            id: "contact-message",
                            name: "message",
                            label: t("contact.messageLabel"),
                            children: (
                              <textarea
                                id="contact-message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                aria-invalid={!!formErrors.message}
                                aria-describedby={formErrors.message ? "contact-message-error" : undefined}
                                className={`min-h-[8rem] resize-y ${inputClass(formErrors.message)}`}
                              />
                            ),
                          })}
                        </div>
                      )}
                    </m.fieldset>
                  </AnimatePresence>
                </div>

                {/* The order summary mirrors the choices as they're made */}
                <aside aria-labelledby="contact-summary" className="border-t border-line pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
                  <h3 id="contact-summary" className="text-[0.9rem] text-muted">
                    {t("contact.summary")}
                  </h3>
                  <dl className="mt-3 space-y-2.5 font-mono text-[0.78rem] leading-[1.5]">
                    {summary.map(([key, v]) => (
                      <div key={key} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-2 xl:grid-cols-1 xl:gap-0.5">
                        <dt className="text-muted">{t(`contact.summaryLabels.${key}`)}</dt>
                        <dd className="break-words text-fg/90">{value(v)}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                {step > 0 && (
                  <button type="button" onClick={() => go(step - 1)} className="btn-secondary">
                    <FiArrowLeft aria-hidden="true" />
                    {t("contact.back")}
                  </button>
                )}
                {step < 2 ? (
                  <>
                    <button type="submit" className="btn-primary group">
                      <RollText>{t("contact.next")}</RollText>
                    </button>
                    {step === 1 && (
                      <button type="button" onClick={() => go(2)} className="text-link px-2 text-[0.95rem]">
                        {t("contact.skip")}
                      </button>
                    )}
                  </>
                ) : (
                  <Magnetic>
                    <button type="submit" disabled={isLoading} className="btn-primary group disabled:cursor-not-allowed disabled:opacity-60">
                      <RollText>{isLoading ? t("contact.sending") : t("contact.cta")}</RollText>
                    </button>
                  </Magnetic>
                )}
              </div>
            </form>
          )}
        </Reveal>
      </div>

      {/* ASCII mountains along the bottom of the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center overflow-hidden ascii-wrap" aria-hidden="true">
        <AsciiField />
      </div>

      <Notification
        type={notification}
        onClose={() => setNotification(null)}
        successMsg={t("notification.success")}
        errorMsg={t("notification.error")}
      />
      {isLoading && <LoadingOverlay />}
    </section>
  );
};

export default Contact;
