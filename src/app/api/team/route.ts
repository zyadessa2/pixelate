import { Prisma } from '@prisma/client'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/lib/auth'
import prisma from '@/src/lib/prisma'
import { isTeamImage, type TeamMember } from '@/src/lib/team'
import { getTeam, teamId } from '@/src/lib/team-data'

function parseMembers(value: unknown): TeamMember[] | null {
  if (!Array.isArray(value)) return null

  const members: TeamMember[] = []
  const ids = new Set<string>()
  for (const item of value) {
    if (!item || typeof item !== 'object') return null

    const { id, name, position, image, visible } = item
    if (typeof id !== 'string' || !/^[\w-]+$/.test(id) || ids.has(id) ||
        typeof name !== 'string' || !name.trim() || typeof position !== 'string' || !position.trim() ||
        typeof image !== 'string' || !isTeamImage(image.trim()) || typeof visible !== 'boolean') {
      return null
    }

    ids.add(id)
    members.push({ id, name: name.trim(), position: position.trim(), image: image.trim(), visible })
  }
  return members
}

export async function GET() {
  if (!await getServerSession(authOptions)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { members, revision } = await getTeam()
    return NextResponse.json({ success: true, members, revision })
  } catch (error) {
    console.error('Error loading team:', error)
    return NextResponse.json({ success: false, error: 'Failed to load the team.' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  if (!await getServerSession(authOptions)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => null)
  const members = parseMembers(body?.members)
  const revision = body?.revision
  if (!members || !Number.isInteger(revision) || revision < 0) {
    return NextResponse.json({
      success: false,
      error: 'Enter a name, position, and valid image link for every member.',
    }, { status: 400 })
  }

  const conflict = () => NextResponse.json({
    success: false,
    error: 'The team changed in another session. Reload the page to review the latest changes.',
  }, { status: 409 })

  try {
    if (revision === 0) {
      await prisma.team.create({ data: { id: teamId, revision: 1, members } })
    } else {
      const result = await prisma.team.updateMany({
        where: { id: teamId, revision },
        data: { revision: { increment: 1 }, members: { set: members } },
      })
      if (!result.count) return conflict()
    }
    return NextResponse.json({ success: true, members, revision: revision + 1 })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') return conflict()
    console.error('Error saving team:', error)
    return NextResponse.json({ success: false, error: 'Failed to save the team.' }, { status: 500 })
  }
}
