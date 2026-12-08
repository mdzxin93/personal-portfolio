import { engineeringProjects } from './work/projects'
import { SITE_URL } from './site-config'

export default function sitemap() {
  const now = new Date()

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...engineeringProjects.map((project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    })),
  ]
}
