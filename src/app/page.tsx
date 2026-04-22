const stats = [
  { label: "PRs verified", value: "1.2M+" },
  { label: "Failing assumptions caught", value: "84k" },
  { label: "Teams shipping with Vergo", value: "2,100+" },
];

const features = [
  {
    title: "Execution-backed verification",
    body: "Vergo runs the pull request in an isolated runtime and proves behavior with logs, checks, and artifacts.",
  },
  {
    title: "Plan-first, then run",
    body: "Each PR gets a generated verification plan, env-key checklist, and command graph before any execution starts.",
  },
  {
    title: "Evidence-rich PR reports",
    body: "Instead of opinion-only review comments, Vergo posts pass/fail proof, failures, skipped checks, and confidence score.",
  },
];

const flow = [
  "Install GitHub App",
  "Open PR or comment /verify",
  "Vergo generates runbook",
  "Sandbox executes plan",
  "PR receives evidence report",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-cyan-400 text-sm font-bold text-[#05101f]">
            V
          </div>
          <span className="text-lg font-semibold tracking-wide">Vergo</span>
        </div>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#roadmap" className="hover:text-white">Roadmap</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="/sign-in" className="text-sm text-slate-200 hover:text-white">Sign in</a>
          <a
            href="/app"
            className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#05101f] hover:bg-cyan-300"
          >
            Get early access
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20">
        <section className="grid gap-10 pt-14 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <p className="inline-block rounded-full border border-cyan-300/50 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              Side-agent CI for pull requests
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
              PR verification that actually runs the code, not just reviews it.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              Vergo is an execution agent that replicates PR environments, runs verification plans,
              and posts proof back to GitHub. Think CodeRabbit, but for real-world reproducibility.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/app"
                className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#05101f] hover:bg-cyan-300"
              >
                Start with /verify
              </a>
              <a
                href="#how"
                className="rounded-full border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-slate-400"
              >
                See execution flow
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-[#0d1628] p-5 shadow-2xl shadow-cyan-900/20">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">PR Comment Preview</p>
            <div className="space-y-3 rounded-xl bg-[#050a14] p-4 text-sm text-slate-200">
              <p>✅ <span className="font-semibold text-white">Verification summary:</span> 18 checks passed, 2 failed</p>
              <p>⚠️ Missing env key: <code className="rounded bg-slate-800 px-1 py-0.5">TEST_DATABASE_URL</code></p>
              <p>🧪 Suggested: add E2E for checkout retry path (no existing test coverage)</p>
              <p>📎 Artifacts: run.log, API snapshots, perf smoke report</p>
            </div>
            <pre className="mt-4 overflow-auto rounded-xl bg-black/60 p-4 text-xs text-cyan-200">
{`/verify quick
→ plan generated
→ sandbox started
→ npm test + api checks
→ report posted`}
            </pre>
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-700 bg-[#0c1322] p-5">
              <p className="text-2xl font-semibold text-cyan-300">{item.value}</p>
              <p className="mt-1 text-sm text-slate-300">{item.label}</p>
            </div>
          ))}
        </section>

        <section id="how" className="mt-20">
          <h2 className="text-2xl font-semibold">How Vergo works</h2>
          <div className="mt-6 grid gap-3 rounded-2xl border border-slate-700 bg-[#0d1628] p-6 text-sm text-slate-200">
            {flow.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-cyan-400/20 text-xs font-semibold text-cyan-200">
                  {i + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="mt-20">
          <h2 className="text-2xl font-semibold">Built for verification, not vibes</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {features.map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-700 bg-[#0c1322] p-5">
                <h3 className="text-lg font-semibold text-cyan-200">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="roadmap" className="mt-20 rounded-2xl border border-slate-700 bg-[#0d1628] p-6">
          <h2 className="text-2xl font-semibold">MVP roadmap</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>• GitHub App install + /verify command</li>
            <li>• PR runbook generation from changed files + env inference</li>
            <li>• Sandbox execution with artifacts and check-run updates</li>
            <li>• Standard report template + confidence score</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
