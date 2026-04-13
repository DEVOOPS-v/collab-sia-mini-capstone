import React from "react";
import { useForm, Head, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Users, ArrowLeft, Plus, ShieldCheck } from "lucide-react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("teams.store"));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Initialize New Team" />

            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out p-6 bg-[#F8FAFC] min-h-screen text-slate-900">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <Link
                            href={route("teams.index")}
                            className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2 hover:text-indigo-600 transition-colors"
                        >
                            <ArrowLeft size={12} /> Return to Registry
                        </Link>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                            <Plus size={14} />
                            Unit Initialization
                        </p>
                        <h1 className="text-5xl font-light tracking-tighter text-slate-900">
                            New{" "}
                            <span className="font-black text-indigo-600">
                                Unit.
                            </span>
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Form Card */}
                    <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm relative overflow-hidden">
                        <div className="max-w-xl">
                            <h2 className="text-3xl font-light tracking-tighter text-slate-800 mb-8">
                                Identification Data
                            </h2>

                            <form onSubmit={submit} className="space-y-8">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">
                                        Formal Team Designation
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. ALPHA SQUADRON"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        className="w-full bg-slate-50 border-none rounded-2xl p-5 text-slate-900 font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-all"
                                        required
                                    />
                                    {errors.name && (
                                        <p className="mt-2 text-xs font-bold text-rose-500 uppercase tracking-widest">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-lg shadow-indigo-100 transition-all hover:scale-[1.02] text-[11px] font-black uppercase tracking-widest disabled:opacity-50"
                                    >
                                        {processing
                                            ? "Initializing..."
                                            : "Confirm Unit Creation"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar Info/Policy Card */}
                    <div className="space-y-6">
                        <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-200">
                            <ShieldCheck
                                size={32}
                                className="mb-6 opacity-80"
                            />
                            <h3 className="text-2xl font-light leading-tight mb-4">
                                Ownership <br />
                                <span className="font-black">Protocols.</span>
                            </h3>
                            <ul className="space-y-4 text-indigo-100 text-xs leading-relaxed font-medium">
                                <li className="flex gap-3">
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-300 mt-1 flex-shrink-0" />
                                    You will be designated as the System Lead
                                    (Owner) of this unit.
                                </li>
                                <li className="flex gap-3">
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-300 mt-1 flex-shrink-0" />
                                    Ownership allows for member management and
                                    unit termination.
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem]">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                                Unit Statistics
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <Users size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-800">
                                        Initial Capacity
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        1 Member (You)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
