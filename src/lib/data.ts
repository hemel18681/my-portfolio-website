export const SITE_URL = 'https://hemel18681.netlify.app/'

/** Professional career start (July 2021). Experience is derived from this, never hard-coded. */
export const CAREER_START = new Date(2021, 6, 1)

/** Years of experience rounded DOWN to the nearest 0.5 (e.g. 5.3 -> 5, 4.7 -> 4.5), shown as "5+". */
export function getYearsOfExperience(now: Date = new Date()): number {
  const years = (now.getTime() - CAREER_START.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  return Math.max(0, Math.floor(years * 2) / 2)
}

export const profile = {
  name: 'Asif Uddin Ahmed Hemel',
  firstName: 'Asif',
  lastName: 'Hemel',
  title: 'Senior Software Engineer',
  tagline: 'Building enterprise-grade web applications with modern technologies',
  email: 'hemel18103112@gmail.com',
  location: 'Dhaka, Bangladesh',
  timezone: 'UTC+6',
  languages: ['English', 'Hindi', 'Bangla'],
  yearsOfExperience: getYearsOfExperience(),
  totalProjects: 25,
  branchesDeployed: 300,
  availability: 'open',
  resumeUrl: '/resume.pdf',
}

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/hemel18681', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/hemel18681', icon: 'linkedin' },
  { name: 'Upwork', url: 'https://www.upwork.com/freelancers/~01a47be791d9dd0b3c', icon: 'upwork' },
  { name: 'Facebook', url: 'https://www.facebook.com/hemel18681', icon: 'facebook' },
]
