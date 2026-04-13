import React, { useEffect, useState } from "react";
import { Link, Head } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import AOS from "aos";
import "aos/dist/aos.css";
import {
    ArrowRight,
    Users,
    Shield,
    Zap,
    MousePointer2,
    Bell,
    Plus,
    User,
    BarChart3,
    CheckCircle2,
    MessageSquare,
    Code2,
    Activity,
    GitBranch,
    GitPullRequest,
    Terminal,
    Cloud,
    Star,
    Globe,
    Lock,
    Headphones,
    Download,
    PlayCircle,
} from "lucide-react";

const Welcome = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: "ease-out-expo",
        });
    }, []);

    return (
        <GuestLayout>
            <Head title="Collab | Build Together" />

            <style>{`
                body {
                    background-color: #ffffff;
                }
                
                .bg-gradient-main {
                    background: radial-gradient(circle at 0% 100%, rgba(99, 102, 241, 0.15) 0%, transparent 40%),
                                radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.15) 0%, transparent 40%),
                                #ffffff;
                }

                .floating-cursor {
                    animation: float-cursor 5s ease-in-out infinite;
                }

                @keyframes float-cursor {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(10px, -15px); }
                }

                .glass-input {
                    background: rgba(255, 255, 255, 0.7);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }

                .hero-title {
                    font-size: clamp(3rem, 8vw, 6rem);
                    line-height: 1.1;
                }

                .feature-card {
                    transition: all 0.3s ease;
                }
                .feature-card:hover {
                    transform: translateY(-8px);
                }

                @keyframes pulse-soft {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
                .animate-pulse-soft {
                    animation: pulse-soft 3s ease-in-out infinite;
                }

                .hover-underline {
                    position: relative;
                }
                .hover-underline::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: -4px;
                    left: 0;
                    background-color: currentColor;
                    transition: width 0.3s ease;
                }
                .hover-underline:hover::after {
                    width: 100%;
                }

                .desktop-mockup {
                    box-shadow: 0 30px 60px -20px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.05);
                }

                .code-line {
                    font-family: 'SF Mono', 'Fira Code', monospace;
                }
            `}</style>

            <div className="bg-gradient-main min-h-screen font-sans text-slate-900 selection:bg-indigo-100">
                {/* Hero Section */}
                <section className="relative px-6 pt-16 pb-32 overflow-hidden">
                    {/* Floating cursors */}
                    <div className="absolute top-1/4 left-[8%] floating-cursor hidden lg:block">
                        <div className="bg-black text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
                            <MousePointer2 size={12} fill="white" /> alex
                        </div>
                    </div>
                    <div
                        className="absolute top-1/3 right-[8%] floating-cursor hidden lg:block"
                        style={{ animationDelay: "1s" }}
                    >
                        <div className="bg-black text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
                            <MousePointer2 size={12} fill="white" /> priya
                        </div>
                    </div>
                    <div
                        className="absolute bottom-20 left-[20%] floating-cursor hidden lg:block"
                        style={{ animationDelay: "2s" }}
                    >
                        <div className="bg-indigo-100 text-indigo-800 px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
                            <GitBranch size={12} /> 12 PRs open
                        </div>
                    </div>

                    <div className="max-w-7xl mx-auto text-center relative z-10">
                        <h1
                            className="hero-title font-bold tracking-tight mb-6"
                            data-aos="fade-up"
                        >
                            Build together, Automate
                            <br />
                            <span className="text-slate-400 font-light italic">
                                develop faster
                            </span>
                        </h1>
                        <p
                            className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            The unified workspace for modern developers.
                            Integrate your workflows, manage sprints, and
                            collaborate in real‑time within a pixel‑perfect
                            ecosystem.
                        </p>

                        {/* Desktop Mockup - Code Collaboration UI */}
                        <div
                            className="relative mt-20 max-w-6xl mx-auto"
                            data-aos="zoom-out-up"
                            data-aos-duration="1500"
                        >
                            <div className="relative mx-auto w-full max-w-4xl bg-white rounded-t-xl rounded-b-2xl shadow-2xl desktop-mockup overflow-hidden z-20 border border-slate-200">
                                {/* Browser chrome */}
                                <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-slate-200">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                    </div>
                                    <div className="flex-1 text-center">
                                        <div className="inline-flex items-center gap-2 bg-white/80 rounded-full px-4 py-1 text-xs text-slate-500">
                                            <Lock size={10} />
                                            app.collab.com/workspace
                                        </div>
                                    </div>
                                    <div className="w-6"></div>
                                </div>
                                {/* Dashboard Content - Developer focused */}
                                <div className="p-6 bg-white">
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-900">
                                                Good morning, Alex 👋
                                            </h2>
                                            <p className="text-slate-500 text-sm">
                                                Your team's activity overview
                                            </p>
                                        </div>
                                        <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-medium flex items-center gap-2">
                                            <Download size={14} /> Export report
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                        <div className="bg-slate-50 rounded-2xl p-5">
                                            <p className="text-xs text-slate-400 uppercase font-bold">
                                                Active PRs
                                            </p>
                                            <p className="text-3xl font-bold mt-1">
                                                14
                                            </p>
                                            <span className="text-xs text-emerald-600 mt-2 inline-block">
                                                ↑ 4 from last week
                                            </span>
                                        </div>
                                        <div className="bg-slate-50 rounded-2xl p-5">
                                            <p className="text-xs text-slate-400 uppercase font-bold">
                                                Commits (this week)
                                            </p>
                                            <p className="text-3xl font-bold mt-1">
                                                247
                                            </p>
                                            <span className="text-xs text-emerald-600 mt-2 inline-block">
                                                ↑ 12%
                                            </span>
                                        </div>
                                        <div className="bg-slate-50 rounded-2xl p-5">
                                            <p className="text-xs text-slate-400 uppercase font-bold">
                                                Team Members
                                            </p>
                                            <p className="text-3xl font-bold mt-1">
                                                12
                                            </p>
                                            <span className="text-xs text-slate-500 mt-2 inline-block">
                                                5 online now
                                            </span>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 rounded-2xl p-5">
                                        <div className="flex justify-between mb-4">
                                            <p className="font-bold">
                                                Recent Activity
                                            </p>
                                            <a
                                                href="#"
                                                className="text-xs text-indigo-600"
                                            >
                                                View all →
                                            </a>
                                        </div>
                                        {[
                                            {
                                                user: "sarah",
                                                action: "opened PR #42",
                                                repo: "collab/frontend",
                                                time: "2 min ago",
                                            },
                                            {
                                                user: "mike",
                                                action: "merged PR #38",
                                                repo: "collab/api",
                                                time: "1 hour ago",
                                            },
                                            {
                                                user: "julia",
                                                action: "commented on #41",
                                                repo: "collab/docs",
                                                time: "3 hours ago",
                                            },
                                        ].map((item, i) => (
                                            <div
                                                key={i}
                                                className="flex justify-between py-3 border-b border-slate-200 last:border-0"
                                            >
                                                <div>
                                                    <p className="font-medium text-sm">
                                                        <span className="font-bold">
                                                            {item.user}
                                                        </span>{" "}
                                                        {item.action}
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        {item.repo}
                                                    </p>
                                                </div>
                                                <p className="text-xs text-slate-400">
                                                    {item.time}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Floating Form Card (invite team) */}
                            <div
                                className="absolute -right-4 md:right-[-5%] top-1/4 w-80 bg-white rounded-3xl shadow-2xl p-8 z-30 border border-slate-100 hidden lg:block"
                                data-aos="fade-left"
                                data-aos-delay="400"
                            >
                                <div className="space-y-6">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">
                                            Full Name
                                        </label>
                                        <div className="flex items-center gap-3 p-4 glass-input rounded-2xl">
                                            <User
                                                size={18}
                                                className="text-slate-300"
                                            />
                                            <input
                                                type="text"
                                                defaultValue="Alex Rivera"
                                                className="bg-transparent border-none p-0 focus:ring-0 text-sm font-medium w-full outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">
                                            GitHub Handle
                                        </label>
                                        <div className="flex items-center gap-3 p-4 border border-indigo-200 bg-indigo-50/30 rounded-2xl">
                                            <GitBranch
                                                size={18}
                                                className="text-indigo-400"
                                            />
                                            <input
                                                type="text"
                                                defaultValue="alexr"
                                                className="bg-transparent border-none p-0 focus:ring-0 text-sm font-medium w-full outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">
                                            Invite teammates
                                        </label>
                                        <div className="flex gap-2">
                                            {[
                                                "sarah",
                                                "mike",
                                                "julia",
                                                "+5",
                                            ].map((name, i) => (
                                                <div
                                                    key={i}
                                                    className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600"
                                                >
                                                    {name[0].toUpperCase()}
                                                </div>
                                            ))}
                                            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white cursor-pointer">
                                                <Plus size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Left floating stat card */}
                            <div
                                className="absolute -left-8 md:left-[-3%] bottom-1/4 w-64 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-100 z-30 hidden lg:block"
                                data-aos="fade-right"
                                data-aos-delay="600"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                        <GitPullRequest
                                            size={18}
                                            className="text-emerald-600"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-400 uppercase font-bold">
                                            Avg. PR merge time
                                        </p>
                                        <p className="text-xl font-bold text-emerald-600">
                                            2.4 hours
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-32 px-6 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-20" data-aos="fade-up">
                            <span className="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                                Built for Teams
                            </span>
                            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mt-6 mb-6">
                                Everything your dev team <br />
                                <span className="text-slate-400">
                                    needs under one roof
                                </span>
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                                Stop context‑switching. Collab brings code
                                review, chat, sprints, and analytics into a
                                single workspace.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: (
                                        <MessageSquare
                                            className="text-indigo-600"
                                            size={28}
                                        />
                                    ),
                                    title: "Dev-First Chat",
                                    description:
                                        "Markdown support, code snippets, and threaded discussions for better clarity.",
                                    color: "bg-indigo-50",
                                },
                                {
                                    icon: (
                                        <GitBranch
                                            className="text-emerald-600"
                                            size={28}
                                        />
                                    ),
                                    title: "Git Integration",
                                    description:
                                        "Connect GitHub, GitLab, or Bitbucket. Get PR notifications and inline reviews.",
                                    color: "bg-emerald-50",
                                },
                                {
                                    icon: (
                                        <BarChart3
                                            className="text-amber-600"
                                            size={28}
                                        />
                                    ),
                                    title: "Sprint Analytics",
                                    description:
                                        "Visualize team velocity, commit frequency, and cycle time.",
                                    color: "bg-amber-50",
                                },
                                {
                                    icon: (
                                        <Terminal
                                            className="text-blue-600"
                                            size={28}
                                        />
                                    ),
                                    title: "Cloud Workspaces",
                                    description:
                                        "Spin up ephemeral dev environments directly from your dashboard.",
                                    color: "bg-blue-50",
                                },
                                {
                                    icon: (
                                        <Shield
                                            className="text-purple-600"
                                            size={28}
                                        />
                                    ),
                                    title: "Enterprise Security",
                                    description:
                                        "SSO, audit logs, and fine‑grained permissions out of the box.",
                                    color: "bg-purple-50",
                                },
                                {
                                    icon: (
                                        <Cloud
                                            className="text-cyan-600"
                                            size={28}
                                        />
                                    ),
                                    title: "Seamless Deployments",
                                    description:
                                        "One‑click deploys to Vercel, Netlify, or AWS from any branch.",
                                    color: "bg-cyan-50",
                                },
                            ].map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="feature-card p-8 rounded-3xl bg-white border border-slate-100 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                                    data-aos="fade-up"
                                    data-aos-delay={idx * 100}
                                >
                                    <div
                                        className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                                    >
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats Section - Commit Activity */}
                <section className="py-32 px-6 bg-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div data-aos="fade-right">
                                <span className="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                                    Real‑time Insights
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mt-6 mb-6">
                                    Monitor your <br /> team's heartbeat
                                </h2>
                                <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                                    See commit activity, pull request trends,
                                    and deployment frequency – all updated live.
                                    Make data‑driven decisions to keep your
                                    sprints on track.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        "Live commit stream",
                                        "Automated sprint reports",
                                        "Cycle time breakdown",
                                        "Export to CSV / Slack alerts",
                                    ].map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-3 text-slate-700 font-medium"
                                        >
                                            <CheckCircle2
                                                size={20}
                                                className="text-emerald-500"
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="relative" data-aos="fade-left">
                                <div className="bg-white rounded-[3rem] p-8 shadow-2xl border border-slate-100">
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <h4 className="font-bold text-slate-900">
                                                Commit Activity
                                            </h4>
                                            <p className="text-sm text-slate-400">
                                                Last 7 days
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                                            <span className="text-xs font-medium text-slate-500">
                                                Commits
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-end justify-between gap-2 h-48 mb-6">
                                        {[65, 45, 70, 55, 80, 60, 75].map(
                                            (height, i) => (
                                                <div key={i} className="flex-1">
                                                    <div
                                                        className="bg-indigo-500 rounded-t-lg transition-all duration-500 hover:bg-indigo-600"
                                                        style={{
                                                            height: `${height}%`,
                                                        }}
                                                    ></div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                                        <div className="text-center">
                                            <p className="text-xs text-slate-400 uppercase font-bold">
                                                Total Commits
                                            </p>
                                            <p className="text-xl font-bold text-indigo-600">
                                                1,284
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-xs text-slate-400 uppercase font-bold">
                                                Active PRs
                                            </p>
                                            <p className="text-xl font-bold text-amber-600">
                                                24
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-xs text-slate-400 uppercase font-bold">
                                                Velocity
                                            </p>
                                            <p className="text-xl font-bold text-slate-900">
                                                +32%
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-3 border border-slate-100 animate-pulse-soft">
                                    <div className="flex items-center gap-2">
                                        <Activity
                                            size={18}
                                            className="text-indigo-500"
                                        />
                                        <span className="text-xs font-bold text-slate-700">
                                            Live updates
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Integrations */}
                <section className="py-32 px-6 bg-white">
                    <div className="max-w-7xl mx-auto text-center">
                        <div data-aos="fade-up">
                            <span className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider">
                                Works with your stack
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mt-6 mb-6">
                                Connect your favorite <br /> dev tools
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-16">
                                Native integrations with GitHub, Slack, Jira,
                                Vercel, and 100+ other services.
                            </p>
                        </div>
                        <div
                            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            {[
                                "GitHub",
                                "GitLab",
                                "Slack",
                                "Jira",
                                "Vercel",
                                "Netlify",
                            ].map((tool, idx) => (
                                <div
                                    key={idx}
                                    className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-all group"
                                >
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Code2
                                            size={24}
                                            className="text-slate-400"
                                        />
                                    </div>
                                    <p className="font-medium text-slate-600">
                                        {tool}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-32 px-6 bg-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16" data-aos="fade-up">
                            <span className="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                                Loved by developers
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mt-6">
                                Trusted by engineering teams
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    name: "Alex Rivera",
                                    role: "Lead Engineer, Vercel",
                                    content:
                                        "Collab changed how we review code. The real‑time chat and PR integrations cut our cycle time in half.",
                                    rating: 5,
                                },
                                {
                                    name: "Priya Mehta",
                                    role: "CTO, Supabase",
                                    content:
                                        "The sprint analytics alone are worth the price. Finally, a tool that speaks the language of developers.",
                                    rating: 5,
                                },
                                {
                                    name: "James Chen",
                                    role: "DevOps Lead",
                                    content:
                                        "Beautiful UI, powerful integrations, and the team is incredibly responsive. A game changer.",
                                    rating: 5,
                                },
                            ].map((testimonial, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:shadow-xl transition-all"
                                    data-aos="fade-up"
                                    data-aos-delay={idx * 100}
                                >
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonial.rating)].map(
                                            (_, i) => (
                                                <Star
                                                    key={i}
                                                    size={16}
                                                    className="fill-amber-400 text-amber-400"
                                                />
                                            ),
                                        )}
                                    </div>
                                    <p className="text-slate-600 leading-relaxed mb-6">
                                        "{testimonial.content}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-slate-100 flex items-center justify-center">
                                            <User
                                                size={18}
                                                className="text-slate-500"
                                            />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">
                                                {testimonial.name}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {testimonial.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-32 px-6">
                    <div className="max-w-5xl mx-auto">
                        <div
                            className="rounded-[4rem] bg-gradient-to-br from-slate-900 to-slate-800 p-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl"
                            data-aos="fade-up"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter leading-tight">
                                Ready to build <br /> together?
                            </h2>
                            <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
                                Join thousands of developers who ship faster
                                with Collab. Start your free trial today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <Link
                                    href={route("register")}
                                    className="bg-white text-slate-900 font-bold px-10 py-5 rounded-2xl hover:scale-105 transition-transform text-lg shadow-xl shadow-black/20 flex items-center gap-2"
                                >
                                    Start Collaborating <ArrowRight size={18} />
                                </Link>
                                <button className="bg-slate-800 text-white font-bold px-10 py-5 rounded-2xl border border-slate-600 hover:bg-slate-700 transition-all text-lg flex items-center gap-2 justify-center">
                                    <PlayCircle size={18} /> Watch Demo
                                </button>
                            </div>
                            <p className="text-slate-400 text-sm mt-8">
                                No credit card required · Free 14-day trial
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </GuestLayout>
    );
};

export default Welcome;
