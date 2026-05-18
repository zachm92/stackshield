import {
  BLOCKED_DOMAINS,
  BLOCKED_PAGE_PATH,
  CUSTOM_DOMAINS_STORAGE_KEY,
  isBlockedUrl,
  mergeBlockedDomains
} from "~lib/blocklist"
import {
  PROTECTION_ENABLED_STORAGE_KEY,
  getCustomBlockedDomains,
  getProtectionEnabled
} from "~lib/storage"

const blockedPageUrl = chrome.runtime.getURL(BLOCKED_PAGE_PATH)
let blockedDomains = [...BLOCKED_DOMAINS]
let protectionEnabled = true

const refreshBlockedDomains = async () => {
  blockedDomains = mergeBlockedDomains(await getCustomBlockedDomains())
}

const refreshProtectionEnabled = async () => {
  protectionEnabled = await getProtectionEnabled()
}

void refreshBlockedDomains()
void refreshProtectionEnabled()

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "local") {
    return
  }

  if (CUSTOM_DOMAINS_STORAGE_KEY in changes) {
    const nextValue = changes[CUSTOM_DOMAINS_STORAGE_KEY]?.newValue

    blockedDomains = mergeBlockedDomains(Array.isArray(nextValue) ? nextValue : [])
  }

  if (PROTECTION_ENABLED_STORAGE_KEY in changes) {
    protectionEnabled = changes[PROTECTION_ENABLED_STORAGE_KEY]?.newValue !== false
  }
})

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  if (details.frameId !== 0 || details.tabId === chrome.tabs.TAB_ID_NONE) {
    return
  }

  if (!protectionEnabled) {
    return
  }

  if (!isBlockedUrl(details.url, blockedDomains)) {
    return
  }

  void chrome.tabs.update(details.tabId, {
    url: blockedPageUrl
  })
})
