"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type Message = { from: "bot" | "visitor"; text: string };

const quickQuestions = ["Find a job", "Hire staff", "Contact Trofa Talent"];
const welcomeMessage: Message = { from: "bot", text: "Hello! I am the Trofa Talent assistant. I can help with jobs, applications, and hiring staff. How can I help today?" };

function formatMessageLine(line: string) {
  return line.split(/(\*\*[^*]+\*\*)/g).map((part, index) => part.startsWith("**") && part.endsWith("**")
    ? <strong key={index} className="font-bold text-text-primary">{part.slice(2, -2)}</strong>
    : <span key={index}>{part}</span>);
}

function MessageContent({ text }: { text: string }) {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

  return <div className="space-y-1.5">
    {lines.map((line, index) => {
      const listItem = line.match(/^(?:[-*]|\d+[.)])\s+(.+)$/);
      return listItem
        ? <p key={index} className="flex gap-2"><span className="mt-0.5 text-primary" aria-hidden="true">{/^\d/.test(line) ? line.match(/^\d+/)?.[0] : "•"}</span><span>{formatMessageLine(listItem[1])}</span></p>
        : <p key={index}>{formatMessageLine(line)}</p>;
    })}
  </div>;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [isSending, setIsSending] = useState(false);

  const sendMessage = async (text: string) => {
    const message = text.trim();
    if (!message || isSending) return;

    const conversation = [...messages, { from: "visitor" as const, text: message }];
    setMessages(conversation);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });
      const data = await response.json() as { reply?: string; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error ?? "Unable to get a response.");
      setMessages((current) => [...current, { from: "bot", text: data.reply as string }]);
    } catch {
      setMessages((current) => [...current, { from: "bot", text: "I am sorry, I am unable to respond right now. Please contact our team and we will be happy to help." }]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section aria-label="Trofa Talent chat" className="mb-4 flex h-[min(34rem,calc(100dvh-8rem))] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-primary/40 bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_30px_rgba(214,40,40,0.16)]">
          <header className="flex items-center justify-between border-b border-white/10 bg-primary px-5 py-4 text-text-primary">
            <div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-lg border border-white/25 bg-white/10 font-heading text-xs font-extrabold tracking-wide" aria-hidden="true">TT</div><div><p className="font-heading text-base font-extrabold">Trofa Talent Assistant</p><p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/80"><span className="size-1.5 rounded-full bg-green-300" aria-hidden="true" />Available to help</p></div></div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="grid size-8 place-items-center rounded-full transition hover:bg-black/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><span aria-hidden="true" className="text-xl leading-none">&times;</span></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite" aria-busy={isSending}>
            {messages.map((message, index) => <div key={`${message.from}-${index}`} className={`w-fit max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-5 ${message.from === "bot" ? "bg-background text-text-primary" : "ml-auto bg-primary text-white"}`}><MessageContent text={message.text} /></div>)}
            {isSending && <div className="flex w-fit items-center gap-1 rounded-2xl bg-background px-3.5 py-3" role="status" aria-label="Assistant is typing"><span className="size-1.5 animate-bounce rounded-full bg-text-muted [animation-delay:-0.3s]" /><span className="size-1.5 animate-bounce rounded-full bg-text-muted [animation-delay:-0.15s]" /><span className="size-1.5 animate-bounce rounded-full bg-text-muted" /></div>}
          </div>
          <div className="border-t border-border p-3">
            <div className="mb-3 flex flex-wrap gap-2">{quickQuestions.map((question) => <button key={question} type="button" disabled={isSending} onClick={() => void sendMessage(question)} className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-text-primary transition hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{question}</button>)}</div>
            <form onSubmit={handleSubmit} className="flex gap-2"><label className="sr-only" htmlFor="chat-message">Your message</label><input id="chat-message" disabled={isSending} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type your message..." className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-primary disabled:opacity-50" /><button type="submit" disabled={isSending} className="rounded-lg bg-primary px-3.5 py-2 text-sm font-bold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Send</button></form>
            <p className="mt-2 text-center text-xs text-text-muted">Need tailored help? <Link href="/contact" className="text-primary hover:underline">Contact us</Link></p>
          </div>
        </section>
      )}
      <button type="button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-label={isOpen ? "Close chat" : "Open chat"} className="flex items-center gap-3 rounded-full border border-primary/60 bg-primary px-4 py-3 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(214,40,40,0.45)] transition hover:scale-105 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><span className="grid size-6 place-items-center rounded-full bg-white/15 font-heading text-[10px] font-extrabold" aria-hidden="true">TT</span><span>{isOpen ? "Close chat" : "Chat with us"}</span></button>
    </div>
  );
}