import { Backhaul } from "@/components/Backhaul";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Backhaul />
        <Problem />
        <Services />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
