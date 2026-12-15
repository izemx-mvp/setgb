import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Upload } from "lucide-react";
import { site, telHref } from "@/config/site";
import { SPONTANEOUS_APPLICATION, jobs } from "@/data/jobs";
import { findService, services } from "@/data/services";
import { submitForm } from "@/lib/submitForm";

const projectTypes = [
  "Bâtiment",
  "Ouvrage d'art",
  "Voirie & réseaux",
  "Hydraulique / barrage",
  "Réhabilitation",
  "Autre",
];
const projectStages = ["Idée / faisabilité", "Conception", "Exécution / chantier"];
const clientRoles = [
  "Maître d'ouvrage public",
  "Promoteur",
  "Architecte",
  "Entreprise",
  "Particulier",
];

const name = z.string().trim().min(2, "Indiquez votre nom.");
const email = z.email("Saisissez une adresse e-mail valide.");
const PHONE_ERROR = "Indiquez un numéro de téléphone valide.";
const isPhone = (value: string) =>
  /^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 8;
const phone = z.string().trim().refine(isPhone, PHONE_ERROR);
const message = z.string().trim().min(10, "Votre message doit contenir au moins 10 caractères.");
const consent = z
  .boolean()
  .refine(Boolean, "Votre accord est nécessaire pour traiter votre demande.");

const quoteSchema = z.object({
  project: z.string().trim().min(2, "Indiquez le nom ou la nature de votre projet."),
  city: z.string().trim().min(2, "Indiquez la ville du projet."),
  projectType: z.string().min(1, "Choisissez le type de projet."),
  stage: z.string().min(1, "Choisissez le stade du projet."),
  serviceSlugs: z.array(z.string()).min(1, "Choisissez au moins une expertise."),
  name,
  organisation: z.string(),
  role: z.string().min(1, "Précisez votre qualité."),
  email,
  phone,
  subject: z.string().trim().min(2, "Précisez l'objet de votre demande."),
  message,
  consent,
});
type QuoteValues = z.infer<typeof quoteSchema>;

const contactSchema = z.object({
  name,
  email,
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || isPhone(value), PHONE_ERROR),
  subject: z.string().trim().min(2, "Précisez l'objet de votre message."),
  message,
  consent,
});
type ContactValues = z.infer<typeof contactSchema>;

const applicationSchema = z.object({
  name,
  email,
  phone,
  position: z.string().min(1, "Choisissez le poste souhaité."),
  message: z.string().trim().min(10, "Ajoutez quelques mots sur votre parcours."),
  consent,
});
type ApplicationValues = z.infer<typeof applicationSchema>;

type ControlProps = {
  id: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

/** Label + control + error, wired together for assistive technologies. */
function Field({
  id,
  label,
  error,
  optional = false,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  optional?: boolean;
  children: (control: ControlProps) => ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="field-group">
      <label htmlFor={id}>
        {label}{" "}
        {optional ? (
          <span className="optional-label">facultatif</span>
        ) : (
          <span aria-hidden="true">*</span>
        )}
      </label>
      {children({
        id,
        className: "field-control",
        "aria-invalid": Boolean(error),
        ...(error ? { "aria-describedby": errorId } : {}),
        ...(optional ? {} : { "aria-required": true }),
      })}
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children?: string | undefined }) {
  return children ? (
    <p id={id} className="field-error" role="alert">
      {children}
    </p>
  ) : null;
}

function Options({ placeholder, values }: { placeholder: string; values: string[] }) {
  return (
    <>
      <option value="" disabled>
        {placeholder}
      </option>
      {values.map((value) => (
        <option key={value} value={value}>
          {value}
        </option>
      ))}
    </>
  );
}

function ConsentField({
  register,
  error,
  id,
}: {
  register: (name: "consent") => Record<string, unknown>;
  error?: string | undefined;
  id: string;
}) {
  return (
    <div className="consent-wrap">
      <label className="consent-label" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...register("consent")}
        />
        <span>
          J'accepte que mes informations soient utilisées pour répondre à ma demande, conformément à
          la loi 09-08.
        </span>
      </label>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

function FileField({
  id,
  label,
  prompt,
  accept,
  icon,
  fileName,
  onChange,
}: {
  id: string;
  label: string;
  prompt: string;
  accept: string;
  icon: ReactNode;
  fileName: string;
  onChange: (fileName: string) => void;
}) {
  return (
    <div className="field-group">
      <span className="field-label">
        {label} <span className="optional-label">facultatif</span>
      </span>
      <label className="file-drop" htmlFor={id}>
        {icon}
        <span>{fileName || prompt}</span>
        <input
          id={id}
          type="file"
          accept={accept}
          aria-label={`${label}\u00a0: ${fileName || prompt}`}
          onChange={(event) => onChange(event.target.files?.[0]?.name ?? "")}
        />
      </label>
    </div>
  );
}

function SuccessPanel() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <section ref={ref} tabIndex={-1} className="success-panel" role="status">
      <div className="success-icon">
        <CheckCircle2 aria-hidden="true" size={32} />
      </div>
      <h2>Merci, votre demande a bien été envoyée.</h2>
      <p>Notre équipe vous recontacte rapidement.</p>
      <p className="success-contact">
        Pour une question urgente, appelez le{" "}
        <a href={telHref(site.phones[0]!)}>{site.phones[0]}</a>.
      </p>
    </section>
  );
}

const stepFields = [
  ["project", "city", "projectType", "stage", "serviceSlugs"],
  ["name", "organisation", "role", "email", "phone"],
] as const;

export function QuoteForm({ selectedService }: { selectedService?: string | undefined }) {
  const [step, setStep] = useState(0);
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(0);
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      project: "",
      city: "",
      projectType: "",
      stage: "",
      serviceSlugs: selectedService && findService(selectedService) ? [selectedService] : [],
      name: "",
      organisation: "",
      role: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: false,
    },
  });

  // Move focus to the new step's title so keyboard and screen-reader users follow the change.
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.closest("form")?.scrollIntoView({ block: "start" });
  }, [step]);

  const next = async () => {
    const fields = stepFields[step];
    if (fields && (await trigger(fields, { shouldFocus: true }))) setStep(step + 1);
  };
  const onSubmit = handleSubmit((values) => {
    submitForm({ type: "devis", ...values, fileName });
    setSubmitted(true);
  });

  if (submitted) return <SuccessPanel />;

  const chosen = watch("serviceSlugs");
  const chosenTitles = services
    .filter((service) => chosen.includes(service.slug))
    .map((service) => service.title);

  return (
    <form className="form-card quote-form" onSubmit={onSubmit} noValidate>
      <div className="form-step-head">
        <p className="step-label">
          Étape {step + 1} <span>sur 3</span>
        </p>
        <div className="step-progress" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <span key={item} className={item <= step ? "step-active" : ""} />
          ))}
        </div>
      </div>

      {step === 0 ? (
        <div className="form-step-content" key="project">
          <h2 ref={headingRef} tabIndex={-1}>
            Parlez-nous du projet
          </h2>
          <p>Quelques repères pour orienter votre demande.</p>
          <div className="form-grid">
            <Field
              id="quote-project"
              label="Nom ou nature du projet"
              error={errors.project?.message}
            >
              {(control) => (
                <input
                  {...control}
                  placeholder="Ex. immeuble, lotissement, école"
                  {...register("project")}
                />
              )}
            </Field>
            <Field id="quote-city" label="Ville du projet" error={errors.city?.message}>
              {(control) => <input {...control} placeholder="Ex. Fès" {...register("city")} />}
            </Field>
            <Field id="quote-type" label="Type de projet" error={errors.projectType?.message}>
              {(control) => (
                <select {...control} {...register("projectType")}>
                  <Options placeholder="Choisir un type" values={projectTypes} />
                </select>
              )}
            </Field>
            <Field id="quote-stage" label="Stade du projet" error={errors.stage?.message}>
              {(control) => (
                <select {...control} {...register("stage")}>
                  <Options placeholder="Choisir un stade" values={projectStages} />
                </select>
              )}
            </Field>
          </div>
          <fieldset
            className="service-fieldset"
            aria-describedby={errors.serviceSlugs ? "quote-services-error" : undefined}
          >
            <legend>
              Expertises concernées <span aria-hidden="true">*</span>
            </legend>
            <div className="service-choice-grid">
              {services.map((service) => (
                <label key={service.slug} className="service-choice">
                  <input type="checkbox" value={service.slug} {...register("serviceSlugs")} />
                  <span>{service.title}</span>
                </label>
              ))}
            </div>
            <FieldError id="quote-services-error">{errors.serviceSlugs?.message}</FieldError>
          </fieldset>
          <FileField
            id="quote-files"
            label="Document utile"
            prompt="Ajouter un fichier (PDF, DOC, image)"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            icon={<Upload aria-hidden="true" size={20} />}
            fileName={fileName}
            onChange={setFileName}
          />
        </div>
      ) : null}

      {step === 1 ? (
        <div className="form-step-content" key="contact">
          <h2 ref={headingRef} tabIndex={-1}>
            Comment vous joindre ?
          </h2>
          <p>Nous utiliserons ces coordonnées uniquement pour vous répondre.</p>
          <div className="form-grid">
            <Field id="quote-name" label="Nom et prénom" error={errors.name?.message}>
              {(control) => <input {...control} autoComplete="name" {...register("name")} />}
            </Field>
            <Field id="quote-organisation" label="Entreprise / organisme" optional>
              {(control) => (
                <input {...control} autoComplete="organization" {...register("organisation")} />
              )}
            </Field>
            <Field id="quote-role" label="Qualité" error={errors.role?.message}>
              {(control) => (
                <select {...control} {...register("role")}>
                  <Options placeholder="Vous êtes…" values={clientRoles} />
                </select>
              )}
            </Field>
            <Field id="quote-phone" label="Téléphone" error={errors.phone?.message}>
              {(control) => (
                <input {...control} type="tel" autoComplete="tel" {...register("phone")} />
              )}
            </Field>
          </div>
          <Field id="quote-email" label="E-mail" error={errors.email?.message}>
            {(control) => (
              <input {...control} type="email" autoComplete="email" {...register("email")} />
            )}
          </Field>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="form-step-content" key="need">
          <h2 ref={headingRef} tabIndex={-1}>
            Précisons votre besoin
          </h2>
          <p>Un dernier détail pour comprendre l'objet de votre demande.</p>
          <Field id="quote-subject" label="Objet" error={errors.subject?.message}>
            {(control) => (
              <input {...control} placeholder="Ex. étude de faisabilité" {...register("subject")} />
            )}
          </Field>
          <Field id="quote-message" label="Votre message" error={errors.message?.message}>
            {(control) => (
              <textarea
                {...control}
                className="field-control field-textarea"
                placeholder="Décrivez le contexte, les échéances ou les questions à traiter…"
                {...register("message")}
              />
            )}
          </Field>
          <dl className="quote-summary">
            <dt>Projet</dt>
            <dd>
              {watch("project")}, {watch("city")}
            </dd>
            <dt>Type et stade</dt>
            <dd>
              {watch("projectType")}, {watch("stage")}
            </dd>
            <dt>Expertises</dt>
            <dd>{chosenTitles.join(", ")}</dd>
          </dl>
          <ConsentField id="quote-consent" register={register} error={errors.consent?.message} />
        </div>
      ) : null}

      <div className="form-actions">
        {step > 0 ? (
          <button type="button" className="button button-outline" onClick={() => setStep(step - 1)}>
            <ArrowLeft aria-hidden="true" size={17} /> Précédent
          </button>
        ) : (
          <span className="required-note">* Champs obligatoires</span>
        )}
        {step < 2 ? (
          <button key="next" type="button" className="button button-primary" onClick={next}>
            Continuer <ArrowRight aria-hidden="true" size={17} />
          </button>
        ) : (
          <button key="submit" type="submit" className="button button-primary">
            Envoyer ma demande <ArrowRight aria-hidden="true" size={17} />
          </button>
        )}
      </div>
    </form>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "", consent: false },
  });
  const onSubmit = handleSubmit((values) => {
    submitForm({ type: "contact", ...values });
    setSubmitted(true);
  });
  if (submitted) return <SuccessPanel />;

  return (
    <form className="form-card simple-form" onSubmit={onSubmit} noValidate>
      <h2>Écrivez-nous</h2>
      <p>Décrivez votre besoin, nous vous répondrons dès que possible.</p>
      <div className="form-grid">
        <Field id="contact-name" label="Nom et prénom" error={errors.name?.message}>
          {(control) => <input {...control} autoComplete="name" {...register("name")} />}
        </Field>
        <Field id="contact-phone" label="Téléphone" optional error={errors.phone?.message}>
          {(control) => <input {...control} type="tel" autoComplete="tel" {...register("phone")} />}
        </Field>
      </div>
      <Field id="contact-email" label="E-mail" error={errors.email?.message}>
        {(control) => (
          <input {...control} type="email" autoComplete="email" {...register("email")} />
        )}
      </Field>
      <Field id="contact-subject" label="Objet" error={errors.subject?.message}>
        {(control) => <input {...control} {...register("subject")} />}
      </Field>
      <Field id="contact-message" label="Votre message" error={errors.message?.message}>
        {(control) => (
          <textarea
            {...control}
            className="field-control field-textarea"
            {...register("message")}
          />
        )}
      </Field>
      <ConsentField id="contact-consent" register={register} error={errors.consent?.message} />
      <button className="button button-primary" type="submit">
        Envoyer le message <ArrowRight aria-hidden="true" size={17} />
      </button>
    </form>
  );
}

export function ApplicationForm({ position = "" }: { position?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { name: "", email: "", phone: "", position, message: "", consent: false },
  });
  // Follow the "Postuler" button without losing what has already been typed.
  useEffect(() => {
    if (position) setValue("position", position, { shouldValidate: true });
  }, [position, setValue]);

  const onSubmit = handleSubmit((values) => {
    submitForm({ type: "recrutement", ...values, fileName });
    setSubmitted(true);
  });
  if (submitted) return <SuccessPanel />;

  return (
    <form className="form-card simple-form" onSubmit={onSubmit} noValidate>
      <h2>Proposer ma candidature</h2>
      <p>Présentez-vous en quelques lignes.</p>
      <div className="form-grid">
        <Field id="job-name" label="Nom et prénom" error={errors.name?.message}>
          {(control) => <input {...control} autoComplete="name" {...register("name")} />}
        </Field>
        <Field id="job-phone" label="Téléphone" error={errors.phone?.message}>
          {(control) => <input {...control} type="tel" autoComplete="tel" {...register("phone")} />}
        </Field>
      </div>
      <Field id="job-email" label="E-mail" error={errors.email?.message}>
        {(control) => (
          <input {...control} type="email" autoComplete="email" {...register("email")} />
        )}
      </Field>
      <Field id="job-position" label="Poste souhaité" error={errors.position?.message}>
        {(control) => (
          <select {...control} {...register("position")}>
            <Options
              placeholder="Choisir un poste"
              values={[...jobs.map((job) => job.title), SPONTANEOUS_APPLICATION]}
            />
          </select>
        )}
      </Field>
      <FileField
        id="job-cv"
        label="CV"
        prompt="Joindre votre CV (PDF, DOC)"
        accept=".pdf,.doc,.docx"
        icon={<FileText aria-hidden="true" size={20} />}
        fileName={fileName}
        onChange={setFileName}
      />
      <Field
        id="job-message"
        label="Quelques mots sur votre parcours"
        error={errors.message?.message}
      >
        {(control) => (
          <textarea
            {...control}
            className="field-control field-textarea"
            {...register("message")}
          />
        )}
      </Field>
      <ConsentField id="job-consent" register={register} error={errors.consent?.message} />
      <button className="button button-primary" type="submit">
        Envoyer ma candidature <ArrowRight aria-hidden="true" size={17} />
      </button>
    </form>
  );
}
