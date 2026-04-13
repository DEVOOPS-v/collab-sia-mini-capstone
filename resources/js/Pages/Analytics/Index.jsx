import React, { useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
);

export default function Index({ byDay }) {
    const chartData = {
        labels: Object.keys(byDay),
        datasets: [
            {
                label: "Activities per day",
                data: Object.values(byDay),
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59,130,246,0.1)",
                fill: true,
                tension: 0.4,
            },
        ],
    };
    return (
        <AuthenticatedLayout header="Analytics">
            <Head title="Analytics" />
            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-2xl font-bold mb-4">Activity Trends</h2>
                <div className="h-96">
                    <Line
                        data={chartData}
                        options={{ maintainAspectRatio: false }}
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
