'use client'

import { X, MapPin, Calendar } from 'lucide-react'
import { useEffect } from 'react'
import type { PublicProject } from '@/src/lib/projects'
import ProjectGallery from './ProjectGallery'

export type Project = PublicProject

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
      
      // Track project view
      fetch('/api/analytics/project-view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: project.id })
      }).catch(console.error)
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [project])

  if (!project) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[25px] bg-[#0F1419] shadow-2xl scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 backdrop-blur-sm transition-all hover:bg-black/70"
          aria-label="Close"
        >
          <X className="h-6 w-6 text-white" />
        </button>

        <ProjectGallery key={project.id} title={project.mainTitle} images={project.images} videos={project.videos} />

        {/* Project Details */}
        <div className="p-6 sm:p-8 md:p-10">
          {/* Category Badge & Featured */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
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

          {/* Title */}
          <h3 className="mb-3 font-[family-name:var(--font-poppins)] text-2xl font-normal text-white sm:text-3xl md:text-4xl">
            {project.mainTitle}
          </h3>

          {/* Location & Date */}
          <div className="mb-6 flex flex-wrap items-center gap-4 text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>{project.date}</span>
            </div>
          </div>

          {/* Overview */}
          <div className="mb-6 rounded-[15px] bg-[#2B353C]/30 p-4 backdrop-blur-sm md:p-6">
            <h4 className="mb-2 text-lg font-semibold text-white">Project Overview</h4>
            <p className="leading-relaxed text-gray-300">{project.overview}</p>
          </div>

          {/* Statistics */}
          {project.stats && project.stats.length > 0 && (
            <div className="mb-6 grid grid-cols-3 gap-3 md:gap-4">
              {project.stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-[#2B353C]/50 p-3 text-center backdrop-blur-sm md:p-4"
                >
                  <div className="mb-1 font-[family-name:var(--font-poppins)] text-xl font-bold text-gray-300 md:text-2xl lg:text-3xl">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 md:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Services */}
          {project.services && project.services.length > 0 && (
            <div className="rounded-[15px] bg-[#2B353C]/30 p-4 backdrop-blur-sm md:p-6">
              <h4 className="mb-4 text-lg font-semibold text-white">Services Provided</h4>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
                {project.services.map((service, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-[#0F1419] px-3 py-2 text-center text-sm text-gray-300"
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
