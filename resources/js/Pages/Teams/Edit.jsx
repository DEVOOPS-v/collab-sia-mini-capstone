import React from "react";
import { useForm, Head, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Settings,
    ArrowLeft,
    GitBranch,
    MessageSquare,
    Save,
    Terminal,
} from "lucide-react";

export default function Edit({ team }) {
    const { data, setData, put, processing, errors } = useForm({
        name: team.name,
        repo_full_name: team.repo_full_name || "",
        discord_webhook_url: team.discord_webhook_url || "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("teams.update", team.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Configure ${team.name}`} />

            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out p-6 bg-[#F8FAFC] min-h-screen text-slate-900">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <Link
                            href={route("teams.show", team.id)}
                            className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2 hover:text-indigo-600 transition-colors"
                        >
                            <ArrowLeft size={12} /> Return to Hub
                        </Link>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                            <Settings size={14} />
                            System Configuration
                        </p>
                        <h1 className="text-5xl font-light tracking-tighter text-slate-900">
                            Edit{" "}
                            <span className="font-black text-indigo-600">
                                Unit.
                            </span>
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Settings Form */}
                    <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm relative overflow-hidden">
                        <form onSubmit={submit} className="space-y-10">
                            {/* Team Designation */}
                            <section className="space-y-4">
                                <div className="flex items-center gap-2 mb-6">
                                    <Terminal
                                        size={16}
                                        className="text-indigo-600"
                                    />
                                    <h2 className="text-xl font-black tracking-tight text-slate-800 uppercase text-[12px]">
                                        Core Identity
                                    </h2>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">
                                        Team Name
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        className="w-full bg-slate-50 border-none rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 transition-all"
                                        required
                                    />
                                    {errors.name && (
                                        <p className="mt-2 text-xs font-bold text-rose-500 uppercase tracking-widest">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>
                            </section>

                            <hr className="border-slate-50" />

                            {/* Integrations */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <GitBranch
                                        size={16}
                                        className="text-indigo-600"
                                    />
                                    <h2 className="text-xl font-black tracking-tight text-slate-800 uppercase text-[12px]">
                                        Integrations
                                    </h2>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">
                                            GitHub Repository
                                        </label>
                                        <input
                                            type="text"
                                            value={data.repo_full_name}
                                            onChange={(e) =>
                                                setData(
                                                    "repo_full_name",
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="org/repo"
                                            className="w-full bg-slate-50 border-none rounded-2xl p-5 text-sm font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">
                                            Discord Webhook
                                        </label>
                                        <input
                                            type="url"
                                            value={data.discord_webhook_url}
                                            onChange={(e) =>
                                                setData(
                                                    "discord_webhook_url",
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="https://discord.com/api/webhooks/..."
                                            className="w-full bg-slate-50 border-none rounded-2xl p-5 text-sm font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </section>

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-lg shadow-indigo-100 transition-all hover:scale-[1.02] text-[11px] font-black uppercase tracking-widest disabled:opacity-50"
                                >
                                    <Save size={16} />
                                    {processing
                                        ? "Syncing..."
                                        : "Update Configuration"}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
                            <MessageSquare
                                size={80}
                                className="absolute -right-4 -bottom-4 opacity-10 rotate-12"
                            />
                            <h3 className="text-2xl font-light leading-tight mb-4">
                                Integration <br />
                                <span className="font-black text-indigo-400">
                                    Intelligence.
                                </span>
                            </h3>
                            <p className="text-slate-400 text-xs leading-relaxed font-medium">
                                Connecting a GitHub repository allows the system
                                to track commit progress and automate unit
                                milestones.
                            </p>
                        </div>

                        <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem]">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                                System Metadata
                            </p>
                            <div className="space-y-3">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-400 font-bold uppercase tracking-tighter">
                                        Unit ID
                                    </span>
                                    <span className="font-mono text-indigo-600 font-bold">
                                        #{team.id}
                                    </span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-400 font-bold uppercase tracking-tighter">
                                        Status
                                    </span>
                                    <span className="text-emerald-500 font-bold uppercase tracking-widest text-[9px]">
                                        Operational
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
