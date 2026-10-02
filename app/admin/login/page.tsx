"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../Components/ThemeContext";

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
    <section className="w-full h-max pt-30 pb-15 lg:pt-30 lg:pb-20 lg:h-screen bg-[var(--background)]  text-[var(--second-text-color)] flex justify-center items-center relative">
        <div className="w-full h-max flex justify-center items-center px-4 bg">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-sm bg-[var(--second-bg)] p-6 md:p-8 rounded-xl flex flex-col gap-4"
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
              className="border p-2 rounded w-full"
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
        </div>

    </section>
  )
}

