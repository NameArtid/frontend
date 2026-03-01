"use client";

// import Sidebar from "@/app/components/Sidebar";
import { useRouter } from "next/navigation";
import { Save, User, Users, BadgeCheck, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import StatCard from "../../components/admin/StatCard";
import ConcertCard from "../../components/admin/ConcertCard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";

export default function CreatePage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [totalSeats, setTotalSeats] = useState(500);
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const pathname = usePathname();
    const isOverview = pathname === "/admin";
    const isCreate = pathname === "/admin/create";

    const activeClass =
        "text-blue-600 border-b-2 border-blue-600 pb-2";
    const normalClass =
        "text-gray-500 pb-2 hover:text-blue-600";

    const handleSubmit = async () => {
        if (!name || !description) return alert("Please fill all fields");

        setLoading(true);

        const res = await fetch(`${API_URL}/concerts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                total_seats: totalSeats,
                description,
            }),
        });

        if (res.ok) {
            toast.success("Create successfully");

            setTimeout(() => {
                router.push("/admin");
            }, 1200);
        } else {
            alert("Something went wrong");
        }

        setLoading(false);
    };

    return (
        <div className="space-y-8 mt-16 md:mt-0">
            {/* <div className="flex min-h-screen bg-gray-50"> */}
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

            <main className="flex-1 p-5">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Create</h2>

                <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
                    <div className="grid grid-cols-2 gap-6 mb-6 text-gray-900">
                        <div>
                            <label className="block text-sm mb-2 ">Concert Name</label>
                            <input
                                type="text"
                                placeholder="Please input concert name"
                                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">Total of seat</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 pr-8"
                                    value={totalSeats}
                                    onChange={(e) => setTotalSeats(Number(e.target.value))}
                                />
                                <User
                                    size={16}
                                    className="absolute right-2 top-3 text-gray-400"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-6 text-gray-900">
                        <label className="block text-sm mb-2">Description</label>
                        <textarea
                            rows={4}
                            placeholder="Please input description"
                            className="w-full border border-gray-300 rounded-md px-3 py-2"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md flex items-center gap-2 disabled:opacity-50"
                        >
                            <Save size={16} />
                            {loading ? "Saving..." : "Save"}
                        </button>
                    </div>
                </div>
            </main>
            {/* </div> */}
        </div>

    );
}
