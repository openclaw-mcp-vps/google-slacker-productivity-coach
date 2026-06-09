export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Anonymous &amp; Judgment-Free
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          You&apos;re Slacking at Work.<br />
          <span className="text-[#58a6ff]">Let&apos;s Fix That.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          A private productivity coaching platform built for tech workers who know they could do more. No judgment — just daily check-ins, habit tracking, and a plan that actually works.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors duration-150"
        >
          Start Coaching — $49/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. 100% anonymous profile.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$49</p>
          <p className="text-[#8b949e] text-sm mb-6">per month &mdash; cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              'Anonymous profile — no real name needed',
              'Daily check-in prompts & habit streaks',
              'Weekly progress analytics dashboard',
              'Personalized 30-day improvement plan',
              'Optional 1-on-1 coach matching',
              'Private Slack community access',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base py-3 rounded-lg transition-colors duration-150 text-center"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">Is my identity really anonymous?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You create a pseudonymous profile — we never ask for your real name, employer, or any identifying information. Your data is yours alone.</p>
          </div>
          <div className="border-b border-[#21262d] pb-6">
            <h3 className="font-semibold text-white mb-2">How does the coaching actually work?</h3>
            <p className="text-[#8b949e] text-sm">After signing up you complete a short self-assessment. We generate a personalized 30-day plan with daily micro-tasks and check-ins. You can optionally be matched with a human coach for weekly video calls.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel before the next billing cycle?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. Cancel any time from your account dashboard and you won&apos;t be charged again. You keep access until the end of your current billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} Google Slacker &mdash; Productivity coaching for tech workers.
      </footer>
    </main>
  )
}
