import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import { m } from "framer-motion";
import { ArrowUpRight, RotateCcw, SendHorizontal, X } from "lucide-react";
import { LogoMark } from "@/components/blueprint";
import { quickReplies, welcome, type ChatLink } from "@/data/chatbot";
import { getReply } from "@/lib/chatbot-engine";

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: ChatLink[];
  quickReplies?: string[];
};

const STORAGE_KEY = "setgb-chat";
const MAX_LENGTH = 300;
const MOBILE_QUERY = "(max-width: 639px)";

const newConversation = (): Message[] => [{ id: 0, from: "bot", text: welcome, quickReplies }];

function loadConversation(): Message[] {
  try {
    const stored: unknown = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? "null");
    if (Array.isArray(stored) && stored.length) return stored as Message[];
  } catch {
    // Storage blocked or corrupted: start over.
  }
  return newConversation();
}

// Rendered in the browser only: the panel mounts after a click.
const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

function ReplyLink({ link, onNavigate }: { link: ChatLink; onNavigate: () => void }) {
  if (!link.to.startsWith("/")) {
    const external = link.to.startsWith("http");
    return (
      <a
        className="chat-link"
        href={link.to}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {link.label}
        {external ? <ArrowUpRight aria-hidden="true" size={14} /> : null}
      </a>
    );
  }
  const url = new URL(link.to, "http://local");
  return (
    <Link
      className="chat-link"
      to={url.pathname}
      search={Object.fromEntries(url.searchParams)}
      {...(url.hash ? { hash: url.hash.slice(1) } : {})}
      onClick={onNavigate}
    >
      {link.label}
    </Link>
  );
}

export default function ChatbotPanel({ onClose }: { onClose: (returnFocus?: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>(loadConversation);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const answer = useCallback((question: string) => {
    setTyping(true);
    timer.current = window.setTimeout(
      () => {
        const reply = getReply(question);
        setTyping(false);
        setMessages((current) => [
          ...current,
          {
            id: current.length,
            from: "bot",
            text: reply.text,
            links: reply.links,
            quickReplies: reply.quickReplies,
          },
        ]);
      },
      500 + Math.random() * 300,
    );
  }, []);

  useEffect(() => {
    if (isMobile()) closeRef.current?.focus();
    else inputRef.current?.focus();
    // Closed while the assistant was "typing": the question is still waiting for its answer.
    const last = loadConversation().at(-1);
    if (last?.from === "user") answer(last.text);
    return () => window.clearTimeout(timer.current);
  }, [answer]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Storage unavailable: the conversation simply won't survive a reload.
    }
  }, [messages]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, typing]);

  // On mobile the panel covers the page, which must not scroll behind it.
  useEffect(() => {
    if (!isMobile()) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const send = (text: string) => {
    const question = text.trim().slice(0, MAX_LENGTH);
    if (!question || typing) return;
    setDraft("");
    setMessages((current) => [...current, { id: current.length, from: "user", text: question }]);
    answer(question);
  };

  const restart = () => {
    window.clearTimeout(timer.current);
    setTyping(false);
    setMessages(newConversation());
    inputRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      "a[href], button:not(:disabled), input",
    );
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(draft);
  };

  const lastMessage = messages.at(-1);
  const suggestions = !typing && lastMessage?.from === "bot" ? lastMessage.quickReplies : undefined;

  return (
    <m.div
      ref={panelRef}
      className="chat-panel"
      role="dialog"
      aria-label="Assistant S.E.T.G.B"
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onKeyDown={onKeyDown}
    >
      <header className="chat-header">
        <LogoMark className="chat-mark" />
        <div className="chat-title">
          <strong>Assistant S.E.T.G.B</strong>
          <span>Réponses instantanées</span>
        </div>
        <button
          type="button"
          className="chat-header-button"
          onClick={restart}
          aria-label="Nouvelle conversation"
          title="Nouvelle conversation"
        >
          <RotateCcw aria-hidden="true" size={18} />
        </button>
        <button
          ref={closeRef}
          type="button"
          className="chat-header-button"
          onClick={() => onClose()}
          aria-label="Fermer l'assistant"
        >
          <X aria-hidden="true" size={21} />
        </button>
      </header>

      <div className="chat-messages" ref={listRef}>
        <div aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`chat-row chat-row-${message.from}`}>
              <p className="chat-bubble">
                <span className="sr-only">
                  {message.from === "bot" ? "Assistant : " : "Vous : "}
                </span>
                {message.text}
              </p>
              {message.links?.length ? (
                <div className="chat-links">
                  {message.links.map((link) => (
                    <ReplyLink
                      key={link.to}
                      link={link}
                      onNavigate={() => {
                        if (isMobile()) onClose(false);
                      }}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          {typing ? (
            <div className="chat-row chat-row-bot">
              <p className="chat-bubble chat-typing">
                <span className="sr-only">L'assistant écrit…</span>
                <i />
                <i />
                <i />
              </p>
            </div>
          ) : null}
        </div>
        {suggestions?.length ? (
          <div className="chat-suggestions" role="group" aria-label="Questions suggérées">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  send(suggestion);
                  // The clicked chip disappears: keep focus inside the dialog.
                  (isMobile() ? closeRef : inputRef).current?.focus();
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <form className="chat-form" onSubmit={onSubmit}>
        <input
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={MAX_LENGTH}
          placeholder="Votre question…"
          aria-label="Votre question"
          enterKeyHint="send"
          autoComplete="off"
        />
        <button type="submit" aria-label="Envoyer" disabled={!draft.trim() || typing}>
          <SendHorizontal aria-hidden="true" size={19} />
        </button>
      </form>
      <p className="chat-footer">
        Assistant automatique · pour un échange personnalisé, contactez-nous.
      </p>
    </m.div>
  );
}
