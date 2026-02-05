import React, { useEffect, useState } from 'react';
import { Affiliate } from '../../../types';
import { getAffiliates } from '../../../lib/api';

const ReferralsPage: React.FC = () => {
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAffiliates = async () => {
      try {
        const data = await getAffiliates();
        setAffiliates(data);
      } catch (error) {
        console.error('Error fetching affiliates:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAffiliates();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Referrals</h1>
      {affiliates.length === 0 ? (
        <p>No referrals found.</p>
      ) : (
        <ul>
          {affiliates.map((affiliate) => (
            <li key={affiliate._id} className="mb-2">
              <div className="p-4 border rounded shadow">
                <h2 className="text-xl">{affiliate.name}</h2>
                <p>{affiliate.link}</p>
                <p>Commission: {affiliate.commission}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReferralsPage;