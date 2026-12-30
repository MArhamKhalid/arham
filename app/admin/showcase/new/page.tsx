"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";
import DbNotice from "@/app/Components/utils/DbNotice";
import { readJson, isDbDown } from "@/app/Components/utils/adminFetch";

const categoryOptions = [
  { label: "Web App", filterValue: "Web Apps" },
  { label: "Landing Page", filterValue: "Landing Pages" },
  { label: "Responsive Design", filterValue: "Responsive Design" },
  { label: "UI/UX", filterValue: "UI/UX" },
  { label: "TBA", filterValue: "Coming Soon" },
];

function AddEditProjectForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit"); // agar ye hai, toh Edit mode hai

  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState(""); // Edit mode mein purani image dikhane ke liye
  const [selectedCategory, setSelectedCategory] = useState("");
  const [status, setStatus] = useState("Published");

  const [loading, setLoading] = useState(true); // Overall loading state
  const [submitting, setSubmitting] = useState(false);
  const [dbDown, setDbDown] = useState(false);
  const [formError, setFormError] = useState("");

  // Overall initial load / data fetch with 4 seconds delay
  useEffect(() => {
    const loadForm = async () => {
      // 4 seconds ka delay overall (Add aur Edit dono ke liye)
      await new Promise((resolve) => setTimeout(resolve, 3000));

      if (editId) {
        const data = await fetch(`/api/projects/${editId}`)
          .then(readJson)
          .catch((error) => {
            if (isDbDown(error)) setDbDown(true);
            else console.error("Failed to load project", error);
            return null;
          });
        if (!data) {
          setLoading(false);
          return;
        }

        setName(data.projectName);
        setLink(data.projectLink || "");
        setExistingImageUrl(data.imagePath);

        const matchedCategory = categoryOptions.find((c) => c.label === data.basename);
        setSelectedCategory(matchedCategory?.label || "");

        setStatus(data.status);
      }

      setLoading(false);
    };

    loadForm();
  }, [editId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");

    let imageUrl = existingImageUrl; // default: purani image (agar Edit mein nayi image select nahi ki)

    // Agar nayi image select ki hai, usay upload karo
    if (imageFile) {
      const formData = new FormData();
      formData.append("file", imageFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        const { error } = await uploadRes.json().catch(() => ({ error: null }));
        setFormError(error ?? `Image upload failed (${uploadRes.status})`);
        setSubmitting(false);
        return;
      }
      const uploadData = await uploadRes.json();
      imageUrl = uploadData.url;
    }

    const chosen = categoryOptions.find((c) => c.label === selectedCategory);

    const payload = {
      projectName: name,
      projectLink: link,
      imagePath: imageUrl,
      basename: chosen?.label,
      category: chosen?.filterValue,
      status: status,
    };

    let res: Response;
    if (editId) {
      // Update existing project
      res = await fetch(`/api/projects/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      // Naya project create karo
      res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setSubmitting(false);
    if (!res.ok) {
      if (res.status === 503) setDbDown(true);
      else {
        const { error } = await res.json().catch(() => ({ error: null }));
        setFormError(error ?? `Save failed (${res.status})`);
      }
      return;
    }
    router.push("/admin/showcase");
  };

  return (
    <section className="w-full h-max 2xs:h-dvh px-3 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[90px] bg-[var(--background)] flex justify-center items-start relative">
      <DotsBackground />
      <div className="w-full h-full z-10">
        <div className="w-full h-max flex flex-col bg-transparent md:bg-[var(--second-bg)] lg:px-6 py-6 lg:py-10 rounded-2xl">

          <Link href="/admin/showcase" className="text-sm text-gray-500 hover:underline mb-4 inline-block w-max">
            ← Back to Showcase
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-[var(--text-color)] md:text-[var(--second-text-color)]">
            {editId ? "Edit Project" : "Add New Project"}
          </h1>

          {dbDown && <DbNotice className="mb-4" />}
          {formError && <p role="alert" className="mb-4 text-sm text-red-500">{formError}</p>}

          {loading ? (
            /* Inputs aur fields ke liye Skeleton / Pulse Animation (Overall) */
            <div className="grid md:grid-cols-2 gap-3 bg-[var(--second-bg)] md:bg-transparent px-4 py-4 md:py-6 rounded-xl animate-pulse">
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
              <div className="h-10 bg-gray-500/20 rounded w-full"></div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-3 bg-[var(--second-bg)] md:bg-transparent px-4 py-4 md:py-6 rounded-xl"
            >
              <input
                type="text"
                placeholder="Project Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
                required
              />

              <input
                type="text"
                placeholder="Project Link"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
              />

              {/* Image Upload */}
              <div className="flex flex-col gap-2 w-full">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/gif,image/webp,image/avif"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-[var(--foreground)] file:text-[var(--background)] file:cursor-pointer"
                  required={!editId}
                />

                {(existingImageUrl || imageFile) && (
                  <div className="w-24 h-16 rounded overflow-hidden border border-[var(--foreground)]">
                    <img
                      src={imageFile ? URL.createObjectURL(imageFile) : existingImageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
                required
              >
                <option value="" disabled>Select Category</option>
                {categoryOptions.map((option, i) => (
                  <option key={i} value={option.label}>{option.label}</option>
                ))}
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="text-[var(--second-text-color)] border-[var(--foreground)] border p-2 outline-none rounded w-full"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>

              <button
                type="submit"
                disabled={submitting}
                className="bg-black text-white py-2 rounded w-full md:w-auto md:px-8 disabled:opacity-50"
              >
                {submitting ? "Saving..." : editId ? "Update Project" : "Save Project"}
              </button>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}

// useSearchParams ko Suspense boundary chahiye hoti hai Next.js mein
export default function AddProject() {
  return (
    <Suspense fallback={<div className="w-full h-dvh flex justify-center items-center">Loading...</div>}>
      <AddEditProjectForm />
    </Suspense>
  );
}