import { useEffect, useState } from "react"

import { getAllBlockedDomains, getProtectionEnabled, PROTECTION_ENABLED_STORAGE_KEY, setProtectionEnabled } from "~lib/storage"

function IndexPopup() {
  const [blockedDomainCount, setBlockedDomainCount] = useState(0)
  const [protectionEnabled, setProtectionEnabledState] = useState(true)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const loadPopupState = async () => {
      const [blockedDomains, enabled] = await Promise.all([
        getAllBlockedDomains(),
        getProtectionEnabled()
      ])

      setBlockedDomainCount(blockedDomains.length)
      setProtectionEnabledState(enabled)
      setIsReady(true)
    }

    const handleStorageChange: Parameters<typeof chrome.storage.onChanged.addListener>[0] = (
      changes,
      areaName
    ) => {
      if (areaName !== "local") {
        return
      }

      if (PROTECTION_ENABLED_STORAGE_KEY in changes) {
        setProtectionEnabledState(changes[PROTECTION_ENABLED_STORAGE_KEY]?.newValue !== false)
      }
    }

    void loadPopupState()
    chrome.storage.onChanged.addListener(handleStorageChange)

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange)
    }
  }, [])

  const handleToggle = async () => {
    const nextValue = !protectionEnabled

    setProtectionEnabledState(nextValue)
    await setProtectionEnabled(nextValue)
  }

  const openOptionsPage = () => {
    void chrome.runtime.openOptionsPage()
  }

  return (
    <>
      <style>{`
        :root {
          color-scheme: dark;
          font-family: "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif;
          background:
            radial-gradient(circle at top, rgba(56, 189, 248, 0.18), transparent 32%),
            linear-gradient(180deg, #0f172a 0%, #020617 100%);
          color: #e2e8f0;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: transparent;
        }

        .popup-shell {
          width: 340px;
          padding: 18px;
        }

        .popup-card {
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          border: 1px solid rgba(148, 163, 184, 0.16);
          background: rgba(15, 23, 42, 0.88);
          box-shadow:
            0 20px 50px rgba(2, 6, 23, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(18px);
          transition:
            transform 180ms ease,
            box-shadow 180ms ease,
            border-color 180ms ease;
        }

        .popup-card:hover {
          transform: translateY(-1px);
          border-color: rgba(125, 211, 252, 0.2);
          box-shadow:
            0 24px 60px rgba(2, 6, 23, 0.56),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .popup-card::before {
          content: "";
          position: absolute;
          inset: -30% auto auto 55%;
          width: 180px;
          height: 180px;
          border-radius: 999px;
          background: rgba(56, 189, 248, 0.12);
          filter: blur(20px);
          pointer-events: none;
        }

        .popup-content {
          position: relative;
          padding: 22px;
        }

        .brand-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #f8fafc;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.03em;
        }

        .brand-mark {
          width: 14px;
          height: 14px;
          border-radius: 999px;
          background: linear-gradient(135deg, #38bdf8, #22c55e);
          box-shadow: 0 0 18px rgba(56, 189, 248, 0.42);
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 10px;
          border-radius: 999px;
          background: rgba(30, 41, 59, 0.72);
          color: ${protectionEnabled ? "#bbf7d0" : "#fecaca"};
          border: 1px solid ${protectionEnabled
            ? "rgba(34, 197, 94, 0.18)"
            : "rgba(248, 113, 113, 0.18)"};
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: color 160ms ease, border-color 160ms ease, background 160ms ease;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: ${protectionEnabled ? "#22c55e" : "#f87171"};
          box-shadow: 0 0 12px ${protectionEnabled
            ? "rgba(34, 197, 94, 0.45)"
            : "rgba(248, 113, 113, 0.45)"};
          transition: background 160ms ease, box-shadow 160ms ease;
        }

        .status-card {
          margin-top: 18px;
          padding: 18px;
          border-radius: 20px;
          background: rgba(30, 41, 59, 0.58);
          border: 1px solid rgba(148, 163, 184, 0.12);
        }

        .status-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }

        .status-copy {
          min-width: 0;
        }

        .status-label {
          color: #94a3b8;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .status-value {
          margin-top: 8px;
          color: #f8fafc;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.03em;
          transition: color 160ms ease;
        }

        .toggle {
          position: relative;
          width: 58px;
          height: 34px;
          border: 0;
          border-radius: 999px;
          background: ${protectionEnabled
            ? "linear-gradient(135deg, #38bdf8, #0ea5e9)"
            : "rgba(71, 85, 105, 0.9)"};
          cursor: pointer;
          transition:
            background 180ms ease,
            transform 140ms ease,
            box-shadow 180ms ease;
          box-shadow: ${protectionEnabled
            ? "0 10px 24px rgba(14, 165, 233, 0.28)"
            : "inset 0 1px 0 rgba(255, 255, 255, 0.06)"};
        }

        .toggle:hover {
          transform: translateY(-1px);
        }

        .toggle:focus-visible {
          outline: 2px solid #7dd3fc;
          outline-offset: 3px;
        }

        .toggle-thumb {
          position: absolute;
          top: 4px;
          left: ${protectionEnabled ? "28px" : "4px"};
          width: 26px;
          height: 26px;
          border-radius: 999px;
          background: #f8fafc;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.28);
          transition: left 180ms ease;
        }

        .metric-row {
          margin-top: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid rgba(148, 163, 184, 0.1);
        }

        .metric-label {
          color: #94a3b8;
          font-size: 14px;
        }

        .metric-value {
          color: #f8fafc;
          font-size: 16px;
          font-weight: 700;
        }

        .manage-button {
          margin-top: 16px;
          width: 100%;
          padding: 14px 16px;
          border-radius: 16px;
          border: 1px solid rgba(148, 163, 184, 0.16);
          background: rgba(15, 23, 42, 0.92);
          color: #e2e8f0;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
          transition:
            transform 140ms ease,
            border-color 160ms ease,
            background 160ms ease;
        }

        .manage-button:hover {
          transform: translateY(-1px);
          border-color: rgba(125, 211, 252, 0.24);
          background: rgba(30, 41, 59, 0.92);
        }

        .manage-button:focus-visible {
          outline: 2px solid #7dd3fc;
          outline-offset: 3px;
        }

        .footer-copy {
          margin-top: 12px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.5;
        }
      `}</style>

      <main className="popup-shell">
        <section className="popup-card">
          <div className="popup-content">
            <div className="brand-row">
              <div className="brand">
                <span className="brand-mark" />
                <span>StackShield</span>
              </div>

              <div className="status-pill">
                <span className="status-dot" />
                <span>{protectionEnabled ? "Active" : "Paused"}</span>
              </div>
            </div>

            <div className="status-card">
              <div className="status-top">
                <div className="status-copy">
                  <div className="status-label">Protection status</div>
                  <div className="status-value">
                    Protection: {protectionEnabled ? "Active" : "Inactive"}
                  </div>
                </div>

                <button
                  aria-label={
                    protectionEnabled ? "Turn protection off" : "Turn protection on"
                  }
                  aria-pressed={protectionEnabled}
                  className="toggle"
                  disabled={!isReady}
                  onClick={() => void handleToggle()}
                  type="button">
                  <span className="toggle-thumb" />
                </button>
              </div>

              <div className="metric-row">
                <span className="metric-label">Blocked domains</span>
                <span className="metric-value">{blockedDomainCount}</span>
              </div>
            </div>

            <button className="manage-button" onClick={openOptionsPage} type="button">
              Manage Blocklist
            </button>

            <div className="footer-copy">
              Focus protection runs locally in your browser with no cloud sync.
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default IndexPopup
