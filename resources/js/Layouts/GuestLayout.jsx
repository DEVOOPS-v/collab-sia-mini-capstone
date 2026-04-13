import React, { useEffect } from "react";
import { Link } from "@inertiajs/react";
import AOS from "aos";
import "aos/dist/aos.css";

// Simple SVG Component for the "Connection C" Logo
const CollabIcon = ({ className }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <path
            d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
        />
        <path
            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.5"
        />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
);

export default function Guest({ children }) {
    useEffect(() => {
        // Initialize Scroll Animations
        AOS.init({
            duration: 1000,
            once: true,
            easing: "ease-out-cubic",
        });

        // Inject Google Fonts & Icons
        const link = document.createElement("link");
        link.href =
            "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }, []);

    return (
        <div className="bg-white font-['Inter'] text-[#191c1e] antialiased min-h-screen flex flex-col">
            <style>{`
                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    display: inline-block;
                    vertical-align: middle;
                }
                .primary-gradient {
                    background: linear-gradient(15deg, #005cab 0%, #0075d6 100%);
                }
                .font-headline { font-family: 'Manrope', sans-serif; }
            `}</style>

            {/* Navigation */}
            <header className="w-full sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 h-20">
                {/* --- NAVIGATION (Webflow style) --- */}
                <nav className="pt-6 px-6 md:px-12" data-aos="fade-down">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                                Collab
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link
                                href={route("login")}
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link
                                href={route("register")}
                                className="px-5 py-2 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-slate-800 transition-all shadow-md"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Content Area */}
            <main className="flex-grow">{children}</main>

            {/* Footer - Updated for Collab */}
            <footer className="py-16 px-6 border-t border-slate-100 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
                        <div className="col-span-2">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">
                                Collab Finance
                            </h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                The all-in-one financial control center for
                                modern teams.
                            </p>
                        </div>
                        {["Product", "Solutions", "Resources", "Company"].map(
                            (section, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold text-slate-900 mb-4 text-sm">
                                        {section}
                                    </h4>
                                    <ul className="space-y-2 text-sm text-slate-500">
                                        <li>
                                            <a
                                                href="#"
                                                className="hover:text-slate-900 transition-colors"
                                            >
                                                Overview
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="#"
                                                className="hover:text-slate-900 transition-colors"
                                            >
                                                Features
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="#"
                                                className="hover:text-slate-900 transition-colors"
                                            >
                                                Pricing
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="#"
                                                className="hover:text-slate-900 transition-colors"
                                            >
                                                FAQ
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            ),
                        )}
                    </div>
                    <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-slate-400 text-sm">
                            © 2025 Collab Finance. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <a
                                href="#"
                                className="text-slate-400 hover:text-slate-600 transition-colors text-sm"
                            >
                                Privacy
                            </a>
                            <a
                                href="#"
                                className="text-slate-400 hover:text-slate-600 transition-colors text-sm"
                            >
                                Terms
                            </a>
                            <a
                                href="#"
                                className="text-slate-400 hover:text-slate-600 transition-colors text-sm"
                            >
                                Security
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
