export interface Service {
  id: string
  title: string
  description: string
  icon: string
}

export const services: Service[] = [
  {
    id: "website-development",
    title: "Website Development",
    description: "We specialize in creating high-quality websites tailored to your business needs and with 24/7 maintenance guarantees.",
    icon: "/website-development.png"
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps Development", 
    description: "We develop high-performance mobile apps which can be used across iOS and Android platforms.",
    icon: "/mobile-app-development.png"
  },
  {
    id: "custom-business-tools",
    title: "Custom Business Tools",
    description: "We provide different custom business tools (e.g. in-house CRM) to help you stay ahead in the competitive market.",
    icon: "/custom-business-tools.png"
  },
  {
    id: "social-media",
    title: "Social Media Engagement",
    description: "We have different campaigns to help boost your social presence and branding by using Facebook, Instagram and LinkedIn.",
    icon: "/social-media-engagement.png"
  },
  {
    id: "programming-services",
    title: "Programming Services",
    description: "We offer expert programming consultation and advice, and we also create custom-built backend systems.",
    icon: "/programming-services.png"
  },
  {
    id: "maintenance",
    title: "Comprehensive Maintenance & Bug Fixes",
    description: "Our maintenance & bug-fix service ensure your programs, website and applications run smoothly and reliably over time.",
    icon: "/comprehensive-bug-fix.png"
  }
]
