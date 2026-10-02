"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";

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
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(data);
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    fetchProjects();
  };

  const filteredProjects = projects.filter((p) =>
    p.projectName.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
    <section className="w-full h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20  2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[90px] relative">
      <DotsBackground />
      <div className="w-full h-full bg-[var(--second-bg)] text-[var(--second-text-color)] px-4 md:px-10 py-10 rounded-lg relative z-10">

        {/* Header row */}
        <div className="flex flex-col gap-4 mb-6 sm:mb-8 lg:flex-row lg:justify-between lg:items-center bg-[var(--second-bg)] border-[var(--foreground)]">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Project Showcase</h1>
            <p className="text-xs sm:text-sm  mt-1">
              Manage your portfolio projects. Add, edit or remove projects from showcase.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 border  border-[var(--foreground)] rounded-lg px-3 py-2 w-full sm:w-auto">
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
              className="bg-[var(--foreground)] text-[var(--background)] px-4 py-2.5 sm:py-2 rounded-lg text-sm font-medium text-center whitespace-nowrap"
            >
              + Add New Project
            </Link>
          </div>
        </div>

        {/* Desktop/Tablet Table - hidden on mobile */}
        <div className="block w-full overflow-auto ">
          <table className="w-max md:w-full md:min-w-[700px] border-collapse ">
            <thead>
              <tr className="text-center text-sm lg:text-base font-BebasNeue tracking-wider lg:tracking-widest font-medium border-b border-[var(--foreground)]">
                <th className="py-3 pl-4 md:pl-0 pr-4 font-medium border-[var(--foreground)] border-r border-l">Image</th>
                <th className="py-3 pl-4 md:pl-0 pr-4 font-medium border-[var(--foreground)] border-r">Project Title</th>
                <th className="py-3 pl-4 md:pl-0 pr-4 font-medium border-[var(--foreground)] border-r">Category</th>
                <th className="py-3 pl-4 md:pl-0 pr-4 font-medium border-[var(--foreground)] border-r">Status</th>
                <th className="py-3 pl-4 md:pl-0 pr-4 font-medium border-[var(--foreground)] border-r">Date Added</th>
                <th className="py-3 pl-4 md:pl-0 pr-4 font-medium border-[var(--foreground)] border-r">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id} className="border-b border-[var(--foreground)] text-sm">
                  <td className="py-3 pr-4">
                    <img
                      src={project.imagePath}
                      alt={project.projectName}
                      className="w-16 h-11 lg:w-20 lg:h-14 object-cover rounded-lg"
                    />
                  </td>
                  <td className="py-3 pr-4 font-medium">{project.projectName}</td>
                  <td className="py-3 pr-4">
                    <span className="bg-[var(--background)] px-3 py-1 rounded-full text-xs font-medium">
                      {project.basename}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium
                        ${project.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"}`}
                    >
                      {project.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">
                    {formatDate(project.createdAt)}
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      {project.projectLink && (
                        <a href={project.projectLink} target="_blank" className="text-gray-400 hover:text-[var(--foreground)]">
                          <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                      )}
                      <button onClick={() => handleDelete(project.id)} className="text-gray-400 hover:text-red-500">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProjects.length === 0 && (
            <p className="text-center text-gray-400 py-10">No projects found.</p>
          )}
        </div>

        {/* Mobile Card View - sirf chhoti screens pe */}
        <div className="flex flex-col gap-3 md:hidden">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-[var(--background)] rounded-xl p-3 flex gap-3">
              <img
                src={project.imagePath}
                alt={project.projectName}
                className="w-20 h-16 object-cover rounded-lg shrink-0"
              />

              <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-medium text-sm truncate">{project.projectName}</h3>
                  <div className="flex items-center gap-2 shrink-0">
                    {project.projectLink && (
                      <a href={project.projectLink} target="_blank" className="text-gray-400 hover:text-[var(--foreground)]">
                        <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
                      </a>
                    )}
                    <button onClick={() => handleDelete(project.id)} className="text-gray-400 hover:text-red-500">
                      <i className="fa-solid fa-trash text-sm"></i>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-[var(--background)] px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {project.basename}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${project.status === "Published"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-xs text-gray-500">{formatDate(project.createdAt)}</p>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <p className="text-center text-gray-400 py-10 hidden">No projects found.</p>
          )}
        </div>

      </div>

    </section>
    </>
  );
}