"use client"

import Link from 'next/link'
import { MapPin, Calendar, ChevronLeft } from 'lucide-react'
import { useEffect } from 'react'
import GetInTouch from '../../_components/GetInTouch'
import ProjectGallery from '@/src/components/ProjectGallery'

import type { PublicProject } from '@/src/lib/projects'

const ProjectDetailClient = ({ project }: { project: PublicProject }) => {
  useEffect(() => {
    fetch('/api/analytics/project-view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: project.id }),
    }).catch(console.error)
  }, [project.id])

  return (
    <main id="main-content" className="relative min-h-screen pt-28 bg-[#0F1419]">
      <ProjectGallery key={project.id} title={project.mainTitle} images={project.images} videos={project.videos} detail />

      {/* Project Details Section */}
      <section className="relative px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          {/* Category Badge & Featured */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#2B353C] px-4 py-1.5 text-sm text-gray-300">
              {project.category}
            </span>
            {project.featured && (
              <span className="flex items-center gap-1.5 rounded-full bg-[#2B353C] px-4 py-1.5 text-sm text-gray-300">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Featured Project
              </span>
            )}
          </div>

          {/* Project Title */}
          <h2 className="mb-4 font-[family-name:var(--font-poppins)] text-3xl font-normal text-white sm:text-4xl md:text-5xl">
            {project.mainTitle}
          </h2>

          {/* Location & Date */}
          <div className="mb-8 flex flex-wrap items-center gap-4 text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>{project.date}</span>
            </div>
          </div>

          {/* Project Overview */}
          <div className="mb-12 rounded-[20px] bg-[#2B353C]/30 p-6 backdrop-blur-sm md:p-8">
            <h3 className="mb-4 text-xl font-semibold text-white">Project Overview</h3>
            <p className="leading-relaxed text-gray-300">{project.overview}</p>
          </div>

          {/* Statistics */}
          <div className="mb-12 grid grid-cols-3 gap-4 md:gap-6">
            {project.stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-[15px] bg-[#2B353C]/50 p-4 text-center backdrop-blur-sm md:p-6"
              >
                <div className="mb-2 font-[family-name:var(--font-outerion)] text-2xl font-normal text-white md:text-3xl lg:text-4xl">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Services Provided */}
          <div className="mb-12 rounded-[20px] bg-[#2B353C]/30 p-6 backdrop-blur-sm md:p-8">
            <h3 className="mb-6 text-xl font-semibold text-white">Services Provided</h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {project.services.map((service, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-[#0F1419] px-4 py-3 text-center text-sm text-gray-300 md:text-base"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Back to Projects Button */}
          <div className="text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#2B353C] px-6 py-3 text-white transition-all hover:bg-[#3B454C]"
            >
              <ChevronLeft className="h-5 w-5" />
              Back to Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Get In Touch Section */}
      <GetInTouch />
    </main>
  )
}

export default ProjectDetailClient
