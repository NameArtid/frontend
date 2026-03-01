"use client";
import { useEffect, useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import { User } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Concert {
    id: string;
    name: string;
    description: string;
    total_seats: number;
    reserved_seats: number;
    status: "Open" | "Closed";
}

export default function UserPage() {
    const [concerts, setConcerts] = useState<Concert[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchConcerts = async () => {
            try {
                const res = await fetch(`${API_URL}/concerts`);
                const data = await res.json();
                setConcerts(data);
            } catch (error) {
                console.error("Failed to fetch concerts:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchConcerts();
    }, []);

    if (loading) {
        return <div className="p-10">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row">
            <Sidebar />

            <main className="flex-1 p-10 space-y-8">
                {concerts.map((concert) => (
                    <div
                        key={concert.id}
                        className="bg-white border rounded-lg p-8 shadow-sm"
                    >
                        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                            {concert.name}
                        </h2>

                        <hr className="mb-4" />

                        <p className="text-gray-700 mb-6 leading-relaxed">
                            {concert.description}
                        </p>

                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2 text-gray-700">
                                <User size={16} />
                                {concert.total_seats}
                            </div>

                            {concert.status === "Open" ? (
                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
                                    Reserve
                                </button>
                            ) : (
                                <button className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-md">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}