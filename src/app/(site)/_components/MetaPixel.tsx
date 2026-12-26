'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const pixelId = '1114494358281563'

declare global {
  interface Window {
    fbq?: (command: string, event: string) => void
  }
}

export default function MetaPixel() {
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  const lastPage = useRef<string | null>(null)

  useEffect(() => {
    if (!ready || !window.fbq || lastPage.current === pathname) return
    lastPage.current = pathname
    window.fbq('track', 'PageView')
  }, [pathname, ready])

  return (
    <>
      <Script id="meta-pixel" onReady={() => setReady(true)}>
        {`!function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${pixelId}');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  )
}
