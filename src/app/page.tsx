import { ClosingSection } from "@/components/ClosingSection";
import { CountdownSection } from "@/components/CountdownSection";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { InvitationSection } from "@/components/InvitationSection";
import { MusicToggle } from "@/components/MusicToggle";
import { OurStorySection } from "@/components/OurStorySection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import { wedding } from "@/lib/wedding";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <WelcomeIntro />
      <SiteNavigation />
      <main id="main">
        <HeroSection />
        <CountdownSection />
        <OurStorySection />
        <InvitationSection />
        <GallerySection />
        <ClosingSection />
      </main>
      <SiteFooter />
      {wedding.audioSrc ? <MusicToggle src={wedding.audioSrc} /> : null}
    </>
  );
}
