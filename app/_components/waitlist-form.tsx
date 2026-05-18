"use client";

export function WaitlistForm() {
  return (
    <form
      className="mt-8 flex flex-col gap-3 sm:flex-row"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="sr-only" htmlFor="waitlist-email">
        Email address
      </label>
      <input
        id="waitlist-email"
        type="email"
        placeholder="Enter your email"
        className="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-950/80 px-5 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
      >
        Join the Waitlist
      </button>
    </form>
  );
}
