"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DotsBackground from "@/app/Components/background animations/Background";
import DbNotice from "@/app/Components/utils/DbNotice";
import { readJson, fromSnapshot, isDbDown } from "@/app/Components/utils/adminFetch";

type Project = {
  id: number;
  projectName: string;
  projectLink: string | null;
  imagePath: string;
  basename: string;
  category: string;
  status: string;
  createdAt: string;
};

export default function ShowcaseAdmin() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [dbDown, setDbDown] = useState(false);
  const isPageActive = useRef(null);

  const fetchProjects = async () => {
    setLoading(true);
    setImagesLoaded(false);
    try {
      const res = await fetch("/api/projects");
      const data = await readJson(res);
      setDbDown(fromSnapshot(res));
      setProjects(data);
      
      // Agar projects empty hain toh loading turant khatam kar do
      if (data.length === 0) {
        setLoading(false);
        setImagesLoaded(true);
      }
    } catch (error) {
      if (isDbDown(error)) setDbDown(true);
      console.error("Failed to fetch projects", error);
      setLoading(false);
      setImagesLoaded(true);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    fetchProjects();
  }, []);

  // Jab projects state update ho jaye toh images ke load hone ka track rakhein
  useEffect(() => {
    if (projects.length === 0) return;

    let loadedCount = 0;
    const totalImages = projects.length;

    projects.forEach((project) => {
      if (!project.imagePath) {
        loadedCount++;
        if (loadedCount === totalImages) setImagesLoaded(true);
        return;
      }

      const img = new Image();
      img.src = project.imagePath;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
          setLoading(false);
        }
      };
      img.onerror = () => {
        loadedCount++; // Error hone par bhi count aage barhayein taaki stuck na ho
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
          setLoading(false);
        }
      };
    });
  }, [projects]);

  const handleDelete = async (id: number) => {
    setProcessingId(id);
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" }).catch(() => null);
    if (res?.status === 503) setDbDown(true);
    await fetchProjects();
    setProcessingId(null);
  };

  const handleEdit = async (id: number) => {
    setProcessingId(id);
    router.push(`/admin/showcase/new?edit=${id}`);
  };

  const filteredProjects = projects.filter((p) =>
    p.projectName.toLowerCase().includes(search.toLowerCase())
  );

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const datePart = date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timePart = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return { datePart, timePart };
  };

  useEffect(() => {
    if (isPageActive.current) {
        document.body.style.overflow = "hidden";
    } 
    else {
        document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isPageActive]);

  const isShowSkeleton = loading || !imagesLoaded;

  return (
    <section ref={isPageActive} className="w-full h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[75px] relative">
      <DotsBackground />

      <div className="w-full h-full bg-[var(--second-bg)] text-[var(--second-text-color)] px-4 md:px-10 py-4 lg:py-10 rounded-lg relative z-10 flex flex-col">

        {/* Header row */}
        <div className="flex flex-col gap-4 mb-0 sm:mb-8 pb-6 lg:flex-row lg:justify-between lg:items-center shrink-0">
          <div>
            <Link href="/admin" className="text-sm text-gray-500 hover:underline mb-2 inline-block">
              <i className="fa-solid fa-arrow-left shrink-0"></i>  Back to Dashboard
            </Link>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Project Showcase</h1>
            <p className="text-xs sm:text-sm mt-1">
              Manage your portfolio projects. Add, edit or remove projects from showcase.
            </p>
            {dbDown && <DbNotice className="mt-2" />}
          </div>

          <div className="flex flex-row sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 border border-[var(--foreground)] rounded-lg px-3 py-2 w-full sm:w-auto">
              <i className="fa-solid fa-magnifying-glass text-sm shrink-0"></i>
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="outline-none bg-transparent text-sm w-full sm:w-48"
              />
            </div>

            <Link
              href="/admin/showcase/new"
              className="bg-[var(--foreground)] text-[var(--text-color)] px-4 py-2.5 sm:py-2 rounded-lg text-sm font-medium text-center whitespace-nowrap"
            >
              <i className="fa-solid fa-plus shrink-0"></i> Add New Project
            </Link>
          </div>
        </div>

        {/* Desktop/Tablet Table */}
        <div
          data-lenis-prevent
          className="hidden md:block w-full max-h-[60vh] lg:max-h-[55vh] overflow-y-auto overflow-x-auto overscroll-contain rounded-lg border border-[var(--foreground)]/30"
        >
          <table className="w-full min-w-[750px] border-collapse">
            <thead className="sticky top-0 bg-[var(--second-bg)] z-10">
              <tr className="text-center text-sm lg:text-base font-BebasNeue tracking-wider lg:tracking-widest font-medium border-b border-[var(--foreground)]">
                <th className="py-3 px-4 font-medium border-[var(--foreground)] border-r">Image</th>
                <th className="py-3 px-4 font-medium border-[var(--foreground)] border-r">Project Title</th>
                <th className="py-3 px-4 font-medium border-[var(--foreground)] border-r">Category</th>
                <th className="py-3 px-4 font-medium border-[var(--foreground)] border-r">Status</th>
                <th className="py-3 px-4 font-medium border-[var(--foreground)] border-r">Date Added</th>
                <th className="py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {isShowSkeleton ? (
                [1].map((item) => (
                  <tr key={item} className="border-b border-[var(--foreground)]/30 text-sm text-center animate-pulse">
                    <td className="py-4 px-4">
                      <div className="flex justify-center">
                        <div className="w-24 h-11 lg:w-19 lg:h-14 bg-gray-500/20 rounded-lg"></div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="h-5 bg-gray-500/20 rounded w-2/5 mx-auto"></div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="h-5 w-36 bg-gray-500/20 rounded-full mx-auto"></div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="h-5 w-24 bg-gray-500/20 rounded-full mx-auto"></div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="h-9 w-24 bg-gray-500/20 rounded-xl mx-auto"></div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="h-5 w-24 bg-gray-500/20 rounded-full mx-auto"></div>
                    </td>
                  </tr>
                ))
              ) : (
                filteredProjects.map((project) => {
                  const isProcessing = processingId === project.id;
                  const { datePart, timePart } = formatDateTime(project.createdAt);

                  return (
                    <tr key={project.id} className="border-b border-[var(--foreground)]/30 text-sm text-center">
                      <td className="py-4 px-4">
                        <div className="flex justify-center">
                          <img
                            src={project.imagePath}
                            alt={project.projectName}
                            className="w-16 h-11 lg:w-20 lg:h-14 object-cover rounded-lg"
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium">{project.projectName}</td>
                      <td className="py-3 px-4">
                        <span className="bg-[var(--background)] px-3 py-1 rounded-full text-xs font-medium text-[var(--text-color)]">
                          {project.basename}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium
                            ${project.status === "Published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"}`}
                        >
                          {project.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-500 whitespace-nowrap">
                        <div className="flex flex-col leading-tight">
                          <span>{datePart}</span>
                          <span className="text-xs opacity-70">{timePart}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-4">
                          {project.projectLink && (
                            <a
                              href={project.projectLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[var(--foreground)]"
                            >
                              <i className="fa-solid fa-arrow-up-right-from-square"></i>
                            </a>
                          )}

                          <button
                            onClick={() => handleEdit(project.id)}
                            disabled={isProcessing}
                            className="text-blue-400 hover:text-blue-600 disabled:opacity-40"
                          >
                            {isProcessing ? (
                              <i className="fa-solid fa-spinner fa-spin"></i>
                            ) : (
                              <i className="fa-solid fa-pen"></i>
                            )}
                          </button>

                          <button
                            onClick={() => handleDelete(project.id)}
                            disabled={isProcessing}
                            className="text-red-400 hover:text-red-600 disabled:opacity-40"
                          >
                            {isProcessing ? (
                              <i className="fa-solid fa-spinner fa-spin"></i>
                            ) : (
                              <i className="fa-solid fa-trash"></i>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          {!isShowSkeleton && filteredProjects.length === 0 && (
            <p className="text-center text-gray-400 py-10">No projects found.</p>
          )}
        </div>

        {/* Mobile Card View */}
        <div
          data-lenis-prevent
          className="flex flex-col gap-3 md:hidden overflow-y-auto overscroll-contain max-h-[70vh] pr-1"
        >
          {isShowSkeleton ? (
            [1].map((item) => (
              <div key={item} className="bg-[var(--background)] rounded-2xl p-3 flex gap-3 border border-[var(--foreground)]/10 animate-pulse">
                <div className="w-24 h-24 bg-gray-500/20 rounded-xl shrink-0"></div>
                <div className="flex-1 flex flex-col justify-between gap-2">
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-500/20 rounded w-1/2"></div>
                    <div className="h-4 w-12 bg-gray-500/20 rounded-full"></div>
                  </div>
                  <div className="h-4 w-16 bg-gray-500/20 rounded-full"></div>
                  <div className="flex justify-between items-end">
                    <div className="h-3 w-20 bg-gray-500/20 rounded"></div>
                    <div className="h-5 w-16 bg-gray-500/20 rounded"></div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            filteredProjects.map((project) => {
              const isProcessing = processingId === project.id;
              const { datePart, timePart } = formatDateTime(project.createdAt);

              return (
                <div
                  key={project.id}
                  className="bg-[var(--background)] rounded-2xl p-3 flex gap-3 shadow-sm border border-[var(--foreground)]/10"
                >
                  <img
                    src={project.imagePath}
                    alt={project.projectName}
                    className="w-24 h-24 object-cover rounded-xl shrink-0"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-semibold text-base truncate text-[var(--text-color)]">{project.projectName}</h3>
                        <span
                          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-medium
                            ${project.status === "Published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <span className="inline-block mt-1 bg-[var(--second-bg)] px-2.5 py-0.5 rounded-full text-xs font-medium">
                        {project.basename}
                      </span>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex flex-col leading-tight text-[var(--text-color)]">
                        <span className="text-xs">{datePart}</span>
                        <span className="text-[11px]">{timePart}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        {project.projectLink && (
                          <a href={project.projectLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[var(--foreground)]">
                            <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
                          </a>
                        )}

                        <button
                          onClick={() => handleEdit(project.id)}
                          disabled={isProcessing}
                          className="text-blue-400 hover:text-blue-600 disabled:opacity-40"
                        >
                          {isProcessing ? (
                            <i className="fa-solid fa-spinner fa-spin text-sm"></i>
                          ) : (
                            <i className="fa-solid fa-pen text-sm"></i>
                          )}
                        </button>

                        <button
                          onClick={() => handleDelete(project.id)}
                          disabled={isProcessing}
                          className="text-red-400 hover:text-red-600 disabled:opacity-40"
                        >
                          {isProcessing ? (
                            <i className="fa-solid fa-spinner fa-spin text-sm"></i>
                          ) : (
                            <i className="fa-solid fa-trash text-sm"></i>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {!isShowSkeleton && filteredProjects.length === 0 && (
            <p className="text-center text-gray-400 py-10">No projects found.</p>
          )}
        </div>

      </div>
    </section>
  );
}