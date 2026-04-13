import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { docco } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function Index({ snippets }) {
    return (
        <AuthenticatedLayout header="Snippets">
            <Head title="Snippets" />
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        Code Snippets
                    </h1>
                    <p className="text-gray-500">
                        Reusable code blocks for your team
                    </p>
                </div>
                <Link
                    href={route("snippets.create")}
                    className="inline-flex items-center px-5 py-2.5 bg-black text-white rounded-xl"
                >
                    + New Snippet
                </Link>
            </div>
            <div className="grid gap-6">
                {snippets.map((snippet) => (
                    <div
                        key={snippet.id}
                        className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h2 className="text-xl font-bold">
                                    {snippet.title}
                                </h2>
                                <p className="text-xs text-gray-400">
                                    {snippet.language}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={route("snippets.edit", snippet.id)}
                                    className="p-2 text-gray-400 hover:text-black"
                                >
                                    <Edit size={18} />
                                </Link>
                                <button className="p-2 text-gray-400 hover:text-red-600">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <SyntaxHighlighter
                            language={snippet.language}
                            style={docco}
                            className="text-sm rounded-lg overflow-auto"
                        >
                            {snippet.code}
                        </SyntaxHighlighter>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
