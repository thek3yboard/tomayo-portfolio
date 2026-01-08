import { Language } from "@/lib/i18n"
import { content } from "@/lib/content"

type FooterSectionProps = {
  lang: Language
}

export function Footer({ lang }: FooterSectionProps) {
  const t = content[lang]

  return (
    <footer className="w-full font-sans font-extralight text-center text-lg max-md:text-sm 
      py-4 px-4 pb-[env(safe-area-inset-bottom)]">
        Diseñado por Tomallos, desarrollado por Juan Ignacio Leiva.
    </footer>
  )
}