import React from 'react';
import { useSession } from 'next-auth/react';

const DashboardPage: React.FC = () => {
    const { data: session } = useSession();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-4">User Dashboard</h1>
            {session ? (
                <div className="bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold">Welcome, {session.user?.name}</h2>
                    <p className="mt-2">Email: {session.user?.email}</p>
                    {/* Additional user-specific information can be displayed here */}
                </div>
            ) : (
                <p className="text-red-500">You are not logged in. Please log in to access your dashboard.</p>
            )}
        </div>
    );
};

export default DashboardPage;