import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Building2,
  CornerDownLeft,
  FileText,
  Layers,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import { Icon } from "@/components/icons";
import { site, telHref, whatsappUrl } from "@/config/site";
import { domains } from "@/data/domains";
import { references } from "@/data/references";
import { serviceFamilies, services } from "@/data/services";

type Group = "Actions" | "Pages" | "Expertises" | "Domaines" | "Références";

type Item = {
  id: string;
  group: Group;
  title: string;
  hint?: string;
  /** Internal path, or an external URL (tel:, https:) when `external` is set. */
  href: string;
  external?: boolean;
  icon: React.ReactNode;
  /** Extra words the item should match, not shown. */
  keywords?: string;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .trim();

const pages: Item[] = [
  { id: "p-home", group: "Pages", title: "Accueil", href: "/", icon: <FileText size={18} /> },
  {
    id: "p-bureau",
    group: "Pages",
    title: "Le Bureau",
    hint: "Équipe, approche, valeurs, moyens",
    href: "/le-bureau",
    icon: <Building2 size={18} />,
    keywords: "qui sommes nous equipe valeurs outils zone",
  },
  {
    id: "p-expertises",
    group: "Pages",
    title: "Toutes nos expertises",
    href: "/expertises",
    icon: <Layers size={18} />,
    keywords: "services missions",
  },
  {
    id: "p-domaines",
    group: "Pages",
    title: "Domaines d'intervention",
    href: "/domaines",
    icon: <Layers size={18} />,
  },
  {
    id: "p-references",
    group: "Pages",
    title: "Références",
    hint: "Projets étudiés",
    href: "/references",
    icon: <FileText size={18} />,
    keywords: "projets realisations",
  },
  {
    id: "p-recrutement",
    group: "Pages",
    title: "Recrutement",
    hint: "Offres et candidature spontanée",
    href: "/recrutement",
    icon: <FileText size={18} />,
    keywords: "emploi stage job carriere cv",
  },
  {
    id: "p-contact",
    group: "Pages",
    title: "Contact",
    hint: "Adresse, horaires, plan",
    href: "/contact",
    icon: <FileText size={18} />,
    keywords: "adresse horaires plan itineraire email",
  },
];

const actions: Item[] = [
  {
    id: "a-devis",
    group: "Actions",
    title: "Demander un devis",
    hint: "Formulaire en 3 étapes",
    href: "/devis",
    icon: <ArrowRight size={18} />,
    keywords: "prix tarif cout chiffrage",
  },
  {
    id: "a-call",
    group: "Actions",
    title: `Appeler le ${site.phones[0]}`,
    href: telHref(site.phones[0]!),
    external: true,
    icon: <Phone size={18} />,
    keywords: "telephone appel",
  },
  {
    id: "a-whatsapp",
    group: "Actions",
    title: "Écrire sur WhatsApp",
    href: whatsappUrl,
    external: true,
    icon: <MessageCircle size={18} />,
  },
];

const familyTitle = (id: string) => serviceFamilies.find((family) => family.id === id)?.title;

const index: Item[] = [
  ...actions,
  ...pages,
  ...services.map<Item>((service) => ({
    id: `s-${service.slug}`,
    group: "Expertises",
    title: service.title,
    hint: familyTitle(service.family),
    href: `/expertises/${service.slug}`,
    icon: <Icon name={service.icon} size={18} />,
    keywords: `${service.short} ${service.deliverables.join(" ")}`,
  })),
  ...domains.map<Item>((domain) => ({
    id: `d-${domain.slug}`,
    group: "Domaines",
    title: domain.title,
    href: `/domaines#${domain.slug}`,
    icon: <Icon name={domain.icon} size={18} />,
    keywords: domain.description,
  })),
  ...references.map<Item>((reference) => ({
    id: `r-${reference.slug}`,
    group: "Références",
    title: reference.title,
    hint: `${reference.city} · ${reference.year}`,
    href: `/references/${reference.slug}`,
    icon: <FileText size={18} />,
    keywords: `${reference.category} ${reference.city} ${reference.summary}`,
  })),
];

const searchable = index.map((item) => ({
  item,
  title: normalize(item.title),
  text: normalize(`${item.title} ${item.hint ?? ""} ${item.keywords ?? ""}`),
}));

const suggestions = ["a-devis", "s-etudes-d-execution", "s-pilotage", "p-references", "p-contact"];
const groupOrder: Group[] = ["Actions", "Pages", "Expertises", "Domaines", "Références"];

function search(query: string): Item[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) {
    return suggestions
      .map((id) => index.find((item) => item.id === id))
      .filter((item): item is Item => Boolean(item));
  }
  return searchable
    .map(({ item, title, text }) => {
      if (!words.every((word) => text.includes(word))) return null;
      // Title matches first, then matches at the start of a title word.
      let score = 0;
      for (const word of words) {
        if (title.startsWith(word)) score += 6;
        else if (title.includes(` ${word}`)) score += 4;
        else if (title.includes(word)) score += 2;
      }
      return { item, score };
    })
    .filter((entry): entry is { item: Item; score: number } => entry !== null)
    .sort(
      (a, b) =>
        b.score - a.score || groupOrder.indexOf(a.item.group) - groupOrder.indexOf(b.item.group),
    )
    .slice(0, 12)
    .map((entry) => entry.item);
}

/** Search button + dialog. Ctrl/⌘ K or "/" opens it from anywhere. */
export function SiteSearch({ variant = "header" }: { variant?: "header" | "menu" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const listRef = useRef<HTMLUListElement>(null);
  const results = useMemo(() => search(query), [query]);

  // Only the header instance owns the global shortcut, so it is registered once.
  useEffect(() => {
    if (variant !== "header") return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [variant]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (item: Item) => {
    setOpen(false);
    if (item.external) {
      if (item.href.startsWith("http")) window.open(item.href, "_blank", "noreferrer");
      else window.location.href = item.href;
      return;
    }
    navigate({ href: item.href });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(results.length - 1, value + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(0, value - 1));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      go(results[active]!);
    }
  };

  // Group headings in result order; items keep a flat index for keyboard navigation.
  const groups = groupOrder
    .map((group) => ({ group, items: results.filter((item) => item.group === group) }))
    .filter((entry) => entry.items.length);
  const flat = groups.flatMap((entry) => entry.items);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={variant === "header" ? "search-trigger" : "mm-search"}
        aria-label="Rechercher sur le site"
      >
        <Search aria-hidden="true" size={18} />
        {variant === "menu" ? <span>Rechercher une expertise, un projet…</span> : null}
        {variant === "header" ? (
          <kbd className="search-kbd" aria-hidden="true">
            ⌘K
          </kbd>
        ) : null}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="search-overlay" />
        <Dialog.Content className="search-dialog" onKeyDown={onKeyDown}>
          <Dialog.Title className="sr-only">Rechercher sur le site</Dialog.Title>
          <Dialog.Description className="sr-only">
            Tapez un mot-clé, puis utilisez les flèches et Entrée pour ouvrir un résultat.
          </Dialog.Description>
          <div className="search-input-row">
            <Search aria-hidden="true" size={20} />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Expertise, domaine, projet, ville…"
              aria-label="Rechercher"
              role="combobox"
              aria-expanded="true"
              aria-controls="search-results"
              aria-activedescendant={flat[active] ? `search-${flat[active]!.id}` : undefined}
              autoComplete="off"
              spellCheck={false}
            />
            <Dialog.Close className="search-close" aria-label="Fermer la recherche">
              <X aria-hidden="true" size={18} />
            </Dialog.Close>
          </div>

          <ul id="search-results" ref={listRef} className="search-results" role="listbox">
            {flat.length === 0 ? (
              <li className="search-empty" role="presentation">
                Aucun résultat pour « {query} ». Essayez « structure », « VRD » ou « Fès ».
              </li>
            ) : (
              groups.map((entry) => (
                <li key={entry.group} role="presentation">
                  <p className="search-group">{query ? entry.group : "Suggestions"}</p>
                  <ul role="presentation">
                    {entry.items.map((item) => {
                      const position = flat.indexOf(item);
                      return (
                        <li
                          key={item.id}
                          id={`search-${item.id}`}
                          role="option"
                          aria-selected={position === active}
                          data-index={position}
                          className="search-item"
                          onPointerMove={() => setActive(position)}
                          onClick={() => go(item)}
                        >
                          <span className="search-item-icon" aria-hidden="true">
                            {item.icon}
                          </span>
                          <span className="search-item-text">
                            <strong>{item.title}</strong>
                            {item.hint ? <small>{item.hint}</small> : null}
                          </span>
                          <CornerDownLeft className="search-item-enter" aria-hidden="true" size={16} />
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))
            )}
          </ul>

          <div className="search-foot" aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> naviguer
            </span>
            <span>
              <kbd>Entrée</kbd> ouvrir
            </span>
            <span>
              <kbd>Échap</kbd> fermer
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
