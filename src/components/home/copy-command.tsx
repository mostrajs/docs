import { useEffect, useState } from "react"

/** One way to run the command, such as the install command of one package manager. */
export type CommandOption = {
  /** The name on the option's button, such as `pnpm`. */
  label: string
  /** The command, as the visitor runs it. */
  command: string
}

/** The props of the command switch and its copy button. */
export type CopyCommandProps = {
  /** The options, the first one shown until the visitor picks another. */
  options: CommandOption[]
}

/** What the copy button last did: nothing yet, copied the command, or failed to. */
type CopyState = "idle" | "copied" | "failed"

/** How long the button says "Copied" or "Copy failed" before it goes back to "Copy". */
const RESET_DELAY_MS = 2000

const BUTTON_LABELS: Record<CopyState, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
}

/**
 * Shows a command in the variant the visitor picks, such as one per package manager, with a button
 * that copies it to the clipboard. Without JavaScript the first option stays as text the visitor can
 * select.
 *
 * @param props - The options.
 * @returns The switch, the command and its button.
 */
export function CopyCommand({ options }: CopyCommandProps) {
  const [selectedLabel, setSelectedLabel] = useState(options[0].label)
  const [state, setState] = useState<CopyState>("idle")
  const selected =
    options.find((option) => option.label === selectedLabel) ?? options[0]

  useEffect(() => {
    if (state === "idle") {
      return undefined
    }
    const timer = setTimeout(() => setState("idle"), RESET_DELAY_MS)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <div className="w-full max-w-md overflow-hidden rounded-lg border border-fd-border bg-fd-card text-left">
      <div
        role="group"
        aria-label="Package manager"
        className="flex gap-1 border-b border-fd-border px-2 pt-2"
      >
        {options.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={option.label === selected.label}
            className={`rounded-t-md px-3 py-1.5 font-mono text-xs transition-colors ${
              option.label === selected.label
                ? "border-b-2 border-fd-primary text-fd-foreground"
                : "text-fd-muted-foreground hover:text-fd-foreground"
            }`}
            onClick={() => {
              setSelectedLabel(option.label)
              setState("idle")
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3 px-4 py-2.5 font-mono text-sm">
        <span
          aria-hidden="true"
          className="select-none text-fd-muted-foreground"
        >
          $
        </span>
        <code className="flex-1 truncate">{selected.command}</code>
        <button
          type="button"
          aria-label={`Copy the command: ${selected.command}`}
          className="shrink-0 rounded-md px-2 py-1 font-sans text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          onClick={() => {
            navigator.clipboard.writeText(selected.command).then(
              () => setState("copied"),
              () => setState("failed")
            )
          }}
        >
          {BUTTON_LABELS[state]}
        </button>
        <span className="sr-only" role="status">
          {state === "idle" ? "" : BUTTON_LABELS[state]}
        </span>
      </div>
    </div>
  )
}
