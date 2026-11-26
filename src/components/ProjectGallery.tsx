'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useState } from 'react'
import { getDriveVideoLinks } from '@/src/lib/drive-video'
import { getImageUrl } from '@/src/lib/image-utils'

export default function ProjectGallery({ title, images, videos, detail = false }: {
  title: string
  images: string[]
  videos: string[]
  detail?: boolean
}) {
  const [index, setIndex] = useState(0)
  const media = [
    ...images.map((src) => ({ type: 'image' as const, src })),
    ...videos.flatMap((url) => {
      const links = getDriveVideoLinks(url)
      return links ? [{ type: 'video' as const, ...links }] : []
    }),
  ]
  if (!media.length) media.push({ type: 'image', src: '/placeholder-image.jpg' })

  const current = media[index] ?? media[0]
  const previousIndex = (index - 1 + media.length) % media.length
  const nextIndex = (index + 1) % media.length
  const showingVideo = current.type === 'video'
  const height = detail ? 'h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]' : 'h-[300px] sm:h-[400px] md:h-[500px]'

  return (
    <div aria-label={`${title} media gallery`}>
      <div className={`relative w-full bg-black ${height}`}>
        {current.type === 'image' ? (
          <>
            <Image src={getImageUrl(current.src)} alt={`${title} — Photo ${index + 1}`} fill priority={index === 0}
              sizes={detail ? '100vw' : '(min-width: 1024px) 1024px, 100vw'} className="object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-black/40" />
          </>
        ) : (
          <iframe key={index} src={current.preview} title={`${title} — Video ${index - images.length + 1}`}
            allow="autoplay; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
        )}

        {detail && !showingVideo && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-12 text-center">
            <h1 className="font-[family-name:var(--font-outerion)] text-5xl font-normal text-white drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-8xl">{title}</h1>
          </div>
        )}
        {detail && showingVideo && <h1 className="sr-only">{title}</h1>}

        {media.length > 1 && !showingVideo && (
          <>
            <button type="button" onClick={() => setIndex(previousIndex)} aria-label="Previous media"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => setIndex(nextIndex)} aria-label="Next media"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70">
              <ChevronRight size={22} />
            </button>
            {detail && [previousIndex, nextIndex].map((previewIndex, side) => {
              const preview = media[previewIndex]
              return (
                <div key={side} className={`pointer-events-none absolute top-1/2 hidden h-24 w-16 -translate-y-1/2 overflow-hidden rounded-lg opacity-70 lg:block ${side === 0 ? 'left-20' : 'right-20'}`}>
                  {preview.type === 'image' ? (
                    <Image src={getImageUrl(preview.src)} alt="" fill sizes="64px" className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-black/60 text-white"><Play size={20} /></div>
                  )}
                </div>
              )
            })}
          </>
        )}

        {media.length > 1 && !showingVideo && (
          <div className="absolute bottom-4 left-1/2 flex max-w-[90%] -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-full bg-black/50 px-2">
            {media.map((item, slideIndex) => (
              <button type="button" key={slideIndex} onClick={() => setIndex(slideIndex)}
                aria-label={item.type === 'video' ? `Show video ${slideIndex - images.length + 1}` : `Show photo ${slideIndex + 1}`}
                aria-current={slideIndex === index ? 'true' : undefined}
                className="flex h-7 min-w-6 items-center justify-center px-1 text-white">
                {item.type === 'video' ? <Play size={13} /> : <span className={`h-2 rounded-full ${slideIndex === index ? 'w-6 bg-white' : 'w-2 bg-white/60'}`} />}
              </button>
            ))}
          </div>
        )}
      </div>

      {current.type === 'video' && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1a1f25] px-4 py-2 text-sm text-gray-200">
          {media.length > 1 && (
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setIndex(previousIndex)} aria-label="Previous media" className="rounded p-2 hover:bg-[#2B353C]"><ChevronLeft size={18} /></button>
              <span aria-live="polite">Video {index - images.length + 1} of {media.length - images.length}</span>
              <button type="button" onClick={() => setIndex(nextIndex)} aria-label="Next media" className="rounded p-2 hover:bg-[#2B353C]"><ChevronRight size={18} /></button>
            </div>
          )}
          <a href={current.view} target="_blank" rel="noopener noreferrer" className="ml-auto underline underline-offset-4 hover:text-white">Open in Google Drive</a>
        </div>
      )}
    </div>
  )
}
