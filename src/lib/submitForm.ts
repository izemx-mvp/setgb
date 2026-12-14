export type FormSubmission = {
  type: "devis" | "contact" | "recrutement";
  [field: string]: unknown;
};

// Frontend prototype only: this logs locally and does not transmit or persist visitor data.
export function submitForm(data: FormSubmission) {
  console.info("Demande préparée (prototype, non transmise) :", data);
}
