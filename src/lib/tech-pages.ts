/**
 * One page per stack under /hire. Every claim here comes from the home page
 * (case studies, apps, tools) so the hire pages never say more than the site does.
 */

export interface Proof {
  text: string
  href: string
}

export interface TechPage {
  slug: string
  /** Short name of the role, used in lists and breadcrumbs. */
  role: string
  /** The <title> tag. */
  title: string
  /** The meta description and the summary in lists. */
  description: string
  /** Page heading, with the highlighted part in `em`. */
  h1: [string, string]
  lede: string
  builds: string[]
  proof: Proof[]
  serviceType: string
  keywords: string[]
}

const bank = { text: 'Banking platform for 300+ branches, more than 200% faster (Angular, .NET Core, Dapper)', href: '/#case-bank' }
const files = { text: 'Cloud file manager rebuilt end to end, about 2.2 times faster (Angular, Node.js, AWS)', href: '/#case-files' }
const work = { text: 'Five client case studies: banking, business software, asset management, cloud storage, social media', href: '/#work' }

export const techPages: TechPage[] = [
  {
    slug: 'full-stack',
    role: 'Full-Stack Developer',
    title: 'Hire a Senior Full-Stack Developer (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel, a senior full-stack engineer in Dhaka building since July 2021: Angular, React and Next.js front ends, Node.js, NestJS and .NET back ends, on AWS. Remote contract or freelance, available now.',
    h1: ['Hire a senior ', 'full-stack developer'],
    lede: 'I build products from the first screen to AWS: web apps, dashboards, APIs, and native Android and iPhone apps. I work remotely, on contract or freelance, from Dhaka (UTC+6).',
    builds: [
      'Web apps and dashboards in Angular, React and Next.js',
      'APIs and services in Node.js, NestJS and .NET',
      'Data in PostgreSQL, MySQL, MongoDB and Redis',
      'Hosting on AWS with Docker and GitHub Actions',
      'Native Android and iPhone apps in Kotlin and SwiftUI',
    ],
    proof: [
      work,
      { text: 'Twelve apps I built on my own, all live', href: '/#own-apps' },
      { text: 'Kickstand: SaaS starter kit with sign-up, teams, roles and Stripe billing (NestJS, Next.js, Postgres)', href: 'https://kickstand-demo.vercel.app' },
    ],
    serviceType: 'Full-stack web development',
    keywords: ['full-stack developer', 'hire full-stack developer', 'remote full-stack developer', 'freelance full-stack developer Bangladesh'],
  },
  {
    slug: 'nodejs',
    role: 'Node.js Developer',
    title: 'Hire a Node.js Developer for APIs and AWS (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel for Node.js and NestJS back ends: APIs, services on AWS and event-driven systems with SQS, SNS and Lambda. Senior engineer, remote contract or freelance, available now.',
    h1: ['Hire a ', 'Node.js developer'],
    lede: 'I build Node.js and NestJS services for real products and run them on AWS. At Enosis Solutions the products I work on run on Node.js services on AWS.',
    builds: [
      'REST APIs and services in Node.js and NestJS',
      'Event-driven systems with API Gateway, SQS, SNS and Lambda',
      'PostgreSQL, MongoDB and Redis, including SQL to NoSQL moves',
      'Docker images and GitHub Actions pipelines',
    ],
    proof: [
      files,
      { text: 'Led a SQL to NoSQL move that made responses 70% faster', href: '/#story' },
      { text: 'Waybill: event-driven order system on AWS, set up with Terraform', href: 'https://waybill-orders-demo.vercel.app' },
    ],
    serviceType: 'Node.js back-end development',
    keywords: ['Node.js developer', 'hire Node.js developer', 'NestJS developer', 'Node.js AWS developer', 'remote Node.js developer'],
  },
  {
    slug: 'nestjs',
    role: 'NestJS Developer',
    title: 'Hire a NestJS Developer (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel for NestJS back ends with Postgres: APIs, auth, teams and billing, AI features with pgvector. Senior full-stack engineer, remote contract or freelance, available now.',
    h1: ['Hire a ', 'NestJS developer'],
    lede: 'I build NestJS back ends with Postgres, paired with Next.js front ends, and ship them live. Two of my own products show the whole stack, live.',
    builds: [
      'NestJS APIs with Postgres',
      'Sign-up, teams, roles and billing for SaaS products',
      'AI features: answers from your own documents with pgvector',
      'Next.js front ends on top',
    ],
    proof: [
      { text: 'Docent: AI chatbot that answers from your documents and shows the source passage (NestJS, Next.js, Postgres with pgvector)', href: 'https://docent-ai-demo.vercel.app' },
      { text: 'Kickstand: SaaS starter kit with sign-up, teams, roles and Stripe billing (NestJS, Next.js, Postgres)', href: 'https://kickstand-demo.vercel.app' },
    ],
    serviceType: 'NestJS back-end development',
    keywords: ['NestJS developer', 'hire NestJS developer', 'NestJS Postgres', 'remote NestJS developer'],
  },
  {
    slug: 'aws',
    role: 'AWS Cloud Engineer',
    title: 'Hire an AWS Developer for Serverless and Node.js (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel for AWS work: Lambda, API Gateway, SQS, SNS, EC2, S3, CloudFront and RDS, with Docker and GitHub Actions. Senior engineer, remote contract or freelance, available now.',
    h1: ['Hire an ', 'AWS developer'],
    lede: 'I put products on AWS and keep them running: serverless and event-driven back ends, Node.js services, and the pipelines that ship them.',
    builds: [
      'Serverless and event-driven back ends with API Gateway, SQS, SNS and Lambda',
      'EC2, S3, CloudFront and RDS',
      'Infrastructure as code with Terraform',
      'Docker images and GitHub Actions pipelines',
    ],
    proof: [
      { text: 'Waybill: event-driven order system on AWS with API Gateway, SQS, SNS and Lambda, set up with Terraform', href: 'https://waybill-orders-demo.vercel.app' },
      files,
      { text: 'Asset management platform with Node.js services on AWS', href: '/#work' },
    ],
    serviceType: 'AWS cloud development',
    keywords: ['AWS developer', 'hire AWS developer', 'AWS Lambda developer', 'serverless developer', 'remote AWS engineer'],
  },
  {
    slug: 'nextjs',
    role: 'Next.js Developer',
    title: 'Hire a Next.js Developer (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel to build Next.js sites and apps: product sites, SaaS dashboards and AI features, with NestJS or Node.js back ends. Senior engineer, remote contract or freelance, available now.',
    h1: ['Hire a ', 'Next.js developer'],
    lede: 'I build Next.js sites and apps and ship them live, from product sites to full SaaS front ends.',
    builds: [
      'Product and showcase sites in Next.js',
      'SaaS dashboards with sign-up, teams and billing',
      'AI features such as answers from your own documents',
      'NestJS or Node.js back ends behind them',
    ],
    proof: [
      { text: 'Epoch AI Learning: study site for a 36-week AI engineering plan, built with Next.js 15', href: 'https://epoch-ai-learning.vercel.app' },
      { text: 'Kinora: IPTV player with a Next.js site', href: 'https://kinora-iptv.vercel.app' },
      { text: 'Shardwise: system design learning site with sign-in, built with Next.js and Postgres', href: 'https://shardwise-system.vercel.app' },
      { text: 'Docent and Kickstand: NestJS, Next.js and Postgres', href: '/#own-apps' },
    ],
    serviceType: 'Next.js web development',
    keywords: ['Next.js developer', 'hire Next.js developer', 'freelance Next.js developer', 'remote Next.js developer'],
  },
  {
    slug: 'react',
    role: 'React Developer',
    title: 'Hire a React Developer (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel for React and Next.js front ends, speed fixes for slow React apps, and React Native. Senior full-stack engineer, remote contract or freelance, available now.',
    h1: ['Hire a ', 'React developer'],
    lede: "I build React and Next.js front ends, and I find what's slowing a React app, fix it, and show you the before and after numbers.",
    builds: [
      'React and Next.js front ends in TypeScript',
      'Speed fixes for slow React apps, with before and after numbers',
      'React Native for mobile',
      'Node.js or NestJS back ends behind them',
    ],
    proof: [
      { text: 'Docent and Kickstand: Next.js front ends on NestJS and Postgres', href: '/#own-apps' },
      { text: 'Epoch AI Learning, built with Next.js 15', href: 'https://epoch-ai-learning.vercel.app' },
      work,
    ],
    serviceType: 'React front-end development',
    keywords: ['React developer', 'hire React developer', 'freelance React developer', 'remote React developer'],
  },
  {
    slug: 'angular',
    role: 'Angular Developer',
    title: 'Hire an Angular Developer for Enterprise Apps (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel for Angular with RxJS, NgRx and Signals: faster screens, upgrades and rebuilt enterprise apps in banking, asset management and cloud storage. Remote contract or freelance, available now.',
    h1: ['Hire an ', 'Angular developer'],
    lede: 'Every one of my five client case studies is an Angular product. I rebuild slow screens, upgrade old Angular apps and keep state clean with RxJS, NgRx and Signals.',
    builds: [
      'Enterprise Angular apps with RxJS, NgRx and Signals',
      'Speed work on slow screens, with before and after numbers',
      'Framework upgrades and rebuilt screens for older apps',
      'Maps, forecasts, file managers and dashboards',
    ],
    proof: [
      bank,
      files,
      { text: "Leading an Angular rework that aims for 30 to 40% faster screens", href: '/#story' },
    ],
    serviceType: 'Angular front-end development',
    keywords: ['Angular developer', 'hire Angular developer', 'Angular NgRx developer', 'enterprise Angular developer', 'remote Angular developer'],
  },
  {
    slug: 'dotnet',
    role: '.NET Developer',
    title: 'Hire a .NET Developer for ASP.NET Core and C# (Remote) | Asif Hemel',
    description:
      'Hire Asif Hemel for .NET and ASP.NET Core back ends in C#, with Entity Framework and Dapper: faster data access and reports you can trust. Remote contract or freelance, available now.',
    h1: ['Hire a ', '.NET developer'],
    lede: 'I started in .NET, redesigning a banking platform used by more than 300 branches. I work in ASP.NET Core and C#, with Entity Framework and Dapper where speed matters.',
    builds: [
      'ASP.NET Core back ends in C#',
      'Data access with Entity Framework and Dapper',
      'Reports whose totals match across every branch',
      'Angular front ends on top',
    ],
    proof: [
      bank,
      { text: 'Subscription tool for stock, pricing and HR, users grew 1.5% a month (Angular, .NET Core, Entity Framework)', href: '/#work' },
    ],
    serviceType: '.NET back-end development',
    keywords: ['.NET developer', 'hire .NET developer', 'ASP.NET Core developer', 'C# developer', 'remote .NET developer'],
  },
]

/** Questions every hire page answers, from the facts on the home page. */
export const faqs: { q: string; a: string }[] = [
  { q: 'Are you available now?', a: 'Yes. I take remote contract and freelance work, and I can start now.' },
  { q: 'Where are you based?', a: 'I am in Dhaka, Bangladesh, on UTC+6, and I work remotely.' },
  { q: 'What do you charge?', a: 'My rate is as per discussion. Tell me what you are building and I will reply with how I would approach it.' },
  { q: 'How do we start?', a: 'Email me at hemel18103112@gmail.com, or hire me on Upwork or Fiverr.' },
]
