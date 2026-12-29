import { useEffect } from "react"
import seo from "./seo.json"

function setAttribute(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value)
}

// Updates the tags that already exist in index.html, so none are duplicated
export function usePageMeta(page: keyof typeof seo.pages) {
  useEffect(() => {
    const { path, title, description } = seo.pages[page]
    const url = seo.siteUrl + path

    document.title = title
    setAttribute('meta[name="description"]', "content", description)
    setAttribute('link[rel="canonical"]', "href", url)
    setAttribute('meta[property="og:title"]', "content", title)
    setAttribute('meta[property="og:description"]', "content", description)
    setAttribute('meta[property="og:url"]', "content", url)
  }, [page])
}
