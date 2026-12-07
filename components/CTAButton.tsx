import { useEffect, useRef, useState } from "react"
import { DOWNLOAD_EVENT, trackEvent } from "@utils/analytics/plausible"
import { AppleIcon, DropdownIcon, LinuxIcon, WinIcon } from "./Icons"

/** The release the buttons offer: names the installers and tags the Download event. */
const VERSION = "4.4.0"
const INSTALLERS_URL = "https://kubernetic.s3.amazonaws.com"

const OTHERS = [
  { os: "windows", text: "Download for Windows", icon: <WinIcon />, to: `${INSTALLERS_URL}/Kubernetic+Setup+${VERSION}.exe` },
  { os: "linux", text: "Download for Linux", icon: <LinuxIcon />, to: `${INSTALLERS_URL}/Kubernetic-${VERSION}.AppImage` },
]

/** The Desktop edition's download: macOS first, the other platforms behind the arrow. */
export default function CTAButton() {
  const [isOpen, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close the menu on a click outside it
  useEffect(() => {
    if (!isOpen) return
    const onClick = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [isOpen])

  return (
    <div ref={ref} className="relative inline-flex rounded-lg shadow-lg shadow-primary/20">
      <a href={`${INSTALLERS_URL}/Kubernetic-${VERSION}.dmg`} onClick={() => trackEvent(DOWNLOAD_EVENT, { os: "mac", version: VERSION })}
        className="inline-flex items-center rounded-l-lg bg-primary hover:bg-primary-hover px-5 py-3 font-semibold text-white hover:text-white transition-colors">
        <AppleIcon />
        Download for Mac
      </a>
      <button aria-label="Other platforms" aria-expanded={isOpen} onClick={() => setOpen(!isOpen)}
        className="inline-flex items-center rounded-r-lg border-l border-white/20 bg-primary hover:bg-primary-hover px-3 text-white cursor-pointer transition-colors">
        <DropdownIcon />
      </button>
      {isOpen && (
        <ul className="absolute left-0 top-full z-20 mt-2 w-full min-w-56 rounded-lg border border-line bg-panel p-1.5 text-left shadow-xl" aria-label="Other platforms">
          {OTHERS.map(o => (
            <li key={o.os}>
              <a href={o.to} onClick={() => trackEvent(DOWNLOAD_EVENT, { os: o.os, version: VERSION })}
                className="flex items-center w-full rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-white/10 hover:text-ink transition-colors">
                {o.icon}
                {o.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
