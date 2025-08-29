import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { Header } from "@/components/layout/Header"
import { HeroSection } from "@/components/sections/HeroSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { PortfolioSection } from "@/components/sections/PortfolioSection"
import { WhyUsSection } from "@/components/sections/WhyUsSection"
import { ContactSection } from "@/components/sections/ContactSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <WhyUsSection />
      <ContactSection />
    </div>
  )
}
