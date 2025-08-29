import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative bg-white py-12 overflow-hidden">
      {/* Section-level Decorative Elements */}
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center md:text-left md:col-span-3">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              WE MAKE IT
              <br />
              <span className="text-purple-600">SIMPLE </span>
              <br />
              <span>AND</span>
              <br />
              <span className="text-purple-600">AFFORDABLE.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mt-4 leading-normal">
              Hong Kong's First One-Stop{" "}
              <span className="font-semibold">Website Design</span>,
              <span className="font-semibold"> Mobile App Development</span> &
              IT Solutions Company
            </p>
          </div>

          {/* Right Column - Hero Image */}
          <div className="flex justify-center items-center md:col-span-2 relative mt-12 md:mt-0">
            {/* Main Hero Image */}
            <div className="w-auto h-[300px] sm:h-[400px] md:h-[600px] relative z-10">
              <img
                src="/heroes.png"
                alt="Person working at a desk with computer"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Decorative Elements positioned relative to hero image */}
            <img
              src="/yellow-icon.png"
              alt="yellow-tube"
              className="absolute -top-4 -left-4 w-12 h-12 md:w-[70px] md:h-[70px] md:-top-[6px] md:-left-[30%] animate-float z-5"
            />
            <img
              src="/red-pyramid.png"
              alt="red-pyramid"
              className="absolute -top-4 -right-4 w-12 h-12 md:w-[70px] md:h-[70px] md:-top-[6px] md:-right-[8%] z-5"
            />
            <img
              src="/brown-square.png"
              alt="brown-square"
              className="absolute top-1/2 -left-8 w-12 h-12 md:w-[70px] md:h-[70px] md:top-[40%] md:-left-[60%] z-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
