import { type Ref, memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUp, ArrowUpRight, BriefcaseBusiness, Check, CodeXml, Copy, FolderOpen,
  Mail, Maximize2, Minimize2, SquarePen, X,
} from "lucide-react";
import DOMPurify from "dompurify";

import { getRomFallbackReply } from "../../utils/romFallbackEngine";
import { parseMarkdownToHtml } from "../../utils/markdownParser";
import { detectDeviceInfo, getChatSessionId, getClientIpFallback } from "../../utils/deviceDetector";
import { logChatMessage } from "../../lib/supabase";
import { useAuth } from "../../contexts/AuthContext";
import "./ChatBot.css";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const STARTER_PROMPTS = [
  { icon: FolderOpen, topic: "Projects", text: "What projects has Ron built?" },
  { icon: CodeXml, topic: "Tech stack", text: "What’s in Ron’s tech stack?" },
  { icon: BriefcaseBusiness, topic: "Experience", text: "Where has Ron worked?" },
  { icon: Mail, topic: "Contact", text: "How can I contact Ron?" },
];

// Renders of artwork/RoM/RoM.glb keep the 3D model out of the initial page load.
const ROM_ART = {
  still: { poster: "still", animation: null },
  head: { poster: "head", animation: null },
  wave: { poster: "still", animation: "wave" },
  thinking: { poster: "thinking", animation: "look" },
};

function RoM({ pose, className }: { pose: keyof typeof ROM_ART; className: string }) {
  const { poster, animation } = ROM_ART[pose];

  return (
    <picture className={`block shrink-0 ${className}`}>
      {animation && <source media="(prefers-reduced-motion: no-preference)" srcSet={`/rom/${animation}.webp`} />}
      <img src={`/rom/${poster}.webp`} alt="" draggable={false} className="size-full object-contain" />
    </picture>
  );
}

function ChatLauncher({ ref, hasUnread, onOpen }: {
  ref: Ref<HTMLButtonElement>;
  hasUnread: boolean;
  onOpen: () => void;
}) {
  const [greeting, setGreeting] = useState(false);

  return (
    <motion.button
      ref={ref}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.85, opacity: 0 }}
      onHoverStart={() => setGreeting(true)}
      onHoverEnd={() => setGreeting(false)}
      onFocus={e => {
        if (e.currentTarget.matches(":focus-visible")) setGreeting(true);
      }}
      onBlur={() => setGreeting(false)}
      onKeyDown={e => {
        if (e.key === "Escape") setGreeting(false);
      }}
      onClick={onOpen}
      className="absolute bottom-0 right-0 rounded-2xl cursor-pointer focus-visible:outline-offset-0"
      aria-label={hasUnread ? "Open AI Assistant RoM, new reply" : "Open AI Assistant RoM"}
      aria-haspopup="dialog"
    >
      <RoM pose={greeting ? "wave" : "still"} className="size-20 md:size-[104px] drop-shadow-md" />
      <span className="rom-cloud" data-visible={greeting} aria-hidden="true">
        <svg className="absolute inset-0 size-full" viewBox="0 0 128 86" fill="white" stroke="#c5d8fa" strokeWidth="1.5">
          <path d="M25 57C12 59 3 51 3 40C3 31 9 24 18 23C20 12 32 7 43 11C51 0 73 -1 83 11C96 6 109 14 110 25C130 29 130 57 108 58C101 67 87 67 78 62C69 71 51 70 43 63C36 66 29 63 25 57Z" />
          <circle cx="49" cy="74" r="5" />
          <circle cx="60" cy="81" r="2.75" />
        </svg>
        <span className="relative font-semibold text-[15px] tracking-tight text-slate-900">Ask RoM</span>
      </span>
      {hasUnread && <span className="absolute top-0 right-0 size-5 bg-blue-600 text-white text-xs rounded-full grid place-items-center font-semibold">1</span>}
    </motion.button>
  );
}

function Welcome({ onSelect }: { onSelect: (question: string) => void }) {
  return (
    <div className="rom-welcome flex-1 min-h-0 overflow-y-auto overscroll-contain">
      <div className="mx-auto flex min-h-full w-full max-w-[448px] flex-col justify-evenly gap-4 px-4 py-3">
        <div className="rom-greeting text-center">
          <div className="rom-portrait">
            <svg viewBox="0 0 240 152" aria-hidden="true" className="absolute inset-0 size-full">
              <path fill="#ffb429" d="M42 19q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11M201 100q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7"/>
              <path fill="#6792fc" d="M198 31q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M34 88q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7"/>
            </svg>
            <RoM pose="wave" className="relative h-full" />
          </div>
          <div>
            <h3 className="text-[26px] tracking-[-0.045em] leading-tight font-semibold">Hi, I’m RoM!</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">What would you like to know about Ron?</p>
          </div>
        </div>
        <div className="rom-prompts grid gap-2">
          {STARTER_PROMPTS.map(({ icon: Icon, topic, text }) => (
            <button
              key={text}
              onClick={() => onSelect(text)}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-800/65 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/30 min-h-11 py-2 px-3.5 text-left text-sm font-medium tracking-[-.012em] cursor-pointer"
            >
              <Icon size={18} className="shrink-0 text-blue-600 dark:text-blue-400" />
              <span>{text}</span>
              <span className="rom-topic hidden">{topic}</span>
              <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-400 group-hover:text-blue-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CopyReply({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timeout = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button onClick={copy} className="inline-flex items-center gap-1.5 py-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-300" aria-live="polite">
      {state === "copied" ? <Check size={13} /> : <Copy size={13} />}
      {state === "copied" ? "Copied" : state === "failed" ? "Couldn’t copy" : "Copy"}
    </button>
  );
}

const MessageBubble = memo(function MessageBubble({ message }: { message: Message }) {
  const { timestamp, content, role } = message;
  const time = (
    <time dateTime={timestamp.toISOString()} className="text-[11px] text-slate-500 dark:text-slate-400">
      {timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
    </time>
  );

  if (role === "user") {
    return (
      <div className="ml-auto flex max-w-[85%] flex-col items-end gap-1">
        <span className="sr-only">You</span>
        <p className="max-w-full whitespace-pre-wrap [overflow-wrap:anywhere] rounded-[20px] rounded-br-md bg-blue-600 px-4 py-3 text-white">
          {content}
        </p>
        {time}
      </div>
    );
  }

  const html = DOMPurify.sanitize(parseMarkdownToHtml(content), {
    ADD_ATTR: ["target"],
    FORBID_TAGS: ["style", "form", "input", "button", "img", "audio", "video"],
  });

  return (
    <div className="flex items-start gap-2.5">
      <RoM pose="head" className="size-9 mt-0.5" />
      <div className="min-w-0">
        <div className="mb-1.5 flex items-baseline gap-2">
          <strong className="text-[13px] font-semibold">RoM</strong>
          {time}
        </div>
        <div
          className="rom-reply rounded-[20px] rounded-tl-md bg-slate-100/90 dark:bg-slate-800 px-4 py-3"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <div className="ml-1 mt-1 text-xs text-slate-500 dark:text-slate-400">
          <CopyReply text={content} />
        </div>
      </div>
    </div>
  );
});

export function ChatBot() {
  const { user, profile } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastRead, setLastRead] = useState<string>();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const latest = messages.at(-1);
  const hasUnread = latest?.role === "assistant" && latest.id !== lastRead;

  useLayoutEffect(() => {
    if (!isOpen || !latest) return;
    setLastRead(latest.id);
    const feed = feedRef.current;
    const last = feed?.lastElementChild;
    if (feed && last instanceof HTMLElement) {
      // Start long replies at their first line. Short exchanges stay at the bottom.
      feed.scrollTop = last.offsetTop - 16;
    }
  }, [latest, isOpen]);

  useEffect(() => {
    if (isOpen && window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => () => request.current?.abort(), []);

  function clearChat() {
    request.current?.abort();
    setMessages([]);
    setIsLoading(false);
    setInput("");
    inputRef.current?.focus({ preventScroll: true });
  }

  function closeChat() {
    setIsOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  const handleSendMessage = async (textToSend: string) => {
    const query = textToSend.trim();
    if (!query || isLoading) return;

    const controller = new AbortController();
    request.current = controller;
    const deviceInfo = detectDeviceInfo();
    const sessionId = getChatSessionId();

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: new Date()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    let replyContent = "";
    let providerName = "fallback";
    let detectedIp = "";

    // 1. Try serverless backend endpoint (/api/chat)
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(m => ({
            role: m.role,
            content: m.content
          })),
          sessionId,
          deviceInfo,
          userInfo: user ? {
            id: user.id,
            email: user.email,
            name: profile?.full_name || user.email?.split("@")[0]
          } : null
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          replyContent = data.reply;
          providerName = data.provider || "ai";
        }
        if (data.clientIp) {
          detectedIp = data.clientIp;
        }
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      console.warn("Serverless API note:", err);
    }

    // 2. Fallback to smart knowledge engine
    if (!replyContent) {
      replyContent = getRomFallbackReply(query);
      providerName = "knowledge-engine";
    }

    // Resolve IP address fallback if not returned by server
    if (!detectedIp) {
      detectedIp = await getClientIpFallback();
    }

    if (controller.signal.aborted) return;
    // 3. Save audit log to Supabase & Local Cache
    logChatMessage({
      session_id: sessionId,
      user_id: user?.id || null,
      user_email: user?.email || null,
      user_name: profile?.full_name || (user ? user.email?.split("@")[0] : "Anonymous Visitor"),
      user_message: query,
      bot_response: replyContent,
      device: deviceInfo.summary,
      user_agent: navigator.userAgent || "Browser",
      ip_address: detectedIp || "127.0.0.1",
      provider: providerName
    }).catch(logErr => console.warn("Audit log save warning:", logErr));

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: replyContent,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="rom-widget fixed bottom-20 right-3 md:bottom-6 md:right-6 z-50 font-sans">
      <AnimatePresence>
        {!isOpen && (
          <ChatLauncher ref={triggerRef} hasUnread={hasUnread} onOpen={() => setIsOpen(true)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Chat with RoM"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            onKeyDown={e => {
              if (e.key === "Escape" && !e.nativeEvent.isComposing) closeChat();
            }}
            data-expanded={expanded}
            className="rom-chat flex flex-col overflow-hidden rounded-[26px] bg-white dark:bg-[#101724] text-slate-950 dark:text-slate-50 border border-slate-200 dark:border-slate-700"
          >
            <header className="flex shrink-0 items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
              <div className="relative">
                <RoM pose="head" className="size-11" />
                <span className="absolute bottom-0.5 right-0 size-3 rounded-full bg-emerald-500 border-2 border-white dark:border-[#101724]" />
              </div>
              <div className="mr-auto">
                <h2 className="font-semibold text-base leading-tight tracking-tight">RoM</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Ron’s AI assistant</p>
              </div>
              <div className="flex items-center">
                <button
                  onClick={clearChat}
                  disabled={!messages.length && !input}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="rom-tool"
                >
                  <SquarePen size={17} />
                </button>
                <button
                  onClick={() => setExpanded(!expanded)}
                  aria-label={expanded ? "Restore chat" : "Expand chat"}
                  title={expanded ? "Restore chat" : "Expand chat"}
                  className="rom-tool rom-expand"
                >
                  {expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
                </button>
                <button onClick={closeChat} aria-label="Close chat" title="Close chat" className="rom-tool">
                  <X size={20} />
                </button>
              </div>
            </header>

            {messages.length === 0 ? (
              <Welcome onSelect={handleSendMessage} />
            ) : (
              <div
                ref={feedRef}
                role="log"
                aria-label="Conversation"
                className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain space-y-5 px-4 py-5 text-sm leading-relaxed"
              >
                {messages.map(message => <MessageBubble key={message.id} message={message} />)}
                {isLoading && (
                  <div className="flex gap-2.5 items-center" role="status">
                    <RoM pose="thinking" className="size-14" />
                    <div className="flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300">
                      <span className="mr-1"><span className="sr-only">RoM is </span>Thinking</span>
                      {[0, 1, 2].map(i => (
                        <span key={i} className="size-1 bg-blue-500 rounded-full motion-safe:animate-bounce" style={{ animationDelay: i * 130 + "ms" }} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <form
              className="shrink-0 px-4 pb-4 pt-2"
              onSubmit={e => {
                e.preventDefault();
                handleSendMessage(input);
                inputRef.current?.focus({ preventScroll: true });
              }}
            >
              <div className="rom-composer flex items-end gap-2 p-2 pl-4 rounded-[26px] border bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 focus-within:border-blue-400 dark:focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-500/10">
                <textarea
                  ref={inputRef}
                  aria-label="Message RoM"
                  placeholder="Message RoM…"
                  rows={1}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      e.currentTarget.form?.requestSubmit();
                    }
                  }}
                  className="flex-1 min-w-0 max-h-28 resize-none bg-transparent py-2 text-base md:text-sm leading-5 outline-none placeholder:text-slate-500 dark:placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send Message"
                  className="size-9 shrink-0 grid place-items-center cursor-pointer rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/45 disabled:cursor-default text-white"
                >
                  <ArrowUp size={20} strokeWidth={2.25} />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
