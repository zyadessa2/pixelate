import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/lib/auth'
import prisma from '@/src/lib/prisma'
import type { Prisma } from '@prisma/client'
import { getSavedProjectOrder, newestProjectsFirst, orderPortfolioProjects } from '@/src/lib/project-order'
import { normalizeDriveVideos } from '@/src/lib/drive-video'

// Force dynamic rendering
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// GET - Fetch all projects (public)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured')
    const category = searchParams.get('category')
    const limit = searchParams.get('limit')

    const where: Prisma.ProjectWhereInput = {}

    if (featured === 'true') {
      where.featured = true
    }

    if (category) {
      where.category = category
    }

    const [projects, order] = await Promise.all([
      prisma.project.findMany({ where, orderBy: newestProjectsFirst }),
      getSavedProjectOrder(),
    ])
    const ordered = orderPortfolioProjects(projects, order?.projectIds ?? [])
    const count = limit === null ? undefined : Number(limit)
    const data = count !== undefined && Number.isInteger(count) && count >= 0 ? ordered.slice(0, count) : ordered

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST - Create new project (protected)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const videos = normalizeDriveVideos(body.videos === undefined ? [] : body.videos)
    if (!videos) {
      return NextResponse.json({ success: false, error: 'Use Google Drive file links for videos.' }, { status: 400 })
    }

    const project = await prisma.project.create({
      data: {
        mainTitle: body.mainTitle,
        client: body.client,
        location: body.location,
        date: body.date,
        category: body.category,
        featured: body.featured || false,
        overview: body.overview,
        stats: body.stats || [],
        services: body.services || [],
        images: body.images || [],
        videos,
        appendToPortfolio: true,
        clientLogo: body.clientLogo
      }
    })

    return NextResponse.json({ success: true, data: project }, { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    )
  }
}
