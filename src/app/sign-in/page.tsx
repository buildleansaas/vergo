export default function SignInPage() {
  return (
    <main className="min-h-screen bg-[#070b14] px-6 py-16 text-white">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-700 bg-[#0d1628] p-8">
        <h1 className="text-2xl font-semibold">Sign in to Vergo</h1>
        <p className="mt-2 text-sm text-slate-300">
          MVP placeholder. In production this will use GitHub OAuth + install flow.
        </p>

        <form className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">Work email</span>
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-lg border border-slate-600 bg-[#070b14] px-3 py-2 text-sm outline-none ring-cyan-300/40 focus:ring"
            />
          </label>

          <button
            type="button"
            className="w-full rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#05101f] hover:bg-cyan-300"
          >
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
