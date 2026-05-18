import {
  BLOCKED_DOMAINS,
  CUSTOM_DOMAINS_STORAGE_KEY,
  mergeBlockedDomains,
  normalizeDomain,
  isValidDomain
} from "~lib/blocklist"

const getStorageArea = () => chrome.storage.local
export const PROTECTION_ENABLED_STORAGE_KEY = "protectionEnabled"

export const getCustomBlockedDomains = async () => {
  const result = await getStorageArea().get(CUSTOM_DOMAINS_STORAGE_KEY)
  const storedDomains = result[CUSTOM_DOMAINS_STORAGE_KEY]

  if (!Array.isArray(storedDomains)) {
    return []
  }

  return storedDomains
    .map(normalizeDomain)
    .filter((domain) => domain.length > 0 && isValidDomain(domain))
}

export const saveCustomBlockedDomains = async (domains: string[]) => {
  const uniqueDomains = Array.from(
    new Set(
      domains
        .map(normalizeDomain)
        .filter((domain) => domain.length > 0 && isValidDomain(domain))
    )
  ).sort()

  await getStorageArea().set({
    [CUSTOM_DOMAINS_STORAGE_KEY]: uniqueDomains
  })

  return uniqueDomains
}

export const addCustomBlockedDomain = async (domain: string) => {
  const normalizedDomain = normalizeDomain(domain)

  if (!isValidDomain(normalizedDomain)) {
    throw new Error("Enter a valid domain like example.com")
  }

  const currentDomains = await getCustomBlockedDomains()

  if ([...BLOCKED_DOMAINS, ...currentDomains].includes(normalizedDomain)) {
    throw new Error("That domain is already on your blocked list")
  }

  return saveCustomBlockedDomains([...currentDomains, normalizedDomain])
}

export const removeCustomBlockedDomain = async (domain: string) => {
  const normalizedDomain = normalizeDomain(domain)
  const currentDomains = await getCustomBlockedDomains()

  return saveCustomBlockedDomains(
    currentDomains.filter((currentDomain) => currentDomain !== normalizedDomain)
  )
}

export const getAllBlockedDomains = async () =>
  mergeBlockedDomains(await getCustomBlockedDomains())

export const getProtectionEnabled = async () => {
  const result = await getStorageArea().get(PROTECTION_ENABLED_STORAGE_KEY)

  return result[PROTECTION_ENABLED_STORAGE_KEY] !== false
}

export const setProtectionEnabled = async (enabled: boolean) => {
  await getStorageArea().set({
    [PROTECTION_ENABLED_STORAGE_KEY]: enabled
  })

  return enabled
}
