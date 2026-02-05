import React, { useEffect, useState } from 'react';
import CommissionTracker from '@/components/CommissionTracker';

const CommissionsPage = () => {
  const [commissions, setCommissions] = useState([]);

  useEffect(() => {
    const fetchCommissions = async () => {
      const response = await fetch('/api/commissions');
      const data = await response.json();
      setCommissions(data);
    };

    fetchCommissions();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Commissions</h1>
      {commissions.length > 0 ? (
        <CommissionTracker commissions={commissions} />
      ) : (
        <p>No commissions found.</p>
      )}
    </div>
  );
};

export default CommissionsPage;