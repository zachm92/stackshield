const handleGoBack = () => {
  if (window.history.length > 1) {
    window.history.back()
    return
  }

  window.location.href = "about:blank"
}

function BlockedPage() {
  return (
    <>
      <style>{`
        :root {
          color-scheme: dark;
          font-family: "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif;
          background:
            radial-gradient(circle at top, rgba(56, 189, 248, 0.18), transparent 32%),
            radial-gradient(circle at bottom right, rgba(148, 163, 184, 0.14), transparent 28%),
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

        .blocked-shell {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .blocked-card {
          width: min(100%, 720px);
          padding: clamp(24px, 4vw, 40px);
          border: 1px solid rgba(148, 163, 184, 0.18);
          border-radius: 28px;
          background: rgba(15, 23, 42, 0.82);
          box-shadow:
            0 24px 80px rgba(2, 6, 23, 0.55),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(18px);
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 999px;
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(125, 211, 252, 0.22);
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
          margin: 28px 0 0;
          font-size: clamp(34px, 5vw, 56px);
          line-height: 1.05;
          letter-spacing: -0.04em;
          color: #f8fafc;
        }

        .subtext {
          max-width: 38rem;
          margin: 18px 0 0;
          color: #94a3b8;
          font-size: clamp(17px, 2.2vw, 21px);
          line-height: 1.6;
        }

        .meta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          align-items: center;
          margin-top: 28px;
        }

        .streak {
          min-width: 220px;
          padding: 16px 18px;
          border-radius: 18px;
          border: 1px solid rgba(148, 163, 184, 0.18);
          background: rgba(30, 41, 59, 0.6);
        }

        .streak-label {
          color: #94a3b8;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .streak-value {
          margin-top: 8px;
          color: #f8fafc;
          font-size: 24px;
          font-weight: 600;
        }

        .back-button {
          appearance: none;
          border: 0;
          border-radius: 16px;
          padding: 16px 24px;
          background: linear-gradient(135deg, #38bdf8, #0ea5e9);
          color: #082f49;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
          transition:
            transform 120ms ease,
            box-shadow 120ms ease,
            filter 120ms ease;
          box-shadow: 0 14px 30px rgba(14, 165, 233, 0.28);
        }

        .back-button:hover {
          transform: translateY(-1px);
          filter: brightness(1.04);
          box-shadow: 0 18px 36px rgba(14, 165, 233, 0.32);
        }

        .back-button:focus-visible {
          outline: 2px solid #7dd3fc;
          outline-offset: 3px;
        }

        @media (max-width: 640px) {
          .blocked-card {
            border-radius: 24px;
          }

          .meta-row {
            align-items: stretch;
          }

          .back-button,
          .streak {
            width: 100%;
          }
        }
      `}</style>

      <main className="blocked-shell">
        <section className="blocked-card">
          <div className="brand">
            <span className="brand-mark" />
            <span>StackShield</span>
          </div>

          <h1 className="headline">StackShield blocked this page</h1>

          <p className="subtext">Stay focused. You chose this boundary.</p>

          <div className="meta-row">
            <button className="back-button" onClick={handleGoBack} type="button">
              Go Back
            </button>

            <div className="streak">
              <div className="streak-label">Current streak</div>
              <div className="streak-value">3 days</div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default BlockedPage
