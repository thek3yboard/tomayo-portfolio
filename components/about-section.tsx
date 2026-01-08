import { Language } from "@/lib/i18n"
import { content } from "@/lib/content"

type AboutSectionProps = {
  lang: Language
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = content[lang]

  return (
    <section id="about" className="min-h-screen py-16">
      <div className="max-w-[1400px] mx-auto px-8 md:px-16">
        <div className="mb-12">
          <div className="flex items-center gap-8 mb-8">
            <h2 className="font-sans font-semibold text-5xl">{t.nav.about}</h2>
            <div className="flex-1 h-[2px] bg-black"></div>
          </div>
          <p className="font-sans text-xl max-w-[1200px]">
            {t.about.description}
          </p>
        </div>

        <div>
          <div className="flex gap-6">
            <div className="flex flex-col items-center pt-2">
              <div className="w-4 h-4 rounded-full bg-[#6b1f1f]"></div>
              <div className="w-[2px] flex-1 bg-[#6b1f1f] mt-1"></div>
            </div>
            <div className="flex-1 pb-12">
              <div className="mb-4">
                <h3 className="font-sans text-xl font-semibold">
                  {t.about.second_job_title} <span className="font-light italic">{t.about.second_job_place}</span>
                </h3>
                <p className="font-sans text-xl font-light italic">{t.about.second_job_entry_month} 2023 - {t.about.second_job_final_month} 2024</p>
              </div>
              <p className="font-sans text-xl mb-4">
                {t.about.second_job_description}
              </p>
              <p className="font-sans font-light text-xl italic">
                Photoshop | Illustrator | {t.about.jobs_tool_1} | {t.about.jobs_tool_2}
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center pt-1">
              <div className="w-4 h-4 rounded-full bg-[#6b1f1f]"></div>
            </div>
            <div className="flex-1">
              <div className="mb-4">
                <h3 className="font-sans text-xl font-semibold">
                  {t.about.first_job_title} <span className="font-light italic">{t.about.first_job_place}</span>
                </h3>
                <p className="font-sans text-xl font-light italic">{t.about.first_job_entry_month} 2021 - {t.about.first_job_final_month} 2023</p>
              </div>
              <p className="font-sans text-xl mb-4">
                {t.about.first_job_description}
              </p>
              <p className="font-sans font-light text-xl italic">
                Photoshop | Illustrator | {t.about.jobs_tool_1} | {t.about.jobs_tool_2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
