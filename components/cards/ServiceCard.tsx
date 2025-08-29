import Image from "next/image"
import { Service } from "@/data/services"

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="flex flex-col items-center text-center gap-4 p-4">
      <div className="w-full">
        <Image
          src={service.icon}
          alt={service.title}
          width={420}
          height={420}
          className="w-full h-auto object-cover object-center rounded-lg"
        />
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
          {service.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  )
}
