"use client";

import { useEffect, useState } from "react";

type History = {
    id: number;
    created_at: string;
    username: string;
    concert_name: string;
    action: string;
};

export default function HistoryPage() {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [histories, setHistories] = useState<History[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch(`${API_URL}/reservations`);
                const data = await res.json();
                setHistories(data);
            } catch (err) {
                console.error("Failed to fetch history", err);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div className="mt-16 md:mt-0 p-6">
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-400 text-sm text-gray-900">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border border-gray-400 px-4 py-2 text-left">
                                    Date time
                                </th>
                                <th className="border border-gray-400 px-4 py-2 text-left">
                                    Username
                                </th>
                                <th className="border border-gray-400 px-4 py-2 text-left">
                                    Concert name
                                </th>
                                <th className="border border-gray-400 px-4 py-2 text-left">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {histories.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="border border-gray-400 px-4 py-3 text-center"
                                    >
                                        No history found
                                    </td>
                                </tr>
                            ) : (
                                histories.map((item) => (
                                    <tr key={item.id}>
                                        <td className="border border-gray-400 px-4 py-2">
                                            {new Date(item.created_at).toLocaleString()}
                                        </td>
                                        <td className="border border-gray-400 px-4 py-2">
                                            {item.username}
                                        </td>
                                        <td className="border border-gray-400 px-4 py-2">
                                            {item.concert_name}
                                        </td>
                                        <td className="border border-gray-400 px-4 py-2">
                                            {item.action}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}