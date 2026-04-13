import AdminLayout from "@/Layouts/AdminLayout";
import { Head } from "@inertiajs/react";
import {
    Users,
    Code,
    Users2,
    Activity,
    Shield,
    ArrowUpRight,
    Terminal,
} from "lucide-react";

const Dashboard = ({ stats, auth }) => {
    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out p-6 bg-[#F8FAFC] min-h-screen text-slate-900">
            <Head title="Admin Control Center" />

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                        <Shield size={14} />
                        System Level Access
                    </p>
                    <h1 className="text-5xl font-light tracking-tighter text-slate-900">
                        Control{" "}
                        <span className="font-black text-indigo-600">
                            Center.
                        </span>
                    </h1>
                </div>

                <div className="bg-white border border-slate-200 px-6 py-4 rounded-[2rem] flex items-center gap-4 shadow-sm">
                    <div className="text-right">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                            Operator
                        </p>
                        <p className="text-sm font-bold tracking-tight text-slate-700">
                            {auth.user.name}
                        </p>
                    </div>
                    <div className="h-10 w-10 rounded-full border-2 border-indigo-100 p-0.5">
                        <img
                            src={`https://ui-avatars.com/api/?name=${auth.user.name}&background=6366f1&color=fff`}
                            className="rounded-full"
                            alt="avatar"
                        />
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Global Users"
                    value={stats?.totalUsers || "1,284"}
                    icon={Users}
                    trend="+12%"
                    color="indigo"
                />
                <StatCard
                    title="System Snippets"
                    value={stats?.totalSnippets || "8,432"}
                    icon={Code}
                    trend="+5.4%"
                    color="emerald"
                />
                <StatCard
                    title="Active Teams"
                    value={stats?.totalTeams || "42"}
                    icon={Users2}
                    trend="+2"
                    color="amber"
                />
                <StatCard
                    title="Uptime Status"
                    value="99.98%"
                    icon={Activity}
                    trend="Stable"
                    color="rose"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* System Logs */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-light tracking-tighter text-slate-800">
                            Recent System Logs
                        </h2>
                        <button className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600">
                            Terminal Access{" "}
                            <ArrowUpRight
                                size={14}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </button>
                    </div>

                    <div className="space-y-1">
                        <LogItem
                            status="success"
                            msg="Database migration completed"
                            time="2 mins ago"
                        />
                        <LogItem
                            status="info"
                            msg="User #402 upgraded to Pro"
                            time="14 mins ago"
                        />
                        <LogItem
                            status="warning"
                            msg="High latency detected in us-east-1"
                            time="1h ago"
                        />
                        <LogItem
                            status="success"
                            msg="New team 'CyberDyne' registered"
                            time="3h ago"
                        />
                    </div>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-indigo-600 p-1 rounded-[2.5rem] transition-transform duration-500 hover:scale-[1.01] shadow-xl shadow-indigo-200">
                    <div className="bg-white h-full w-full rounded-[2.4rem] p-8 flex flex-col justify-between relative overflow-hidden">
                        <div>
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">
                                Security Protocol
                            </p>
                            <h3 className="text-3xl font-light leading-tight text-slate-900">
                                Generate System Report
                            </h3>
                            <p className="text-slate-500 text-xs mt-4 leading-relaxed">
                                Compile all user activity and snippet
                                distributions into a secure PDF ledger.
                            </p>
                        </div>

                        <button className="mt-8 w-full py-4 bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                            Initialize Export
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon: Icon, trend, color }) => {
    const colors = {
        indigo: "text-indigo-600 bg-indigo-50 border-indigo-100",
        emerald: "text-emerald-600 bg-emerald-50 border-emerald-100",
        amber: "text-amber-600 bg-amber-50 border-amber-100",
        rose: "text-rose-600 bg-rose-50 border-rose-100",
    };

    return (
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-2xl border ${colors[color]}`}>
                    <Icon size={20} />
                </div>
                <span
                    className={`text-[10px] font-bold ${colors[color].split(" ")[0]}`}
                >
                    {trend}
                </span>
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                    {title}
                </p>
                <p className="text-4xl font-black tracking-tighter text-slate-900">
                    {value}
                </p>
            </div>
        </div>
    );
};

const LogItem = ({ status, msg, time }) => (
    <div className="flex items-center justify-between py-5 border-b border-slate-50 group hover:bg-slate-50/50 px-4 rounded-xl transition-colors">
        <div className="flex items-center gap-4">
            <div
                className={`h-2 w-2 rounded-full ${
                    status === "success"
                        ? "bg-emerald-500"
                        : status === "warning"
                          ? "bg-rose-500"
                          : "bg-indigo-500"
                }`}
            />
            <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                {msg}
            </span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            {time}
        </span>
    </div>
);

Dashboard.layout = (page) => (
    <AdminLayout children={page} header="Admin Dashboard" />
);

export default Dashboard;
