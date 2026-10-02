"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";

export default function AddProject() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("Published");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectName: name,
        projectLink: link,
        imagePath: image,
        basename: type,
        category: category,
        status: status,
      }),
    });

    router.push("/admin/showcase");
  };

  return (
    <>
      <section className="w-full h-max lg:h-screen pb-30 pt-15 3xs:pt-20 3xs:pb-40 2xs:pt-25 xs:pt-30 xs:pb-30 lg:pt-30 lg:pb-20 bg-[var(--background)] flex justify-center items-center relative">
        <DotsBackground />
        <div className="w-full h-max px-4 sm:px-6 md:pl-[90px] z-10">
          <div className="w-full h-max mx-auto flex flex-col bg-transparent md:bg-[var(--second-bg)] lg:px-6 py-6 lg:py-10 rounded-2xl">

            <Link href="/admin/showcase" className="text-sm text-gray-500 hover:underline mb-4 inline-block">
              ← Back to Showcase
            </Link>

            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-[var(--text-color)] md:text-[var(--second-text-color)]">
              Add New Project
            </h1>

            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-3 bg-[var(--second-bg)] md:bg-[var(--background)]  p-4 md:p-6 rounded-xl"
            >
              <input type="text" placeholder="Project Name" value={name} onChange={(e) => setName(e.target.value)} className="text-[var(--second-text-color)] md:text-[var(--text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full" required />
              <input type="text" placeholder="Project Link" value={link} onChange={(e) => setLink(e.target.value)} className="text-[var(--second-text-color)] md:text-[var(--text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full" />
              <input type="text" placeholder="Image Path" value={image} onChange={(e) => setImage(e.target.value)} className="text-[var(--second-text-color)] md:text-[var(--text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full" required />
              <select value={type} onChange={(e) => setType(e.target.value)} className="text-[var(--second-text-color)] md:text-[var(--text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full" required >
                <option value="Published">Published</option>
                </select>
              <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} className="text-[var(--second-text-color)] md:text-[var(--text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full" required />

              <select value={status} onChange={(e) => setStatus(e.target.value)} className="text-[var(--second-text-color)] md:text-[var(--text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full">
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>

              <button type="submit" className="bg-black text-white py-2 rounded w-full md:w-auto md:px-8">
                Save Project
              </button>
            </form>

          </div>
        </div>
      </section>
    </>
  );
}