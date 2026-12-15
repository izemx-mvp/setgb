import { fallback, intents, quickReplies, type ChatIntent, type ChatLink } from "@/data/chatbot";

export type ChatReply = {
  intentId: string;
  text: string;
  links: ChatLink[];
  quickReplies: string[];
};

const THRESHOLD = 0.8;

/** Lowercase, strip accents and punctuation, collapse spaces. */
export function normalise(input: string) {
  return input
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// "travaux", "metiers", "barrages" → singular-ish form, applied to both sides of a comparison.
const stem = (word: string) => (word.length > 3 ? word.replace(/[sx]$/, "") : word);
const tokenise = (input: string) => normalise(input).split(" ").filter(Boolean).map(stem);

function withinOneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  return endA - start <= 1 && endB - start <= 1;
}

/** 2 for the same word, 1 for a shared root or a one-letter typo, 0 otherwise. */
function scoreWord(token: string, keyword: string) {
  if (token === keyword) return 2;
  const shortest = Math.min(token.length, keyword.length);
  // The length limit keeps "cout" from matching "couscous" while "coute" still matches.
  if (
    shortest >= 4 &&
    Math.abs(token.length - keyword.length) <= 3 &&
    (token.startsWith(keyword) || keyword.startsWith(token))
  ) {
    return 1;
  }
  return shortest >= 6 && withinOneEdit(token, keyword) ? 1 : 0;
}

function scoreKeyword(tokens: string[], keyword: string[]) {
  const [first] = keyword;
  if (!first) return 0;
  if (keyword.length === 1) return Math.max(0, ...tokens.map((token) => scoreWord(token, first)));
  // Phrases must appear in order; they are more specific than single words.
  const found = ` ${tokens.join(" ")} `.includes(` ${keyword.join(" ")} `);
  return found ? 2 + keyword.length * 0.25 : 0;
}

const index = intents.map((intent) => ({
  intent,
  weight: intent.weight ?? 1,
  keywords: [...new Set(intent.keywords.map((keyword) => tokenise(keyword).join(" ")))].map(
    (keyword) => keyword.split(" "),
  ),
}));

const toReply = (intent: ChatIntent): ChatReply => ({
  intentId: intent.id,
  text: intent.answer,
  links: intent.links ?? [],
  quickReplies: intent.quickReplies ?? quickReplies,
});

/**
 * Pure, synchronous matching. The UI only depends on this signature, so a remote assistant can
 * replace it later.
 */
export function getReply(input: string): ChatReply {
  const tokens = tokenise(input);
  let best: ChatIntent = fallback;
  let bestScore = 0;

  for (const { intent, weight, keywords } of index) {
    const scores = keywords.map((keyword) => scoreKeyword(tokens, keyword)).sort((a, b) => b - a);
    // The best keyword decides; further matches only break ties.
    const [top = 0, ...others] = scores;
    const score =
      (top + Math.min(0.5, 0.25 * others.reduce((sum, value) => sum + value, 0))) * weight;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }

  return toReply(bestScore >= THRESHOLD ? best : fallback);
}
