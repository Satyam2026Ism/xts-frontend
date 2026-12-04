import { useEffect } from 'react'

const SITE_ORIGIN = 'https://xclusivetalentsolutions.com'
const DEFAULT_IMAGE = `${SITE_ORIGIN}/assets/images/og-cover.jpg`

function setMetaTag(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    if (selector.includes('property="')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1]
      if (prop) el.setAttribute('property', prop)
    } else {
      const name = selector.match(/name="([^"]+)"/)?.[1]
      if (name) el.setAttribute('name', name)
    }
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export default function SeoHead({
  title,
  description,
  path = '/',
  jsonLd = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Xclusive Talent Solutions`
      : 'Xclusive Talent Solutions | Executive Search, Tech Staffing & Global EOR'
    const canonicalUrl = `${SITE_ORIGIN}${path}`

    document.title = fullTitle
    setMetaTag('meta[name="description"]', 'content', description)
    setMetaTag('meta[property="og:title"]', 'content', fullTitle)
    setMetaTag('meta[property="og:description"]', 'content', description)
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl)
    setMetaTag('meta[property="og:image"]', 'content', DEFAULT_IMAGE)
    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle)
    setMetaTag('meta[name="twitter:description"]', 'content', description)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    const existingScript = document.head.querySelector('script[data-route-ld="true"]')
    if (existingScript) existingScript.remove()

    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-route-ld', 'true')
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }

    return () => {
      const s = document.head.querySelector('script[data-route-ld="true"]')
      if (s) s.remove()
    }
  }, [title, description, path, jsonLd])

  return null
}
