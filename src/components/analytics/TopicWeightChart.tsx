import React from 'react';
import { TopicWeight } from '../../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface TopicWeightChartProps {
  data: TopicWeight[];
}

export const TopicWeightChart: React.FC<TopicWeightChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 italic">
        Chưa có dữ liệu trọng số đề thi.
      </div>
    );
  }

  const colors = ['#0891b2', '#06b6d4', '#0284c7', '#2563eb', '#4f46e5'];

  return (
    <div className="w-full space-y-4">
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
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
                  const item = payload[0].payload as TopicWeight;
                  return (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
                      <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-cyan-700 dark:text-cyan-400 font-bold">
                        Trọng số trung bình: {item.avgWeight}%
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                        Tính trên {item.count} đề thi có xuất hiện chủ đề này
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="avgWeight" radius={[0, 6, 6, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        🎯 <strong>Trọng số trung bình (% điểm):</strong> Chỉ tính trên những đề thi có ra dạng bài đó.
      </p>
    </div>
  );
};
