"use client";
import DotsBackground from "../Components/background animations/Background";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalServices, setTotalServices] = useState(0);
  const [totalExperience, setTotalExperience] = useState(0);
  const [totalMessages, setTotalMessages] = useState(0);
  const router = useRouter();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const [projectsRes, servicesRes, experienceRes, messagesRes] = await Promise.all([
      fetch("/api/projects"),
      fetch("/api/services"),
      fetch("/api/experience"),
      fetch("/api/messages"),
    ]);

    const projects = await projectsRes.json();
    const services = await servicesRes.json();
    const experience = await experienceRes.json();
    const messages = await messagesRes.json();

    setTotalProjects(projects.length);
    setTotalServices(services.length);
    setTotalExperience(experience.length);
    setTotalMessages(messages.length);
  };

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <section className="w-full h-max md:h-screen px-4 pb-30 pt-30 3xs:pt-35 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[110px] md:pb-[110px] lg:pt-[90px] lg:pb-[90px] bg-[var(--background)] flex justify-center items-center relative">
      <DotsBackground />

      <div className="w-full h-full px-4 py-8 lg:p-8 flex flex-col items-start md:justify-center lg:items-center z-10 bg-[var(--second-bg)] text-[var(--second-text-color)] rounded-xl">

        <div className="w-full flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl 2xs:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 font-BebasNeue tracking-wider">
              Dashboard
            </h1>
            <p>Welcome back, manage your portfolio content here.</p>
          </div>
        </div>

        <div className="w-full max-w-6xl mx-auto">

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 text-[var(--text-color)]">
            <div className="bg-[var(--background)] p-6 rounded-xl">
              <p className="text-sm mb-1">Showcase Projects</p>
              <p className="text-3xl font-bold">{totalProjects}</p>
            </div>
            <div className="bg-[var(--background)] p-6 rounded-xl">
              <p className="text-sm mb-1">Services</p>
              <p className="text-3xl font-bold">{totalServices}</p>
            </div>
            <div className="bg-[var(--background)] p-6 rounded-xl">
              <p className="text-sm mb-1">Experience</p>
              <p className="text-3xl font-bold">{totalExperience}</p>
            </div>
            <div className="bg-[var(--background)] p-6 rounded-xl">
              <p className="text-sm mb-1">Messages</p>
              <p className="text-3xl font-bold">{totalMessages}</p>
            </div>
          </div>

          {/* Manage Section */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Manage</h2>
            <Link
              href="/admin/new"
              className="bg-[var(--foreground)] text-[var(--background)] px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 duration-200"
            >
              + Add New
            </Link>
          </div>

          <div className="grid grid-cols-1 2xs:grid-cols-2 lg:grid-cols-4 gap-4 text-[var(--text-color)]">
            <Link href="/admin/showcase" className="bg-[var(--background)] p-6 rounded-xl hover:scale-105 duration-300 ease-out flex flex-col gap-2">
              <span className="text-xl font-bold">📁 Showcase</span>
              <span className="text-sm">Manage portfolio projects</span>
            </Link>

            <Link href="/admin/services" className="bg-[var(--background)] p-6 rounded-xl hover:scale-105 duration-300 ease-out flex flex-col gap-2">
              <span className="text-xl font-bold">🛠️ Services</span>
              <span className="text-sm">Manage offered services</span>
            </Link>

            <Link href="/admin/experience" className="bg-[var(--background)] p-6 rounded-xl hover:scale-105 duration-300 ease-out flex flex-col gap-2">
              <span className="text-xl font-bold">💼 Experience</span>
              <span className="text-sm">Manage work experience</span>
            </Link>

            <div className="bg-[var(--background)] p-6 rounded-xl opacity-50 flex flex-col gap-2 cursor-not-allowed">
              <span className="text-xl font-bold">✉️ Messages</span>
              <span className="text-sm">View contact messages (coming soon)</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}