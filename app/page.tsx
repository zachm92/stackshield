import { WaitlistForm } from "./_components/waitlist-form";

const featureItems = [
  {
    title: "Adult content blocking",
    description:
      "Filter explicit content before it loads with privacy-focused protection designed to work quietly in the background.",
  },
  {
    title: "Locked settings",
    description:
      "Prevent easy workarounds with guardrails that help keep protection in place once it is configured.",
  },
  {
    title: "Streaks and progress",
    description:
      "Build momentum with a product experience centered on consistency, progress, and staying committed over time.",
  },
  {
    title: "Accountability reports coming soon",
    description:
      "Future reporting features will make it easier to share progress and stay aligned with trusted accountability partners.",
  },
];

const faqItems = [
  {
    question: "What is StackShield?",
    answer:
      "StackShield is a privacy-focused adult content blocker built to help individuals and families keep devices and networks cleaner by default.",
  },
  {
    question: "How will it work?",
    answer:
      "The initial experience is centered on simple protection setup with clear guidance, lightweight filtering, and a streamlined waitlist-first launch.",
  },
  {
    question: "Is the waitlist live yet?",
    answer:
      "Not yet. The form is visual-only for now while the product and early-access flow are being prepared.",
  },
];

export default function Home() {
  const waitlistUrl = "PASTE_YOUR_TALLY_URL_HERE";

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
          <a className="transition hover:text-white" href="#faq">
            FAQ
          </a>
          <a className="transition hover:text-white" href="#waitlist">
            Waitlist
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-20 pt-8 lg:px-8 lg:pt-14">
        <section className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-200">
              Privacy-focused filtering
            </span>
            <h1 className="mt-8 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              A private adult content blocker built for cleaner digital habits.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              StackShield helps people reduce exposure, protect their devices,
              and stay consistent with simple filtering designed to feel calm,
              modern, and easy to trust.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
                href={waitlistUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Waitlist
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                href="#features"
              >
                See Features
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Join early access for updates and beta testing.
            </p>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Private by design</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Protection without noise
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Made for consistency</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Tools that support long-term habits
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Early access</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Join the waitlist first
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
                    Early preview
                  </p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    StackShield waitlist
                  </p>
                </div>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  Soon
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200">
                      Focus
                    </span>
                    <span className="rounded-full bg-cyan-400/15 px-2.5 py-1 text-xs font-medium text-cyan-200">
                      Minimal
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Built around a straightforward promise: reduce exposure to
                    explicit content without turning your devices into a
                    confusing control panel.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Planned feature</p>
                    <p className="mt-2 text-base font-semibold text-white">
                      Locked settings
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Planned feature</p>
                    <p className="mt-2 text-base font-semibold text-white">
                      Streaks and progress
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                  <p className="text-sm font-medium text-slate-300">Launch path</p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-400">
                    <li className="flex items-center justify-between">
                      <span>Join the waitlist</span>
                      <span className="text-cyan-200">Done</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Get launch updates</span>
                      <span className="text-cyan-200">Next</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Try early access</span>
                      <span className="text-slate-500">Pending</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Features
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A simple feature set designed around protection, consistency, and trust.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              StackShield is being shaped as a focused product, not a bloated
              dashboard. The first experience stays narrow on purpose.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featureItems.map((feature) => (
              <article
                key={feature.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/30 hover:bg-cyan-400/8"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/12 text-cyan-200">
                  +
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="waitlist" className="scroll-mt-24">
          <div className="overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/16 via-slate-900/92 to-slate-950 p-8 shadow-2xl shadow-cyan-950/20 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Join the waitlist
            </p>
            <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Be first to know when StackShield launches.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  Leave your email to get early access updates, launch news,
                  and product progress. The form is visible now, but it is not
                  connected to a backend yet.
                </p>
              </div>
              <a
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
                href={waitlistUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Waitlist
              </a>
            </div>
            <WaitlistForm />
            <p className="mt-5 text-sm text-slate-400">
              Visual only for now. No backend, auth, or payments have been
              added yet.
            </p>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
              FAQ
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A few quick answers before launch.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {faqItems.map((item) => (
              <article
                key={item.question}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold text-white">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-3 border-t border-white/10 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="font-medium text-slate-200">StackShield</p>
        <p>Privacy-focused protection for cleaner browsing.</p>
      </footer>
    </div>
  );
}
