import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/hero-section"
import { ProgramsSection } from "@/components/programs-section"
import { ImpactSection } from "@/components/impact-section"
import { BlogSection } from "@/components/blog-section"
import { GetInvolvedSection } from "@/components/get-involved-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ProgramsSection />
        <ImpactSection />
        <BlogSection />
        <GetInvolvedSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
