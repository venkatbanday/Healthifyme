/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Activity,
  Apple,
  ArrowRight,
  BrainCircuit,
  CalendarRange,
  Dumbbell,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';

const stats = [
  { label: 'Avg. faster progress', value: '2.4x' },
  { label: 'Plans personalized', value: '24/7' },
  { label: 'Active members', value: '18k+' },
];

const features = [
  {
    icon: BrainCircuit,
    title: 'AI coaching',
    text: 'Adaptive guidance based on your goals, recovery, and schedule.',
  },
  {
    icon: CalendarRange,
    title: 'Weekly planning',
    text: 'Build smarter training and nutrition plans without spreadsheet chaos.',
  },
  {
    icon: HeartPulse,
    title: 'Health tracking',
    text: 'Monitor habits, calories, sleep, and movement in one unified dashboard.',
  },
];

const programs = [
  { title: 'Fat loss', kcal: '1,850 kcal', time: '4-week cycle' },
  { title: 'Strength', kcal: '2,300 kcal', time: '6-week cycle' },
  { title: 'Recovery', kcal: '1,600 kcal', time: '3-week cycle' },
];

function App() {
  return (
    <div className="min-h-screen bg-[#0E0D1F] text-white selection:bg-emerald-400/30">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#1A1A2E]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-lime-300 text-[#111827] shadow-lg shadow-emerald-500/30">
              <Activity className="h-5 w-5" />
            </div>
            <div className="text-xl font-black tracking-tight">
              Healthify<span className="text-emerald-400">You</span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-lime-300">Features</a>
            <a href="#programs" className="transition hover:text-lime-300">Programs</a>
            <a href="#results" className="transition hover:text-lime-300">Results</a>
            <a href="#pricing" className="transition hover:text-lime-300">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-emerald-400/60 hover:text-white md:inline-flex">
              Log in
            </button>
            <button className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-bold text-[#062311] shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-lime-300">
              Start free <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),transparent_28%),radial-gradient(circle_at_right,_rgba(163,230,53,0.12),transparent_30%),linear-gradient(135deg,#1A1A2E_0%,#120F26_50%,#1E1137_100%)]">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-lime-300">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
                AI-powered health and fitness companion
              </div>

              <h1 className="max-w-xl text-5xl font-black leading-[1.05] tracking-[-0.05em] text-white md:text-6xl">
                Your <span className="bg-gradient-to-r from-white via-lime-200 to-emerald-400 bg-clip-text text-transparent">daily health</span> plan,
                powered by AI.
              </h1>

              <p className="mt-6 max-w-xl text-lg text-slate-300">
                Personalized workouts, adaptive nutrition guidance, and smarter progress tracking built to help you stay consistent and feel your best.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-base font-bold text-[#042A10] shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-lime-300">
                  Get started <ArrowRight className="h-4 w-4" />
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:border-emerald-400/60 hover:bg-white/10">
                  View demo
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-white/10 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black text-white">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-lime-300/10 blur-3xl" />
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-emerald-950/30 backdrop-blur-xl">
                <div className="rounded-[1.5rem] border border-white/10 bg-[#101827] p-4">
                  <div className="flex items-center justify-between pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Today</p>
                      <h2 className="mt-1 text-2xl font-bold text-white">Strength + Recovery</h2>
                    </div>
                    <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                      On track
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4">
                      <div className="flex items-center gap-2 text-emerald-300">
                        <Zap className="h-4 w-4" />
                        <span className="text-xs uppercase tracking-[0.2em]">Energy</span>
                      </div>
                      <div className="mt-4 text-3xl font-black text-white">88%</div>
                    </div>
                    <div className="rounded-2xl border border-lime-300/20 bg-lime-300/10 p-4">
                      <div className="flex items-center gap-2 text-lime-300">
                        <Dumbbell className="h-4 w-4" />
                        <span className="text-xs uppercase tracking-[0.2em]">Workouts</span>
                      </div>
                      <div className="mt-4 text-3xl font-black text-white">4</div>
                    </div>
                    <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
                      <div className="flex items-center gap-2 text-violet-300">
                        <Apple className="h-4 w-4" />
                        <span className="text-xs uppercase tracking-[0.2em]">Nutrition</span>
                      </div>
                      <div className="mt-4 text-3xl font-black text-white">2,140</div>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <div className="mb-3 flex items-center justify-between text-sm">
                      <span className="text-slate-300">Weekly goal progress</span>
                      <span className="font-semibold text-white">73%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[73%] rounded-full bg-gradient-to-r from-emerald-400 to-lime-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Why HealthifyYou</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white">Built around the way real people live.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 transition hover:-translate-y-1 hover:border-emerald-400/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="programs" className="bg-slate-950/40 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Smart plans</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white">Programs designed for your goals.</h2>
              </div>
              <button className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/15">
                Explore all plans <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {programs.map((program, index) => (
                <div key={program.title} className="rounded-[1.75rem] border border-white/10 bg-[#161B2E] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-300 text-[#0B1120]">
                      {index === 0 ? <Target className="h-5 w-5" /> : index === 1 ? <Dumbbell className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                    </div>
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                      {program.time}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{program.title}</h3>
                  <p className="mt-2 text-slate-300">Personalized coaching and habit structure for sustainable momentum.</p>
                  <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                    <div>
                      <div className="text-sm text-slate-400">Target intake</div>
                      <div className="text-2xl font-black text-white">{program.kcal}</div>
                    </div>
                    <button className="rounded-full bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10">View plan</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="results" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-8 rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-transparent p-8 md:grid-cols-[0.9fr_1.1fr] md:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Results</p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white">Smart progress without the overwhelm.</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/40 p-5">
                <ShieldCheck className="h-8 w-8 text-emerald-300" />
                <div className="mt-5 text-3xl font-black text-white">92%</div>
                <p className="mt-2 text-slate-300">Habit consistency score after three weeks of guided routines.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/40 p-5">
                <HeartPulse className="h-8 w-8 text-lime-300" />
                <div className="mt-5 text-3xl font-black text-white">34 min</div>
                <p className="mt-2 text-slate-300">Average daily movement support guided by your schedule.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="pricing" className="border-t border-white/10 bg-[#0D1220]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-center md:flex-row md:text-left">
          <div>
            <div className="text-2xl font-black tracking-tight text-white">Healthify<span className="text-emerald-400">You</span></div>
            <p className="mt-2 text-sm text-slate-400">AI-powered wellness for real life.</p>
          </div>

          <button className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-bold text-[#062311] transition hover:-translate-y-0.5 hover:bg-lime-300">
            Start your plan <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;

