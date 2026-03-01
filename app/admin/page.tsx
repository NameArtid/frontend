"use client";

import { useEffect, useState } from "react";
import StatCard from "../components/admin/StatCard";
import ConcertCard from "../components/admin/ConcertCard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { Users, BadgeCheck, XCircle } from "lucide-react";

type Concert = {
    id: number;
    name: string;
    description: string;
    total_seats: number;
};

export default function AdminHome() {
    const pathname = usePathname();
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const [concerts, setConcerts] = useState<Concert[]>([]);
    const [loading, setLoading] = useState(true);

    // 👇 state สำหรับ modal
    const [isOpen, setIsOpen] = useState(false);
    const [selectedConcert, setSelectedConcert] = useState<Concert | null>(null);

    const isOverview = pathname === "/admin";
    const isCreate = pathname === "/admin/create";

    const activeClass =
        "text-blue-600 border-b-2 border-blue-600 pb-2";
    const normalClass =
        "text-gray-500 pb-2 hover:text-blue-600";

    useEffect(() => {
        const fetchConcerts = async () => {
            try {
                const res = await fetch(`${API_URL}/concerts`);
                const data = await res.json();
                setConcerts(data);
            } catch (err) {
                console.error("Failed to fetch concerts", err);
            } finally {
                setLoading(false);
            }
        };

        fetchConcerts();
    }, []);

    // 👇 เปิด modal
    const handleOpenDelete = (concert: Concert) => {
        setSelectedConcert(concert);
        setIsOpen(true);
    };

    // 👇 ลบจริง
    const handleDelete = async () => {
        if (!selectedConcert) return;

        try {
            const res = await fetch(
                `${API_URL}/concerts/${selectedConcert.id}`,
                { method: "DELETE" }
            );

            if (res.ok) {
                toast.success("Create successfully");
                setConcerts((prev) =>
                    prev.filter((c) => c.id !== selectedConcert.id)
                );
                setIsOpen(false);
            } else {
                toast.error("Delete failed");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-8 mt-16 md:mt-0">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard
                    title="Total of seats"
                    value={500}
                    color="bg-blue-700"
                    icon={<Users size={28} />}
                />

                <StatCard
                    title="Reserve"
                    value={120}
                    color="bg-emerald-600"
                    icon={<BadgeCheck size={28} />}
                />

                <StatCard
                    title="Cancel"
                    value={12}
                    color="bg-red-500"
                    icon={<XCircle size={28} />}
                />
            </div>

            {/* Tabs */}
            <div className="flex gap-6 border-b border-gray-200 mb-6">
                <Link href="/admin" className={isOverview ? activeClass : normalClass}>
                    Overview
                </Link>

                <Link
                    href="/admin/create"
                    className={isCreate ? activeClass : normalClass}
                >
                    Create
                </Link>
            </div>

            {/* Concert List */}
            <div className="space-y-6">
                {loading ? (
                    <p className="text-gray-500">Loading...</p>
                ) : concerts.length === 0 ? (
                    <p className="text-gray-500">No concerts found</p>
                ) : (
                    concerts.map((concert) => (
                        <ConcertCard
                            key={concert.id}
                            name={concert.name}
                            description={concert.description}
                            seats={concert.total_seats}
                            onDelete={() => handleOpenDelete(concert)} // 👈 เพิ่มตรงนี้
                        />
                    ))
                )}
            </div>

            {/* ✅ Delete Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* overlay */}
                    <div className="absolute inset-0 bg-black/60"></div>

                    {/* modal */}
                    <div className="relative bg-white w-[420px] rounded-xl shadow-2xl p-8 text-center">

                        {/* icon */}
                        <div className="flex justify-center mb-6">
                            <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xl font-bold">✕</span>
                            </div>
                        </div>

                        {/* title */}
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Are you sure to delete?
                        </h3>

                        {/* concert name */}
                        <p className="text-gray-600 mb-8">
                            "{selectedConcert?.name}"
                        </p>

                        {/* buttons */}
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-6 py-2 rounded-md border border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="px-6 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition shadow-sm"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}