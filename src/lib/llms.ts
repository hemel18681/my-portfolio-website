import { SITE_URL, profile, socialLinks, getYearsOfExperience } from '@/lib/data'
import { techPages } from '@/lib/tech-pages'

/**
 * Builds /llms.txt and /llms-full.txt, the plain-text profile that AI assistants
 * read. Everything here is also on the home page; keep the two in step when the
 * site changes.
 */

const base = SITE_URL.replace(/\/$/, '')
const years = `${getYearsOfExperience()}+`

interface App {
  name: string
  about: string
  site: string
  code?: string
}

/** "Apps I build on my own", in the order the site shows them. Code links only where the site shows one. */
export const apps: App[] = [
  { name: 'Kinora', about: 'IPTV player for Android phones and TVs in Kotlin, an iPhone app in SwiftUI, and a Next.js site.', site: 'https://kinora-iptv.vercel.app' },
  { name: 'Coin Slice', about: 'Private expense tracker for Android and iPhone, native in Kotlin with Compose and in SwiftUI. Spending, accounts, cards, loans and investments, with an encrypted backup to your own Google Drive.', site: 'https://coin-slice.vercel.app' },
  { name: 'HomeFlix', about: 'Streaming app for a home media network on iPhone, Android phone and TV, with a Windows app on the way.', site: 'https://homeflix-portfolio.vercel.app/en' },
  { name: 'Stackbook', about: 'Windows app for keeping project keys, commands and notes in encrypted vaults, built with Tauri.', site: 'https://stackbook-app.vercel.app' },
  { name: 'Epoch AI Learning', about: 'Study site for a 36-week plan to move into AI engineering, with a lesson path, weekly tasks and progress that stays in your browser. Built with Next.js 15.', site: 'https://epoch-ai-learning.vercel.app' },
  { name: 'Railway Chronicles', about: 'A scrolling story of Bangladesh Railway, from its start in 1862 to a look ahead at 2041.', site: 'https://railway-chronicles.vercel.app' },
  { name: 'Docent', about: 'AI chatbot that answers questions from your documents and shows the passage each answer came from. NestJS, Next.js and Postgres with pgvector.', site: 'https://docent-ai-demo.vercel.app', code: 'https://github.com/hemel18681/docent' },
  { name: 'Kickstand', about: 'SaaS starter kit with sign-up, teams, roles and Stripe billing, ready to build a product on. NestJS, Next.js and Postgres.', site: 'https://kickstand-demo.vercel.app', code: 'https://github.com/hemel18681/kickstand' },
  { name: 'Slotted', about: 'Booking app for appointments. Customers pick a service, a person and a time, and the team runs the day from a calendar.', site: 'https://slotted-booking-demo.vercel.app', code: 'https://github.com/hemel18681/slotted' },
  { name: 'Gleaner', about: 'Tracks prices and stock on websites and sends an alert to Slack or Discord when something changes.', site: 'https://gleaner-demo.vercel.app', code: 'https://github.com/hemel18681/gleaner' },
  { name: 'Waybill', about: 'Event-driven order system on AWS with API Gateway, SQS, SNS and Lambda, set up with Terraform.', site: 'https://waybill-orders-demo.vercel.app', code: 'https://github.com/hemel18681/waybill' },
]

interface Case {
  title: string
  industry: string
  when: string
  problem: string
  part: string
  how: string
  result: string
  stack: string
}

/** "Work I'm proud of": client products, told by industry only (names, screens and links stay private). */
const cases: Case[] = [
  {
    title: 'Banking platform for 300+ branches',
    industry: 'Banking',
    when: 'Implevista, Jul 2021 to Nov 2022',
    problem: 'Client funds, deposits, loans and DPS savings schemes ran across 300+ branches, and the system needed to be faster with reports staff could trust.',
    part: 'Redesigned the software as a junior engineer in a team of 6.',
    how: 'Redesigned the screens in Angular and the data access behind them in .NET Core, using Dapper for direct SQL where speed mattered most, and reworked the reports so their totals matched across all 300+ branches.',
    result: 'More than 200% faster, with accurate reports across every branch.',
    stack: 'Angular, .NET Core, Dapper, SQL',
  },
  {
    title: 'Subscription tool for stock, pricing and HR',
    industry: 'Business software',
    when: 'Implevista, Jul 2021 to Nov 2022',
    problem: 'Businesses needed one place to track product stock, prices, profit and loss, and their staff.',
    part: 'Built the subscription-based product management tool with its HR features, in a team of 6.',
    how: 'Built the product management screens in Angular on a .NET Core and Entity Framework back end, with HR features and financial tracking and analysis views.',
    result: 'Users grew 1.5% a month.',
    stack: 'Angular, .NET Core, Entity Framework, SQL',
  },
  {
    title: 'Asset management platform with maps and forecasts',
    industry: 'Asset management (oil, gas and petroleum clients)',
    when: 'Enosis Solutions, Dec 2022 to now',
    problem: 'Clients needed to sort and oversee their assets, see them on a map, and plan from past data.',
    part: 'Built the map tool for drawing elements and pulling area details, and a forecast that projects likely results from past data. Team of 8, as engineer and then senior.',
    how: 'Map tool in Angular, forecast from past years of data, state through NgRx and RxJS, with Node.js services on AWS behind it.',
    result: 'Area details about 35% more accurate, and forecasts about 50% better on the latest data.',
    stack: 'Angular, Node.js, TypeScript, SQL, NoSQL, AWS, RxJS, NgRx',
  },
  {
    title: 'Cloud file manager rebuilt for speed',
    industry: 'Cloud storage',
    when: 'Enosis Solutions, Dec 2022 to Feb 2025',
    problem: 'Clients kept their files in a cloud drive in the browser, and the file manager was slow to use.',
    part: 'Redesigned it end to end: folders, navigation, copy and paste, extraction, bookmarks, sharing and deletion. Team of 8.',
    how: 'Rebuilt the file manager in Angular and how each screen loads and updates, so every action answers quickly.',
    result: 'Responses about 2.2 times faster than the old file manager.',
    stack: 'Angular, Node.js, TypeScript, SQL, NoSQL, AWS, RxJS, NgRx',
  },
  {
    title: 'Social platform with streaming, fundraising and a shop',
    industry: 'Social media',
    when: 'Enosis Solutions, Dec 2022 to now',
    problem: 'A platform for follows, likes, comments, live streaming, fundraising and e-commerce that had to scale.',
    part: 'Senior engineer in a team of 4, working across the feed, live streaming, fundraising and the shop.',
    how: 'Screens in Angular with RxJS and NgRx, on Node.js services running on AWS.',
    result: 'Feed, live streaming, fundraising and a shop, in one product.',
    stack: 'Angular, Node.js, TypeScript, SQL, AWS, RxJS, NgRx',
  },
]

const story = [
  '2018 to 2021: studied Computer Science and Engineering at IUBAT. Honorable mention at the ICPC Dhaka Regional 2020 and NCPC 2020, won the IUBAT intra-university contest in 2021, edited a Bangla book of 55 contest problems with solutions. Award of Academic Excellence, ICT Olympiad award 2019, problem setter 2022.',
  'July 2021: first job at Implevista. Redesigned banking software used by more than 300 branches (over 200% faster), then built a subscription tool with HR features and an image editor.',
  'February 2022: with three co-authors, presented a deep learning approach to detecting human hostility in visual data as a talk at IW-FCV 2022, a computer vision workshop hosted from Hiroshima, Japan.',
  'December 2022: joined Enosis Solutions. Built a map tool and a forecasting feature for an asset management product, rebuilt a cloud file manager (about 2.2 times faster), fixed more than 100 bugs.',
  'December 2024: senior engineer. Leads projects and mentors the engineers on the team; led a SQL to NoSQL move that made responses 70% faster, and is leading an Angular rework that aims for 30 to 40% faster screens.',
  'Now: building LLM features into real web apps with APIs such as Gemini, and Python, on a set plan toward AI engineering roles.',
]

const tools = [
  ['Frontend', 'Angular, RxJS, NgRx, Signals, React, Next.js, TypeScript, Tailwind CSS'],
  ['Backend', '.NET and ASP.NET Core, C#, Entity Framework, Dapper, Node.js, NestJS'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, Redis, SQL to NoSQL migration'],
  ['Cloud', 'AWS (EC2, S3, Lambda, CloudFront, RDS), Docker, GitHub Actions, Vercel'],
  ['Mobile', 'Kotlin with Jetpack Compose, SwiftUI, React Native'],
  ['AI', 'Python, LLM APIs'],
]

const help = [
  "Make a slow app fast: find what's slowing an Angular, React or .NET app, fix it, and show the before and after numbers.",
  'Move an old system forward: framework upgrades, database migrations and rebuilt screens for systems that have grown hard to change.',
  'Build a product end to end: from the first screen to AWS, web apps, dashboards, and native Android and iPhone apps.',
]

const contact = () =>
  [
    `- Email: ${profile.email}`,
    ...socialLinks.map((l) => `- ${l.name}: ${l.url}`),
    `- Resume (PDF): ${base}/resume.pdf`,
  ].join('\n')

const hireLinks = () => techPages.map((p) => `- [${p.role}](${base}/hire/${p.slug})`).join('\n')

const appLines = () =>
  apps
    .map((a) => `- [${a.name}](${a.site}): ${a.about}${a.code ? ` Code: ${a.code}` : ''}`)
    .join('\n')

const header = () => `# ${profile.name}

> Senior full-stack engineer in Dhaka, Bangladesh, building since July 2021 (${years} years) and moving into AI engineering. Makes slow enterprise software fast. Angular, React, Node.js, NestJS, .NET and AWS. Available now for remote contract or freelance work.

- Also known as: Asif Hemel (handle hemel18681)
- Now: senior engineer at Enosis Solutions
- Based in: Dhaka, Bangladesh (UTC+6)
- Speaks: Bangla, English, Hindi
- Learning: AI engineering, German
- Work type: remote contract or freelance. Rate: as per discussion. Availability: available now
- Website: ${base}/
`

export function buildLlmsTxt(): string {
  return `${header()}
## How I can help
${help.map((h) => `- ${h}`).join('\n')}

## Work (client products, told by industry; names and links stay private)
${cases.map((c) => `- ${c.title} (${c.industry}, ${c.when}): ${c.result}`).join('\n')}

## Apps I build on my own (all live)
${appLines()}

## Hire by technology
${hireLinks()}

## Contact
${contact()}

## More
- Full profile: ${base}/llms-full.txt
- Home page: ${base}/
`
}

export function buildLlmsFullTxt(): string {
  return `${header()}
## Story
${story.map((s) => `- ${s}`).join('\n')}

## Work I'm proud of
Five products built in real teams at Enosis Solutions and Implevista. Client names, screens and links stay private, so each one is told by its industry, the problem, the part played and the result.

${cases
  .map(
    (c) => `### ${c.title}
- Industry: ${c.industry}
- When: ${c.when}
- Problem: ${c.problem}
- Part played: ${c.part}
- How: ${c.how}
- Result: ${c.result}
- Stack: ${c.stack}`,
  )
  .join('\n\n')}

## Apps I build on my own
Designed, built and shipped end to end, outside client work. All are live.

${appLines()}

## How I can help
${help.map((h) => `- ${h}`).join('\n')}

## What I reach for
${tools.map(([k, v]) => `- ${k}: ${v}`).join('\n')}

## What people say
Recommendations on LinkedIn (${socialLinks.find((l) => l.name === 'LinkedIn')?.url}) from S M Rabiul Islam (Co-Founder, Implevista), Isahaque Miah (Founder and CTO, Trillion Bits Limited) and Samia Rahman Misty (Machine Learning Engineer, ex Enosis Solutions).

## Hire by technology
${hireLinks()}

## Contact
${contact()}
`
}
