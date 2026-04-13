import React, { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import ActivityFeed from "@/Components/ActivityFeed";
import FlashCard from "@/Components/FlashCard";
import {
    Users,
    Copy,
    Check,
    Settings,
    GitBranch,
    Radio,
    UserPlus,
    Trash2,
    Target,
    ArrowUpRight,
    ShieldCheck,
    Clock,
    LayoutGrid,
} from "lucide-react";

export default function Show({
    team,
    members = [],
    pendingMembers = [],
    activities = [],
    isOwner,
    progress = 0,
    pushCount = 0,
}) {
    // --- Hook & State Management ---
    const { flash } = usePage().props;
    const [showWelcome, setShowWelcome] = useState(false);
    const [liveActivities, setLiveActivities] = useState(activities);
    const [inviteLink, setInviteLink] = useState("");
    const [copied, setCopied] = useState(false);

    // Watch for the flash message from the controller (sent after joining)
    useEffect(() => {
        if (flash?.showWelcomeModal) {
            setShowWelcome(true);
        }
    }, [flash?.showWelcomeModal]);

    // Live Laravel Echo integration
    useEffect(() => {
        if (!team?.id || !window.Echo) return;
        const eventName = ".activity.created";
        const channel = window.Echo.channel(`team.${team.id}`);
        channel.listen(eventName, (event) => {
            setLiveActivities((prev) => [event, ...prev]);
        });
        return () => channel.stopListening(eventName);
    }, [team?.id]);

    const generateInviteLink = () => {
        const link = `${window.location.origin}/join/${team?.invite_code}`;
        setInviteLink(link);
    };

    const copyInvite = () => {
        navigator.clipboard.writeText(inviteLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const removeMember = (userId) => {
        if (confirm("Permanently remove this personnel from the unit?")) {
            router.delete(route("teams.remove-member", [team.id, userId]), {
                preserveScroll: true,
            });
        }
    };

    const cancelInvitation = (inviteId) => {
        if (confirm("Rescind this recruitment invitation?")) {
            router.delete(route("teams.invitations.destroy", inviteId), {
                preserveScroll: true,
            });
        }
    };

    const switchTeam = () => {
        router.post(
            route("teams.switch", team.id),
            {},
            { preserveScroll: true },
        );
    };

    // UI Formatting Logic
    const rawName = team?.name || "Unit Terminal";
    const teamNameParts = rawName.split(" ");
    const firstName = teamNameParts[0];
    const restOfName = teamNameParts.slice(1).join(" ");

    return (
        <AuthenticatedLayout>
            <Head title={`Terminal: ${team?.name || "Unit"}`} />

            <div className="relative space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out p-6 bg-[#F8FAFC] min-h-screen text-slate-900">
                {/* --- Header Section --- */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                            <Radio size={14} className="animate-pulse" />
                            Live Unit Terminal //{" "}
                            {team?.id
                                ? team.id.toString().padStart(3, "0")
                                : "000"}
                        </p>
                        <h1 className="text-5xl font-light tracking-tighter text-slate-900">
                            {firstName}{" "}
                            <span className="font-black text-indigo-600">
                                {restOfName || "System"}
                            </span>
                        </h1>
                        {team?.repo_full_name && (
                            <div className="flex items-center gap-2 mt-4 px-4 py-2 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-full w-fit group">
                                <GitBranch
                                    size={14}
                                    className="text-slate-400 group-hover:text-indigo-500 transition-colors"
                                />
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">
                                    {team.repo_full_name}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={switchTeam}
                            className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm active:scale-95 flex items-center gap-2"
                        >
                            <LayoutGrid size={14} /> Set Active Unit
                        </button>
                        {isOwner && team?.id && (
                            <Link
                                href={route("teams.edit", team.id)}
                                className="p-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all shadow-lg active:scale-90"
                            >
                                <Settings size={20} />
                            </Link>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* --- Left Column: Progress & Recruitment --- */}
                    <div className="lg:col-span-2 space-y-8">
                        <FlashCard className="p-10 border-none shadow-xl shadow-slate-200/50 bg-white/80 backdrop-blur-md">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                                        Objective Status
                                    </p>
                                    <h2 className="text-3xl font-light tracking-tighter text-slate-800">
                                        Deployment{" "}
                                        <span className="font-black text-indigo-600">
                                            Goal.
                                        </span>
                                    </h2>
                                </div>
                                <Target className="text-indigo-100" size={48} />
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <p className="text-sm font-bold text-slate-600">
                                        {pushCount} / 50{" "}
                                        <span className="text-slate-400 font-medium ml-1">
                                            Commits
                                        </span>
                                    </p>
                                    <p className="text-2xl font-black text-indigo-600 italic">
                                        {Math.round(progress)}%
                                    </p>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-4 p-1 overflow-hidden">
                                    <div
                                        className="bg-indigo-600 h-full rounded-full transition-all duration-1000 ease-out relative"
                                        style={{ width: `${progress}%` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                                    </div>
                                </div>
                            </div>

                            {isOwner && (
                                <div className="mt-12 pt-8 border-t border-slate-100">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                                        Personnel Recruitment
                                    </p>
                                    {!inviteLink ? (
                                        <button
                                            onClick={generateInviteLink}
                                            className="flex items-center gap-2 text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:gap-4 transition-all"
                                        >
                                            Generate Secure Invite{" "}
                                            <ArrowUpRight size={14} />
                                        </button>
                                    ) : (
                                        <div className="flex gap-2 p-2 bg-slate-50 rounded-2xl border border-slate-200">
                                            <input
                                                readOnly
                                                value={inviteLink}
                                                className="bg-transparent border-none text-xs font-bold flex-1 px-2 text-slate-600 focus:ring-0"
                                            />
                                            <button
                                                onClick={copyInvite}
                                                className="bg-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm border border-slate-200 flex items-center gap-2 active:bg-slate-100 transition-colors"
                                            >
                                                {copied ? (
                                                    <Check
                                                        size={14}
                                                        className="text-emerald-500"
                                                    />
                                                ) : (
                                                    <Copy size={14} />
                                                )}{" "}
                                                {copied ? "Copied" : "Copy"}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </FlashCard>

                        {isOwner && pendingMembers.length > 0 && (
                            <div className="animate-in fade-in slide-in-from-left-4 duration-700">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">
                                    Pending Clearances
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {pendingMembers.map((invite) => (
                                        <div
                                            key={invite.id}
                                            className="bg-white/60 backdrop-blur-sm border border-slate-200 p-4 rounded-3xl flex items-center justify-between hover:bg-white transition-colors group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                                                    <Clock size={14} />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-700">
                                                        {invite.email}
                                                    </p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                                                        Awaiting Response
                                                    </p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    cancelInvitation(invite.id)
                                                }
                                                className="p-2 text-slate-300 hover:text-rose-500 transition-all hover:scale-110"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* --- Right Column: Personnel Sidebar --- */}
                    <FlashCard className="p-8 border-none shadow-xl shadow-slate-200/50 bg-white/80 backdrop-blur-md">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                Unit Personnel
                            </h3>
                            <Users size={16} className="text-slate-300" />
                        </div>
                        <div className="space-y-3">
                            {members.map((member) => {
                                const isLead = member.id === team?.owner_id;
                                return (
                                    <div
                                        key={member.id}
                                        className="flex justify-between items-center p-3 rounded-2xl transition-all group/item hover:bg-white hover:shadow-md hover:shadow-slate-100 border border-transparent hover:border-slate-100"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`h-10 w-10 rounded-full flex items-center justify-center text-[11px] font-black border transition-transform group-hover/item:scale-110 ${isLead ? "bg-indigo-600 text-white border-indigo-700 shadow-lg shadow-indigo-100" : "bg-white text-slate-500 border-slate-200"}`}
                                            >
                                                {member.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1.5">
                                                    <p className="text-xs font-bold text-slate-900">
                                                        {member.name}
                                                    </p>
                                                    {isLead && (
                                                        <ShieldCheck
                                                            size={12}
                                                            className="text-indigo-500"
                                                        />
                                                    )}
                                                </div>
                                                <p
                                                    className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-md inline-block mt-1 ${isLead ? "bg-indigo-50 text-indigo-700" : "bg-slate-100 text-slate-500"}`}
                                                >
                                                    {isLead
                                                        ? "System Lead"
                                                        : member.pivot?.role ||
                                                          "Operator"}
                                                </p>
                                            </div>
                                        </div>
                                        {isOwner && !isLead && (
                                            <button
                                                onClick={() =>
                                                    removeMember(member.id)
                                                }
                                                className="opacity-0 group-hover/item:opacity-100 p-2 text-slate-300 hover:text-rose-500 transition-all transform hover:rotate-12"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        {isOwner && team?.id && (
                            <Link
                                href={route("teams.add-member-form", team.id)}
                                className="mt-6 w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all group"
                            >
                                <UserPlus
                                    size={14}
                                    className="group-hover:rotate-12 transition-transform"
                                />{" "}
                                Add Personnel
                            </Link>
                        )}
                    </FlashCard>
                </div>

                {/* --- Live Activity Feed --- */}
                <div className="bg-slate-900 rounded-[3rem] p-10 shadow-2xl overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-10 opacity-5 select-none pointer-events-none">
                        <Radio size={160} className="text-indigo-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                            <h2 className="text-3xl font-light tracking-tighter text-white">
                                Live{" "}
                                <span className="font-black text-indigo-400">
                                    Activity Feed.
                                </span>
                            </h2>
                        </div>
                        <div className="bg-slate-800/40 rounded-[2rem] p-4 border border-slate-700/50 backdrop-blur-md">
                            <ActivityFeed activities={liveActivities} />
                        </div>
                    </div>
                </div>

                {/* --- Welcome Modal (Access Granted) --- */}
                {showWelcome && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xl animate-in fade-in duration-500">
                        <div className="bg-white rounded-[3rem] p-12 max-w-xl w-full shadow-2xl border border-slate-200 relative overflow-hidden">
                            <div className="relative z-10 text-center">
                                <div className="h-20 w-20 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-200 rotate-3">
                                    <ShieldCheck
                                        size={40}
                                        className="text-white"
                                    />
                                </div>
                                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.5em] mb-4">
                                    Access Granted // Clearance Level 1
                                </p>
                                <h2 className="text-5xl font-light tracking-tighter text-slate-900 mb-6">
                                    Welcome to <br />
                                    <span className="font-black text-indigo-600">
                                        {team?.name}
                                    </span>
                                </h2>
                                <p className="text-slate-500 text-base leading-relaxed mb-10 px-4">
                                    Recruitment verified. You have been granted
                                    full terminal access to the unit's live
                                    activity streams and deployment metrics.
                                </p>
                                <button
                                    onClick={() => setShowWelcome(false)}
                                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-indigo-600 transition-all active:scale-95"
                                >
                                    Initialize Terminal Session
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
