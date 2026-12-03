import { AboutXRay } from "@/components/about-xray";
import { ContactCta } from "@/components/contact-cta";
import { FolderPortfolio } from "@/components/folder-portfolio";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Storytelling } from "@/components/storytelling";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Storytelling />
        <FolderPortfolio />
        <AboutXRay />
        <Testimonials />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
