import { cache } from 'react'
import type { Prisma } from '@prisma/client'
import { prisma } from './prisma'
import { getSavedProjectOrder, newestProjectsFirst, orderPortfolioProjects } from './project-order'

// Public fields only. Dates and analytics stay out of client component props.
const projectSelect = {
  id: true, mainTitle: true, client: true, location: true, date: true,
  category: true, featured: true, overview: true, stats: true,
  services: true, images: true, videos: true, clientLogo: true,
} satisfies Prisma.ProjectSelect

export type PublicProject = Prisma.ProjectGetPayload<{ select: typeof projectSelect }>

export const getProjects = cache(async (limit?: number): Promise<PublicProject[]> => {
  const [projects, order] = await Promise.all([
    prisma.project.findMany({
      select: { ...projectSelect, appendToPortfolio: true },
      orderBy: newestProjectsFirst,
    }),
    getSavedProjectOrder(),
  ])

  const sortable = projects.map(({ appendToPortfolio, ...project }) => ({
    id: project.id, appendToPortfolio, project,
  }))
  return orderPortfolioProjects(sortable, order?.projectIds ?? [])
    .slice(0, limit)
    .map(({ project }) => project)
})

export const getProject = cache(async (id: string) => {
  if (!/^[a-f\d]{24}$/i.test(id)) return null
  return prisma.project.findUnique({ where: { id }, select: projectSelect })
})
