import { useEffect, useState } from 'react'
import {
  BarChart3,
  Bot,
  FileText,
  LayoutDashboard,
  ListTodo,
  Mic,
  MoonStar,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Users,
  Video,
} from 'lucide-react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const navItems = [
  { href: '/', label: 'Home', icon: Sparkles },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/meeting', label: 'Meeting Room', icon: Video },
  { href: '/summary', label: 'AI Summary', icon: FileText },
  { href: '/workspace', label: 'Workspace', icon: Users },
  { href: '/kanban', label: 'Kanban', icon: ListTodo },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
]

function Header({ theme, onToggleTheme }: { theme: 'dark' | 'light'; onToggleTheme: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-violet-500 p-2 text-white shadow-xl shadow-sky-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-sky-500">IntellMeet</p>
            <p className="text-sm text-slate-500 dark:text-slate-300">AI-Powered Meeting Platform</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden sm:inline-flex">Book demo</Button>
          <Button asChild>
            <Link to="/login">Start free</Link>
          </Button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-xl border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}

function SectionLabel({ text }: { text: string }) {
  return <p className="text-sm uppercase tracking-[0.35em] text-sky-500">{text}</p>
}

function LandingPage() {
  return (
    <div className="space-y-20 py-10">
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <Badge>Enterprise AI collaboration suite</Badge>
          <h1 className="max-w-xl text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Transform meetings into actionable insights.
          </h1>
          <p className="max-w-xl text-lg text-slate-600 dark:text-slate-300">
            IntellMeet combines AI summaries, live transcription, team workspace, and analytics into one premium collaboration hub for modern revenue teams.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg">Start your free trial</Button>
            <Button variant="outline" size="lg">Watch overview</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['98%', 'summary accuracy'],
              ['12x', 'faster follow-ups'],
              ['24/7', 'AI meeting assistance'],
            ].map(([value, label]) => (
              <Card key={label} className="p-5">
                <p className="text-2xl font-black text-slate-900 dark:text-white">{value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{label}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-6 shadow-[0_30px_60px_-25px_rgba(56,189,248,0.45)]">
          <div className="space-y-4 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 text-white">
            <div className="flex items-center justify-between text-sm text-slate-200">
              <span>Weekly Sync</span>
              <Badge className="border-sky-400/30 bg-sky-400/10 text-sky-100">Live</Badge>
            </div>
            <h2 className="text-2xl font-semibold">AI Meeting Intelligence</h2>
            <p className="text-slate-300">Automates action items, decisions, and next steps for every meeting.</p>
            <div className="rounded-2xl border border-slate-700 bg-white/6 p-4">
              <div className="flex items-center gap-3 text-sm text-slate-200"><Bot className="h-4 w-4 text-sky-300" /> AI summary ready</div>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-3xl font-black">92%</span>
                <span className="text-slate-300">meeting productivity uplift</span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {['Transcription', 'Decision tracking', 'Action items', 'Engagement score'].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-700 bg-white/6 p-3 text-sm text-slate-100">{item}</div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[
          ['Smart summaries', 'Generate polished recaps, decisions, and next steps in seconds.'],
          ['Live transcription', 'Capture every critical point with multilingual support.'],
          ['Team workspace', 'Share notes, files, and project updates in one place.'],
          ['Analytics', 'See adoption, engagement, and productivity reports at a glance.'],
        ].map(([title, text]) => (
          <Card key={title} className="p-5">
            <Sparkles className="mb-3 h-6 w-6 text-sky-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{text}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <SectionLabel text="AI Meeting Intelligence" />
            <CardTitle>Automation that feels like a teammate</CardTitle>
            <CardDescription>Use AI to coordinate follow-ups, assign owners, and surface blockers automatically.</CardDescription>
          </CardHeader>
          <CardContent>
            {['Capture decisions in real time', 'Auto-generate action links', 'Suggest next best actions for every participant'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <span className="text-sm text-slate-700 dark:text-slate-200">{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <SectionLabel text="Metrics" />
            <CardTitle>What teams unlock with IntellMeet</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {[
              ['Meeting coverage', '89% of recurring meetings now have summaries'],
              ['Follow-up speed', '3.2x faster handoffs across project teams'],
              ['Engagement', '67% rise in participation from action-oriented recaps'],
              ['Retention', 'Reduced meeting fatigue through better agendas'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/70">
                <p className="text-sm uppercase tracking-[0.25em] text-sky-500">{title}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <SectionLabel text="Testimonials" />
            <CardTitle>Trusted by modern teams</CardTitle>
          </CardHeader>
          <CardContent>
            {[
              '“We cut post-meeting admin by 70% and finally turned discussion into action.”',
              '“The summaries are clean, the workspace is elegant, and adoption was immediate.”',
            ].map((quote) => (
              <blockquote key={quote} className="rounded-3xl border border-slate-200 bg-slate-50/90 p-5 text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">{quote}</blockquote>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <SectionLabel text="Pricing" />
            <CardTitle>Flexible for every team size</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {[
              ['Starter', '$19', 'For small teams'],
              ['Scale', '$79', 'For growth-focused enterprises'],
            ].map(([name, amount, detail]) => (
              <div key={name} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/70">
                <p className="text-sm uppercase tracking-[0.25em] text-sky-500">{name}</p>
                <p className="mt-3 text-3xl font-black text-slate-900 dark:text-white">{amount}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <SectionLabel text="FAQ" />
            <CardTitle>Questions teams ask most</CardTitle>
          </CardHeader>
          <CardContent>
            {['Can I use this with existing video tools?', 'How quickly can we onboard our team?', 'Do summaries include action items?'].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">{item}</div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <SectionLabel text="Why it works" />
            <CardTitle>Built for premium enterprise workflows</CardTitle>
          </CardHeader>
          <CardContent>
            {['Responsive design across desktop, tablet, and mobile', 'Accessible UI patterns and strong contrast', 'Modern glassmorphism, silky animations, and dark/light modes'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <Sparkles className="h-5 w-5 text-indigo-500" />
                <span className="text-sm text-slate-700 dark:text-slate-200">{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function AuthPage({ type }: { type: 'login' | 'signup' | 'forgot' }) {
  const title = type === 'login' ? 'Welcome back' : type === 'signup' ? 'Create your workspace' : 'Reset your password'
  const copy = type === 'login' ? 'Access your meeting intelligence and team notes.' : type === 'signup' ? 'Kick off a secure meeting workspace for your team.' : 'We will send secure recovery steps to your inbox.'

  return (
    <section className="grid min-h-[80vh] items-center py-10 lg:grid-cols-[1fr_0.9fr]">
      <Card className="p-8">
        <SectionLabel text="Authentication" />
        <h1 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">{title}</h1>
        <p className="mt-3 max-w-md text-slate-600 dark:text-slate-300">{copy}</p>
        <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
          <Input placeholder="Email address" />
          {type !== 'forgot' && <Input placeholder="Password" type="password" />}
          {type === 'signup' && <Input placeholder="Company name" />}
          <Button className="w-full">{type === 'login' ? 'Sign in' : type === 'signup' ? 'Create account' : 'Send reset link'}</Button>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            {type === 'login' ? <Link className="text-sky-500" to="/forgot-password">Forgot password?</Link> : <Link className="text-sky-500" to="/login">Back to sign in</Link>}
          </p>
        </div>
      </Card>
      <Card className="p-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 text-white">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-200">Enterprise-ready</p>
          <h2 className="mt-4 text-2xl font-semibold">Secure collaboration for distributed teams.</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-200">
            {['SSO-ready workspace', 'AI recaps and action items', 'Protected meeting notes & files'].map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </div>
      </Card>
    </section>
  )
}

function DashboardPage() {
  return (
    <div className="space-y-8 py-10">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <SectionLabel text="Executive view" />
            <CardTitle>Meeting command center</CardTitle>
            <CardDescription>Track usage, action items, and productivity across your workspace.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {[
              ['Upcoming meetings', '18 scheduled'],
              ['AI summaries generated', '42 this week'],
              ['Average follow-up speed', '12 min'],
              ['Team engagement', '81%'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/70">
                <p className="text-sm uppercase tracking-[0.25em] text-sky-500">{title}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <SectionLabel text="Team activity" />
            <CardTitle>Recent meetings</CardTitle>
          </CardHeader>
          <CardContent>
            {['Product launch debrief', 'Quarterly roadmap review', 'Customer success sync'].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{item}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">15 mins ago</p>
                </div>
                <Badge>Ready</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <SectionLabel text="Productivity" />
            <CardTitle>Weekly momentum</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-3">
              {[
                'h-[48px]',
                'h-[62px]',
                'h-[58px]',
                'h-[74px]',
                'h-[81px]',
                'h-[90px]',
                'h-[96px]',
              ].map((heightClass, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div className={`w-full rounded-t-2xl bg-gradient-to-t from-sky-500 to-indigo-500 ${heightClass}`} />
                  <span className="text-xs text-slate-500 dark:text-slate-300">W{index + 1}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <SectionLabel text="Loading states" />
            <CardTitle>Smart skeletons</CardTitle>
            <CardDescription>Use subtle placeholders while new data loads.</CardDescription>
          </CardHeader>
          <CardContent>
            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse rounded-3xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="mt-3 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
                <div className="mt-2 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function MeetingRoomPage() {
  return (
    <section className="grid gap-6 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <SectionLabel text="Live room" />
            <h1 className="text-2xl font-black text-slate-950 dark:text-white">Quarterly Planning Session</h1>
          </div>
          <Badge>Recording</Badge>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {['Ava', 'Jordan', 'Maya', 'Lee'].map((name, index) => (
            <div key={name} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-sm uppercase tracking-[0.25em] text-sky-500">Participant {index + 1}</p>
              <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{name}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button><Video className="mr-2 h-4 w-4" /> Share screen</Button>
          <Button variant="outline"><Mic className="mr-2 h-4 w-4" /> Record</Button>
          <Button variant="outline">Raise hand</Button>
        </div>
      </Card>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Live chat</CardTitle>
            <CardDescription>Context-aware messages and reactions.</CardDescription>
          </CardHeader>
          <CardContent>
            {['Ava: We should prioritize onboarding metrics.', 'Jordan: AI summary looks ready.'].map((msg) => (
              <div key={msg} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">{msg}</div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI transcription</CardTitle>
            <CardDescription>Key phrases are highlighted in real time.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/70">“The new workflow should improve handoffs and reduce follow-up friction by 40%.”</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function SummaryPage() {
  return (
    <section className="grid gap-6 py-10 xl:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <CardHeader>
          <SectionLabel text="AI Summary" />
          <CardTitle>Meeting transcript and recap</CardTitle>
          <CardDescription>Export ready summaries and action items.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">The team aligned on launch milestones, agreed to add a new analytics view, and identified onboarding friction as the top priority.</div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/70">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Action items</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>• Design team to ship analytics preview by Friday — Maya</li>
              <li>• Customer success to update onboarding checklist — Jordan</li>
              <li>• Product to confirm KPI dashboard — Ava</li>
            </ul>
          </div>
          <Button className="w-full">Export PDF</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Key discussion points</CardTitle>
        </CardHeader>
        <CardContent>
          {['Launch readiness score improved to 86%', 'Onboarding friction flagged as top issue', 'Two pilots approved for next month'].map((item) => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">{item}</div>
          ))}
        </CardContent>
      </Card>
    </section>
  )
}

function WorkspacePage() {
  return (
    <section className="grid gap-6 py-10 xl:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <CardHeader>
          <SectionLabel text="Team workspace" />
          <CardTitle>Team members</CardTitle>
        </CardHeader>
        <CardContent>
          {['Ava Patel', 'Jordan Kim', 'Maya Chen', 'Lee Morgan'].map((member) => (
            <div key={member} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{member}</span>
              <Badge>Online</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Project overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300">Centralized workspace for team notes, roadmap updates, and file sharing for the current release cycle.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Shared notes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">Highlights from the launch review: unify onboarding, improve meeting recaps, and keep cross-functional follow-ups visible.</div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function KanbanPage() {
  const columns = ['To Do', 'In Progress', 'Review', 'Completed']
  const tasks = ['Finalize release notes', 'Draft onboarding FAQ', 'QA pass for analytics view', 'Ship AI theme update']

  return (
    <section className="py-10">
      <Card className="mb-6">
        <CardHeader>
          <SectionLabel text="Kanban board" />
          <CardTitle>Drag and drop planning board</CardTitle>
          <CardDescription>Prioritize work across the release and support pipeline.</CardDescription>
        </CardHeader>
      </Card>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((column) => (
          <Card key={column} className="min-h-[280px]">
            <CardHeader>
              <CardTitle>{column}</CardTitle>
            </CardHeader>
            <CardContent>
              {tasks.slice(0, column === 'Completed' ? 1 : 2).map((task) => (
                <div key={`${column}-${task}`} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">{task}</div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function AnalyticsPage() {
  return (
    <section className="space-y-6 py-10">
      <Card>
        <CardHeader>
          <SectionLabel text="Analytics dashboard" />
          <CardTitle>Meeting frequency and productivity</CardTitle>
          <CardDescription>Enterprise metrics for engagement, productivity, and team health.</CardDescription>
        </CardHeader>
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Meeting frequency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-3">
              {[
                'h-[35px]',
                'h-[45px]',
                'h-[60px]',
                'h-[70px]',
                'h-[78px]',
                'h-[88px]',
                'h-[96px]',
              ].map((heightClass, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div className={`w-full rounded-t-2xl bg-gradient-to-t from-emerald-500 to-sky-500 ${heightClass}`} />
                  <span className="text-xs text-slate-500 dark:text-slate-300">M{index + 1}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Team engagement metrics</CardTitle>
          </CardHeader>
          <CardContent>
            {['Executive sync coverage: 94%', 'Action item completion: 82%', 'AI recap adoption: 76%', 'Meeting fatigue reduction: 41%'].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">{item}</div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_rgba(15,23,42,0)_18%),linear-gradient(135deg,#f8fbff_0%,#eff6ff_45%,#eef2ff_100%)] text-slate-900 transition-colors dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.10),_rgba(2,6,23,0)_18%),linear-gradient(135deg,#020617_0%,#111827_50%,#172554_100%)] dark:text-slate-100">
      <Header theme={theme} onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))} />
      <main className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage type="login" />} />
          <Route path="/signup" element={<AuthPage type="signup" />} />
          <Route path="/forgot-password" element={<AuthPage type="forgot" />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/meeting" element={<MeetingRoomPage />} />
          <Route path="/summary" element={<SummaryPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/kanban" element={<KanbanPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200/70 bg-white/75 py-6 text-sm text-slate-500 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 IntellMeet. Premium AI meeting and collaboration platform.</p>
          <p>Built for fast-moving enterprise teams.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
