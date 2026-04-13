import React, { useEffect, useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import {
    Plus,
    Users,
    Edit3,
    Trash2,
    ArrowUpRight,
    Users2,
    Crown,
    CheckCircle2,
    X,
    Info,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Index({ teams, ownedTeams }) {
    const { flash } = usePage().props;
    const [showJoinedModal, setShowJoinedModal] = useState(false);
    const [visibleFlash, setVisibleFlash] = useState(null);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });

        // Trigger Flash Toast if flash exists
        if (flash?.success || flash?.error || flash?.message) {
            setVisibleFlash(flash.success || flash.message || flash.error);
            const timer = setTimeout(() => setVisibleFlash(null), 5000);

            // Specifically check if the user just joined a team to show the Modal
            if (
                flash?.success?.toLowerCase().includes("joined") ||
                flash?.message?.toLowerCase().includes("joined")
            ) {
                setShowJoinedModal(true);
            }

            return () => clearTimeout(timer);
        }
    }, [flash]);

    const deleteTeam = (team) => {
        if (
            confirm(
                `Are you sure you want to decommission unit "${team.name}"?`,
            )
        ) {
            router.delete(route("teams.destroy", team.id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Teams" />

            {/* Flash Notification Toast */}
            {visibleFlash && (
                <div className="fixed bottom-10 right-10 z-[200] animate-in slide-in-from-right-10 duration-500">
                    <div className="bg-slate-900 border border-white/10 p-[1px] rounded-2xl shadow-2xl">
                        <div className="bg-[#0a0a0c] px-6 py-4 rounded-[calc(1rem-1px)] flex items-center gap-4">
                            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                <CheckCircle2
                                    size={18}
                                    className="text-white"
                                />
                            </div>
                            <p className="text-sm font-medium text-white pr-8">
                                {visibleFlash}
                            </p>
                            <button
                                onClick={() => setVisibleFlash(null)}
                                className="text-slate-500 hover:text-white"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Joined Team Modal */}
            {showJoinedModal && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white rounded-[3rem] p-10 max-w-md w-full shadow-2xl text-center space-y-6 animate-in zoom-in-95 duration-300">
                        <div className="h-20 w-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                            <Users size={40} />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-3xl font-black tracking-tighter text-slate-900">
                                Unit Synchronized
                            </h2>
                            <p className="text-slate-500">
                                You are now officially a part of the team.
                                Collaboration protocols are active.
                            </p>
                        </div>
                        <button
                            onClick={() => setShowJoinedModal(false)}
                            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                        >
                            Access Dashboard
                        </button>
                    </div>
                </div>
            )}

            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out p-6 md:p-12 bg-[#F8FAFC] min-h-screen text-slate-900">
                {/* Header Section */}
                <div
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6"
                    data-aos="fade-down"
                >
                    <div>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                            <Users size={14} /> Collaboration Units
                        </p>
                        <h1 className="text-6xl font-light tracking-tighter text-slate-900">
                            Your{" "}
                            <span className="font-black text-indigo-600">
                                Teams.
                            </span>
                        </h1>
                    </div>

                    <Link
                        href={route("teams.create")}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-[2rem] flex items-center gap-3 shadow-xl shadow-indigo-100 transition-all hover:scale-105 active:scale-95 text-[11px] font-black uppercase tracking-widest"
                    >
                        <Plus size={18} /> Create New Team
                    </Link>
                </div>

                {/* Ownership Section */}
                {ownedTeams.length > 0 && (
                    <div className="space-y-8" data-aos="fade-up">
                        <div className="flex items-center gap-6">
                            <h2 className="text-2xl font-light tracking-tighter text-slate-400">
                                Established by You
                            </h2>
                            <div className="h-[1px] flex-1 bg-slate-200"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {ownedTeams.map((team, index) => (
                                <TeamCard
                                    key={team.id}
                                    team={team}
                                    isOwner={true}
                                    onDelete={() => deleteTeam(team)}
                                    delay={index * 100}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Membership Section */}
                {teams.length > 0 && (
                    <div
                        className="space-y-8"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        <div className="flex items-center gap-6">
                            <h2 className="text-2xl font-light tracking-tighter text-slate-400">
                                External Affiliations
                            </h2>
                            <div className="h-[1px] flex-1 bg-slate-200"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {teams.map((team, index) => (
                                <TeamCard
                                    key={team.id}
                                    team={team}
                                    isOwner={false}
                                    delay={index * 100}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Empty State */}
                {ownedTeams.length === 0 && teams.length === 0 && (
                    <div className="bg-white border-2 border-dashed border-slate-200 rounded-[4rem] p-24 text-center">
                        <div className="bg-slate-50 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Users2 size={40} className="text-slate-300" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest">
                            No Active Units
                        </h3>
                        <p className="text-slate-500 mt-2 max-w-xs mx-auto">
                            Deploy a new unit to initiate system collaboration.
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}

const TeamCard = ({ team, isOwner, onDelete, delay }) => (
    <div
        data-aos="fade-up"
        data-aos-delay={delay}
        className="group bg-white rounded-[3rem] p-10 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(79,70,229,0.15)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
    >
        {/* Subtle decorative background element */}
        <div
            className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 ${isOwner ? "bg-indigo-400" : "bg-slate-400"}`}
        />

        <div className="flex justify-between items-start mb-10">
            <div
                className={`p-5 rounded-[1.5rem] transition-colors duration-500 ${
                    isOwner
                        ? "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                        : "bg-slate-50 text-slate-400 group-hover:bg-slate-900 group-hover:text-white"
                }`}
            >
                {isOwner ? <Crown size={28} /> : <Users2 size={28} />}
            </div>

            {isOwner && (
                <div className="flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <Link
                        href={route("teams.edit", team.id)}
                        className="p-3.5 bg-slate-50 hover:bg-slate-900 hover:text-white rounded-2xl transition-all"
                    >
                        <Edit3 size={18} />
                    </Link>
                    <button
                        onClick={onDelete}
                        className="p-3.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-2xl transition-all"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            )}
        </div>

        <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                {isOwner
                    ? "System Lead"
                    : `Owner: ${team.owner?.name || "Member"}`}
            </p>
            <h3 className="text-4xl font-black tracking-tighter text-slate-900 group-hover:text-indigo-600 transition-colors">
                {team.name}
            </h3>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-50 flex justify-between items-center">
            <div className="flex items-center gap-3 text-xs font-bold text-slate-400 group-hover:text-slate-600 transition-colors">
                <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="h-6 w-6 rounded-full border-2 border-white bg-slate-200"
                        />
                    ))}
                </div>
                <span>{team.members_count ?? 0} Personnel</span>
            </div>

            <Link
                href={route("teams.show", team.id)}
                className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-indigo-600 group-hover:gap-4 transition-all"
            >
                Access Hub <ArrowUpRight size={16} />
            </Link>
        </div>
    </div>
);
