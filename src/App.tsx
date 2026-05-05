import './index.css';

// ── Icons ────────────────────────────────────────────────────────────────────

function IconBolt() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
function IconLock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function IconEdit() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: <IconBolt />,
    title: 'Instant Redirects',
    desc: 'No delays, no tracking junk — just fast, clean links.',
  },
  {
    icon: <IconLock />,
    title: 'Private by Design',
    desc: 'Create and manage your own links with full control.',
  },
  {
    icon: <IconEdit />,
    title: 'Custom Short Codes',
    desc: 'Use your own aliases for clean, memorable links.',
  },
  {
    icon: <IconGlobe />,
    title: 'Works Anywhere',
    desc: 'Designed to function on any device, any browser.',
  },
];

const USE_CASES = [
  'Indie hackers managing multiple projects',
  'Domain portfolio owners',
  'Newsletter creators',
  'Developers who want simple link routing',
];

// ── Sections ─────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-base font-bold tracking-tight text-gray-900">
          1DGJ
        </a>
        <nav className="flex items-center gap-2">
          <a
            href="/overview"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            Overview
          </a>
          <a
            href="/admin"
            className="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="flex items-center min-h-[88vh] border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">

        <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 border border-gray-200 rounded-full px-4 py-1.5 mb-10">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
          Fast. Private. Simple.
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-6">
          Clean links.<br />No bloat.
        </h1>

        <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
          A lightweight link shortener built for speed, simplicity, and reliability — on any device.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/admin"
            className="w-full sm:w-auto bg-gray-900 text-white text-sm font-medium px-7 py-3.5 rounded-xl hover:bg-gray-700 transition-colors"
          >
            Get Started
          </a>
          <a
            href="/overview"
            className="w-full sm:w-auto border border-gray-200 text-gray-700 text-sm font-medium px-7 py-3.5 rounded-xl hover:border-gray-400 hover:text-gray-900 transition-colors"
          >
            View Overview
          </a>
        </div>

        <p className="mt-8 text-xs text-gray-400 tracking-wide">
          Works everywhere. Even on legacy devices.
        </p>

      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="py-24 border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
            Features
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Built around what matters
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
          {FEATURES.map(f => (
            <div
              key={f.title}
              className="bg-white p-8 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700 mb-5">
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="py-24 border-b border-gray-100 bg-gray-50">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
          Why 1DGJ
        </p>
        <p className="text-xl text-gray-700 leading-relaxed">
          Modern tools have become bloated and slow. 1DGJ goes the other way
          — built with a focus on speed, simplicity, and reliability. Inspired
          by the early web, it does one thing well:{' '}
          <span className="text-gray-900 font-medium">
            clean, fast link redirects.
          </span>
        </p>
      </div>
    </section>
  );
}

function UseCases() {
  return (
    <section className="py-24 border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
            Use Cases
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Built for people who move fast
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {USE_CASES.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-5 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-colors"
            >
              <span className="mt-0.5 w-5 h-5 rounded-full bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-28 bg-gray-900">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
          Start creating clean links
        </h2>
        <p className="text-gray-400 mb-10 text-base">
          No account required to try. Fast setup, zero clutter.
        </p>
        <a
          href="/admin"
          className="inline-block bg-white text-gray-900 text-sm font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors"
        >
          Create Your First Link
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-100 py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-sm font-bold text-gray-900 tracking-tight">1DGJ</span>
        <nav className="flex items-center gap-6">
          <a href="/"         className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Home</a>
          <a href="/overview" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Overview</a>
          <a href="/admin"    className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Login</a>
        </nav>
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} 1DGJ
        </p>
      </div>
    </footer>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Why />
        <UseCases />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
