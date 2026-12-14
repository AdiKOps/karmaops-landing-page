import { Backhaul } from "@/components/Backhaul";
import { Contact } from "@/components/Contact";
import { Deliverables } from "@/components/Deliverables";
import { Engagement } from "@/components/Engagement";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Deliverables />
        <Backhaul />
        <Engagement />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
