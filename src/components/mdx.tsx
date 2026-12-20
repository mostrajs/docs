import defaultMdxComponents from "fumadocs-ui/mdx"
import { DocsBody } from "fumadocs-ui/layouts/spacious/page"
import type { MDXComponents } from "mdx/types"
import { ApiResponse } from "@/components/api-reference/api-response"
import { ApiSection } from "@/components/api-reference/api-section"
import { ApiSectionExample } from "@/components/api-reference/api-section-example"
import { ApiSectionText } from "@/components/api-reference/api-section-text"
import { Property } from "@/components/api-reference/property"
import { PropertyList } from "@/components/api-reference/property-list"
import { Callout } from "@/components/callout"
import { CodeBlockTabs } from "@/components/code-block-tabs"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ApiResponse,
    ApiSection,
    ApiSectionExample,
    ApiSectionText,
    Callout,
    CodeBlockTabs,
    Property,
    PropertyList,
    ...components,
  } satisfies MDXComponents
}

// for the Fumadocs integration, `wrapper` gives the content its prose styles
export default getMDXComponents({ wrapper: DocsBody })
