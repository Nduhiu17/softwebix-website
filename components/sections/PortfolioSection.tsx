import Image from "next/image"
import { ProjectCard } from "@/components/cards/ProjectCard"
import { projects } from "@/data/portfolio"

export function PortfolioSection() {
  return (
    <section className="py-20 px-6 bg-white relative overflow-visible">
      <div className="w-full relative">
        <img
          src="/purple-pyramid.png"
          alt="purple-pyramid"
          className="absolute top-[-130px] right-[25%] w-[72px] h-[76px] sm:top-[-120px] sm:right-[65%] sm:w-[65px] sm:h-[78px] z-[999]"
        />
        
        {/* Decorative Elements */}
        <div className="absolute top-[50%] left-[-50px] w-[72px] h-[72px] z-[10] hidden md:block">
          <Image src="/half-brown-circle.png" alt="" width={400} height={450} />
        </div>

        <div className="relative z-10">
          {/* Section Title */}
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-16">
            OUR WORKS
          </h2>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
