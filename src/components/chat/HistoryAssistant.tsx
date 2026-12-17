"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Bot, Loader2, MessageSquare, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "Orhun Yazıtları'nın önemi nedir?",
  "Mete Han'ın onlu ordu sistemi nedir?",
  "Miryokefalon Zaferi neden önemlidir?",
];

export function HistoryAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(1);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    setErrorMsg(null);
    const userMsgId = `u-${msgCounterRef.current++}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.slice(-12).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setErrorMsg(data.error ?? "Asistandan yanıt alınamadı.");
        return;
      }

      const assistantMsgId = `a-${msgCounterRef.current++}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          role: "assistant",
          content: data.reply!,
        },
      ]);
    } catch {
      setErrorMsg("Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edin.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open ? (
        <section
          aria-label="Türk Tarihi Yapay Zekâ Asistanı"
          className="mb-3 flex max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#6E5343]/50 bg-[#F7F3EB] shadow-2xl sm:w-96"
        >
          {/* Başlık */}
          <div className="flex items-center justify-between gap-2 bg-[#2C221E] px-4 py-3 text-[#F7F3EB]">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1B8A99] text-[#F7F3EB]">
                <Bot className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-serif text-sm font-bold">
                  Tarih Asistanı
                </h2>
                <p className="truncate text-[11px] text-[#EAE0D0]/75">
                  Türk &amp; Genel Tarih Rehberi
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Asistan penceresini kapat"
              className="rounded-lg p-1 text-[#EAE0D0] transition hover:bg-[#115863] hover:text-[#F7F3EB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mesaj Alanı */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-[#F7F3EB] p-4 text-sm"
          >
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-[#6E5343]/30 bg-[#EAE0D0] p-3.5 text-xs leading-relaxed text-[#2C221E]">
                  <div className="flex items-center gap-1.5 font-semibold text-[#115863]">
                    <Sparkles className="h-3.5 w-3.5 text-[#1B8A99]" />
                    <span>Merhaba!</span>
                  </div>
                  <p className="mt-1">
                    Ön Türklerden Çağdaş Türk Dünyasına kadar tarihle ilgili her soruyu
                    sorabilirsiniz.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold tracking-wide text-[#6E5343] uppercase">
                    Örnek Sorular
                  </p>
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="block w-full rounded-lg border border-[#1B8A99]/35 bg-white px-3 py-2 text-left text-xs font-medium text-[#115863] transition hover:border-[#1B8A99] hover:bg-[#1B8A99] hover:text-[#F7F3EB]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line sm:text-sm ${
                      msg.role === "user"
                        ? "rounded-br-xs bg-[#1B8A99] text-[#F7F3EB]"
                        : "rounded-bl-xs border border-[#6E5343]/30 bg-[#EAE0D0] text-[#2C221E]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))
            )}

            {loading ? (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-xs border border-[#6E5343]/30 bg-[#EAE0D0] px-3.5 py-2 text-xs text-[#6E5343]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1B8A99]" />
                  <span>Tarihsel kaynaklar taranıyor...</span>
                </div>
              </div>
            ) : null}

            {errorMsg ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-800/35 bg-red-50 px-3 py-2.5 text-xs text-red-900"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700" />
                <span>{errorMsg}</span>
              </div>
            ) : null}
          </div>

          {/* Mesaj Giriş Formu */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#6E5343]/30 bg-[#EAE0D0]/70 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Türk tarihi hakkında bir soru sorun..."
              aria-label="Tarih asistanına soru sor"
              maxLength={1500}
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-[#6E5343]/40 bg-white px-3 py-2 text-xs text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gönder"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B8A99] text-[#F7F3EB] transition hover:bg-[#115863] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      ) : null}

      {/* Sağ Alt Yüzen Turkuaz Buton */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Tarih asistanını kapat" : "Tarih asistanını aç"}
          aria-expanded={open}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F7F3EB]/80 bg-[#1B8A99] text-[#F7F3EB] shadow-lg transition hover:scale-105 hover:bg-[#115863] focus:ring-2 focus:ring-[#1B8A99] focus:ring-offset-2 focus:outline-none"
        >
          {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        </button>
      </div>
    </div>
  );
}
