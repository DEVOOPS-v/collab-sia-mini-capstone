export default function ActivityFeed({ activities }) {
    if (!activities?.length)
        return (
            <p className="text-gray-500">
                No activities yet. Push code to GitHub!
            </p>
        );

    return (
        <ul className="divide-y divide-gray-200">
            {activities.map((activity) => (
                <li key={activity.id} className="py-3">
                    <p className="text-sm font-medium text-gray-900">
                        {/* Fix: Access the name property specifically */}
                        {activity.user?.name || "System"}
                    </p>
                    <p className="text-sm text-gray-500">
                        {/* Ensure this matches your DB column: 'description' or 'message' */}
                        {activity.description || activity.message}
                    </p>
                    <p className="text-xs text-gray-400">
                        {new Date(
                            activity.occurred_at || activity.created_at,
                        ).toLocaleString()}
                    </p>
                </li>
            ))}
        </ul>
    );
}
