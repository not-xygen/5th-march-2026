import { cookies } from "next/headers";
import EmailVerification from "@/components/email-verification";
import HomeContent from "@/components/home-content";

export default async function Home() {
  const cookieStore = await cookies();
  const unlocked = cookieStore.get("bouquet_unlocked")?.value === "1";

  return unlocked ? <HomeContent /> : <EmailVerification />;
}
