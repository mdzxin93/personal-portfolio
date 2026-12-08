import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import Script from 'next/script'
import './globals.css'
import { SITE_URL } from './site-config'

const siteUrl = SITE_URL

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mohammed Zain J | Full-Stack Developer, AI & Automation Developer',
    template: '%s | Mohammed Zain J',
  },
  description: 'Mohammed Zain J is a full-stack web developer and AI automation developer based in Mysuru, Karnataka, India. Explore React, TypeScript, Python, REST API, AI agent, LLM integration, video automation, and technical SEO projects.',
  applicationName: 'Mohammed Zain J',
  authors: [{ name: 'Mohammed Zain J', url: siteUrl }],
  creator: 'Mohammed Zain J',
  publisher: 'Mohammed Zain J',
  verification: {
    google: 'z0uZCuJzAeIqVKGtJfW2D7R3CQYlBvmLOlSFWTB389M',
  },
  keywords: [
    'Mohammed Zain J',
    'full-stack developer',
    'web developer',
    'React developer',
    'TypeScript developer',
    'JavaScript developer',
    'Python developer',
    'AI developer',
    'AI automation developer',
    'AI agent development',
    'agentic AI',
    'LLM integration',
    'REST API development',
    'technical SEO',
    'SEO specialist',
    'WordPress development',
    'video editing automation',
    'Mysuru developer',
    'Mysore web developer',
    'Karnataka developer',
    'Bengaluru developer',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Mohammed Zain J',
    title: 'Mohammed Zain J | Full-Stack Developer, AI & Automation Developer',
    description: 'Full-stack web development, AI agents and automation, LLM integrations, and technical SEO. Explore selected projects and engineering case studies.',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohammed Zain J | Full-Stack Developer & AI Automation Developer',
    description: 'Explore full-stack development, AI agent workflows, automation, and technical SEO projects by Mohammed Zain J.',
  },
  icons: {
    icon: '/about-portrait.webp',
    shortcut: '/about-portrait.webp',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mohammed Zain J',
  url: siteUrl,
  image: `${siteUrl}/about-portrait.webp`,
  description: 'Full-stack web developer and AI automation developer based in Mysuru, Karnataka, India, working with modern web technologies, AI agent workflows, LLM integrations, and technical SEO.',
  jobTitle: [
    'Full-Stack Web Developer',
    'AI Automation Developer',
    'Technical SEO Specialist',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mysuru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  knowsAbout: [
    'Full-stack web development',
    'React.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'REST API integration',
    'AI agent development',
    'Agentic AI automation',
    'Large language model integration',
    'Conversational AI',
    'Technical SEO',
    'WordPress',
    'FFmpeg',
    'Remotion',
    'Video editing automation',
  ],
  sameAs: [
    'https://github.com/mdzxin93',
    'https://www.linkedin.com/in/mohammed-zain-j-437987293/',
    'https://www.instagram.com/the_mohxmmed_zxin17/',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Mohammed Zain J',
  alternateName: ['Mohammed Zain', 'mohammedzainj.vercel.app'],
  url: siteUrl,
}

const themeBootstrap = `
  document.documentElement.dataset.theme = 'dark';
`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {themeBootstrap}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
