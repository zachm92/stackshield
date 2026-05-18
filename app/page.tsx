import { WaitlistForm } from "./_components/waitlist-form";

const featureItems = [
  "Adult content blocking",
  "Optional ad/tracker blocking",
  "Router-level protection",
  "Device setup guides",
  "Family-friendly configuration",
  "Future app controls",
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Choose a protection profile",
    description:
      "Start with a profile that fits your needs, whether you want focused personal browsing or family-wide filtering.",
  },
  {
    step: "02",
    title: "Update your DNS settings",
    description:
      "Apply the recommended DNS settings on your router or devices using straightforward setup instructions.",
  },
  {
    step: "03",
    title: "Browse with protection enabled",
    description:
      "Once DNS protection is active, adult domains are filtered before they ever load on connected devices.",
  },
];

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-500/14 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-blue-500/12 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0),rgba(2,6,23,0.92)_58%)]" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-200">
            SS
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            StackShield
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a className="transition hover:text-white" href="#features">
            Features
          </a>
          <a className="transition hover:text-white" href="#how-it-works">
            How It Works
          </a>
          <a className="transition hover:text-white" href="#waitlist">
            Waitlist
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-20 pt-8 lg:px-8 lg:pt-14">
        <section className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-200">
              DNS-based internet protection
            </span>
            <h1 className="mt-8 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Block adult content before it reaches your devices.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              StackShield helps individuals and families create a cleaner,
              safer internet experience using simple DNS-based protection.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                href="#waitlist"
              >
                Join the Waitlist
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                href="#how-it-works"
              >
                How It Works
              </a>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Coverage</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Router and device level
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Setup</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Simple DNS updates
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Audience</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Individuals and families
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    Protection profile
                  </p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    Family Safe
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  Active
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200">
                      Adult content blocking
                    </span>
                    <span className="rounded-full bg-cyan-400/15 px-2.5 py-1 text-xs font-medium text-cyan-200">
                      Enabled
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Filters adult domains before they load, helping keep
                    devices aligned with your household standards.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Optional extras</p>
                    <p className="mt-2 text-base font-semibold text-white">
                      Ad and tracker blocking
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Deployment</p>
                    <p className="mt-2 text-base font-semibold text-white">
                      Router-wide protection
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                  <p className="text-sm font-medium text-slate-300">
                    Setup checklist
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-400">
                    <li className="flex items-center justify-between">
                      <span>Choose your protection profile</span>
                      <span className="text-cyan-200">Done</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Update DNS settings</span>
                      <span className="text-cyan-200">Next</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Verify filtering</span>
                      <span className="text-slate-500">Pending</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Problem
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
              The internet is not filtered by default.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
              Most networks allow explicit material to load unless someone
              manually adds protection. That leaves families and individuals
              piecing together settings across browsers, phones, and routers.
            </p>
          </article>

          <article className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-100">
              Solution
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
              DNS-based protection made simple.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-200">
              StackShield keeps the setup lightweight by filtering at the DNS
              layer. StackShield will help users configure protection across
              devices and networks without turning setup into a technical
              project.
            </p>
          </article>
        </section>

        <section id="features" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Features
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Practical protection for real households and everyday devices.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Everything on the first release is focused on one job: make
              internet filtering straightforward, dependable, and easy to
              maintain.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featureItems.map((feature) => (
              <article
                key={feature}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/30 hover:bg-cyan-400/8"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/12 text-cyan-200">
                  +
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {feature}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {feature === "Adult content blocking" &&
                    "Reduce exposure to explicit material with filtering that starts before a page loads."}
                  {feature === "Optional ad/tracker blocking" &&
                    "Keep the experience focused with optional protections that cut down on distractions and tracking."}
                  {feature === "Router-level protection" &&
                    "Protect an entire home network from a single control point instead of managing each device separately."}
                  {feature === "Device setup guides" &&
                    "Follow step-by-step instructions for common device types without needing advanced networking knowledge."}
                  {feature === "Family-friendly configuration" &&
                    "Use profiles designed to be approachable for households that want sensible defaults and clear controls."}
                  {feature === "Future app controls" &&
                    "Lay the groundwork for future management tools that make protection easier to review and adjust over time."}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              How it works
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Clear steps, fast setup, protection that starts at the network
              layer.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {howItWorksSteps.map((item) => (
              <article
                key={item.step}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-cyan-200">
                  {item.step}
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="waitlist" className="scroll-mt-24">
          <div className="overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/16 via-slate-900/92 to-slate-950 p-8 shadow-2xl shadow-cyan-950/20 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Coming soon
            </p>
            <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  StackShield is coming soon.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  Join the waitlist to hear when early access opens and when
                  DNS setup guides are ready for homes, families, and
                  individual devices.
                </p>
              </div>
            </div>
            <WaitlistForm />
            <p className="mt-5 text-sm text-slate-400">
              Visual only for now. No backend, auth, or payments have been
              added yet.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-3 border-t border-white/10 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>&copy; 2026 StackShield. All rights reserved.</p>
        <p>Cleaner browsing with simple DNS-based protection.</p>
      </footer>
    </div>
  );
}
