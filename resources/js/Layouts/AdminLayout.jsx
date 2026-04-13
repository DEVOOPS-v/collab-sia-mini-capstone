import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import {
    ChevronRight,
    Menu,
    X,
    Bell,
    User,
    LogOut,
    ShieldCheck,
    Users,
    Settings,
    FileText,
    Database,
} from "lucide-react";

export default function AdminLayout({ header, children }) {
    // Access user data from global props
    const user = usePage().props.auth.user;

    const [isCollapsed, setIsCollapsed] = useState(false);
    const [showingMobileMenu, setShowingMobileMenu] = useState(false);

    const isActive = (routeName) => route().current(routeName);

    const transitionClass =
        "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]";

    return (
        <div className="flex min-h-screen bg-[#FAFAFA] font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
            {/* Desktop Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 hidden flex-col border-r border-slate-200 bg-white sm:flex ${transitionClass} ${
                    isCollapsed ? "w-20" : "w-72"
                }`}
            >
                {/* Collapse Toggle Button */}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="absolute -right-3 top-12 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl z-50 border-4 border-white transition-transform duration-500 hover:scale-110"
                    style={{ transform: `rotate(${isCollapsed ? 180 : 0}deg)` }}
                >
                    <ChevronRight size={12} strokeWidth={3} />
                </button>

                {/* Admin-Specific Logo Branding */}
                <div
                    className={`flex items-center gap-4 py-10 overflow-hidden ${isCollapsed ? "justify-center px-0" : "px-7"}`}
                >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-100 transition-transform hover:rotate-3">
                        <ShieldCheck className="text-white" size={24} />
                    </div>
                    <div
                        className={`${transitionClass} ${isCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto delay-100"}`}
                    >
                        <p className="text-2xl font-black tracking-tighter text-slate-900 leading-none">
                            FLUX<span className="text-blue-600">.</span>
                        </p>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mt-1">
                            Admin System
                        </p>
                    </div>
                </div>

                {/* Admin-Only Navigation */}
                <nav className="flex-1 space-y-2 px-3 overflow-x-hidden">
                    {!isCollapsed && (
                        <p className="px-4 mb-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] animate-in fade-in duration-500">
                            Management
                        </p>
                    )}

                    <SidebarLink
                        href={route("admin.dashboard")}
                        active={isActive("admin.dashboard")}
                        isCollapsed={isCollapsed}
                        icon={ShieldCheck}
                    >
                        Dashboard
                    </SidebarLink>

                    <SidebarLink
                        href={route("admin.users.index")}
                        active={isActive("admin.users.*")}
                        isCollapsed={isCollapsed}
                        icon={Users}
                    >
                        User Registry
                    </SidebarLink>

                    <SidebarLink
                        href={route("admin.reports")}
                        active={isActive("admin.reports.*")}
                        isCollapsed={isCollapsed}
                        icon={FileText}
                    >
                        System Logs
                    </SidebarLink>
                </nav>

                {/* Logout Button */}
                <div
                    className={`${isCollapsed ? "px-3" : "p-4"} mt-auto pb-6 ${transitionClass}`}
                >
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className={`flex w-full items-center h-12 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 ${
                            isCollapsed
                                ? "justify-center bg-slate-50 text-slate-400 hover:text-rose-600 shadow-sm"
                                : "px-4 bg-slate-50 text-slate-500 hover:bg-rose-600 hover:text-white border border-slate-100"
                        }`}
                    >
                        <LogOut
                            size={18}
                            className={isCollapsed ? "" : "shrink-0"}
                        />
                        {!isCollapsed && <span className="ml-3">Sign Out</span>}
                    </Link>
                </div>
            </aside>

            {/* Content Area */}
            <div
                className={`flex flex-1 flex-col ${transitionClass} ${isCollapsed ? "sm:ml-20" : "sm:ml-72"}`}
            >
                {/* Header */}
                <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 sm:px-10">
                    <h1 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">
                        Admin Console // {header || "System"}
                    </h1>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-black text-slate-900 uppercase tracking-tighter">
                                {user.name}
                            </p>
                            <p className="text-[9px] font-black text-white bg-blue-600 px-2 py-0.5 rounded mt-1 uppercase">
                                Administrator
                            </p>
                        </div>
                        <div className="h-11 w-11 rounded-2xl bg-blue-50 border-2 border-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
                            <User size={20} strokeWidth={2.5} />
                        </div>
                    </div>
                </header>

                <main className="p-6 sm:p-10">
                    <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

// SidebarLink component
function SidebarLink({
    href,
    active,
    children,
    icon: Icon,
    isCollapsed,
    className = "",
}) {
    return (
        <Link
            href={href}
            className={`group flex items-center h-12 rounded-2xl transition-all duration-300 ${
                active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                    : `text-slate-500 hover:bg-blue-50 hover:text-blue-600 ${className}`
            } ${isCollapsed ? "justify-center" : "px-4"}`}
        >
            <Icon
                size={22}
                className={`shrink-0 ${active ? "text-white" : "group-hover:text-blue-600"}`}
            />
            {!isCollapsed && (
                <span className="ml-4 text-xs font-black uppercase tracking-widest whitespace-nowrap">
                    {children}
                </span>
            )}
        </Link>
    );
}
