import prisma from './prisma'
import { initialTeam } from './team'

export const teamId = 'our-team'

export async function getTeam() {
  const team = await prisma.team.findUnique({ where: { id: teamId } })
  return team ?? { revision: 0, members: initialTeam }
}
