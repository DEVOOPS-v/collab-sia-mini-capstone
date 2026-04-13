import { Link, usePage, router } from "@inertiajs/react";
import { useState, useMemo } from "react";
import {
    ChevronRight,
    Menu,
    User,
    LogOut,
    LayoutDashboard,
    Code2,
    ShieldCheck,
    BarChart3,
    Users,
    Settings,
    Bell,
    Zap,
    X,
} from "lucide-react";

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const user = auth.user;

    // State management
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [showingMobileMenu, setShowingMobileMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    // Memoize notifications to prevent unnecessary recalculations
    const notifications = useMemo(
        () => user.notifications || [],
        [user.notifications],
    );

    // Helpers
    const hasPermission = (perm) => user.permissions?.includes(perm);
    const hasRole = (role) => user.roles?.includes(role);
    const isAdmin = hasRole("admin");
    const isActive = (routeName) => route().current(routeName);
    const isActiveAny = (...names) => names.some((n) => route().current(n));

    // Unified Notification Handler
    const handleNotificationAction = (action, notificationId) => {
        const routeName =
            action === "accept"
                ? "notifications.accept"
                : "notifications.decline";

        router.post(
            route(routeName, notificationId),
            {},
            {
                onSuccess: () => setShowNotifications(false),
                preserveScroll: true,
            },
        );
    };

    return (
        <div className="flex min-h-screen bg-[#FAFAFA]">
            {/* Mobile Menu Overlay */}
            {showingMobileMenu && (
                <div className="fixed inset-0 z-[60] sm:hidden">
                    <div
                        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                        onClick={() => setShowingMobileMenu(false)}
                    />
                    <div className="absolute inset-y-0 left-0 w-72 bg-white shadow-2xl animate-in slide-in-from-left duration-300">
                        <div className="flex items-center justify-between p-6">
                            <p className="text-2xl font-black tracking-tighter">
                                COLLAB<span className="text-indigo-600">.</span>
                            </p>
                            <button
                                onClick={() => setShowingMobileMenu(false)}
                                className="text-slate-400"
                            >
                                <X size={24} />
                            </button>
                        </div>
                        <nav className="px-4 space-y-2">
                            <SidebarLink
                                href={route("dashboard")}
                                active={isActive("dashboard")}
                                isCollapsed={false}
                                icon={LayoutDashboard}
                            >
                                Dashboard
                            </SidebarLink>
                            <SidebarLink
                                href={route("teams.index")}
                                active={isActiveAny("teams.*")}
                                isCollapsed={false}
                                icon={Users}
                            >
                                Team Sync
                            </SidebarLink>
                            {/* Mobile specific links can be added here */}
                        </nav>
                    </div>
                </div>
            )}

            {/* Desktop Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 hidden flex-col border-r border-slate-200 bg-white transition-all duration-500 sm:flex ${isCollapsed ? "w-20" : "w-72"}`}
            >
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="absolute -right-3 top-12 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl border-4 border-white z-50 transition-transform duration-300"
                    style={{
                        transform: isCollapsed
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                    }}
                >
                    <ChevronRight size={12} strokeWidth={3} />
                </button>

                <div
                    className={`flex items-center gap-4 py-10 ${isCollapsed ? "justify-center px-0" : "px-7"}`}
                >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-100">
                        <Zap
                            size={20}
                            className="text-white"
                            fill="currentColor"
                        />
                    </div>
                    {!isCollapsed && (
                        <div className="animate-in fade-in duration-500">
                            <p className="text-2xl font-black tracking-tighter">
                                COLLAB<span className="text-indigo-600">.</span>
                            </p>
                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">
                                Developer Sync
                            </p>
                        </div>
                    )}
                </div>

                <nav className="flex-1 space-y-2 px-3">
                    {!isCollapsed && (
                        <p className="px-4 mb-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                            Console
                        </p>
                    )}

                    <SidebarLink
                        href={route("dashboard")}
                        active={isActive("dashboard")}
                        isCollapsed={isCollapsed}
                        icon={LayoutDashboard}
                    >
                        Dashboard
                    </SidebarLink>

                    {hasPermission("view analytics") && (
                        <SidebarLink
                            href={route("analytics")}
                            active={isActiveAny(
                                "analytics",
                                "analytics.export",
                            )}
                            isCollapsed={isCollapsed}
                            icon={BarChart3}
                        >
                            Analytics
                        </SidebarLink>
                    )}

                    <SidebarLink
                        href={route("teams.index")}
                        active={isActiveAny("teams.*", "teams.add-member-form")}
                        isCollapsed={isCollapsed}
                        icon={Users}
                    >
                        Team Sync
                    </SidebarLink>

                    {hasPermission("manage snippets") && (
                        <SidebarLink
                            href={route("snippets.index")}
                            active={isActiveAny("snippets.*")}
                            isCollapsed={isCollapsed}
                            icon={Code2}
                        >
                            Snippets
                        </SidebarLink>
                    )}

                    <SidebarLink
                        href={route("settings.index")}
                        active={isActiveAny("settings.*", "profile.edit")}
                        isCollapsed={isCollapsed}
                        icon={Settings}
                    >
                        Settings
                    </SidebarLink>

                    {isAdmin && (
                        <div className="mt-6 pt-6 border-t border-slate-100">
                            {!isCollapsed && (
                                <p className="px-4 mb-3 text-[9px] font-black text-amber-500 uppercase tracking-widest">
                                    Core System
                                </p>
                            )}
                            <SidebarLink
                                href={route("admin.dashboard")}
                                active={isActiveAny("admin.*")}
                                isCollapsed={isCollapsed}
                                icon={ShieldCheck}
                                className="text-amber-600 hover:bg-amber-50"
                            >
                                Root Admin
                            </SidebarLink>
                        </div>
                    )}
                </nav>

                <div className={`${isCollapsed ? "px-2" : "p-4"} mt-auto pb-6`}>
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className={`flex w-full items-center h-12 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${isCollapsed ? "justify-center bg-slate-50 text-slate-400 hover:text-rose-600" : "px-4 bg-slate-50 text-slate-500 hover:bg-rose-600 hover:text-white"}`}
                    >
                        <LogOut size={18} />
                        {!isCollapsed && <span className="ml-3">Log out </span>}
                    </Link>
                </div>
            </aside>

            {/* Main content */}
            <div
                className={`flex flex-1 flex-col transition-all duration-500 ${isCollapsed ? "sm:ml-20" : "sm:ml-72"}`}
            >
                <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 sm:px-10">
                    <button
                        onClick={() => setShowingMobileMenu(true)}
                        className="h-10 w-10 rounded-xl bg-slate-100 sm:hidden flex items-center justify-center"
                    >
                        <Menu size={20} />
                    </button>

                    <div className="hidden sm:flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse shadow-[0_0_8px_rgba(79,70,229,0.6)]" />
                        <h1 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            NODE:{" "}
                            <span className="text-slate-900 font-black">
                                PROD-ENV
                            </span>{" "}
                            // {header || "Dashboard"}
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Notification Bell Hub */}
                        <div className="relative">
                            <button
                                onClick={() =>
                                    setShowNotifications(!showNotifications)
                                }
                                className={`h-11 w-11 rounded-2xl border transition-all flex items-center justify-center relative ${showNotifications ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-white border-slate-100 text-slate-400 hover:border-indigo-200 hover:text-indigo-600"}`}
                            >
                                <Bell size={20} />
                                {notifications.length > 0 && (
                                    <span className="absolute top-2.5 right-2.5 flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                                    </span>
                                )}
                            </button>

                            {/* Dropdown Menu */}
                            {showNotifications && (
                                <>
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() =>
                                            setShowNotifications(false)
                                        }
                                    />
                                    <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-[1.5rem] shadow-2xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2">
                                        <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                Notifications
                                            </span>
                                            <span className="text-[9px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-bold">
                                                {notifications.length} NEW
                                            </span>
                                        </div>
                                        <div className="max-h-[350px] overflow-y-auto">
                                            {notifications.length > 0 ? (
                                                notifications.map((notif) => (
                                                    <div
                                                        key={notif.id}
                                                        className="p-4 hover:bg-slate-50 transition-colors border-l-4 border-indigo-600 border-b border-slate-50"
                                                    >
                                                        <div className="flex gap-3">
                                                            <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                                                                <Users
                                                                    size={14}
                                                                />
                                                            </div>
                                                            <div className="flex-1">
                                                                <p className="text-xs font-bold text-slate-900">
                                                                    Project
                                                                    Invitation
                                                                </p>
                                                                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                                                                    <strong>
                                                                        {
                                                                            notif
                                                                                .data
                                                                                .inviter_name
                                                                        }
                                                                    </strong>{" "}
                                                                    {
                                                                        notif
                                                                            .data
                                                                            .message
                                                                    }
                                                                </p>
                                                                <div className="flex gap-2 mt-3">
                                                                    <button
                                                                        onClick={() =>
                                                                            handleNotificationAction(
                                                                                "accept",
                                                                                notif.id,
                                                                            )
                                                                        }
                                                                        className="text-[9px] font-black uppercase bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors"
                                                                    >
                                                                        Accept
                                                                    </button>
                                                                    <button
                                                                        onClick={() =>
                                                                            handleNotificationAction(
                                                                                "decline",
                                                                                notif.id,
                                                                            )
                                                                        }
                                                                        className="text-[9px] font-black uppercase bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors"
                                                                    >
                                                                        Decline
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="p-10 text-center">
                                                    <div className="mb-2 flex justify-center text-slate-200">
                                                        <Bell size={32} />
                                                    </div>
                                                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                                        No Logs Found
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="flex items-center gap-4 pl-4 border-l border-slate-100">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-black uppercase tracking-tighter">
                                    {user.name}
                                </p>
                                <p className="text-[9px] font-black text-white bg-indigo-600 px-2 py-0.5 rounded mt-1 inline-block uppercase tracking-tighter">
                                    {user.roles?.[0] || "User"}
                                </p>
                            </div>
                            <div className="h-11 w-11 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center text-indigo-600 shadow-sm">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-6 sm:p-10">
                    <div className="mx-auto max-w-7xl">{children}</div>
                </main>
            </div>
        </div>
    );
}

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
            className={`group flex items-center h-12 rounded-2xl transition-all duration-300 ${active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : `text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 ${className}`} ${isCollapsed ? "justify-center" : "px-4"}`}
        >
            <Icon
                size={22}
                className={
                    active
                        ? "text-white"
                        : "group-hover:text-indigo-600 transition-colors"
                }
            />
            {!isCollapsed && (
                <span className="ml-4 text-xs font-black uppercase tracking-widest transition-opacity duration-300">
                    {children}
                </span>
            )}
        </Link>
    );
}
