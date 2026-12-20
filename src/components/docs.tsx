import {
  type SerializedPageTree,
  useFumadocsLoader,
} from "fumadocs-core/source/client"
import type { TOCItemType } from "fumadocs-core/toc"
import { DocsLayout } from "fumadocs-ui/layouts/spacious"
import {
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/spacious/page"
import { Provider, type ProviderProps } from "@/components/provider"
import { baseOptions, type DocsSection } from "@/lib/layout.shared"
import { docsTabs } from "@/lib/navigation/constants/docs-tabs"

/** The switcher's tabs, each with Mostra's sign, the favicon's "M". */
const layoutTabs = docsTabs.map((tab) => ({
  ...tab,
  icon: <img src="/icon-192.png" alt="" className="size-4 rounded-[3px]" />,
}))

export interface DocsProps extends ProviderProps {
  section: DocsSection
  tree: SerializedPageTree
  title: string
  toc: TOCItemType[]
  markdownUrl: string
  githubUrl: string
}

/**
 * The React island of the docs and the tutorials, the content is passed as children.
 *
 * The page's description is left to its meta tags: a synced page opens with the same sentence.
 *
 * @param props - The section, the page tree, the page's title, table of contents and links, and its content.
 * @returns The docs layout around the page.
 */
export function Docs({
  section,
  tree,
  title,
  toc,
  markdownUrl,
  githubUrl,
  children,
  ...props
}: DocsProps) {
  const data = useFumadocsLoader({ tree })

  return (
    <Provider {...props}>
      <DocsLayout {...baseOptions(section)} tree={data.tree} tabs={layoutTabs}>
        <DocsPage toc={toc}>
          {/* The title and the page's actions share a row, the actions on the right. */}
          <div className="flex flex-row flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b pb-6">
            {/* 26px instead of Fumadocs' 28px, in step with the 15px docs text. */}
            <DocsTitle className="text-[1.625em]">{title}</DocsTitle>
            <div className="flex flex-row gap-1.5 items-center">
              <MarkdownCopyButton
                markdownUrl={markdownUrl}
                className="h-7 gap-1.5 px-2 py-0"
              />
              <ViewOptionsPopover
                markdownUrl={markdownUrl}
                githubUrl={githubUrl}
                className="h-7 gap-1.5 px-2 py-0"
              />
            </div>
          </div>
          {children}
        </DocsPage>
      </DocsLayout>
    </Provider>
  )
}
