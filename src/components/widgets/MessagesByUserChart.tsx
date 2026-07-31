import { ChatStats } from "../../types";
import { GlassCard } from "../ui";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const COLORS = ['var(--color-purple-500)', 'var(--color-fuchsia-500)', 'var(--color-pink-500)', 'var(--color-violet-500)', 'var(--color-indigo-500)', 'var(--color-cyan-500)'];

export const MessagesByUserChart = ({ stats }: { stats: ChatStats }) => {
  const data = Object.entries(stats.messagesPerUser)
    .map(([name, count]) => ({ name, value: count }))
    .sort((a, b) => b.value - a.value);

  return (
    <GlassCard className="flex-1 min-h-[400px] p-8 flex flex-col">
      <h2 className="text-2xl font-display font-bold mb-6 text-white">Share of Voice</h2>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', backdropFilter: 'blur(10px)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};
