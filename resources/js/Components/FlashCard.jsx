import React from "react";

export default function FlashCard({ children, className = "" }) {
    return (
        <div
            className={`relative overflow-hidden group bg-white rounded-[2.5rem] border border-slate-200 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-indigo-100/50 ${className}`}
        >
            {/* THE FLASH: Animated Shimmer Beam */}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-10 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none" />

            {/* RADAR GLOW: Subtle corner pulse */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-50 rounded-full blur-3xl group-hover:bg-indigo-100 transition-colors duration-700 -z-0" />

            {/* Content Container */}
            <div className="relative z-20">{children}</div>
        </div>
    );
}
