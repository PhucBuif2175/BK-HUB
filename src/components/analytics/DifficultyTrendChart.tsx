import React from 'react';
import { DifficultyTrendPoint } from '../../types';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

interface DifficultyTrendChartProps {
  data: DifficultyTrendPoint[];
}

export const DifficultyTrendChart: React.FC<DifficultyTrendChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 italic">
        Chưa có đủ dữ liệu độ khó đề thi theo học kỳ để vẽ biểu đồ xu hướng.
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-800" vertical={false} />
            <XAxis
              dataKey="semester"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              domain={[1, 5]}
              ticks={[1, 2, 3, 4, 5]}
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              unit="/5"
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as DifficultyTrendPoint;
                  return (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
                      <p className="font-bold text-slate-900 dark:text-white">
                        Học kỳ: {item.semester} ({item.examType})
                      </p>
                      <p className="text-amber-600 dark:text-amber-400 font-bold text-sm">
                        Độ khó: {item.difficulty} / 5.0
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="difficulty"
              stroke="#d97706"
              strokeWidth={3}
              dot={{ fill: '#d97706', r: 5, strokeWidth: 2, stroke: '#ffffff' }}
              activeDot={{ r: 7, fill: '#f59e0b' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        📈 <strong>Xu hướng độ khó:</strong> Theo dõi sự biến thiên độ khó của đề thi qua các học kỳ gần đây.
      </p>
    </div>
  );
};
