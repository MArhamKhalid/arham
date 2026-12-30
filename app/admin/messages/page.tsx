"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";
import DbNotice from "@/app/Components/utils/DbNotice";
import { readJson, isDbDown } from "@/app/Components/utils/adminFetch";

type Message = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function MessagesAdmin() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message | null>(null);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [dbDown, setDbDown] = useState(false);

  const fetchMessages = async () => {
    setLoading(true);
    // Data fetching par 5 seconds ka delay lagaya hai
    await new Promise((resolve) => setTimeout(resolve, 3000));
    try {
      const data = await readJson(await fetch("/api/messages"));
      setDbDown(false);
      setMessages(data);
    } catch (error) {
      if (isDbDown(error)) setDbDown(true);
      console.error("Failed to fetch messages", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    fetchMessages();
  }, []);
  

  // Message khol kar dekhna - read mark hoga automatically
  const handleOpen = async (id: number) => {
    const data = await fetch(`/api/messages/${id}`, { method: "PATCH" })
      .then(readJson)
      .catch((error) => {
        if (isDbDown(error)) setDbDown(true);
        else console.error("Failed to open message", error);
        return null;
      });
    if (!data) return;
    setSelected(data);

    // List mein bhi turant "read" dikhao (bina dubara fetch kiye)
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
    );
  };

  const handleDelete = async (id: number) => {
    setProcessingId(id);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const res = await fetch(`/api/messages/${id}`, { method: "DELETE" }).catch(() => null);
    if (res?.status === 503) setDbDown(true);

    if (selected?.id === id) setSelected(null);

    await fetchMessages();
    setProcessingId(null);
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      datePart: date.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }),
      timePart: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
    };
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <section className="w-full h-max lg:h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[75px] relative">
      <DotsBackground />

      <div className="w-full h-full bg-[var(--second-bg)] text-[var(--text-color)] px-4 md:px-10 py-10 rounded-lg relative z-10 flex flex-col">

        {/* Header */}
        <div className="shrink-0 mb-6 text-[var(--second-text-color)]">
            <Link href="/admin" className="text-sm text-gray-500 hover:underline mb-2 inline-block">
              <i className="fa-solid fa-arrow-left shrink-0"></i>  Back to Dashboard
            </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center gap-2">
            <span>Messages</span>
            {loading ? (
              <span className="w-12 h-5 bg-gray-500/20 rounded-full animate-pulse align-middle"></span>
            ) : (
              unreadCount > 0 && (
                <span className="text-sm bg-red-500 text-white px-2 py-0.5 rounded-full align-middle">
                  {unreadCount} new
                </span>
              )
            )}
          </h1>
          <p className="text-xs sm:text-sm mt-1">
            Messages submitted through your portfolio&apos;s contact form.
          </p>
          {dbDown && <DbNotice className="mt-2" />}
        </div>

        {loading ? (
          <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-0">
            {/* Skeleton for Left List */}
            <div className="w-full md:w-[380px] shrink-0 flex flex-col gap-2">
              {Array.from({ length: 1 }).map((_, i) => (
                <div key={i} className="bg-[var(--background)] rounded-xl p-4 flex flex-col gap-2 ">
                  <div className="flex justify-between items-center">
                    <div className="w-24 h-4 bg-gray-500/20 rounded"></div>
                    <div className="w-16 h-3 bg-gray-500/20 rounded"></div>
                  </div>
                  <div className="w-32 h-3 bg-gray-500/20 rounded"></div>
                  <div className="w-full h-3 bg-gray-500/20 rounded"></div>
                </div>
              ))}
            </div>

            {/* Skeleton for Right Detail Pane */}
            <div className="flex-1 bg-[var(--background)] rounded-xl p-5 md:p-6 hidden md:flex flex-col justify-center items-center ">
              <div className="w-48 h-4 bg-gray-500/20 rounded"></div>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex-1 flex justify-center items-center">
            <p className="text-sm">No messages yet.</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-0">

            {/* List - Left side */}
            <div
              data-lenis-prevent
              className={`w-full md:w-[380px] shrink-0 flex flex-col gap-2 overflow-y-auto overscroll-contain max-h-[50vh] md:max-h-full pr-1
                ${selected ? "hidden md:flex" : "flex"}`}
            >
              {messages.map((msg) => {
                const { datePart } = formatDateTime(msg.createdAt);
                const isSelected = selected?.id === msg.id;
                const isProcessing = processingId === msg.id;

                return (
                  <button
                    key={msg.id}
                    onClick={() => handleOpen(msg.id)}
                    disabled={isProcessing}
                    className={`text-left bg-[var(--background)] rounded-xl p-4 flex flex-col gap-1 duration-300 border cursor-pointer
                      ${isSelected ? "border-[var(--foreground)]" : "border-transparent hover:border-[var(--foreground)]/30"}
                      disabled:opacity-40`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {!msg.isRead && <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />}
                        <h3 className={`text-sm truncate ${!msg.isRead ? "font-bold" : "font-medium"}`}>
                          {msg.name}
                        </h3>
                      </div>
                      <span className="text-xs shrink-0">{datePart}</span>
                    </div>
                    <p className="text-xs truncate">{msg.subject}</p>
                    <p className="text-xs truncate">{msg.message}</p>
                  </button>
                );
              })}
            </div>

            {/* Detail - Right side */}
            <div className={`flex-1 bg-[var(--background)] rounded-xl p-5 md:p-6 overflow-y-auto ${selected ? "flex flex-col" : "hidden md:flex"} ${!selected && "justify-center items-center"}`}>
              {selected ? (
                <>
                  {/* Back button - mobile only */}
                  <button
                    onClick={() => setSelected(null)}
                    className="md:hidden text-sm mb-4 flex items-center gap-1 w-max"
                  >
                    <i className="fa-solid fa-arrow-left"></i> Back to inbox
                  </button>

                  <div className="flex justify-between items-start gap-3 mb-4 pb-4 border-b border-[var(--foreground)]/40">
                    <div>
                      <h2 className="text-lg font-bold">{selected.subject}</h2>
                      <p className="text-sm mt-1">
                        From <span className="font-medium">{selected.name}</span> ({selected.email})
                      </p>
                      <p className="text-xs mt-0.5">
                        {formatDateTime(selected.createdAt).datePart} at {formatDateTime(selected.createdAt).timePart}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <a
                        href={`mailto:${encodeURIComponent(selected.email)}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                        className="bg-[var(--foreground)] text-[var(--text-color)] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                      >
                        Reply
                      </a>
                      <button
                        onClick={() => handleDelete(selected.id)}
                        disabled={processingId === selected.id}
                        className="text-red-400 hover:text-red-600 disabled:opacity-40"
                      >
                        {processingId === selected.id ? (
                          <i className="fa-solid fa-spinner fa-spin"></i>
                        ) : (
                          <i className="fa-solid fa-trash"></i>
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </>
              ) : (
                <p className="text-sm ">Select a message to read it</p>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}