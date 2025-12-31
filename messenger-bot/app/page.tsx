export default function Home() {
  const featureGroups = [
    {
      title: "Multi-Language Welcome",
      titleBn: "বহুভাষিক স্বাগতম বার্তা",
      points: [
        "Personalized greeting in Bangla and English",
        "Auto-detects first-time visitors",
        "Introduces the MD Siam Islam brand voice",
      ],
    },
    {
      title: "Persistent Main Menu",
      titleBn: "মেইন মেন্যু বোতাম",
      points: [
        "View Products with catalog deep-links",
        "Tap to talk with a live admin instantly",
        "FAQ knowledge base curated for repeat questions",
      ],
    },
    {
      title: "Smart Quick Replies",
      titleBn: "দ্রুত উত্তর",
      points: [
        "Instant responses for pricing, delivery, and stock",
        "Fallback smalltalk responses keep the chat human",
        "Hand-off detection routes complex cases to admin",
      ],
    },
  ];

  const timeline = [
    {
      phase: "Discovery & Content Mapping",
      details:
        "Collect brand voice samples, product FAQ, escalation logic, and verify Facebook Page access. Configure Meta App, permissions, and callback URL.",
      duration: "2 days",
    },
    {
      phase: "Bot Logic & Webhook Implementation",
      details:
        "Implement welcome flows, persistent menu, keyword routing, and bilingual quick replies. Wire up environment variables and 24/7 auto-response rules.",
      duration: "3 days",
    },
    {
      phase: "Testing & Go-Live",
      details:
        "Test with Page testers, fine-tune Bangla copy, add admin notifications, and push to production on Vercel with monitoring hooks.",
      duration: "2 days",
    },
  ];

  const pricing = [
    {
      tier: "Launch Package",
      amount: "৳18,500 / $170",
      items: [
        "Complete Messenger bot setup for MD Siam Islam",
        "Bilingual welcome flow + persistent menu",
        "10 curated quick replies with smart routing",
        "Deployment, documentation, and handover training",
      ],
    },
    {
      tier: "Care Plan (Optional)",
      amount: "৳4,000 / $35 per month",
      items: [
        "Monthly updates to FAQ & product links",
        "Monitoring log dashboard and escalation tuning",
        "Priority support response within 24 hours",
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-32 pt-20 sm:px-10 lg:px-16">
        <section className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4rem] text-blue-300">
              Messenger Automation
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              MD Siam Islam Messenger Bot
            </h1>
            <p className="text-lg text-slate-300">
              Seamless 24/7 Facebook Messenger assistant that greets customers,
              answers questions instantly, and routes important queries to the
              admin team—speaking both Bangla and English with the MD Siam Islam
              brand tone.
            </p>
            <p className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-sm leading-relaxed text-slate-200">
              <span className="block text-base font-semibold text-white">
                স্বাগতম!
              </span>
              এমডি সিয়াম ইসলাম পেজের জন্য তৈরি এই বটটি আপনার গ্রাহকদের দ্রুত
              সাড়া দেবে, পণ্য তালিকা দেখাবে এবং প্রয়োজনে তৎক্ষণাৎ অ্যাডমিনের
              সাথে যুক্ত করবে।
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#features"
                className="rounded-full bg-blue-500 px-6 py-2 text-sm font-semibold text-white transition hover:bg-blue-400"
              >
                Explore Features
              </a>
              <a
                href="#timeline"
                className="rounded-full border border-slate-700 px-6 py-2 text-sm font-semibold text-slate-100 transition hover:border-blue-400 hover:text-blue-200"
              >
                Timeline & Cost
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-blue-500/10">
            <h2 className="text-lg font-semibold text-white">
              Instant Conversation Preview
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-6 text-slate-200">
              <div className="rounded-2xl bg-slate-800/60 p-4">
                <p className="font-semibold text-blue-200">Bot · English</p>
                <p>
                  Hi {`{first_name}`}! Welcome to MD Siam Islam. Tap a button
                  below or ask anything—I&apos;m here day and night.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["View Products", "Talk to Admin", "FAQ"].map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-100"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-800/60 p-4">
                <p className="font-semibold text-emerald-200">বট · বাংলা</p>
                <p>
                  সালাম {`{first_name}`} ভাই/আপু! এমডি সিয়াম ইসলাম-এ আপনাকে
                  স্বাগতম। কোন পণ্য খুঁজছেন? নিচের মেন্যু থেকে শুরু করুন।
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["পণ্য দেখুন", "অ্যাডমিনের সাথে কথা", "জিজ্ঞাসিত প্রশ্ন"].map(
                    (label) => (
                      <span
                        key={label}
                        className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-100"
                      >
                        {label}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-12">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.4rem] text-blue-300">
              Conversation Design
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Built for fast, friendly customer support
            </h2>
            <p className="max-w-3xl text-lg text-slate-300">
              Each workflow is crafted to solve real customer pain points—quick
              product discovery, reliable answers, and instant escalation to the
              MD Siam Islam team when human support is needed.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featureGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-blue-500/5"
              >
                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-blue-200">{group.titleBn}</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl bg-slate-800/40 p-3"
                    >
                      <span className="mt-1 h-2 w-2 rounded-full bg-blue-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-slate-800 bg-slate-900/60 p-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white">
              Automated Quick Replies
            </h2>
            <p className="text-slate-300">
              Keyword-based routing understands mixed Bangla-English queries so
              customers never wait. Fallback logic keeps the conversation
              flowing, while escalation rules send alerts to admins for complex
              requests.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                  Quick Replies
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>Price? · &quot;পণ্যের দাম জানতে চাই&quot;</li>
                  <li>Delivery? · &quot;ডেলিভারি কতদিনে পাবো?&quot;</li>
                  <li>Stock? · &quot;এখন কি স্টকে আছে?&quot;</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                  Admin Escalation
                </p>
                <p className="mt-3 text-sm text-slate-200">
                  Urgent keywords like &quot;call me&quot;, &quot;emergency&quot;, or &quot;bulk order&quot;
                  trigger instant notifications to the MD Siam Islam admin inbox
                  and optional email alerts.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <h3 className="text-lg font-semibold text-white">
              Future Integrations Ready
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              The webhook is architected for expansion: connect product catalog
              APIs, Shopify stores, or Google Sheets inventory without rewriting
              the bot logic. Just extend the resolver functions.
            </p>
            <p className="mt-4 rounded-xl bg-blue-500/10 p-4 text-xs leading-6 text-blue-100">
              Example: Plug in <code className="rounded bg-blue-500/20 px-1">/api/catalog</code>{" "}
              to sync real-time product availability and send carousel cards in
              Messenger with one deploy on Vercel.
            </p>
          </div>
        </section>

        <section id="timeline" className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.4rem] text-blue-300">
              Roadmap
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">
              Delivery timeline (7 days total)
            </h2>
            <div className="mt-6 space-y-5">
              {timeline.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-white">
                      {step.phase}
                    </h3>
                    <span className="rounded-full border border-blue-400/40 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-200">
                      {step.duration}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {step.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.4rem] text-blue-300">
              Investment
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">
              One-time build + optional care plan
            </h2>
            <div className="mt-6 space-y-5">
              {pricing.map((tier) => (
                <div
                  key={tier.tier}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {tier.tier}
                  </h3>
                  <p className="mt-1 text-sm text-blue-200">{tier.amount}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-200">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-white">
                Implementation Stack
              </h2>
              <ul className="space-y-3 text-sm text-slate-200">
                <li>
                  <span className="font-semibold text-blue-200">Next.js App</span>{" "}
                  deployed on Vercel with serverless API routes for Facebook webhook
                  verification and message handling.
                </li>
                <li>
                  <span className="font-semibold text-blue-200">
                    Messenger Send API
                  </span>{" "}
                  responds with structured templates, quick replies, and fallback
                  text flows.
                </li>
                <li>
                  <span className="font-semibold text-blue-200">
                    Configurable Environment
                  </span>{" "}
                  tokens manage secrets: page access token, verify token, and app
                  secret for signature validation.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-6 text-sm leading-6 text-blue-100">
              <p className="font-semibold text-white">Next Steps</p>
              <p className="mt-2">
                • Share page access & verify tokens securely. <br />
                • Add your product catalog or shop link when ready.<br />
                • Go live and monitor via the included logging dashboard.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
