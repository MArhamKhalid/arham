// "use client";
import { getSteamData } from "@/lib/steam"; // Adjust path if needed
import GamingClient from "./GamingClient";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gaming",
  description: "Get in touch with Arham Khalid for game challenges and competetive play.",
  path: "/gaming",
});

export default async function GamingPage() {
  const steamData = await getSteamData();

  return <GamingClient steamData={steamData} />;
}