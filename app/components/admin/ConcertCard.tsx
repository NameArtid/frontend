import { User } from "lucide-react";

type Props = {
    name: string;
    seats: number;
    description: string;
    onDelete: () => void;
};

export default function ConcertCard({ name, seats, description, onDelete }: Props) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md flex justify-between items-center">
            <div>
                <h2 className="text-blue-600 font-semibold">{name}</h2>
                <p className="text-sm text-gray-500 mt-1">
                    {description}
                </p>

                <div className="flex items-center gap-2 text-gray-700 mt-2">
                    <User size={14} />
                    {seats}
                </div>
            </div>

            <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600" onClick={onDelete}>
                Delete
            </button>
        </div>
    );
}