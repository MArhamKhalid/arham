"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DotsBackground from "@/app/Components/background animations/Background";
import DbNotice from "@/app/Components/utils/DbNotice";
import { readJson, fromSnapshot, isDbDown } from "@/app/Components/utils/adminFetch";

type Experience = {
  id: number;
  cardIcon: string;
  cardName: string;
  cardInfo: string;
  cardDate: string;
  cardDescription: string;
  order: number;
  status: string;
};

export default function ExperienceAdmin() {
  const router = useRouter();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [dbDown, setDbDown] = useState(false);

  const fetchExperience = async () => {
    setLoading(true);
    // 3 seconds ka delay data fetch hone par
    await new Promise((resolve) => setTimeout(resolve, 3000));
    try {
      const res = await fetch("/api/experience");
      const data = await readJson(res);
      setDbDown(fromSnapshot(res));
      setExperiences(data);
    } catch (error) {
      if (isDbDown(error)) setDbDown(true);
      console.error("Failed to fetch experience", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    fetchExperience();
  }, []);

  const handleDelete = async (id: number) => {
    setProcessingId(id);
    await new Promise((resolve) => setTimeout(resolve, 600));
    const res = await fetch(`/api/experience/${id}`, { method: "DELETE" }).catch(() => null);
    if (res?.status === 503) setDbDown(true);
    await fetchExperience();
    setProcessingId(null);
  };

  const handleEdit = async (id: number) => {
    setProcessingId(id);
    await new Promise((resolve) => setTimeout(resolve, 400));
    router.push(`/admin/experience/new?edit=${id}`);
  };

  const filtered = experiences.filter((e) =>
    e.cardName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="w-full h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[75px] relative">
      <DotsBackground />

      <div className="w-full h-full bg-[var(--second-bg)] text-[var(--second-text-color)] px-4 md:px-10 py-10 rounded-lg relative z-10 flex flex-col">

        <div className="flex flex-col gap-4 md:mb-6 sm:mb-8 pb-6 lg:flex-row lg:justify-between lg:items-center shrink-0">
          <div>
            <Link href="/admin" className="text-sm text-gray-500 hover:underline mb-2 inline-block">
              <i className="fa-solid fa-arrow-left shrink-0"></i>  Back to Dashboard
            </Link>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Manage Experience</h1>
            <p className="text-xs sm:text-sm mt-1">
              Add, edit or remove work/project experience entries.
            </p>
            {dbDown && <DbNotice className="mt-2" />}
          </div>

          <div className="flex flex-row sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 border border-[var(--foreground)] rounded-lg px-3 py-2 w-full sm:w-auto">
              <i className="fa-solid fa-magnifying-glass text-sm shrink-0"></i>
              <input
                type="text"
                placeholder="Search experience..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="outline-none bg-transparent text-sm w-full sm:w-48"
              />
            </div>

            <Link
              href="/admin/experience/new"
              className="bg-[var(--foreground)] text-[var(--text-color)] px-4 py-2.5 sm:py-2 rounded-lg text-sm font-medium text-center whitespace-nowrap"
            >
              <i className="fa-solid fa-plus shrink-0"></i> Add New Experience
            </Link>
          </div>
        </div>

        {loading ? (
          /* Experience cards list ke liye Skeleton / Pulse Animation */
          <div className="flex flex-col gap-3">
            {[1].map((item) => (
              <div key={item} className="bg-[var(--background)] rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-500/20 shrink-0"></div>
                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div className="h-4 bg-gray-500/20 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-500/20 rounded-full w-16"></div>
                  </div>
                  <div className="h-3 bg-gray-500/20 rounded w-1/4"></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-6 w-16 bg-gray-500/20 rounded-full"></div>
                  <div className="h-5 w-10 bg-gray-500/20 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div data-lenis-prevent className="flex flex-col gap-3 overflow-y-auto overscroll-contain max-h-[65vh] pr-1">
            {filtered.map((exp) => {
              const isProcessing = processingId === exp.id;
              return (
                <div key={exp.id} className="bg-[var(--background)] rounded-xl p-4 flex items-center gap-4 text-[var(--second-bg)]">
                  <div className="w-12 h-12 rounded-full bg-[var(--foreground)] flex justify-center items-center shrink-0">
                    <i className={`${exp.cardIcon}`}></i>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-y-1 md:gap-y-0">
                    <div className="flex items-center gap-0.5 md:gap-2 flex-wrap">
                      <h3 className="md:font-bold text-sm md:text-base lg:text-lg text-[var(--text-color)]">{exp.cardName}</h3>
                      <span className="text-xs tracking-wider bg-[var(--foreground)] px-2 py-0.5 rounded-full">{exp.cardInfo}</span>
                    </div>
                    <p className="text-xs text-[var(--text-color)]">{exp.cardDate}</p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 items-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium shrink-0
                      ${exp.status === "Published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {exp.status}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    <button onClick={() => handleEdit(exp.id)} disabled={isProcessing} className="text-blue-400 hover:text-blue-600 disabled:opacity-40">
                      {isProcessing ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-pen"></i>}
                    </button>
                    <button onClick={() => handleDelete(exp.id)} disabled={isProcessing} className="text-red-400 hover:text-red-600 disabled:opacity-40">
                      {isProcessing ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-trash"></i>}
                    </button>
                  </div>

                  </div>
                </div>
              );
            })}

            {filtered.length === 0 && (
              <p className="text-center text-gray-400 py-10">No experience entries found.</p>
            )}
          </div>
        )}

      </div>
    </section>
  );
}