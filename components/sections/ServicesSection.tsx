import { ServiceCard } from "@/components/cards/ServiceCard"
import { services } from "@/data/services"

export function ServicesSection() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 relative  z-30" style={{ backgroundColor: "#FFE1CD" }}>
      <div className="absolute top-[-24px] md:top-[-35px] left-0 right-0 flex justify-around z-20">
        <img
          src="/half-light-blue-tube.png"
          alt="half-light-blue-tube"
          className="w-12 h-12 md:w-[70px] md:h-[70px]"
        />
        <img
          src="/white-circle.png"
          alt="white-circle"
          className="w-12 h-12 md:w-[70px] md:h-[70px]"
        />
        <img
          src="/half-green-circle.png"
          alt="green-half-circle"
          className="w-12 h-12 md:w-[70px] md:h-[70px]"
        />
      </div>
      <div className="max-w-7xl mx-auto relative">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-purple-800 mb-12 md:mb-16">
          OUR SERVICES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-x-12 md:gap-y-16">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>

    
    </section>
  )
}
