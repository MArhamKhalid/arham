"use client";
import DotsBackground from "../Components/background animations/Background";
import DbNotice from "../Components/utils/DbNotice";
import { readJson, fromSnapshot, isDbDown } from "../Components/utils/adminFetch";
import { usePageReady } from "../Components/PageReadyContext";
import { useState, useEffect } from "react";
import Link from "next/link";

const statCards = [
  { key: "totalProjects", label: "Showcase Projects", icon: "fa-solid fa-folder", color: "bg-blue-100 text-blue-600" },
  { key: "totalServices", label: "Services Offered", icon: "fa-solid fa-screwdriver-wrench", color: "bg-green-100 text-green-600" },
  { key: "totalExperience", label: "Experience Entries", icon: "fa-solid fa-briefcase", color: "bg-orange-100 text-orange-600" },
  { key: "totalMessages", label: "Total Messages", icon: "fa-solid fa-envelope", color: "bg-purple-100 text-purple-600" },
];

const manageLinks = [
  { name: "Showcase", href: "/admin/showcase", icon: "fa-solid fa-folder-open", description: "Manage portfolio projects" },
  { name: "Services", href: "/admin/services", icon: "fa-solid fa-screwdriver-wrench", description: "Manage offered services" },
  { name: "Experience", href: "/admin/experience", icon: "fa-solid fa-briefcase", description: "Manage work experience" },
  { name: "Messages", href: "/admin/messages", icon: "fa-solid fa-envelope", description: "View contact messages" },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalServices: 0,
    totalExperience: 0,
    totalMessages: 0,
    unreadMessages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [dbDown, setDbDown] = useState(false);
  usePageReady(loading);

  const fetchStats = async () => {
    setLoading(true);
    try {
      // 5 seconds ka delay yahan lagaya hai
      await new Promise((resolve) => setTimeout(resolve, 3000));

      const [projectsRes, servicesRes, experienceRes, messagesRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/services"),
        fetch("/api/experience"),
        fetch("/api/messages"),
      ]);

      const projects = await readJson(projectsRes);
      const services = await readJson(servicesRes);
      const experience = await readJson(experienceRes);
      // Inbox sirf database mein hai: down ho to 0 dikhao
      const messages = await readJson(messagesRes).catch((error) => {
        if (!isDbDown(error)) throw error;
        return [];
      });
      setDbDown(messagesRes.status === 503 || [projectsRes, servicesRes, experienceRes].some(fromSnapshot));

      setStats({
        totalProjects: projects.length,
        totalServices: services.length,
        totalExperience: experience.length,
        totalMessages: messages.length,
        unreadMessages: messages.filter((m: { isRead: boolean }) => !m.isRead).length,
      });
    } catch (error) {
      if (isDbDown(error)) setDbDown(true);
      console.error("Failed to load dashboard stats", error);
    } finally {
      setLoading(false);
    }
    
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    fetchStats();
  }, []);

  return (
    <section className="w-full h-max md:min-h-dvh px-4 pb-16 2xs:pb-26 pt-24 sm:px-6 sm:pt-28 md:pl-[90px] md:pt-[100px] md:pb-16 bg-[var(--background)] relative">
      <DotsBackground />

      <div className="w-full max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-8 text-[var(--text-color)]">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1">
            Dashboard
          </h1>
          <p className="text-sm">
            Track your portfolio content and activity at a glance.
          </p>
          {dbDown && <DbNotice className="mt-2" />}
        </div>

        {/* Stat Cards - Parent card stable rahega, sirf data area animate hoga */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {statCards.map((card) => (
            <div
              key={card.key}
              className="bg-[var(--second-bg)] text-[var(--second-text-color)] rounded-2xl px-5 py-8 lg:p-5 flex lg:flex-col gap-4 hover:scale-[1.02] duration-300 ease-out"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${card.color}`}>
                <i className={`${card.icon} text-sm`}></i>
              </div>
              <div>
                {loading ? (
                  <div className="w-12 h-7.5 bg-gray-500/20 rounded animate-pulse mb-1"></div>
                ) : (
                  <p className="text-2xl sm:text-3xl font-bold leading-none mb-1">
                    {stats[card.key as keyof typeof stats]}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-gray-500">{card.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Manage Section */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-color)]">
            Manage Content
          </h2>
          <Link
            href="/admin/new"
            className="bg-[var(--foreground)] text-[var(--background)] px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 duration-200 flex items-center gap-2"
          >
            <i className="fa-solid fa-plus text-xs"></i>
            Add New
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {manageLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative bg-[var(--second-bg)] text-[var(--second-text-color)] px-5 py-10 lg:p-5 rounded-2xl hover:scale-[1.02] duration-300 ease-out flex lg:flex-col gap-3"
            >
              {link.href === "/admin/messages" && !loading && stats.unreadMessages > 0 && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
                  {stats.unreadMessages}
                </span>
              )}
              {link.href === "/admin/messages" && loading && (
                <span className="absolute top-4 right-4 w-6 h-4 bg-gray-500/20 rounded-full animate-pulse"></span>
              )}
              
              <div className="w-10 h-10 rounded-full bg-[var(--background)] text-[var(--text-color)] flex items-center justify-center">
                <i className={`${link.icon} text-sm`}></i>
              </div>
              <div>
                <h3 className="font-semibold text-base lg:text-lg mb-0.5">{link.name}</h3>
                <p className="text-xs text-gray-500">{link.description}</p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}