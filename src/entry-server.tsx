import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSeoHeadTags,
  buildSitemapXml,
} from './data/seo'

export function renderApp(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

export function buildSeoArtifacts() {
  return {
    headTags: buildSeoHeadTags(),
    llmsTxt: buildLlmsTxt(),
    robotsTxt: buildRobotsTxt(),
    sitemapXml: buildSitemapXml(),
  }
}
