import { FormEvent, useEffect, useState } from "react"

import { BLOCKED_DOMAINS, normalizeDomain } from "~lib/blocklist"
import {
  addCustomBlockedDomain,
  getCustomBlockedDomains,
  removeCustomBlockedDomain
} from "~lib/storage"

function OptionsPage() {
  const [customDomains, setCustomDomains] = useState<string[]>([])
  const [newDomain, setNewDomain] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    void getCustomBlockedDomains().then(setCustomDomains)
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setErrorMessage("")
    setIsSaving(true)

    try {
      const nextDomains = await addCustomBlockedDomain(newDomain)

      setCustomDomains(nextDomains)
      setNewDomain("")
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to save that domain"
      )
    } finally {
      setIsSaving(false)
    }
  }

  const handleRemove = async (domain: string) => {
    setCustomDomains(await removeCustomBlockedDomain(domain))
  }

  return (
    <>
      <style>{`
        :root {
          color-scheme: dark;
          font-family: "Avenir Next", "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at top, rgba(56, 189, 248, 0.16), transparent 28%),
            #020617;
          color: #e2e8f0;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          min-height: 100vh;
          background: transparent;
        }

        .page {
          min-height: 100vh;
          padding: 32px 20px;
        }

        .shell {
          width: min(100%, 820px);
          margin: 0 auto;
          padding: 32px;
          border-radius: 28px;
          border: 1px solid rgba(148, 163, 184, 0.16);
          background: rgba(15, 23, 42, 0.84);
          box-shadow: 0 24px 80px rgba(2, 6, 23, 0.5);
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 999px;
          border: 1px solid rgba(125, 211, 252, 0.2);
          background: rgba(15, 23, 42, 0.92);
          color: #bae6fd;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .brand-mark {
          width: 12px;
          height: 12px;
          border-radius: 999px;
          background: linear-gradient(135deg, #38bdf8, #22c55e);
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.45);
        }

        .headline {
          margin: 24px 0 0;
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.05;
          letter-spacing: -0.04em;
          color: #f8fafc;
        }

        .subtext {
          margin: 14px 0 0;
          max-width: 42rem;
          color: #94a3b8;
          font-size: 18px;
          line-height: 1.6;
        }

        .grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 20px;
          margin-top: 28px;
        }

        .card {
          padding: 22px;
          border-radius: 22px;
          border: 1px solid rgba(148, 163, 184, 0.14);
          background: rgba(30, 41, 59, 0.55);
        }

        .card-title {
          margin: 0;
          color: #f8fafc;
          font-size: 20px;
        }

        .card-copy {
          margin: 10px 0 0;
          color: #94a3b8;
          line-height: 1.6;
        }

        .form {
          margin-top: 18px;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .input {
          flex: 1 1 260px;
          min-width: 0;
          padding: 14px 16px;
          border-radius: 14px;
          border: 1px solid rgba(148, 163, 184, 0.24);
          background: rgba(15, 23, 42, 0.92);
          color: #f8fafc;
          font: inherit;
        }

        .input::placeholder {
          color: #64748b;
        }

        .input:focus {
          outline: 2px solid rgba(56, 189, 248, 0.45);
          outline-offset: 2px;
        }

        .button {
          padding: 14px 18px;
          border: 0;
          border-radius: 14px;
          background: linear-gradient(135deg, #38bdf8, #0ea5e9);
          color: #082f49;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
        }

        .button:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .error {
          margin: 12px 0 0;
          color: #fca5a5;
        }

        .domain-list {
          margin: 18px 0 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .domain-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 16px;
          border-radius: 16px;
          background: rgba(15, 23, 42, 0.78);
          border: 1px solid rgba(148, 163, 184, 0.12);
        }

        .domain-name {
          word-break: break-word;
          color: #e2e8f0;
        }

        .remove-button {
          border: 1px solid rgba(248, 113, 113, 0.28);
          border-radius: 12px;
          padding: 8px 12px;
          background: rgba(127, 29, 29, 0.18);
          color: #fecaca;
          font: inherit;
          font-weight: 600;
          cursor: pointer;
        }

        .stat {
          margin-top: 16px;
          padding: 16px 18px;
          border-radius: 16px;
          background: rgba(15, 23, 42, 0.78);
          border: 1px solid rgba(148, 163, 184, 0.12);
        }

        .stat-label {
          color: #94a3b8;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .stat-value {
          margin-top: 8px;
          color: #f8fafc;
          font-size: 28px;
          font-weight: 700;
        }

        .helper-list {
          margin: 18px 0 0;
          padding-left: 18px;
          color: #94a3b8;
          line-height: 1.7;
        }

        @media (max-width: 760px) {
          .shell {
            padding: 24px;
            border-radius: 24px;
          }

          .grid {
            grid-template-columns: 1fr;
          }

          .domain-row {
            align-items: flex-start;
            flex-direction: column;
          }

          .remove-button,
          .button {
            width: 100%;
          }
        }
      `}</style>

      <main className="page">
        <section className="shell">
          <div className="brand">
            <span className="brand-mark" />
            <span>StackShield</span>
          </div>

          <h1 className="headline">Block custom domains</h1>
          <p className="subtext">
            Add any site you want StackShield to block. Your list is saved only
            in this browser.
          </p>

          <div className="grid">
            <section className="card">
              <h2 className="card-title">Custom blocklist</h2>
              <p className="card-copy">
                Enter domains like <strong>example.com</strong> or{" "}
                <strong>www.example.com</strong>.
              </p>

              <form className="form" onSubmit={handleSubmit}>
                <input
                  className="input"
                  onChange={(event) => setNewDomain(event.target.value)}
                  placeholder="Add a domain"
                  type="text"
                  value={newDomain}
                />
                <button className="button" disabled={isSaving} type="submit">
                  Add domain
                </button>
              </form>

              {errorMessage ? <p className="error">{errorMessage}</p> : null}

              <ul className="domain-list">
                {customDomains.length === 0 ? (
                  <li className="domain-row">
                    <span className="domain-name">No custom domains yet.</span>
                  </li>
                ) : (
                  customDomains.map((domain) => (
                    <li className="domain-row" key={domain}>
                      <span className="domain-name">{domain}</span>
                      <button
                        className="remove-button"
                        onClick={() => void handleRemove(domain)}
                        type="button">
                        Remove
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </section>

            <aside className="card">
              <h2 className="card-title">Protection summary</h2>

              <div className="stat">
                <div className="stat-label">Default blocked sites</div>
                <div className="stat-value">{BLOCKED_DOMAINS.length}</div>
              </div>

              <div className="stat">
                <div className="stat-label">Custom blocked sites</div>
                <div className="stat-value">{customDomains.length}</div>
              </div>

              <div className="stat">
                <div className="stat-label">Latest domain format</div>
                <div className="stat-value" style={{ fontSize: 18 }}>
                  {normalizeDomain(newDomain) || "example.com"}
                </div>
              </div>

              <ul className="helper-list">
                <li>Changes apply automatically after you save a domain.</li>
                <li>Removing a domain stops blocking it right away.</li>
                <li>No account or cloud sync is used in this MVP.</li>
              </ul>
            </aside>
          </div>
        </section>
      </main>
    </>
  )
}

export default OptionsPage
