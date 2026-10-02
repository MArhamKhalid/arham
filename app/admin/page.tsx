"use client";
import DotsBackground from "../Components/background animations/Background";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [totalProjects, setTotalProjects] = useState(0);
  const router = useRouter();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    setTotalProjects(data.length);
  };

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <>
    <section className="w-full h-max md:h-screen px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[90px] bg-[var(--background)] flex justify-center items-center relative">
        <DotsBackground/>

        <div className="w-full h-full px-4 py-8 md:p-0 flex flex-col items-start md:justify-center md:items-center z-10 bg-[var(--second-bg)] text-[var(--second-text-color)] rounded-xl">
            <h1 className="text-3xl 2xs:text-4xl md:text-5xl lg:text-6xl 8xl:text-8xl font-bold mb-2 text-center font-BebasNeue tracking-wider">
              Dashboard
            </h1>
            <p className=" mb-8 text-left lg:text-center">
              Welcome back, manage your portfolio content here.
            </p>
            <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-4 items-center">
              <div className="w-full md:w-auto">
                  <div className=" bg-[var(--background)] p-6 lg:py-35 5xl:py-48 lg:px-10 rounded-xl text-[var(--text-color)]">
                    <p className=" text-sm mb-1 lg:text-lg">Total Showcase Projects</p>
                    <p className="text-3xl lg:text-4xl font-bold">{totalProjects}</p>
                  </div>

              </div>
              <div className="flex flex-col  lg:gap-y-4 5xl:gap-y-0">
                  <div className="grid grid-cols-1 2xs:grid-cols-2 gap-4 mb-10 lg:mb-0 5xl:mb-10  text-[var(--text-color)]">

                    <div className=" bg-[var(--background)] p-6 lg:py-15 rounded-xl">
                      <p className=" text-sm mb-1 lg:text-lg">Total Showcase Projects</p>
                      <p className="text-3xl lg:text-4xl font-bold">{totalProjects}</p>
                    </div>

                    <div className="bg-[var(--background)] p-6 lg:py-15 rounded-xl">
                      <p className=" text-sm mb-1 lg:text-lg">Messages</p>
                      <p className="text-3xl lg:text-4xl font-bold">—</p>
                    </div>

                  </div>

                  <h2 className="text-lg font-semibold mb-4 lg:mb-0 5xl:mb-4 lg:hidden 5xl:block">Manage</h2>

                  <div className="grid grid-cols-1 2xs:grid-cols-2 gap-4  text-[var(--text-color)]">

                    <Link
                      href="/admin/showcase"
                      className="bg-[var(--background)] p-6 lg:py-10 5xl:py-15 rounded-xl hover:scale-105 duration-400 ease-out flex flex-col gap-2"
                    >
                      <span className="text-xl font-bold lg:text-2xl">📁 Showcase</span>
                      <span className="text-sm text-gray-500 lg:text-base">Add, edit or delete showcase projects</span>
                    </Link>

                    <div className="bg-[var(--background)] p-6 lg:py-10 5xl:py-15 rounded-xl opacity-50 flex flex-col gap-2 cursor-not-allowed">
                      <span className="text-xl font-bold lg:text-2xl">✉️ Messages</span>
                      <span className="text-sm text-gray-500 lg:text-base">Coming soon</span>
                    </div>

                  </div>

              </div>
              <div className="w-full md:w-auto">
                  <div className=" bg-[var(--background)] p-6 lg:py-35 5xl:py-48 lg:px-10 rounded-xl text-[var(--text-color)]">
                    <p className=" text-sm mb-1 lg:text-lg">Total Showcase Projects</p>
                    <p className="text-3xl lg:text-4xl font-bold">{totalProjects}</p>
                  </div>

              </div>

            </div>
        </div>

    </section>
    </>
  );
}