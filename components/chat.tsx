"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useSite } from "@/components/site-provider";
import { findAnswer, starters, type Action } from "@/lib/answers";

type Message = { from: "visitor" | "helper"; text: string; actions?: Action[] };

const hello: Message = {
  from: "helper",
  text: "Hello! I'm Hanaan's assistant. Ask me about her skills, projects or experience.",
  actions: starters,
};

export default function Chat() {
  const { outfit, dark } = useSite();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([hello]);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const inHouse = usePathname().startsWith("/house");

  useEffect(() => {
    if (messages.length > 1) log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (open && window.innerWidth > 520) input.current?.focus();
  }, [open]);

  const ask = (question: string) => {
    const clean = question.trim();
    if (!clean) return;
    const answer = findAnswer(clean);
    setMessages((all) => [...all, { from: "visitor", text: clean }, { from: "helper", ...answer }]);
    setText("");
  };

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  };

  const act = (action: Action) => {
    if (action.ask) return ask(action.ask);
    if (!action.href) return;
    setOpen(false);
    router.push(action.href);
  };

  // The house has its own buttons at the bottom of the screen.
  if (inHouse) return null;

  const face = (
    <span className="relative block size-[50px] flex-none overflow-hidden rounded-full bg-chat-tint">
      <Image
        src={`/images/girl-${dark ? "black" : outfit}.webp`}
        alt=""
        width={118}
        height={102}
        className="absolute -left-[30px] -top-5 w-[118px] max-w-none"
      />
    </span>
  );

  return (
    <div className="fixed bottom-3 right-3 z-[60] sm:bottom-5 sm:right-5 in-data-playing:hidden">
      {!open && (
        <button
          ref={opener}
          type="button"
          aria-expanded={false}
          onClick={() => setOpen(true)}
          className="flex items-center gap-3 rounded-full border-3 border-card bg-chat p-1.5 font-bold text-chat-ink shadow-xl transition-transform hover:-translate-y-0.5 sm:pr-5"
        >
          {face}
          <span className="sr-only sm:not-sr-only">Ask about me</span>
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="Chat about Hanaan"
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="flex h-[min(600px,calc(100dvh-40px))] w-[min(400px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-line bg-card text-ink shadow-2xl"
        >
          <header className="flex items-center gap-3 bg-chat py-3 pl-4 pr-3 text-chat-ink">
            {face}
            <div className="flex-1 leading-snug">
              <b className="block text-[17px]">Hanaan&apos;s assistant</b>
              <small className="text-[13px]">Automatic helper, not Hanaan herself</small>
            </div>
            <button type="button" aria-label="Close the chat" onClick={close} className="size-11 text-2xl font-bold">
              &times;
            </button>
          </header>

          <div ref={log} role="log" aria-live="polite" tabIndex={0} className="flex flex-1 flex-col gap-2.5 overflow-auto overscroll-contain p-4">
            {messages.map((message, i) => (
              <div key={i} className="contents">
                <p
                  className={`max-w-[88%] break-words rounded-[18px] px-4 py-2.5 text-[15px] leading-normal ${
                    message.from === "visitor" ? "self-end rounded-br-[5px] bg-chat text-chat-ink" : "self-start rounded-bl-[5px] bg-chat-tint"
                  }`}
                >
                  {message.text}
                </p>
                {!!message.actions?.length && (
                  <div className="flex flex-wrap gap-2">
                    {message.actions.map((action) => (
                      <button
                        key={action.label}
                        type="button"
                        onClick={() => act(action)}
                        className="min-h-11 rounded-full border-[1.5px] border-chat px-3.5 py-1.5 text-left text-sm font-semibold hover:bg-chat hover:text-chat-ink"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            className="flex gap-2 border-t border-line p-3 pb-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              ask(text);
            }}
          >
            <input
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={400}
              aria-label="Your question"
              placeholder="Ask a question"
              autoComplete="off"
              className="min-h-12 w-full rounded-[14px] border-[1.5px] border-line bg-card px-3.5"
            />
            <button className="min-h-12 rounded-[14px] bg-chat px-4 text-[15px] font-bold text-chat-ink">Send</button>
          </form>
          <p className="px-4 pb-3 text-[13px] text-soft">Quick answers about Hanaan. Email her for anything else.</p>
        </section>
      )}
    </div>
  );
}
