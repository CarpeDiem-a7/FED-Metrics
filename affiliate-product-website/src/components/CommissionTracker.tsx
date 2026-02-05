import React from 'react';

const CommissionTracker: React.FC = () => {
    // Sample commission data
    const commissions = [
        { id: 1, product: 'Product A', amount: 50, date: '2023-10-01' },
        { id: 2, product: 'Product B', amount: 30, date: '2023-10-05' },
        { id: 3, product: 'Product C', amount: 20, date: '2023-10-10' },
    ];

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Commission Tracker</h2>
            <table className="min-w-full bg-white border border-gray-300">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">Product</th>
                        <th className="py-2 px-4 border-b">Amount</th>
                        <th className="py-2 px-4 border-b">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {commissions.map((commission) => (
                        <tr key={commission.id}>
                            <td className="py-2 px-4 border-b">{commission.product}</td>
                            <td className="py-2 px-4 border-b">${commission.amount}</td>
                            <td className="py-2 px-4 border-b">{commission.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CommissionTracker;