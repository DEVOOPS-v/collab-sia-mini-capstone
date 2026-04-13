import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, router } from "@inertiajs/react";
import { useEffect, useState, useMemo } from "react";
// 1. Import AOS and its styles
import AOS from "aos";
import "aos/dist/aos.css";

import {
    Plus,
    Code2,
    Check,
    Terminal,
    GitBranch,
    ArrowUpRight,
    Zap,
    X,
} from "lucide-react";

const Dashboard = () => {
    const { auth } = usePage().props;

    // 2. Initialize AOS
    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: "ease-out-cubic",
            once: true,
        });
    }, []);

    const uniqueInvites = useMemo(() => {
        const rawNotifications = auth.user.notifications || [];
        return rawNotifications.filter(
            (v, i, a) =>
                a.findIndex((t) => t.data.team_id === v.data.team_id) === i,
        );
    }, [auth.user.notifications]);

    const [showInviteFlash, setShowInviteFlash] = useState(false);
    const [isConfirming, setIsConfirming] = useState(false);
    const [activeInvite, setActiveInvite] = useState(null);

    useEffect(() => {
        if (uniqueInvites.length > 0) {
            setActiveInvite(uniqueInvites[0]);
            const timer = setTimeout(() => setShowInviteFlash(true), 800);
            return () => clearTimeout(timer);
        } else {
            setShowInviteFlash(false);
            setIsConfirming(false);
            setActiveInvite(null);
        }
    }, [uniqueInvites]);

    const handleAction = (type, notification) => {
        if (!notification?.id) return;
        setShowInviteFlash(false);
        setIsConfirming(false);

        const url =
            type === "accept"
                ? `/notifications/${notification.id}/accept`
                : `/notifications/${notification.id}/decline`;

        router.post(
            url,
            {},
            {
                preserveScroll: true,
                onFinish: () => setActiveInvite(null),
            },
        );
    };

    return (
        <div className="max-w-[1600px] mx-auto space-y-10 relative">
            <Head title="Developer Dashboard" />

            {/* Notification Toast */}
            <div
                className={`fixed top-24 right-4 md:right-8 z-[100] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
                    showInviteFlash
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0 pointer-events-none"
                }`}
            >
                <div className="bg-indigo-600 p-[1px] rounded-2xl shadow-[0_20px_50px_rgba(79,70,229,0.3)] w-80 md:w-96">
                    <div className="bg-[#0a0a0c] p-5 rounded-[calc(1rem-1px)] border border-white/10 relative overflow-hidden">
                        {!isConfirming ? (
                            <div className="flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                <div className="h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                                    <Zap
                                        size={20}
                                        className="text-white fill-current animate-pulse"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">
                                        Sync Invitation
                                    </p>
                                    <p className="text-sm text-white truncate font-medium">
                                        Join{" "}
                                        <span className="text-indigo-400">
                                            {activeInvite?.data?.team_name ||
                                                "New Team"}
                                        </span>
                                        ?
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsConfirming(true)}
                                    className="bg-white text-black px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter hover:bg-indigo-500 hover:text-white transition-all"
                                >
                                    Review
                                </button>
                                <button
                                    onClick={() => setShowInviteFlash(false)}
                                    className="text-slate-500 hover:text-white transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                <p className="text-xs text-slate-300">
                                    Accept invitation from{" "}
                                    <span className="text-white font-bold">
                                        {activeInvite?.data?.inviter_name}
                                    </span>
                                    ?
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() =>
                                            handleAction("accept", activeInvite)
                                        }
                                        className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all"
                                    >
                                        Accept Join
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleAction(
                                                "decline",
                                                activeInvite,
                                            )
                                        }
                                        className="flex-1 py-2 bg-white/5 text-slate-400 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 hover:text-red-500 transition-all"
                                    >
                                        Decline
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* --- Stats Grid with AOS Fade Up --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div
                    data-aos="fade-up"
                    data-aos-delay="100"
                    className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm group"
                >
                    <div className="flex justify-between items-start mb-8">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                            Active Peers
                        </h3>
                        <div className="p-2 bg-indigo-50 rounded-full text-indigo-600">
                            <GitBranch size={16} />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <img
                                    key={i}
                                    src={`https://i.pravatar.cc/150?u=collab${i}`}
                                    className="h-10 w-10 rounded-full border-4 border-white object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                />
                            ))}
                        </div>
                        <button className="h-10 w-10 rounded-full border border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
                            <Plus size={18} />
                        </button>
                    </div>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 shadow-2xl"
                >
                    <div className="flex justify-between items-start mb-6">
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                            Total Snippets
                        </h3>
                        <Code2 size={18} className="text-indigo-400" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-5xl font-light tracking-tighter text-white">
                            128
                        </span>
                        <span className="text-indigo-400 text-[10px] font-black mt-2 uppercase tracking-widest">
                            +12 TODAY
                        </span>
                    </div>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="300"
                    className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm"
                >
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">
                        System Health
                    </h3>
                    <div className="flex items-end gap-1.5 h-16">
                        {[40, 60, 30, 95, 50, 80, 70].map((h, i) => (
                            <div
                                key={i}
                                style={{ height: `${h}%` }}
                                className={`w-full rounded-t-sm ${h > 90 ? "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "bg-slate-200"}`}
                            />
                        ))}
                    </div>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="400"
                    className="bg-indigo-600 p-1 rounded-[2rem] group cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
                >
                    <div className="bg-[#0a0a0c] h-full w-full rounded-[1.9rem] p-7 flex flex-col justify-between overflow-hidden">
                        <div>
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-1">
                                Compute Power
                            </p>
                            <h3 className="text-4xl font-light text-white tracking-tight">
                                Pro<span className="text-indigo-600">.</span>
                            </h3>
                        </div>
                        <button className="mt-4 w-full py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo-500 hover:text-white transition-colors">
                            Manage Node
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
                <div
                    data-aos="fade-up"
                    data-aos-delay="500"
                    className="lg:col-span-2 bg-white rounded-[2.5rem] p-6 md:p-10 border border-slate-200 shadow-sm overflow-hidden"
                >
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-light tracking-tighter">
                            Active Repositories
                        </h2>
                        <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 flex items-center gap-2">
                            View Github <ArrowUpRight size={14} />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[500px]">
                            <thead>
                                <tr className="text-left text-slate-400 text-[9px] uppercase tracking-[0.3em] font-black border-b border-slate-100">
                                    <th className="pb-6 px-4">Repository</th>
                                    <th className="pb-6 px-4">Branch</th>
                                    <th className="pb-6 px-4 text-right">
                                        Commits
                                    </th>
                                    <th className="pb-6 px-4 text-center">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                <RepoRow
                                    name="core-api-v3"
                                    branch="main"
                                    commits="1.2k"
                                    status="Live"
                                />
                                <RepoRow
                                    name="collab-ui-kit"
                                    branch="alpha-v2"
                                    commits="842"
                                    status="Testing"
                                />
                                <RepoRow
                                    name="auth-gateway"
                                    branch="fix/security"
                                    commits="92"
                                    status="Building"
                                />
                            </tbody>
                        </table>
                    </div>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="600"
                    className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl border border-slate-800 h-fit"
                >
                    <h2 className="text-xl font-bold tracking-tight text-white mb-10 flex items-center gap-2">
                        <Terminal size={20} className="text-indigo-500" /> Live
                        Console
                    </h2>
                    <div className="space-y-8 relative before:absolute before:left-[23px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
                        <LogItem
                            title="Terminal Auth"
                            desc={`Session for ${auth.user.name}`}
                            time="Just now"
                        />
                        {uniqueInvites.map((notif) => (
                            <LogItem
                                key={notif.id}
                                title="Team Request"
                                desc={`Inbound from ${notif.data.inviter_name}`}
                                time="Action Required"
                                highlight
                                onClick={() => {
                                    setActiveInvite(notif);
                                    setShowInviteFlash(true);
                                }}
                            />
                        ))}
                        {uniqueInvites.length === 0 && (
                            <LogItem
                                title="System Idle"
                                desc="No incoming data packets"
                                time="Standing by"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const RepoRow = ({ name, branch, commits, status }) => (
    <tr className="group hover:bg-slate-50 transition-colors">
        <td className="py-6 px-4">
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                    <Terminal
                        size={18}
                        className="text-slate-400 group-hover:text-indigo-600"
                    />
                </div>
                <span className="font-bold text-slate-900 text-sm">{name}</span>
            </div>
        </td>
        <td className="py-6 px-4 text-slate-500 font-mono text-[11px] uppercase">
            {branch}
        </td>
        <td className="py-6 px-4 text-right font-light text-slate-900 text-lg">
            {commits}
        </td>
        <td className="py-6 px-4 text-center">
            <span
                className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                    status === "Live"
                        ? "border-emerald-200 text-emerald-600 bg-emerald-50"
                        : status === "Building"
                          ? "border-indigo-200 text-indigo-600 bg-indigo-50 animate-pulse"
                          : "border-slate-200 text-slate-500 bg-slate-50"
                }`}
            >
                {status}
            </span>
        </td>
    </tr>
);

const LogItem = ({ title, desc, time, highlight, onClick }) => (
    <div
        onClick={onClick}
        className={`flex gap-6 relative z-10 group ${onClick ? "cursor-pointer hover:translate-x-1" : ""} transition-transform`}
    >
        <div
            className={`h-12 w-12 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                highlight
                    ? "bg-indigo-600 border-indigo-400 animate-pulse group-hover:bg-indigo-500"
                    : "bg-[#0a0a0c] border-white/10"
            }`}
        >
            <Check
                size={16}
                className={highlight ? "text-white" : "text-indigo-400"}
            />
        </div>
        <div>
            <p
                className={`font-bold text-sm tracking-tight ${highlight ? "text-indigo-400" : "text-white"}`}
            >
                {title}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
            <p
                className={`text-[9px] mt-2 font-black uppercase tracking-widest ${highlight ? "text-indigo-300" : "text-slate-600"}`}
            >
                {time}
            </p>
        </div>
    </div>
);

Dashboard.layout = (page) => (
    <AuthenticatedLayout children={page} header="Developer Console" />
);

export default Dashboard;
