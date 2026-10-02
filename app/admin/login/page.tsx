"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../Components/ThemeContext";
import DotsBackground from "../../Components/background animations/Background";

export default function LoginPage() {
  const { theme } = useTheme();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  useEffect(() => {
  if (error) {
    const timer = setTimeout(() => {
      setError("");
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Wrong password");
    }
  };

  return (
    <>
    <section className="w-full h-max 4xs:h-screen bg-[var(--background)] text-[var(--second-text-color)] flex justify-center items-center relative">
        <DotsBackground/>
        <div className="w-full max-w-3xl h-max flex flex-col lg:flex-row justify-center px-4 md:px-30 lg:p-0 items-center z-10 ">
          <form
            onSubmit={handleSubmit}
            className="w-full lg:w-[50%] bg-[var(--second-bg)] p-6 md:p-8 flex flex-col gap-4 rounded-xl lg:rounded-bl-xl lg:rounded-tl-xl lg:rounded-r-none"
          >
            <div className="w-full flex justify-center">
            <img src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              } alt="login logo" className="w-18 h-18" />

            </div>
            <h1 className="text-2xl 8xl:text-3xl font-bold text-center mb-2 font-BebasNeue tracking-wider">Admin Login</h1>

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 rounded w-full outline-none"
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="bg-black text-white py-2 rounded w-full"
            >
              Login
            </button>
          </form>
            <div className="hidden lg:flex w-[50%] bg-[var(--second-bg)] px-6 py-50 md:p-8  rounded-br-xl rounded-tr-xl">
            <img src={
                theme === "dark"
                  ? "/assets/img/logo_light_theme.png"
                  : theme === "custom"
                  ? "/logos/logo-custom.svg"
                  : "/assets/img/logo_light_theme.png"
              } alt="login logo" className="w-auto h-61.5" />

            

            </div>
        </div>

    </section>
        <div className="copyright w-full h-max bg-transparent flex justify-center text-center 4xs:px-6 text-sm 2xs:text-base mobile:text-lg md:text-xl lg:text-lg font-BebasNeue tracking-widest z-1 absolute bottom-6">
        <span className="copyright-sub flex flex-col">
            <span className="flex flex-col md:flex-row md:gap-x-1">
              <span>This is the Portfolio website of </span>
              <a href="https://github.com/arhamk12" target="_blank" className="font-bold tracking-widest">Arham Khalid</a>
            </span> 
            <span>&copy; All Copyrights reserved.</span>
          </span>
        </div>
    </>
  )
}

