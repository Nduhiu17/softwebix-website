import { Project } from "@/data/portfolio"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white border-2 border-purple-600 rounded-lg p-6 text-center">
      <div className="h-64 bg-gray-50 rounded-lg mb-6 flex items-center justify-center relative overflow-hidden">
        <div className="text-6xl font-bold text-gray-300 transform -rotate-12 select-none">
          SAMPLE
        </div>
      </div>

      <p className="text-gray-500 text-sm mb-2">[{project.category}]</p>
      
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {project.title}
      </h3>
      
      <p className="text-gray-600 text-sm leading-relaxed">
        {project.description}
      </p>
    </div>
  )
}
