export interface Project {
  id: number
  title: string
  description: string
  category: string
  image?: string
  technologies?: string[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Modern online shopping platform with advanced features",
    category: "Web Development",
    technologies: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "Secure mobile banking solution with biometric authentication",
    category: "Mobile Development", 
    technologies: ["React Native", "Firebase", "Stripe"]
  },
  {
    id: 3,
    title: "Business Management System",
    description: "Comprehensive CRM and inventory management solution",
    category: "Custom Software",
    technologies: ["Next.js", "PostgreSQL", "Prisma"]
  }
]
