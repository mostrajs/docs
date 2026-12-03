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
import { baseOptions } from "@/lib/layout.shared"

export interface DocsProps extends ProviderProps {
  tree: SerializedPageTree
  title: string
  toc: TOCItemType[]
  markdownUrl: string
  githubUrl: string
}

/**
 * The React island of docs pages, the content is passed as children.
 *
 * The page's description is left to its meta tags: a synced page opens with the same sentence.
 *
 * @param props - The page tree, the page's title, table of contents and links, and its content.
 * @returns The docs layout around the page.
 */
export function Docs({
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
      <DocsLayout
        {...baseOptions()}
        // The "Docs" link leads home-page visitors here; inside the docs it would only repeat the tree.
        links={[]}
        tree={data.tree}
        // Every tab is a Mostra package, so each one shows Mostra's sign, the favicon's "M".
        tabs={{
          transform: (tab) => ({
            ...tab,
            icon: (
              <img
                src="/icon-192.png"
                alt=""
                className="size-4 rounded-[3px]"
              />
            ),
          }),
        }}
      >
        <DocsPage toc={toc}>
          {/* 26px instead of Fumadocs' 28px, in step with the 15px docs text. */}
          <DocsTitle className="text-[1.625em]">{title}</DocsTitle>
          <div className="flex flex-row gap-2 items-center border-b pb-6">
            <MarkdownCopyButton markdownUrl={markdownUrl} />
            <ViewOptionsPopover
              markdownUrl={markdownUrl}
              githubUrl={githubUrl}
            />
          </div>
          {children}
        </DocsPage>
      </DocsLayout>
    </Provider>
  )
}
