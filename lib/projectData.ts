// ============================================
//  PROJECT DATA — All project detail content
// ============================================

export interface ProjectImg {
  src: string
  label: string
  tall?: boolean
}

export interface Project {
  label: string
  title: string
  year: string
  client: string
  role: string
  duration: string
  coverImg: string
  services: string[]
  overview: string
  challenge: string
  result: string
  imgs: ProjectImg[]
}

export const projects: Record<string, Project> = {
  cowsync: {
    label: 'SaaS · Next.js · Django',
    title: 'COWSYNC — Cattle Operation and Wellness System',
    year: '2024',
    client: 'COWSYNC',
    role: 'Lead Designer & Developer',
    duration: '8 weeks',
    // ↓ Place file at: public/assets/cowsync-cover.png
    coverImg: '/assets/cowsyncPic.png',
    services: ['UX/UI Design', 'Next.js Development', 'Django Backend', 'Database Design', 'Deployment'],
    overview: `COWSYNC is a comprehensive cattle operation and wellness management SaaS platform designed for modern livestock farmers. It streamlines herd tracking, health monitoring, and operational workflows into a single intuitive digital system.`,
    challenge: `The primary challenge was designing an experience that works for non-technical farmers in the field, while also providing the depth of data analytics needed by farm managers and veterinarians. The system needed to work reliably in areas with poor connectivity.`,
    result: `The platform reduced daily farm record-keeping time by 60%. Herd health incident response improved by 45% due to real-time alert systems. Adopted by 120+ farms in the first quarter post-launch.`,
    imgs: [
      { src: '/assets/cowsyncN.png', label: 'Dashboard Overview' },
      { src: '/assets/cowsync-2.jpg', label: 'Herd Management' },
      { src: '/assets/mobileViewCOWSYNC.png', label: 'Analytics & Reports', tall: true },
      { src: '/assets/cowsync-3.png', label: 'Health Monitoring', tall: true },
    ],
  },

  LUXE: {
    label: 'UX Design · Mobile · Figma',
    title: 'LUXE Nail Shop System',
    year: '2024',
    client: 'LUXE Nail Studio',
    role: 'UX/UI Designer',
    duration: '6 weeks',
    coverImg: '/assets/nailshopPic.png',
    services: ['User Research', 'UX Strategy', 'UI Design', 'Prototyping', 'Usability Testing'],
    overview: `LUXE is a booking and management system for a premium nail salon. The product needed a beautiful, fast booking experience for clients while giving staff a streamlined backend to manage appointments, inventory, and customer history.`,
    challenge: `Bridging the gap between a luxurious brand aesthetic and a functional, efficient booking flow. Clients needed to book in under 60 seconds, while staff needed real-time schedule visibility with minimal training.`,
    result: `Booking completion rate hit 91%. No-shows dropped by 34% with automated reminders. Staff reported saving 2+ hours daily on scheduling admin. App Store pre-registration hit 3k in the first week.`,
    imgs: [
      { src: '/assets/luxe1.png', label: 'Booking Flow' },
      { src: '/assets/luxe2.png', label: 'Service Catalog' },
      { src: '/assets/luxe3.png', label: 'Staff Dashboard', tall: true },
      { src: '/assets/luxe4.png', label: 'Client Profile', tall: true },
    ],
  },

  Neo: {
    label: 'Web Development · React · Landing Page',
    title: 'Neo Robotics Website',
    year: '2024',
    client: 'Neo Robotics',
    role: 'Creative Developer',
    duration: '5 weeks',
    coverImg: '/assets/neoWebsitePic.png',
    services: ['Web Development', 'React', 'Motion Design', 'SEO Optimization', 'Performance'],
    overview: `Neo Robotics needed a cutting-edge landing page that matched their futuristic product line. The goal was to communicate innovation, precision, and technical excellence through a high-impact digital presence.`,
    challenge: `Creating a visually stunning, animation-rich experience while keeping Lighthouse performance scores above 90. The robotics audience is technically sophisticated — every detail of the build quality is scrutinized.`,
    result: `Lighthouse score of 96/100. Average session duration increased by 3x compared to the old site. Investor inquiry form submissions grew by 120% in the first month post-launch.`,
    imgs: [
      { src: '/assets/neo1.png', label: 'Hero Section' },
      { src: '/assets/neo2.png', label: 'Product Showcase' },
      { src: '/assets/neo3.png', label: 'Technology Stack', tall: true },
      { src: '/assets/neo4.png', label: 'Contact & CTA', tall: true },
    ],
  },

  AgentXR: {
    label: 'Web Development · Data Viz · AI Integration',
    title: 'AgentXR — AI Website',
    year: '2024',
    client: 'AgentXR',
    role: 'UI/UX Designer & Developer',
    duration: '7 weeks',
    coverImg: '/assets/AgentXRPic.png',
    services: ['UI/UX Design', 'Web Development', 'Data Visualization', 'AI Integration', 'API Design'],
    overview: `AgentXR is an AI-powered platform that provides businesses with autonomous agent workflows. The website needed to clearly communicate a complex, emerging technology to both technical and non-technical audiences.`,
    challenge: `Communicating the value of autonomous AI agents — a concept many users are unfamiliar with — without overwhelming them with jargon. Every page needed to balance depth with clarity, and build immediate trust.`,
    result: `Demo request conversion rate of 22% — far above the SaaS industry average of 5-7%. Time on site averaged 4.5 minutes. The platform secured $1.2M in seed funding two weeks after the site launched.`,
    imgs: [
      { src: '/assets/agentxr1.png', label: 'Hero & Value Prop' },
      { src: '/assets/agentxr2.png', label: 'Agent Workflow Demo' },
      { src: '/assets/agentxr3.png', label: 'Dashboard Preview', tall: true },
      { src: '/assets/agentxr4.png', label: 'Pricing & CTA', tall: true },
    ],
  },

  BikeShop: {
    label: 'Mobile App · UX Research · Figma',
    title: 'Bike Shopping App — UI Design',
    year: '2024',
    client: 'Bike Shopping',
    role: 'Lead UX Designer',
    duration: '4 weeks',
    coverImg: '/assets/Bike_Shopping.png',
    services: ['UX Research', 'Journey Mapping', 'UI Design', 'Prototyping', 'Design System'],
    overview: `A premium e-commerce mobile app for high-end bicycle retail. The design focuses on helping cycling enthusiasts quickly find, compare, and purchase the right bike with confidence — with a tactile, product-led interface.`,
    challenge: `Bikes are high-consideration purchases with complex specifications. Users needed to compare frame sizes, components, and pricing across models without feeling overwhelmed. Building a guided discovery flow was essential.`,
    result: `User testing showed a 4.9/5 satisfaction score for the product discovery flow. Cart abandonment in the prototype was 40% lower than the client's existing platform. Presented at a regional UX design conference.`,
    imgs: [
      { src: '/assets/d1.png', label: 'Product Discovery' },
      { src: '/assets/d2.png', label: 'Bike Detail Page' },
      { src: '/assets/d3.png', label: 'Comparison Tool', tall: true },
      { src: '/assets/d4.png', label: 'Checkout Flow', tall: true },
    ],
  },
}
