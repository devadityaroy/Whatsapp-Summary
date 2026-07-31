import { ChatStats } from "../../types";
import { GlassCard } from "../ui";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export const TimelineChart = ({ stats }: { stats: ChatStats }) => {
  // Use the monthly aggregated data for the timeline
  const data = stats.messagesByMonth;

  return (
    <GlassCard className="flex-1 min-h-[400px] p-8 flex flex-col w-full">
      <h2 className="text-2xl font-display font-bold mb-6 text-white">Activity Over Time</h2>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-purple-500)" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="var(--color-fuchsia-500)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
            <YAxis tickLine={false} axisLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dx={-10} />
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(5, 3, 8, 0.8)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', backdropFilter: 'blur(10px)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="count" stroke="var(--color-purple-500)" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};
