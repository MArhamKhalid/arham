// "use client";
import { getSteamData } from "@/lib/steam"; // Adjust path if needed
import GamingClient from "./GamingClient";

export default async function GamingPage() {
  const steamData = await getSteamData();

  return <GamingClient steamData={steamData} />;
}