const runs = [
  {
    pr: "buildleansaas/prowl#42",
    status: "Passed",
    checks: "21/21",
    confidence: "0.93",
    updated: "2m ago",
  },
  {
    pr: "buildleansaas/prowl#41",
    status: "Needs input",
    checks: "14/18",
    confidence: "0.67",
    updated: "9m ago",
  },
  {
    pr: "buildleansaas/prowl#40",
    status: "Failed",
    checks: "11/17",
    confidence: "0.52",
    updated: "16m ago",
  },
];

export default function AppPage() {
  return (
    <main className="min-h-screen bg-[#070b14] px-6 py-12 text-white">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Vergo Console</p>
            <h1 className="mt-1 text-3xl font-semibold">Execution-backed PR verification</h1>
          </div>
          <button className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-[#05101f] hover:bg-cyan-300">
            Connect repository
          </button>
        </header>

        <section className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
          <article className="rounded-2xl border border-slate-700 bg-[#0d1628] p-6">
            <h2 className="text-lg font-semibold">Latest verification runs</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-700">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111c31] text-slate-300">
                  <tr>
                    <th className="px-4 py-3">PR</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Checks</th>
                    <th className="px-4 py-3">Confidence</th>
                    <th className="px-4 py-3">Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {runs.map((run) => (
                    <tr key={run.pr} className="border-t border-slate-700 text-slate-200">
                      <td className="px-4 py-3">{run.pr}</td>
                      <td className="px-4 py-3">{run.status}</td>
                      <td className="px-4 py-3">{run.checks}</td>
                      <td className="px-4 py-3">{run.confidence}</td>
                      <td className="px-4 py-3">{run.updated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <aside className="space-y-6">
            <article className="rounded-2xl border border-slate-700 bg-[#0d1628] p-6">
              <h3 className="text-base font-semibold">Trigger commands</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li><code className="rounded bg-slate-800 px-1 py-0.5">/verify</code> full run</li>
                <li><code className="rounded bg-slate-800 px-1 py-0.5">/verify quick</code> reduced run</li>
                <li><code className="rounded bg-slate-800 px-1 py-0.5">/verify plan</code> plan only</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-700 bg-[#0d1628] p-6">
              <h3 className="text-base font-semibold">Next integrations</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>• GitHub App OAuth install flow</li>
                <li>• Secret manager bindings</li>
                <li>• Artifact explorer and reruns</li>
              </ul>
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}
