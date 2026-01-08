import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ArchiveSection } from "@/components/archive-section"
import { ContactSection } from "@/components/contact-section"
import { content } from "@/lib/content"

export default async function Home({
  params,
}: {
  params: Promise<{ lang: "en" | "es" }>
}) {
  const { lang } = await params
  const t = content[lang]

  return (
    <main className="bg-[#ede9e5]">
      <Navigation lang={lang} />
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <ArchiveSection lang={lang} />
      <ContactSection lang={lang} />
    </main>
  )
}
