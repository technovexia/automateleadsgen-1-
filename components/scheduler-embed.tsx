"use client"

type Provider = "calendly" | "tidycal"

type Props = {
  provider?: Provider
  url?: string
  height?: number
}

export function SchedulerEmbed({
  provider = (process.env.NEXT_PUBLIC_SCHEDULER_PROVIDER as Provider) || "calendly",
  url = process.env.NEXT_PUBLIC_SCHEDULER_URL || "https://calendly.com/your-handle/intro-call-15",
  height = 740,
}: Props) {
  if (!url) {
    return (
      <div className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
        Scheduler URL not configured. Set NEXT_PUBLIC_SCHEDULER_URL.
      </div>
    )
  }

  const common = "w-full rounded-lg border bg-background"

  if (provider === "tidycal") {
    // TidyCal supports direct iframe embed to event page
    return (
      <iframe src={url} title="Schedule a meeting (TidyCal)" className={common} style={{ height }} loading="lazy" />
    )
  }

  // Default: Calendly simple iframe. Works without external script.
  // Example URL: https://calendly.com/your-handle/intro-call-15
  // You can append params like ?hide_event_type_details=1&hide_gdpr_banner=1
  const calendlySrc = url

  return (
    <iframe
      src={calendlySrc}
      title="Schedule a meeting (Calendly)"
      className={common}
      style={{ height }}
      loading="lazy"
    />
  )
}
