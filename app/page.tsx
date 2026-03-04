'use client';
import { useState } from 'react';

const roadmaps = [
  {
    id: 1, icon: '💻', title: 'Software Developer (SDE)',
    domain: 'tech', tier: ['tier2', 'tier3'], tag: 'Tech',
    desc: 'Master DSA, System Design basics and ace coding rounds.',
    duration: '3–6 Months', resources: '8 Resources',
    steps: [
      { title: 'Build Strong DSA Foundation', desc: 'Learn Arrays, Strings, Trees, Graphs. Solve 150+ problems on LeetCode.' },
      { title: 'Master a Programming Language', desc: 'Get fluent in Java or C++. Understand OOP concepts deeply.' },
      { title: 'DBMS & SQL Basics', desc: 'Learn joins, normalization, and write SQL queries. Very common in interviews.' },
      { title: 'OS & Computer Networks', desc: 'Understand processes, threads, TCP/IP. Often asked in tech interviews.' },
      { title: 'Build 2–3 Projects', desc: 'Create projects and push to GitHub. Quality over quantity.' },
      { title: 'Mock Interviews', desc: 'Practice on Pramp or with friends. Record yourself answering.' },
    ]
  },
  {
    id: 2, icon: '📊', title: 'Business Analyst',
    domain: 'nontech', tier: ['tier2', 'tier3'], tag: 'Non-Tech',
    desc: 'Target analyst roles, consulting, or management trainee programs.',
    duration: '2–4 Months', resources: '6 Resources',
    steps: [
      { title: 'Sharpen Aptitude & Reasoning', desc: 'Quantitative, Verbal, Logical Reasoning. Practice on IndiaBIX daily.' },
      { title: 'Learn Excel & Basic Data Analysis', desc: 'Master Excel formulas, pivot tables and basic SQL.' },
      { title: 'Case Study Practice', desc: 'Practice business cases. Understand SWOT, Porter\'s 5 Forces.' },
      { title: 'Improve Communication', desc: 'Work on email writing, presentations and group discussions.' },
      { title: 'Research Target Companies', desc: 'Study the company\'s business model and recent news before every interview.' },
    ]
  },
  {
    id: 3, icon: '⚙️', title: 'Core Engineering',
    domain: 'core', tier: ['tier2', 'tier3'], tag: 'Core',
    desc: 'For core branch students targeting PSUs or engineering firms.',
    duration: '4–6 Months', resources: '7 Resources',
    steps: [
      { title: 'Revise Core Subjects', desc: 'Focus on subjects relevant to your branch — Thermodynamics, Circuits, etc.' },
      { title: 'GATE Preparation', desc: 'GATE score opens PSU doors. Even partial prep sharpens technical knowledge.' },
      { title: 'Aptitude Test Prep', desc: 'Core companies heavily test aptitude. Practice quant and reasoning consistently.' },
      { title: 'Learn Relevant Tools', desc: 'AutoCAD, MATLAB — learn tools used in your field. Certifications add weight.' },
      { title: 'Internship in Core Field', desc: 'Industrial training at manufacturing firms. Real experience matters a lot.' },
    ]
  },
  {
    id: 4, icon: '🎨', title: 'UI/UX Designer',
    domain: 'tech', tier: ['tier1', 'tier2', 'tier3'], tag: 'Tech',
    desc: 'Break into product design roles with a strong portfolio.',
    duration: '2–4 Months', resources: '5 Resources',
    steps: [
      { title: 'Learn Design Fundamentals', desc: 'Study color theory, typography, and visual hierarchy. Google UX Certificate is great.' },
      { title: 'Master Figma', desc: 'Figma is the industry standard. Learn components, auto-layout, prototyping. Free to use.' },
      { title: 'Study UX Research Methods', desc: 'Learn user interviews, usability testing. Understand the why behind design.' },
      { title: 'Build a Portfolio with 3 Case Studies', desc: 'Design real-world app redesigns. Document your process, not just outcomes.' },
    ]
  },
  {
    id: 5, icon: '📈', title: 'Data Analyst',
    domain: 'tech', tier: ['tier2', 'tier3'], tag: 'Tech',
    desc: 'Combine statistics, SQL and Python to land analyst positions.',
    duration: '3–5 Months', resources: '9 Resources',
    steps: [
      { title: 'Learn Python for Data', desc: 'Master Pandas, NumPy, Matplotlib. Use Kaggle free courses.' },
      { title: 'SQL is Non-Negotiable', desc: 'Practice complex queries — window functions, CTEs. HackerRank SQL track is great.' },
      { title: 'Statistics & Probability', desc: 'Understand distributions, hypothesis testing, regression basics.' },
      { title: 'Data Visualization', desc: 'Learn Tableau or Power BI. Create dashboards for your portfolio.' },
      { title: 'Build an End-to-End Project', desc: 'Scrape → clean → analyze → visualize → present insights. Host on GitHub.' },
    ]
  },
  {
    id: 6, icon: '🏦', title: 'Finance / Banking',
    domain: 'nontech', tier: ['tier2', 'tier3'], tag: 'Non-Tech',
    desc: 'Target BFSI sector, NBFC, Banking operations and finance roles.',
    duration: '2–3 Months', resources: '5 Resources',
    steps: [
      { title: 'Financial Fundamentals', desc: 'Understand P&L, balance sheets, cash flows. Read Prasanna Chandra\'s book.' },
      { title: 'Current Affairs & Economy', desc: 'Follow RBI updates, GDP, inflation. Read Mint or Business Line daily.' },
      { title: 'Excel & Financial Modelling', desc: 'Learn DCF, financial modelling basics. CFI has free courses.' },
      { title: 'Aptitude & GD Prep', desc: 'BFSI interviews are heavy on aptitude. Practice banking-specific GD topics.' },
    ]
  },
];

const tagColors: Record<string, string> = {
  Tech: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  'Non-Tech': 'bg-violet-500/10 text-violet-400 border border-violet-500/20',
  Core: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
};

export default function Home() {
  const [tierFilter, setTierFilter] = useState('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [selectedRoadmap, setSelectedRoadmap] = useState<typeof roadmaps[0] | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');

  const filtered = roadmaps.filter(r => {
    const tierOk = tierFilter === 'all' || r.tier.includes(tierFilter);
    const domainOk = domainFilter === 'all' || r.domain === domainFilter;
    return tierOk && domainOk;
  });

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white font-sans">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
        <div className="text-xl font-black tracking-tight">
          Place<span className="text-emerald-400">Prep</span>
        </div>
        <div className="flex gap-6 text-sm text-white/50">
          <a href="#guides" className="hover:text-white transition-colors">Guides</a>
          <a href="#how" className="hover:text-white transition-colors">How it works</a>
        </div>
        <button
          onClick={() => setShowLogin(true)}
          className="bg-emerald-400 text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-300 transition-colors"
        >
          Sign In / Sign Up
        </button>
      </nav>

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-40 pb-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          Built for Tier 2 & Tier 3 College Students
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight max-w-3xl mb-6">
          Your <span className="text-emerald-400">Placement Roadmap</span> Starts Here
        </h1>

        <p className="text-white/50 text-lg max-w-xl leading-relaxed mb-10">
          Stop getting confused by scattered resources. Get a clear, concise guide tailored to your college tier, domain and role.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <a href="#guides" className="bg-emerald-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-emerald-300 transition-colors">
            Explore Roadmaps →
          </a>
          <button onClick={() => setShowLogin(true)} className="border border-white/10 px-8 py-3 rounded-full font-semibold hover:bg-white/5 transition-colors">
            Create Free Account
          </button>
        </div>

        {/* STATS */}
        <div className="flex gap-12 mt-16 pt-10 border-t border-white/5 flex-wrap justify-center">
          {[['12+', 'Career Roadmaps'], ['3', 'College Tiers'], ['100%', 'Free to Use'], ['Tech+', 'Non-Tech Covered']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black text-emerald-400">{num}</div>
              <div className="text-white/40 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-white/[0.02] border-y border-white/5 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-2">Process</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-12">How PlacePrep Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: '🎯', title: 'Pick Your Tier', desc: 'Select Tier 1, 2, or 3 to tailor the roadmap to your college.' },
              { icon: '💼', title: 'Choose Domain', desc: 'Tech, Non-Tech, or Core Engineering — pick your path.' },
              { icon: '🗺️', title: 'Follow Roadmap', desc: 'Step-by-step, clear guide. No fluff, no confusion.' },
              { icon: '✅', title: 'Track Progress', desc: 'Create a free account to save and track your progress.' },
            ].map(item => (
              <div key={item.title} className="text-center">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">{item.icon}</div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDES */}
      <section id="guides" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-2">Roadmaps</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Find Your Roadmap</h2>
          <p className="text-white/40 mb-10">Filter by tier and domain to get your personalized guide</p>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-6 mb-10">
            <div>
              <p className="text-white/40 text-xs mb-2">College Tier</p>
              <div className="flex gap-2 flex-wrap">
                {['all', 'tier1', 'tier2', 'tier3'].map(t => (
                  <button key={t} onClick={() => setTierFilter(t)}
                    className={`px-4 py-1.5 rounded-full text-sm border transition-all ${tierFilter === t ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-white/10 text-white/40 hover:text-white hover:border-white/20'}`}>
                    {t === 'all' ? 'All Tiers' : t.replace('tier', 'Tier ')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white/40 text-xs mb-2">Domain</p>
              <div className="flex gap-2 flex-wrap">
                {[['all', 'All'], ['tech', 'Tech'], ['nontech', 'Non-Tech'], ['core', 'Core']].map(([val, label]) => (
                  <button key={val} onClick={() => setDomainFilter(val)}
                    className={`px-4 py-1.5 rounded-full text-sm border transition-all ${domainFilter === val ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-white/10 text-white/40 hover:text-white hover:border-white/20'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.length === 0 ? (
              <p className="col-span-3 text-center text-white/30 py-16">No roadmaps match your filters.</p>
            ) : filtered.map(r => (
              <div key={r.id} onClick={() => setSelectedRoadmap(r)}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 cursor-pointer hover:-translate-y-1 hover:border-emerald-500/30 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center text-xl">{r.icon}</div>
                  <span className={`text-xs px-3 py-1 rounded-full ${tagColors[r.tag]}`}>{r.tag}</span>
                </div>
                <h3 className="font-bold mb-2">{r.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{r.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-xs text-white/30">
                    <span>📚 {r.resources}</span>
                    <span>⏱ {r.duration}</span>
                  </div>
                  <div className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-xs text-white/30 group-hover:bg-emerald-400 group-hover:border-emerald-400 group-hover:text-black transition-all">→</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-white/20 text-sm border-t border-white/5">
        Built with ❤️ for students · <span className="text-emerald-400">PlacePrep</span> © 2025
      </footer>

      {/* ROADMAP MODAL */}
      {selectedRoadmap && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setSelectedRoadmap(null)}>
          <div className="bg-[#13131a] border border-white/10 rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`text-xs px-3 py-1 rounded-full ${tagColors[selectedRoadmap.tag]} mb-2 inline-block`}>{selectedRoadmap.tag}</span>
                <h2 className="text-xl font-black">{selectedRoadmap.title}</h2>
              </div>
              <button onClick={() => setSelectedRoadmap(null)} className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-white/40 hover:text-white transition-colors">✕</button>
            </div>
            <p className="text-white/40 text-sm mb-6">{selectedRoadmap.desc}</p>
            <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-4">Your Roadmap</p>
            <div className="flex flex-col gap-3">
              {selectedRoadmap.steps.map((step, i) => (
                <div key={i} className="flex gap-3 bg-white/[0.03] border border-white/10 rounded-xl p-4">
                  <div className="w-7 h-7 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">{step.title}</h4>
                    <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-6" onClick={() => setShowLogin(false)}>
          <div className="bg-[#13131a] border border-white/10 rounded-2xl w-full max-w-sm p-8" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-black mb-1">Welcome to PlacePrep</h2>
            <p className="text-white/40 text-sm mb-6">Sign in or create a free account to track your progress.</p>
            <div className="flex bg-white/5 rounded-xl p-1 mb-6">
              {(['signin', 'signup'] as const).map(tab => (
                <button key={tab} onClick={() => setAuthTab(tab)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${authTab === tab ? 'bg-white/10 text-white' : 'text-white/40'}`}>
                  {tab === 'signin' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {authTab === 'signup' && (
                <>
                  <input placeholder="Full Name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500/50 transition-colors" />
                  <input placeholder="College Name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500/50 transition-colors" />
                </>
              )}
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500/50 transition-colors" />
              <input type="password" placeholder="Password" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500/50 transition-colors" />
              <button className="bg-emerald-400 text-black py-3 rounded-xl font-semibold text-sm hover:bg-emerald-300 transition-colors mt-1">
                {authTab === 'signin' ? 'Sign In →' : 'Create Account →'}
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}