import React, { useEffect } from "react";
import { useForm, Head, Link, usePage } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    UserPlus,
    ArrowLeft,
    Mail,
    ShieldAlert,
    Briefcase,
    CheckCircle,
    X,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function AddMember({ team }) {
    const { auth, flash } = usePage().props;

    const {
        data,
        setData,
        post,
        processing,
        errors,
        setError,
        clearErrors,
        reset,
    } = useForm({
        email: "",
        role: "Programmer",
    });

    useEffect(() => {
        if (flash?.success) {
            toast.custom(
                (t) => (
                    <div
                        className={`${
                            t.visible
                                ? "animate-in fade-in zoom-in-95 slide-in-from-right-10 duration-700 ease-out"
                                : "animate-out fade-out zoom-out-95 duration-500 ease-in"
                        } max-w-md w-full bg-slate-900/80 backdrop-blur-2xl border border-indigo-500/20 shadow-[0_20px_50px_rgba(79,70,229,0.2)] rounded-2xl pointer-events-auto flex ring-1 ring-white/10`}
                    >
                        <div className="flex-1 w-0 p-5">
                            <div className="flex items-start">
                                <div className="flex-shrink-0">
                                    <div className="relative">
                                        <CheckCircle className="h-8 w-8 text-indigo-400 relative z-10" />
                                        {/* Soft glow behind the icon */}
                                        <div className="absolute inset-0 bg-indigo-500/20 blur-lg rounded-full" />
                                    </div>
                                </div>
                                <div className="ml-4 flex-1">
                                    <p className="text-[9px] font-black text-indigo-400 uppercase tracking-[0.4em] leading-none mb-2">
                                        System Dispatch
                                    </p>
                                    <p className="text-sm font-medium tracking-tight text-slate-100">
                                        {flash.success}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex border-l border-white/5">
                            <button
                                onClick={() => toast.dismiss(t.id)}
                                className="w-full border border-transparent rounded-none rounded-r-2xl px-6 flex items-center justify-center text-slate-500 hover:text-white transition-all duration-300 group"
                            >
                                <X
                                    size={16}
                                    className="group-hover:rotate-90 transition-transform duration-300"
                                />
                            </button>
                        </div>
                    </div>
                ),
                {
                    duration: 5000,
                    position: "top-right",
                },
            );

            reset("email");
        }
    }, [flash]);

    const submit = (e) => {
        e.preventDefault();
        clearErrors();

        if (data.email.toLowerCase() === auth.user.email.toLowerCase()) {
            setError("email", "You cannot invite yourself to your own unit.");
            return;
        }

        post(route("teams.add-member", team.id), {
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Enlist Personnel - ${team.name}`} />

            {/* Configured Notification Provider */}
            <Toaster position="top-right" reverseOrder={false} gutter={8} />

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
                            <UserPlus size={14} />
                            Personnel Assignment
                        </p>
                        <h1 className="text-5xl font-light tracking-tighter text-slate-900">
                            Enlist{" "}
                            <span className="font-black text-indigo-600">
                                Member.
                            </span>
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm relative overflow-hidden">
                        <div className="max-w-xl">
                            <h2 className="text-3xl font-light tracking-tighter text-slate-800 mb-2">
                                Registry Selection
                            </h2>
                            <p className="text-slate-400 text-sm mb-10 font-medium">
                                Sending invitation for{" "}
                                <span className="text-indigo-600 font-bold">
                                    {team.name}
                                </span>
                            </p>

                            <form onSubmit={submit} className="space-y-8">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">
                                        Candidate Email Address
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            placeholder="Enter personnel email..."
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            className={`w-full bg-slate-50 border-none rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 transition-all ${
                                                errors.email
                                                    ? "ring-2 ring-rose-500"
                                                    : ""
                                            }`}
                                            required
                                        />
                                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                                            <Mail size={18} />
                                        </div>
                                    </div>
                                    {errors.email && (
                                        <p className="mt-2 text-xs font-bold text-rose-500 uppercase tracking-widest">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">
                                        Assign Designation
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={data.role}
                                            onChange={(e) =>
                                                setData("role", e.target.value)
                                            }
                                            className="w-full bg-slate-50 border-none rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="Programmer">
                                                General Programmer
                                            </option>
                                            <option value="Front-end Developer">
                                                Front-end Developer
                                            </option>
                                            <option value="Back-end Developer">
                                                Back-end Developer
                                            </option>
                                            <option value="Full-stack Developer">
                                                Full-stack Developer
                                            </option>
                                            <option value="UI/UX Designer">
                                                UI/UX Designer
                                            </option>
                                            <option value="Project Manager">
                                                Project Manager
                                            </option>
                                        </select>
                                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                                            <Briefcase size={18} />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={processing || !data.email}
                                        className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-lg shadow-indigo-100 transition-all hover:scale-[1.02] text-[11px] font-black uppercase tracking-widest disabled:opacity-30 disabled:hover:scale-100"
                                    >
                                        {processing ? (
                                            "Dispatched..."
                                        ) : (
                                            <>
                                                <CheckCircle size={16} />
                                                Send Invitation
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl">
                            <ShieldAlert
                                size={32}
                                className="mb-6 text-indigo-400"
                            />
                            <h3 className="text-2xl font-light leading-tight mb-4">
                                Access <br />
                                <span className="font-black text-indigo-400">
                                    Permissions.
                                </span>
                            </h3>
                            <p className="text-slate-400 text-xs leading-relaxed font-medium mb-6">
                                Personnel must accept the invitation via their
                                dashboard before they are added to the active
                                unit roster.
                            </p>
                            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                                <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">
                                    Constraint
                                </p>
                                <p className="text-xs font-bold">
                                    Administrative emails restricted
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
