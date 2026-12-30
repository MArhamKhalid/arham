"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DotsBackground from "@/app/Components/background animations/Background";
import DbNotice from "@/app/Components/utils/DbNotice";
import { readJson, fromSnapshot, isDbDown } from "@/app/Components/utils/adminFetch";

type Settings = {
  contactEmail: string | null;
  resumeLink: string | null;
  profileImage: string | null;
  heroDescription: string | null;
  availableForWork: boolean;
  maintenanceMode: boolean;
  socialLinkedin: string | null;
  socialGithub: string | null;
  socialInstagram: string | null;
  socialFacebook: string | null;
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [dbDown, setDbDown] = useState(false);

  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/settings", { cache: "no-store" });
      const data = await readJson(res);
      setDbDown(fromSnapshot(res));
      setSettings(data);
    } catch (error) {
      if (isDbDown(error)) setDbDown(true);
      console.error("Failed to fetch settings", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    fetchSettings();
  }, []);

  useEffect(() => {
    if (saveMessage) {
      const timer = setTimeout(() => setSaveMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [saveMessage]);

  useEffect(() => {
    if (passwordSuccess || passwordError) {
      const timer = setTimeout(() => {
        setPasswordSuccess("");
        setPasswordError("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [passwordSuccess, passwordError]);

  const handleChange = (field: keyof Settings, value: string | boolean) => {
    if (!settings) return;
    setSettings({ ...settings, [field]: value });
  };

  // Profile image select hote hi turant upload kar do (Vercel Blob pe)
  const handleProfileImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !settings) return;

    setProfileImageFile(file);
    setUploadingImage(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await readJson(uploadRes);

      // Turant settings state mein naya URL set karo (preview ke liye)
      setSettings({ ...settings, profileImage: uploadData.url });
    } catch (err) {
      console.error("Image upload failed:", err);
      setSaveMessage(`Image upload failed: ${err instanceof Error ? err.message : "unknown error"}`);
    }

    setUploadingImage(false);
  };

  const handleSaveSettings = async () => {
    if (!settings) return;
    setSaving(true);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
        cache: "no-store",
      });

      if (!res.ok) {
        if (res.status === 503) setDbDown(true);
        const errData = await res.json().catch(() => ({}));
        console.error("Save failed:", errData);
        setSaveMessage(`Failed to save: ${errData.error ?? "unknown error"}`);
        setSaving(false);
        return;
      }

      const updated = await res.json();
      setSettings(updated);
      setSaveMessage("Settings saved successfully!");
    } catch (err) {
      console.error(err);
      setSaveMessage("Something went wrong while saving.");
    }

    setSaving(false);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match");
      return;
    }

    setChangingPassword(true);

    const res = await fetch("/api/settings/password", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });

    const data = await res.json().catch(() => ({}));
    setChangingPassword(false);
    if (res.status === 503) setDbDown(true);

    if (res.ok) {
      setPasswordSuccess("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setPasswordError(data.error || "Something went wrong");
    }
  };

  if (loading || !settings) {
    return (
      <section className="w-full h-dvh bg-[var(--background)] flex justify-center items-center">
        <p className="text-sm text-gray-400">Loading settings...</p>
      </section>
    );
  }

  return (
    <section className="w-full h-dvh bg-[var(--background)] text-[var(--text-color)] px-4 pb-30 pt-15 3xs:pt-20 2xs:pt-25 xs:pt-30 xs:pb-30 sm:px-6 sm:py-8 md:pl-[85px] md:pt-[90px] md:pb-[75px] relative">
      <DotsBackground />

      <div className="w-full h-full bg-[var(--second-bg)] text-[var(--second-text-color)] px-4 md:px-10 py-10 rounded-lg relative z-10 flex flex-col">

        <div className="shrink-0 mb-4 md:mb-8">
            <Link href="/admin" className="text-sm text-gray-500 hover:underline mb-2 inline-block">
              <i className="fa-solid fa-arrow-left shrink-0"></i>  Back to Dashboard
            </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Settings</h1>
          <p className="text-xs sm:text-sm mt-1">
            Manage your site configuration, social links, and account security.
          </p>
          {dbDown && <DbNotice className="mt-2" />}
        </div>

        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain flex flex-col gap-8 pr-1 pb-6">
          <div className="flex flex-col lg:flex-row w-full gap-y-8 gap-x-10">
            {/* Section: Profile Image */}
            <div className="bg-[var(--background)] rounded-xl p-5 md:p-6 text-[var(--text-color)] w-full lg:w-[20%] ">
              <h2 className="text-lg font-bold mb-1">Profile Image</h2>
              <p className="text-xs mb-5">
                Used across your portfolio (Hero section, Admin sidebar, etc).
              </p>

              <div className="flex lg:flex-col items-center gap-5">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-[var(--second-bg)] shrink-0 relative">
                  {settings.profileImage ? (
                    <img
                      src={settings.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <i className="fa-solid fa-user text-2xl"></i>
                    </div>
                  )}

                  {uploadingImage && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <i className="fa-solid fa-spinner fa-spin text-white"></i>
                    </div>
                  )}
                </div>

                <label className="cursor-pointer bg-[var(--second-bg)] text-[var(--second-text-color)] px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[var(--foreground)] hover:text-[var(--background)] duration-200">
                  {uploadingImage ? "Uploading..." : "Change Image"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/gif,image/webp,image/avif"
                    onChange={handleProfileImageChange}
                    disabled={uploadingImage}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Section: Site Status */}
            <div className="bg-[var(--background)] rounded-xl p-5 md:p-6 text-[var(--text-color)] w-full">
              <h2 className="text-lg font-bold mb-1">Site Status</h2>
              <p className="text-xs  mb-5">Control availability and maintenance mode.</p>

              <div className="flex flex-col gap-4 text-[var(--second-text-color)]">
                <div className="flex items-center justify-between bg-[var(--second-bg)] p-4 rounded-lg ">
                  <div>
                    <p className="font-medium text-sm">Available for Work</p>
                    <p className="text-xs text-gray-500">Show visitors you&apos;re open to new opportunities</p>
                  </div>
                  <button
                    onClick={() => handleChange("availableForWork", !settings.availableForWork)}
                    className={`w-12 h-6 rounded-full relative duration-300 shrink-0 ${
                      settings.availableForWork ? "bg-green-500" : "bg-gray-400"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full duration-300 ${
                        settings.availableForWork ? "left-6" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between bg-[var(--second-bg)] p-4 rounded-lg text-[var(--second-text-color)]">
                  <div>
                    <p className="font-medium text-sm">Maintenance Mode</p>
                    <p className="text-xs text-gray-500">Temporarily show a maintenance message to visitors</p>
                  </div>
                  <button
                    onClick={() => handleChange("maintenanceMode", !settings.maintenanceMode)}
                    className={`w-12 h-6 rounded-full relative duration-300 shrink-0 ${
                      settings.maintenanceMode ? "bg-red-500" : "bg-gray-400"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full duration-300 ${
                        settings.maintenanceMode ? "left-6" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[var(--background)] rounded-xl p-5 md:p-6 text-[var(--text-color)]">
            <h2 className="text-lg font-bold mb-1">Hero Section Description</h2>
            <p className="text-xs mb-5">
              This paragraph is stored here for now — it is not yet connected to the Hero section display.
            </p>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium">Description</label>
              <textarea
                value={settings.heroDescription || ""}
                onChange={(e) => handleChange("heroDescription", e.target.value)}
                placeholder="I build digital experiences that don't just look good..."
                rows={4}
                className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200 resize-none"
              />
            </div>
          </div>

          {/* Section: Contact Info */}
          <div className="bg-[var(--background)] rounded-xl p-5 md:p-6 text-[var(--text-color)]">
            <h2 className="text-lg font-bold mb-1">Contact Information</h2>
            <p className="text-xs  mb-5">Where visitors can reach you.</p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium ">Contact Email</label>
                <input
                  type="email"
                  value={settings.contactEmail || ""}
                  onChange={(e) => handleChange("contactEmail", e.target.value)}
                  placeholder="you@example.com"
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium ">Resume Link</label>
                <input
                  type="text"
                  value={settings.resumeLink || ""}
                  onChange={(e) => handleChange("resumeLink", e.target.value)}
                  placeholder="https://..."
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                />
              </div>
            </div>
          </div>

          {/* Section: Social Links */}
          <div className="bg-[var(--background)] rounded-xl p-5 md:p-6 text-[var(--text-color)]">
            <h2 className="text-lg font-bold mb-1">Social Links</h2>
            <p className="text-xs mb-5">These appear in your Header, Footer, and Contact sections.</p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium flex items-center gap-2">
                  <i className="fa-brands fa-linkedin-in"></i> LinkedIn
                </label>
                <input
                  type="text"
                  value={settings.socialLinkedin || ""}
                  onChange={(e) => handleChange("socialLinkedin", e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium  flex items-center gap-2">
                  <i className="fa-brands fa-github"></i> GitHub
                </label>
                <input
                  type="text"
                  value={settings.socialGithub || ""}
                  onChange={(e) => handleChange("socialGithub", e.target.value)}
                  placeholder="https://github.com/..."
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium  flex items-center gap-2">
                  <i className="fa-brands fa-instagram"></i> Instagram
                </label>
                <input
                  type="text"
                  value={settings.socialInstagram || ""}
                  onChange={(e) => handleChange("socialInstagram", e.target.value)}
                  placeholder="https://instagram.com/..."
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium flex items-center gap-2">
                  <i className="fa-brands fa-facebook-f"></i> Facebook
                </label>
                <input
                  type="text"
                  value={settings.socialFacebook || ""}
                  onChange={(e) => handleChange("socialFacebook", e.target.value)}
                  placeholder="https://facebook.com/..."
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                />
              </div>
            </div>
          </div>

          {/* Save Button for above sections */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleSaveSettings}
              disabled={saving || uploadingImage}
              className="bg-[var(--foreground)] text-[var(--text-color)] px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50 hover:scale-105 duration-200"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            {saveMessage && (
              <span className="text-sm text-green-600 font-medium">{saveMessage}</span>
            )}
          </div>

          {/* Section: Security - Change Password */}
          <div className="bg-[var(--background)] rounded-xl p-5 md:p-6 border border-red-200/30 text-[var(--text-color)]">
            <h2 className="text-lg font-bold mb-1">Account Security</h2>
            <p className="text-xs  mb-5">Change your admin panel password.</p>

            <form onSubmit={handleChangePassword} className="grid md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium ">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium ">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium ">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border border-[var(--foreground)]/30 bg-[var(--second-bg)] text-[var(--second-text-color)] p-2.5 rounded-lg outline-none focus:border-[var(--foreground)] duration-200"
                  required
                />
              </div>

              <div className="md:col-span-3 flex items-center gap-4 mt-1">
                <button
                  type="submit"
                  disabled={changingPassword}
                  className="bg-red-500 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50 hover:bg-red-600 duration-200"
                >
                  {changingPassword ? "Updating..." : "Update Password"}
                </button>
                {passwordSuccess && <span className="text-sm text-green-600 font-medium">{passwordSuccess}</span>}
                {passwordError && <span className="text-sm text-red-500 font-medium">{passwordError}</span>}
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}