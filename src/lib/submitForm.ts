export type FormSubmission = {
  type: "devis" | "contact" | "recrutement";
  [field: string]: unknown;
};

// TODO BEFORE GO-LIVE: no delivery service is connected yet. This only logs to the browser
// console: nothing is transmitted or stored, even though the UI shows a success message.
// Plug the e-mail/CRM delivery in here.
export function submitForm(data: FormSubmission) {
  console.info("[submitForm] not transmitted:", data);
}
