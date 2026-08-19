import React from 'react';
import { TopicFrequency } from '../../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface TopicFrequencyChartProps {
  data: TopicFrequency[];
}

export const TopicFrequencyChart: React.FC<TopicFrequencyChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 italic">
        Chưa có dữ liệu chủ đề đề thi để phân tích tần suất.
      </div>
    );
  }

  // Format data for chart
  const chartData = data.map((item) => ({
    name: item.name,
    frequency: item.frequency,
    count: item.count,
    totalExams: item.totalExams,
  }));

  const colors = ['#4f46e5', '#6366f1', '#06b6d4', '#0891b2', '#0284c7', '#64748b'];

  return (
    <div className="w-full space-y-4">
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={[0, 100]}
              unit="%"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#64748b"
              fontSize={11}
              width={140}
              tickLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload;
                  return (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
                      <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-indigo-600 dark:text-indigo-400 font-bold">
                        Tần suất xuất hiện: {item.frequency}%
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                        Xuất hiện trong {item.count} / {item.totalExams} đề thi
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="frequency" radius={[0, 6, 6, 0]}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        💡 <strong>Tần suất (Frequency)</strong> = Số lượng đề thi xuất hiện chủ đề / Tổng số đề thi đã phân tích.
      </p>
    </div>
  );
};
