import { describe, expect, it } from "vitest";

import { site } from "@/config/site";
import { intents, quickReplies } from "@/data/chatbot";
import { domains } from "@/data/domains";
import { services } from "@/data/services";
import { getReply } from "@/lib/chatbot-engine";

const cases: [question: string, intentId: string][] = [
  ["Bonjour", "salutation"],
  ["salam", "salutation"],
  ["Qui êtes-vous ?", "presentation"],
  ["Nos expertises", "expertises"],
  ["Quels services proposez-vous ?", "expertises"],
  ["Quels sont vos domaines d'intervention ?", "domaines"],
  ["Demander un devis", "devis"],
  ["Combien coûte une étude de faisabilité ?", "devis"],
  ["Bonjour, quels sont vos tarifs ?", "devis"],
  ["C'est quoi le prix d'un plan béton armé ?", "devis"],
  ["Sous combien de temps répondez-vous ?", "delai"],
  ["Délai de réponse", "delai"],
  ["Bonjour, vous êtes ouverts le samedi ?", "horaires"],
  ["Horaires", "horaires"],
  ["Où êtes-vous ?", "adresse"],
  ["Quelle est votre adresse à Fès ?", "adresse"],
  ["Vous appeler", "contact"],
  ["Quel est votre numéro de téléphone ?", "contact"],
  ["Intervenez-vous à Casablanca ?", "zone"],
  ["Nos références", "references"],
  ["Avez-vous des projets réalisés ?", "references"],
  ["Travaillez-vous avec des particuliers ?", "clients"],
  ["Faites-vous le suivi des travaux ?", "chantier"],
  ["Je cherche un stage", "recrutement"],
  ["Est-ce que vous recrutez ?", "recrutement"],
  ["Merci beaucoup, au revoir", "cloture"],
  // One per service family, plus direct service and domain names
  ["Réalisez-vous des études d'exécution ?", "service-etudes-d-execution"],
  ["OPC", "famille-opc"],
  ["Pouvez-vous gérer la coordination ?", "service-coordination"],
  ["barrage", "service-barrages"],
  ["béton armé", "domaine-beton-arme"],
  ["VRD", "domaine-voirie-reseaux"],
  ["Faites-vous l'assainissement ?", "domaine-aep-assainissement"],
  ["électricité", "domaine-courants-forts-faibles"],
  ["charpente métallique", "domaine-charpente-metallique"],
  // Unknown
  ["Quelle est la recette du couscous ?", "fallback"],
  ["azerty qwerty", "fallback"],
  ["What is the weather today?", "fallback"],
  ["???", "fallback"],
  ["", "fallback"],
];

describe("getReply", () => {
  it.each(cases)("%s → %s", (question, intentId) => {
    expect(getReply(question).intentId).toBe(intentId);
  });

  it("gives the same answer with or without accents, in any case", () => {
    for (const [question] of cases) {
      const bare = question.normalize("NFD").replace(/[̀-ͯ]/g, "");
      expect(getReply(bare)).toEqual(getReply(question));
      expect(getReply(question.toUpperCase())).toEqual(getReply(question));
    }
  });

  it("finds every service and domain by its title, with a link to its page", () => {
    for (const service of services) {
      expect(getReply(service.title).links.map((link) => link.to)).toContain(
        `/expertises/${service.slug}`,
      );
    }
    for (const domain of domains) {
      const { intentId, links } = getReply(domain.title);
      expect(links.length, domain.title).toBeGreaterThan(0);
      expect([`domaine-${domain.slug}`, "famille-opc", "famille-etudes"]).toContain(intentId);
    }
  });

  it("reads contact details from the site config", () => {
    expect(getReply("téléphone").text).toContain(site.phones[0]);
    expect(getReply("adresse").text).toContain(site.address);
  });

  it("never proposes a quick reply that leads to the fallback", () => {
    const suggestions = new Set([
      ...quickReplies,
      ...intents.flatMap((intent) => intent.quickReplies ?? []),
    ]);
    for (const suggestion of suggestions) {
      expect(getReply(suggestion).intentId, suggestion).not.toBe("fallback");
    }
  });
});
