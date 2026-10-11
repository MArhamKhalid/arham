"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";

const sections = [
  {
    name: "Showcase",
    description: "Add a new portfolio project",
    icon: "fa-solid fa-folder",
    route: "/admin/showcase/new",
  },
  {
    name: "Services",
    description: "Add a new service you offer",
    icon: "fa-solid fa-briefcase",
    route: "/admin/services/new",
  },
  {
    name: "Experience",
    description: "Add a new work/project experience",
    icon: "fa-solid fa-building",
    route: "/admin/experience/new",
  },
];

export default function AddNewSelector() {
  const router = useRouter();

  return (
    <section className="w-full h-max lg:h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[90px] flex justify-center items-center relative">
      <DotsBackground />
      <div className="w-full max-w-3xl z-10">

            <Link href="/admin" className="text-sm  hover:underline mb-2 inline-block">
              <i className="fa-solid fa-arrow-left shrink-0"></i>  Back to Dashboard
            </Link>

        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-[var(--text-color)]">
          What do you want to add?
        </h1>
        <p className="text-sm text-[var(--text-color)] mb-8">
          Choose a section to add new content to your portfolio.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {sections.map((section, i) => (
            <button
              key={i}
              onClick={() => router.push(section.route)}
              className="bg-[var(--second-bg)] text-[var(--second-text-color)] p-6 rounded-xl flex flex-col items-start gap-3 hover:scale-105 duration-300 ease-out text-left"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--foreground)] text-[var(--background)] flex justify-center items-center">
                <i className={`${section.icon} text-lg`}></i>
              </div>
              <div>
                <h3 className="text-lg font-bold">{section.name}</h3>
                <p className="text-sm opacity-70">{section.description}</p>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}