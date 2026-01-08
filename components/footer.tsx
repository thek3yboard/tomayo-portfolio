import { Language } from "@/lib/i18n"
import { content } from "@/lib/content"

type FooterSectionProps = {
  lang: Language
}

export function Footer({ lang }: FooterSectionProps) {
  const t = content[lang]

  return (
    <div className="flex justify-center">
      <p className="font-sans font-extralight text-lg max-md:text-sm max-md:mt-6">
        {t.footer.description}
      </p>
    </div>
  )
}