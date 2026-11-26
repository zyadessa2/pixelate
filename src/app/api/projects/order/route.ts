import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/lib/auth'
import prisma from '@/src/lib/prisma'
import { portfolioOrderId } from '@/src/lib/project-order'

export async function PUT(request: Request) {
  if (!await getServerSession(authOptions)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => null)
  const ids: unknown = body?.ids
  if (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string' && /^[\da-f]{24}$/.test(id))) {
    return NextResponse.json({ success: false, error: 'Invalid project order.' }, { status: 400 })
  }

  try {
    const projects = await prisma.project.findMany({ select: { id: true } })
    const projectIds = new Set(ids)
    if (projectIds.size !== ids.length || projects.length !== ids.length ||
        !projects.every(({ id }) => projectIds.has(id))) {
      return NextResponse.json({
        success: false,
        error: 'The project list changed. Cancel and reload the list before reordering.',
      }, { status: 409 })
    }

    await prisma.projectOrder.upsert({
      where: { id: portfolioOrderId },
      create: { id: portfolioOrderId, projectIds: ids },
      update: { projectIds: ids },
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving project order:', error)
    return NextResponse.json({ success: false, error: 'Failed to save project order.' }, { status: 500 })
  }
}
