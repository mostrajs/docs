import type { CommandOption } from "@/components/home/copy-command"
import { cmsPackage } from "@/lib/shared"

/** The command that installs the CMS, in each package manager a Medusa project uses. */
export const INSTALL_COMMAND_OPTIONS: CommandOption[] = [
  { label: "npm", command: `npm install ${cmsPackage.name}` },
  { label: "yarn", command: `yarn add ${cmsPackage.name}` },
  { label: "pnpm", command: `pnpm add ${cmsPackage.name}` },
]
