import Image from 'next/image'
import { getImageUrl } from '@/src/lib/image-utils'

export default function TeamPhoto({ image, name, className, sizes }: {
  image: string
  name: string
  className: string
  sizes: string
}) {
  const src = image.startsWith('https://drive.google.com/') ? getImageUrl(image) : image
  return <Image src={src} alt={name} fill sizes={sizes} unoptimized={!src.startsWith('/')} className={className} />
}
