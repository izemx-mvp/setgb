import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, m } from "framer-motion";
import { MessagesSquare, X } from "lucide-react";

// The panel and the knowledge base are only downloaded when the visitor opens the assistant.
const ChatbotPanel = lazy(() => import("@/components/chatbot-panel"));

const VISITED_KEY = "setgb-chat-visited";
const TEASER_KEY = "setgb-chat-teaser";
const TEASER_DELAY = 8000;

/** Returns true the first time it is called for this key; false when storage is unavailable. */
function firstTime(storage: "localStorage" | "sessionStorage", key: string) {
  try {
    if (window[storage].getItem(key)) return false;
    window[storage].setItem(key, "1");
    return true;
  } catch {
    return false;
  }
}

export function Chatbot({ hidden }: { hidden: boolean }) {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const onHome = useRouterState({ select: (state) => state.location.pathname === "/" });

  useEffect(() => setPulse(firstTime("localStorage", VISITED_KEY)), []);

  useEffect(() => {
    if (!onHome || open || hidden) return;
    const timer = window.setTimeout(() => {
      if (firstTime("sessionStorage", TEASER_KEY)) setTeaser(true);
    }, TEASER_DELAY);
    return () => window.clearTimeout(timer);
  }, [onHome, open, hidden]);

  const openPanel = () => {
    setOpen(true);
    setPulse(false);
    setTeaser(false);
    firstTime("sessionStorage", TEASER_KEY);
  };
  const closePanel = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) window.requestAnimationFrame(() => launcherRef.current?.focus());
  };

  return (
    <>
      {hidden ? null : (
        <button
          ref={launcherRef}
          type="button"
          className={`chat-launcher ${pulse ? "chat-launcher-pulse" : ""} ${open ? "chat-launcher-hidden" : ""}`}
          aria-label="Ouvrir l'assistant S.E.T.G.B"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={openPanel}
        >
          <MessagesSquare aria-hidden="true" size={25} />
        </button>
      )}
      <AnimatePresence>
        {teaser && onHome && !hidden && !open ? (
          <m.div
            key="teaser"
            className="chat-teaser"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <button type="button" className="chat-teaser-text" onClick={openPanel}>
              Une question sur votre projet ? 👋
            </button>
            <button
              type="button"
              className="chat-teaser-close"
              aria-label="Masquer ce message"
              onClick={() => setTeaser(false)}
            >
              <X aria-hidden="true" size={15} />
            </button>
          </m.div>
        ) : null}
      </AnimatePresence>
      <Suspense fallback={null}>
        <AnimatePresence>
          {open && !hidden ? <ChatbotPanel key="panel" onClose={closePanel} /> : null}
        </AnimatePresence>
      </Suspense>
    </>
  );
}
