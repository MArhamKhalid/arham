"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../Components/ThemeContext";
import DotsBackground from "../../Components/background animations/Background";
import { DB_UNAVAILABLE } from "../../Components/utils/adminFetch";

export default function LoginPage() {
  const { theme } = useTheme();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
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
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(
          res.status === 503 ? DB_UNAVAILABLE : res.status === 429 ? "Too many attempts. Try again in 15 minutes." : "Wrong password"
        );
        setLoading(false);
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
      setLoading(false);
    }
  };

  return (
    <>
    <section className="w-full h-dvh bg-[var(--background)] text-[var(--second-text-color)] flex justify-center items-center relative">
        <DotsBackground/>
        <div className="w-full max-w-3xl h-100 flex flex-col lg:flex-row justify-center px-4 md:px-30 lg:p-0 items-center z-10 ">
          <form
            onSubmit={handleSubmit}
            className="w-full lg:w-[50%] bg-[var(--second-bg)] p-6 md:p-8 flex flex-col gap-4 rounded-xl"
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

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 rounded w-full outline-none"
              disabled={loading}
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="bg-black text-white py-2 rounded w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin"></i>
                  <span>Logging in...</span>
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>
        </div>

    </section>
        <div className="copyright w-full h-max bg-transparent flex justify-center text-center 4xs:px-6 text-sm 2xs:text-base mobile:text-lg md:text-xl lg:text-lg font-BebasNeue tracking-widest z-1 absolute bottom-6">
        <span className="copyright-sub flex flex-col">
            <span className="flex flex-col md:flex-row md:gap-x-1">
              <span>This is the Portfolio website of </span>
              <a href="https://github.com/arhamk12" target="_blank" rel="noopener noreferrer" className="font-bold tracking-widest">Arham Khalid</a>
            </span> 
            <span>&copy; All Copyrights reserved.</span>
          </span>
        </div>
    </>
  )
}