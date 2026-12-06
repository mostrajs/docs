/**
 * Finds the tab a key moves to, as the tabs pattern of WAI-ARIA sets it.
 *
 * @param key - The key.
 * @param index - The selected tab's place.
 * @param count - How many tabs there are.
 * @returns The tab's place, or `null` for any other key.
 */
const getTabIndexForKey = (
  key: string,
  index: number,
  count: number
): number | null => {
  switch (key) {
    case "ArrowRight":
      return (index + 1) % count
    case "ArrowLeft":
      return (index - 1 + count) % count
    case "Home":
      return 0
    case "End":
      return count - 1
    default:
      return null
  }
}

/**
 * Makes the tabs of a group work: a click or an arrow key selects a tab and shows its panel. A group may
 * sit in a panel of another one, so it takes only the tabs and panels that are its own.
 *
 * @param group - The element with `data-tabs` that holds the tabs and their panels.
 */
const startTabGroup = (group: Element): void => {
  const listOwn = <T extends Element>(selector: string): T[] =>
    [...group.querySelectorAll<T>(selector)].filter(
      (element) => element.closest("[data-tabs]") === group
    )
  const tabs = listOwn<HTMLButtonElement>('[role="tab"]')
  const panels = listOwn('[role="tabpanel"]')

  const select = (selected: number): void => {
    tabs.forEach((tab, index) => {
      tab.setAttribute("aria-selected", String(index === selected))
      tab.tabIndex = index === selected ? 0 : -1
    })
    panels.forEach((panel, index) =>
      panel.toggleAttribute("data-inactive", index !== selected)
    )
    // On a phone the row of tabs scrolls, so the selected one is brought into view.
    tabs[selected].scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index))
    tab.addEventListener("keydown", (event) => {
      const next = getTabIndexForKey(event.key, index, tabs.length)
      if (next === null) {
        return
      }
      event.preventDefault()
      select(next)
      tabs[next].focus()
    })
  })
}

// Runs on the first load and after every page change, as the site moves between pages without a reload.
document.addEventListener("astro:page-load", () =>
  document.querySelectorAll("[data-tabs]").forEach(startTabGroup)
)
