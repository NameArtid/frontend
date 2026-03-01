import { ReactNode } from "react";

interface Props {
  title: string;
  value: number;
  color: string;
  icon: ReactNode;
}

export default function StatCard({ title, value, color, icon }: Props) {
  return (
    <div
      className={`
        ${color}
        rounded-lg
        p-8
        text-white
        shadow-sm
        flex
        flex-col
        items-center
        justify-center
        text-center
        min-h-[150px]
      `}
    >
      <div className="mb-3 opacity-90">{icon}</div>

      <p className="text-sm opacity-90">{title}</p>

      <h2 className="text-4xl font-semibold mt-2 tracking-wide">
        {value}
      </h2>
    </div>
  );
}
