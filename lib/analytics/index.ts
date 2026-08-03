import PostHog from "posthog-node"

export type AnalyticsEvent = {
  name: string
  props?: Record<string, unknown>
}

let posthog: PostHog | null = null
if (process.env.POSTHOG_API_KEY) {
  posthog = new PostHog(process.env.POSTHOG_API_KEY, {
    host: process.env.POSTHOG_HOST,
  })
}

export function track(event: AnalyticsEvent) {
  if (!posthog) {
    // no-op in dev
    console.log("analytics.track (noop)", event.name, event.props ?? {})
    return
  }
  try {
    const distinctId =
      (event.props && (event.props as any).distinctId) ?? "server"
    posthog.capture({
      distinctId,
      event: event.name,
      properties: event.props as any,
    })
  } catch (e) {
    console.error("analytics error", e)
  }
}
