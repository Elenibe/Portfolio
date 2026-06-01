export interface Project {
  id: string
  title: string
  description: string
  fullDescription: string
  category: string
  image: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  features: string[]
  challenge?: string
  solution?: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'TaxiWheel - Ride Booking Platform',
    description: 'Complete ride booking platform with admin dashboard for managing drivers, transactions, and bookings',
    fullDescription: 'A comprehensive ride booking platform built with React and Express.js. Features an admin dashboard for complete fleet management, real-time ride tracking, and transaction monitoring.',
    category: 'Full Stack',
    image: '/images/taxiwheel.jpg',
    technologies: ['React', 'Express.js', 'MySQL', 'Tailwind CSS', 'JWT', 'Socket.io'],
    liveUrl: 'https://taxiwheel.vercel.app',
    githubUrl: '#',
    features: [
      'Admin dashboard with driver management',
      'Real-time transaction tracking',
      'Ride history and analytics',
      'Booking management system',
      'User authentication and authorization',
      'Real-time ride status updates'
    ],
    challenge: 'Implementing real-time tracking and managing concurrent ride requests efficiently',
    solution: 'Used Socket.io for real-time updates and implemented a queue system for ride allocation'
  },
    {
    id: '4',
    title: 'MultiVendor Telegram Commerce Platform',
    description: 'Complete e-commerce ecosystem with Telegram bot integration, multi-vendor support, and bilingual interface',
    fullDescription: 'Innovative multi-vendor platform where customers order via Telegram bots. Vendors get custom bot links after admin approval, featuring built-in messaging and bilingual support.',
    category: 'E-commerce',
    image: '/images/telegram-commerce.jpg',
    technologies: ['Node.js', 'Telegraf.js', 'PostgreSQL', 'Redis', 'AWS S3', 'Socket.io'],
    liveUrl: 'https://order-system-omega.vercel.app/',
    githubUrl: '#',
    features: [
      'Vendor registration with admin approval workflow',
      'Custom Telegram bot generation for each vendor',
      'Customer-vendor messaging system',
      'Multi-language support (Amharic & English)',
      'Order placement via Telegram bot interface',
      'Real-time order notifications',
      'Payment integration',
      'Vendor analytics dashboard',
      'Customer order history'
    ],
    challenge: 'Managing multiple Telegram bots and maintaining real-time conversations across vendors',
    solution: 'Built a centralized webhook system that routes messages to appropriate vendor bots with Redis-based session management'
  },
  {
    id: '2',
    title: 'OrgHierarchy - Organization Management System',
    description: 'Hierarchical organization management with CTE-powered pagination, drag-drop editing, and role-based access',
    fullDescription: 'Advanced organization hierarchy management system built with Next.js and PostgreSQL. Features infinite scroll pagination using Common Table Expressions (CTE) for optimal performance.',
    category: 'Enterprise',
    image: '/images/org-hierarchy.jpg',
    technologies: ['Next.js', 'PostgreSQL', 'Drizzle ORM', 'Hono', 'TypeScript', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    features: [
      'View, edit, and delete hierarchical structures',
      'CTE-powered pagination for large datasets',
      'Drag-and-drop hierarchy editing',
      'Add descriptions and metadata to nodes',
      'Role-based access control',
      'Real-time hierarchy visualization'
    ],
    challenge: 'Efficiently paginating hierarchical data without performance degradation',
    solution: 'Implemented recursive CTE queries in PostgreSQL for lightning-fast hierarchical data retrieval'
  },
  {
    id: '3',
    title: 'ShortURL Pro - Advanced URL Shortener',
    description: 'Feature-rich URL shortener with detailed analytics, geo-location tracking, device insights, and premium tiers',
    fullDescription: 'Professional URL shortening service with freemium model. Provides comprehensive analytics including click locations, device types, browsers, and time-based patterns.',
    category: 'SaaS',
    image: '/images/url-shortener.jpg',
    technologies: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'PostgreSQL', 'Redis', 'Chart.js'],
    liveUrl: '#',
    githubUrl: '#',
    features: [
      'Custom short URLs with alias support',
      'Detailed analytics dashboard',
      'Geolocation tracking (country/city level)',
      'Device and browser analytics',
      'Freemium model (Free, Pro, Premium tiers)',
      'QR code generation for short URLs',
      'API access for developers',
      'Link expiration and password protection'
    ],
    challenge: 'Handling millions of redirects efficiently while tracking analytics in real-time',
    solution: 'Used Cloudflare Workers at edge for sub-millisecond redirects and Redis for real-time analytics aggregation'
  }
]