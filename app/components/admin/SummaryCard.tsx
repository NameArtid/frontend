type Props = {
    title: string;
    value: number;
    color: string;
};

export default function SummaryCard({ title, value, color }: Props) {
    return (
        <div className={`text-white p-6 rounded-xl shadow-md ${color}`}>
            <p className="text-sm opacity-80">{title}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );
}
