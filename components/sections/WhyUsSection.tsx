import Image from "next/image"
import { Button } from "@/components/ui/button"
import { whyUsContent } from "@/data/whyUs"

export function WhyUsSection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-orange-200 to-orange-300 relative overflow-visible">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="relative">
          <Image
            src={whyUsContent.teamImage}
            alt="Our team"
            width={300}
            height={300}
            className="rounded-xl w-full md:w-auto"
          />
        </div>

        <div className="">
          <p className="text-purple-400 font-semibold mb-2 text-sm tracking-wide text-right">
            {whyUsContent.tagline}
          </p>

          <h2 className="text-6xl font-bold text-purple-500 mb-6">
            {whyUsContent.title}
          </h2>

          <p className="text-gray-700 leading-relaxed mb-8 w-3/4">
            {whyUsContent.description}
          </p>

          <Button className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-6 rounded-none font-semibold">
            {whyUsContent.ctaText}
          </Button>
        </div>

        <img
          src="/purple-pyramid.png"
          alt="purple-pyramid"
          className="absolute bottom-[100px] right-[-2%] w-[72px] h-[72px] z-[10] hidden md:block rotate-298"
        />
          <div className="absolute top-[-100px] right-[40%] w-[72px] h-[72px] z-[10] hidden md:block">
                <Image src="/brown-square.png" alt="" width={400} height={450}/>
           </div>
      </div>


    </section>
  )
}
