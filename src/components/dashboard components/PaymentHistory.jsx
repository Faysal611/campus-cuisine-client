import React, { useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../../axios/axios';
import { AllContext } from '../../context/CreateContext';
import Loading from '../shared components/Loading';
import { FaMoneyCheckAlt, FaEnvelope } from 'react-icons/fa';

const PaymentHistory = () => {
    const { user, isAuthLoading } = useContext(AllContext);

    const { data: history = [], isLoading } = useQuery({
        queryKey: ['paymentHistory', user?.email],
        queryFn: async () => {
            const { data } = await axiosInstance(`/paymentHistory/${user.email}`);
            return data;
        },
        enabled: !!user && !isAuthLoading,
    });

    if (isLoading || isAuthLoading) return <Loading />;

    return (
        <div className="max-w-3xl mx-auto mt-8 p-4 bg-white rounded-xl shadow-lg border">
            <h2 className="text-2xl font-bold mb-4 text-[#034f1c] flex items-center gap-2">
                <FaMoneyCheckAlt /> Payment History
            </h2>
            <table className="table-auto w-full border border-gray-300 text-sm">
                <thead className="bg-green-100 text-[#034f1c]">
                    <tr>
                        <th className="border px-4 py-2 text-left">Package</th>
                        <th className="border px-4 py-2 text-left">Email</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((entry) => (
                        <tr key={entry._id} className="hover:bg-green-50">
                            <td className="border px-4 py-2">{entry.pkgTitle}</td>
                            <td className="border px-4 py-2 flex items-center gap-2">
                                <FaEnvelope className="text-gray-500" /> {entry.email}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PaymentHistory;
