import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, FileText, Upload } from "lucide-react";
import { services } from "@/data/services";
import { submitForm } from "@/lib/submitForm";

const quoteSchema = z.object({
  project: z.string().min(2, "Indiquez le nom ou la nature de votre projet."),
  city: z.string().min(2, "Indiquez la ville du projet."),
  serviceSlugs: z.array(z.string()).min(1, "Choisissez au moins une expertise."),
  name: z.string().min(2, "Indiquez votre nom."),
  email: z.email("Saisissez une adresse e-mail valide."),
  phone: z.string().min(8, "Indiquez un numéro de téléphone."),
  subject: z.string().min(2, "Précisez l'objet de votre demande."),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères."),
  consent: z.boolean().refine(Boolean, "Votre accord est nécessaire pour traiter la demande."),
});
type QuoteValues = z.infer<typeof quoteSchema>;

const contactSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom."),
  email: z.email("Saisissez une adresse e-mail valide."),
  phone: z.string().optional(),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères."),
  consent: z.boolean().refine(Boolean, "Votre accord est nécessaire pour traiter la demande."),
});
type ContactValues = z.infer<typeof contactSchema>;

const applicationSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom."),
  email: z.email("Saisissez une adresse e-mail valide."),
  position: z.string().min(2, "Indiquez le poste souhaité."),
  message: z.string().min(10, "Ajoutez quelques mots sur votre parcours."),
  consent: z.boolean().refine(Boolean, "Votre accord est nécessaire pour traiter la candidature."),
});
type ApplicationValues = z.infer<typeof applicationSchema>;

function FieldError({ children }: { children?: string }) {
  return children ? <p className="field-error" role="alert">{children}</p> : null;
}

function ConsentField({ register, error, id }: { register: (name: "consent") => Record<string, unknown>; error?: string; id: string }) {
  return (
    <div className="consent-wrap">
      <label className="consent-label" htmlFor={id}>
        <input id={id} type="checkbox" {...register("consent")} />
        <span>J'accepte que mes informations soient utilisées pour répondre à ma demande, conformément à la loi 09-08.</span>
      </label>
      <FieldError>{error}</FieldError>
    </div>
  );
}

export function QuoteForm({ selectedService }: { selectedService?: string }) {
  const [step, setStep] = useState(0);
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, trigger, watch, formState: { errors } } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      project: "", city: "", serviceSlugs: selectedService ? [selectedService] : [],
      name: "", email: "", phone: "", subject: "", message: "", consent: false,
    },
  });
  const chosenServices = watch("serviceSlugs");
  const serviceLabel = services.filter((service) => chosenServices.includes(service.slug)).map((service) => service.title);

  const next = async () => {
    const fields = step === 0 ? ["project", "city", "serviceSlugs"] as const : ["name", "email", "phone"] as const;
    if (await trigger(fields)) setStep((current) => Math.min(current + 1, 2));
  };
  const onSubmit = handleSubmit((values) => {
    submitForm({ type: "devis", ...values, fileName });
    setSubmitted(true);
  });

  if (submitted) return <SuccessPanel title="Votre demande est prête." text="Merci pour ces informations. Dans cette version de démonstration, votre demande n'est pas transmise ni enregistrée." />;

  return (
    <form className="form-card quote-form" onSubmit={onSubmit} noValidate>
      <div className="form-step-head">
        <div className="step-label">ÉTAPE {step + 1} <span>/ 3</span></div>
        <div className="step-progress" aria-label={`Étape ${step + 1} sur 3`}>{[0, 1, 2].map((item) => <span key={item} className={item <= step ? "step-active" : ""} />)}</div>
      </div>
      {step === 0 ? <div className="form-step-content">
        <h2>Parlez-nous du projet</h2><p>Quelques repères pour orienter votre demande.</p>
        <div className="form-grid">
          <div className="field-group"><label htmlFor="quote-project">Nom ou nature du projet <span>*</span></label><input id="quote-project" className="field-control" placeholder="Ex. bâtiment, aménagement, réhabilitation" {...register("project")} /><FieldError>{errors.project?.message}</FieldError></div>
          <div className="field-group"><label htmlFor="quote-city">Ville du projet <span>*</span></label><input id="quote-city" className="field-control" placeholder="Fès" {...register("city")} /><FieldError>{errors.city?.message}</FieldError></div>
        </div>
        <fieldset className="service-fieldset"><legend>Expertises concernées <span>*</span></legend><div className="service-choice-grid">{services.map((service) => <label key={service.slug} className="service-choice"><input type="checkbox" value={service.slug} {...register("serviceSlugs")} /><span>{service.title}</span></label>)}</div><FieldError>{errors.serviceSlugs?.message}</FieldError></fieldset>
        <div className="field-group"><label htmlFor="quote-files">Documents utiles <span className="optional-label">facultatif</span></label><label className="file-drop" htmlFor="quote-files"><Upload size={19} /><span>{fileName || "Ajouter un fichier (PDF, DOC, image)"}</span><input id="quote-files" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} /></label><small>Prototype : le fichier reste sur cet appareil et n'est pas envoyé.</small></div>
      </div> : null}
      {step === 1 ? <div className="form-step-content">
        <h2>Comment vous joindre ?</h2><p>Nous utiliserons ces coordonnées uniquement pour vous répondre.</p>
        <div className="form-grid"><div className="field-group"><label htmlFor="quote-name">Nom et prénom <span>*</span></label><input id="quote-name" autoComplete="name" className="field-control" {...register("name")} /><FieldError>{errors.name?.message}</FieldError></div><div className="field-group"><label htmlFor="quote-phone">Téléphone <span>*</span></label><input id="quote-phone" type="tel" autoComplete="tel" className="field-control" {...register("phone")} /><FieldError>{errors.phone?.message}</FieldError></div></div>
        <div className="field-group"><label htmlFor="quote-email">E-mail <span>*</span></label><input id="quote-email" type="email" autoComplete="email" className="field-control" {...register("email")} /><FieldError>{errors.email?.message}</FieldError></div>
      </div> : null}
      {step === 2 ? <div className="form-step-content">
        <h2>Précisons votre besoin</h2><p>Un dernier détail pour comprendre l'objet de votre demande.</p>
        <div className="field-group"><label htmlFor="quote-subject">Objet <span>*</span></label><input id="quote-subject" className="field-control" placeholder="Ex. étude de faisabilité" {...register("subject")} /><FieldError>{errors.subject?.message}</FieldError></div>
        <div className="field-group"><label htmlFor="quote-message">Votre message <span>*</span></label><textarea id="quote-message" className="field-control field-textarea" placeholder="Décrivez le contexte, les échéances ou les questions à traiter…" {...register("message")} /><FieldError>{errors.message?.message}</FieldError></div>
        <div className="quote-summary"><span>Projet</span><strong>{watch("project") || "À préciser"}</strong><span>Expertises</span><strong>{serviceLabel.length ? serviceLabel.join(" · ") : "À choisir"}</strong></div>
        <ConsentField id="quote-consent" register={register} error={errors.consent?.message} />
      </div> : null}
      <div className="form-actions">{step > 0 ? <button type="button" className="button button-outline" onClick={() => setStep((current) => current - 1)}><ArrowLeft size={16} /> Précédent</button> : <span className="required-note">* Champs obligatoires</span>}{step < 2 ? <button type="button" className="button button-primary" onClick={next}>Continuer <ArrowRight size={16} /></button> : <button type="submit" className="button button-primary">Préparer ma demande <ArrowRight size={16} /></button>}</div>
      <p className="form-demo-note">Démonstration : aucune donnée ni pièce jointe n'est envoyée.</p>
    </form>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: { name: "", email: "", phone: "", message: "", consent: false } });
  const onSubmit = handleSubmit((values) => { submitForm({ type: "contact", ...values }); setSubmitted(true); });
  if (submitted) return <SuccessPanel title="Votre message est prêt." text="Merci de nous avoir écrit. Dans cette version de démonstration, il n'est pas transmis ni enregistré." />;
  return <form className="form-card simple-form" onSubmit={onSubmit} noValidate>
    <h2>Écrivez-nous</h2><p>Décrivez votre besoin, nous vous répondrons dès que possible.</p>
    <div className="field-group"><label htmlFor="contact-name">Nom et prénom <span>*</span></label><input id="contact-name" autoComplete="name" className="field-control" {...register("name")} /><FieldError>{errors.name?.message}</FieldError></div>
    <div className="form-grid"><div className="field-group"><label htmlFor="contact-email">E-mail <span>*</span></label><input id="contact-email" type="email" autoComplete="email" className="field-control" {...register("email")} /><FieldError>{errors.email?.message}</FieldError></div><div className="field-group"><label htmlFor="contact-phone">Téléphone <span className="optional-label">facultatif</span></label><input id="contact-phone" type="tel" className="field-control" {...register("phone")} /></div></div>
    <div className="field-group"><label htmlFor="contact-message">Votre message <span>*</span></label><textarea id="contact-message" className="field-control field-textarea" {...register("message")} /><FieldError>{errors.message?.message}</FieldError></div>
    <ConsentField id="contact-consent" register={register} error={errors.consent?.message} />
    <button className="button button-primary" type="submit">Préparer le message <ArrowRight size={16} /></button>
    <p className="form-demo-note">Démonstration : le message n'est pas envoyé ni enregistré.</p>
  </form>;
}

export function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<ApplicationValues>({ resolver: zodResolver(applicationSchema), defaultValues: { name: "", email: "", position: "", message: "", consent: false } });
  const onSubmit = handleSubmit((values) => { submitForm({ type: "recrutement", ...values, fileName }); setSubmitted(true); });
  if (submitted) return <SuccessPanel title="Votre candidature est prête." text="Merci pour votre intérêt. Cette démonstration ne transmet ni ne conserve votre candidature ou votre CV." />;
  return <form className="form-card simple-form" onSubmit={onSubmit} noValidate>
    <h2>Proposer ma candidature</h2><p>Présentez-vous en quelques lignes.</p>
    <div className="form-grid"><div className="field-group"><label htmlFor="job-name">Nom et prénom <span>*</span></label><input id="job-name" autoComplete="name" className="field-control" {...register("name")} /><FieldError>{errors.name?.message}</FieldError></div><div className="field-group"><label htmlFor="job-email">E-mail <span>*</span></label><input id="job-email" type="email" autoComplete="email" className="field-control" {...register("email")} /><FieldError>{errors.email?.message}</FieldError></div></div>
    <div className="field-group"><label htmlFor="job-position">Poste souhaité <span>*</span></label><input id="job-position" className="field-control" {...register("position")} /><FieldError>{errors.position?.message}</FieldError></div>
    <div className="field-group"><label htmlFor="job-cv">CV <span className="optional-label">facultatif</span></label><label className="file-drop" htmlFor="job-cv"><FileText size={19} /><span>{fileName || "Joindre votre CV (PDF, DOC)"}</span><input id="job-cv" type="file" accept=".pdf,.doc,.docx" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} /></label><small>Prototype : le fichier reste sur cet appareil et n'est pas envoyé.</small></div>
    <div className="field-group"><label htmlFor="job-message">Quelques mots sur votre parcours <span>*</span></label><textarea id="job-message" className="field-control field-textarea" {...register("message")} /><FieldError>{errors.message?.message}</FieldError></div>
    <ConsentField id="job-consent" register={register} error={errors.consent?.message} />
    <button className="button button-primary" type="submit">Préparer ma candidature <ArrowRight size={16} /></button>
    <p className="form-demo-note">Démonstration : la candidature et le CV ne sont pas transmis ni conservés.</p>
  </form>;
}

function SuccessPanel({ title, text }: { title: string; text: string }) {
  return <section className="success-panel" role="status"><div className="success-icon"><CheckCircle2 size={30} /></div><h2>{title}</h2><p>{text}</p><div className="success-mark"><Check size={15} /> Saisie validée localement</div></section>;
}
