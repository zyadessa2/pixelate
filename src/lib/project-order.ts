import type { Prisma } from '@prisma/client'
import prisma from './prisma'

export const portfolioOrderId = 'portfolio'
export const newestProjectsFirst = [
  { createdAt: 'desc' },
  { id: 'desc' },
] satisfies Prisma.ProjectOrderByWithRelationInput[]

export function getSavedProjectOrder() {
  return prisma.projectOrder.findUnique({ where: { id: portfolioOrderId } })
}

export function orderPortfolioProjects<T extends { id: string; appendToPortfolio: boolean | null }>(
  newestFirst: T[],
  savedIds: string[],
): T[] {
  const projectsById = new Map(newestFirst.map((project) => [project.id, project]))
  const saved: T[] = []

  for (const id of savedIds) {
    const project = projectsById.get(id)
    if (project) {
      saved.push(project)
      projectsById.delete(id)
    }
  }

  const existing: T[] = []
  const added: T[] = []
  for (const project of projectsById.values()) {
    if (project.appendToPortfolio) added.push(project)
    else existing.push(project)
  }

  return [...saved, ...existing, ...added.reverse()]
}
