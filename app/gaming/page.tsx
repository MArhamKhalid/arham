import { getSteamData } from "@/lib/steam";
import GamingClient from "./GamingClient";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 1800; // page cache se foran, Steam sirf 30 min mein ek baar

export const metadata = pageMetadata({
  title: "Gaming",
  description: "Arham Khalid's gaming profile: live Steam stats, hours played, most played games and the full library.",
  path: "/gaming",
});

export default async function GamingPage() {
  const steamData = await getSteamData();

  return <GamingClient steamData={steamData} />;
}