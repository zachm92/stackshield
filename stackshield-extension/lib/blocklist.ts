export const BLOCKED_DOMAINS = [
  "pornhub.com",
  "xvideos.com",
  "xnxx.com",
  "redtube.com"
] as const

export const BLOCKED_PAGE_PATH = "tabs/blocked.html"
export const CUSTOM_DOMAINS_STORAGE_KEY = "customBlockedDomains"

export const normalizeDomain = (value: string) => {
  const trimmedValue = value.trim().toLowerCase()

  if (!trimmedValue) {
    return ""
  }

  const domainCandidate = trimmedValue.replace(/^https?:\/\//, "").split("/")[0]

  return domainCandidate.replace(/^\.+|\.+$/g, "")
}

export const isValidDomain = (value: string) =>
  /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value)

export const mergeBlockedDomains = (customDomains: string[]) =>
  Array.from(
    new Set([
      ...BLOCKED_DOMAINS,
      ...customDomains
        .map(normalizeDomain)
        .filter((domain) => domain.length > 0 && isValidDomain(domain))
    ])
  ).sort()

export const isBlockedHostname = (hostname: string, blockedDomains: string[]) =>
  blockedDomains.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
  )

export const isBlockedUrl = (value: string, blockedDomains: string[]) => {
  try {
    const { hostname, protocol } = new URL(value)

    if (!protocol.startsWith("http")) {
      return false
    }

    return isBlockedHostname(hostname.toLowerCase(), blockedDomains)
  } catch {
    return false
  }
}
