// resources/js/Pages/Analytics.jsx
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertia/react";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
);

export default function Analytics({ activitiesByDay }) {
    const data = {
        labels: Object.keys(activitiesByDay),
        datasets: [
            {
                label: "Activities per day",
                data: Object.values(activitiesByDay),
                backgroundColor: "rgba(75, 192, 192, 0.2)",
                borderColor: "rgb(75, 192, 192)",
                borderWidth: 1,
            },
        ],
    };
    return (
        <AuthenticatedLayout>
            <Head title="Analytics" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white p-6 rounded shadow">
                        <Bar data={data} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
