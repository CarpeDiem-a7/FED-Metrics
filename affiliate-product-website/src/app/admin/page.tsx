import React from 'react';

const AdminPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-4xl font-bold mb-4">Admin Panel</h1>
            <p className="text-lg">Manage products, affiliates, and commissions from here.</p>
            <div className="mt-8">
                <a href="/admin/products" className="bg-blue-500 text-white px-4 py-2 rounded-md mr-4">Manage Products</a>
                <a href="/admin/affiliates" className="bg-green-500 text-white px-4 py-2 rounded-md">Manage Affiliates</a>
            </div>
        </div>
    );
};

export default AdminPage;