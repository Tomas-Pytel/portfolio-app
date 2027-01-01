import { useEffect, useRef, useState } from "react"
import { Check, Copy, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const email = "tomas.pytel12@gmail.com"

/** Copies the email address and confirms it for 2 seconds */
export default function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Clipboard is blocked, open the email client instead
      window.location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <Button
        type="button"
        onClick={copyEmail}
        aria-label={`Skopírovať e-mail ${email}`}
        title="Skopírovať e-mail"
        className={cn(
          "grid h-auto px-6 py-3.5 font-bold hover:bg-primary/80",
          className
        )}
      >
        {/* Both labels share one cell, so the button keeps its width */}
        <span
          className={cn(
            "col-start-1 row-start-1 flex items-center gap-2",
            copied && "invisible"
          )}
        >
          <Mail />
          {email}
          <Copy className="ml-1 size-3.5 opacity-70" />
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 flex items-center justify-center gap-2",
            !copied && "invisible"
          )}
        >
          <Check />
          Skopírované
        </span>
      </Button>
      <span role="status" className="sr-only">
        {copied && "E-mail bol skopírovaný"}
      </span>
    </>
  )
}
