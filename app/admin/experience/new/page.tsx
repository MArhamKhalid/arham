"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";
import DbNotice from "@/app/Components/utils/DbNotice";
import { readJson, isDbDown } from "@/app/Components/utils/adminFetch";

function AddEditExperienceForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const [cardIcon, setCardIcon] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardInfo, setCardInfo] = useState("");
  const [cardDate, setCardDate] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [order, setOrder] = useState("0");
  const [status, setStatus] = useState("Published");
  const [loading, setLoading] = useState(true); // Overall loading state
  const [submitting, setSubmitting] = useState(false);
  const [dbDown, setDbDown] = useState(false);

  useEffect(() => {
    const loadForm = async () => {
      // 3 seconds ka delay overall (Add aur Edit dono ke liye)
      await new Promise((resolve) => setTimeout(resolve, 3000));

      if (editId) {
        const data = await fetch(`/api/experience/${editId}`)
          .then(readJson)
          .catch((error) => {
            if (isDbDown(error)) setDbDown(true);
            else console.error("Failed to load experience", error);
            return null;
          });
        if (!data) {
          setLoading(false);
          return;
        }
        setCardIcon(data.cardIcon);
        setCardName(data.cardName);
        setCardInfo(data.cardInfo);
        setCardDate(data.cardDate);
        setCardDescription(data.cardDescription);
        setOrder(String(data.order));
        setStatus(data.status);
      }

      setLoading(false);
    };

    loadForm();
  }, [editId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = { cardIcon, cardName, cardInfo, cardDate, cardDescription, order, status };

    let res: Response;
    if (editId) {
      res = await fetch(`/api/experience/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch("/api/experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setSubmitting(false);
    if (!res.ok) {
      if (res.status === 503) setDbDown(true);
      else console.error("Save failed", res.status);
      return;
    }
    router.push("/admin/experience");
  };

  return (
    <section className="w-full h-max lg:h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[90px] flex justify-center items-start relative">
      <DotsBackground />
      <div className="w-full h-full z-10">
        <div className="w-full h-max flex flex-col bg-transparent md:bg-[var(--second-bg)] lg:px-10 py-6 lg:py-10 rounded-2xl">

          <Link href="/admin/experience" className="text-sm text-gray-500 hover:underline mb-4 inline-block w-max">
            ← Back to Experience
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-[var(--text-color)] md:text-[var(--second-text-color)]">
            {editId ? "Edit Experience" : "Add New Experience"}
          </h1>

          {dbDown && <DbNotice className="mb-4" />}

          {loading ? (
            /* Inputs aur fields ke liye Skeleton / Pulse Animation (Overall) */
            <div className="grid md:grid-cols-2 gap-3 bg-[var(--second-bg)] md:bg-transparent px-4 py-4 md:py-6 rounded-xl animate-pulse">
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-20 bg-gray-500/20 rounded w-full md:col-span-2"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-3 bg-[var(--second-bg)] md:bg-transparent px-4 py-4 md:px-0 rounded-xl">
              <input
                type="text"
                placeholder="Font Awesome Icon Class (e.g. fa-solid fa-code)"
                value={cardIcon}
                onChange={(e) => setCardIcon(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
                required
              />

              <input
                type="text"
                placeholder="Company/Project Name"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
                required
              />

              <input
                type="text"
                placeholder="Type (e.g. Internship, Personal)"
                value={cardInfo}
                onChange={(e) => setCardInfo(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
                required
              />

              <input
                type="text"
                placeholder="Date Range (e.g. Aug 2026 – Sep 2026)"
                value={cardDate}
                onChange={(e) => setCardDate(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
                required
              />

              <textarea
                placeholder="Description"
                value={cardDescription}
                onChange={(e) => setCardDescription(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full md:col-span-2"
                rows={3}
                required
              />

              <input
                type="number"
                placeholder="Order (0, 1, 2...)"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
              />

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>

              <button type="submit" disabled={submitting} className="bg-black text-white py-2 rounded w-full md:w-auto md:px-8 disabled:opacity-50">
                {submitting ? "Saving..." : editId ? "Update Experience" : "Save Experience"}
              </button>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}

export default function AddExperience() {
  return (
    <Suspense fallback={<div className="w-full h-dvh flex justify-center items-center">Loading...</div>}>
      <AddEditExperienceForm />
    </Suspense>
  );
}