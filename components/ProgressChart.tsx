'use client';

import { useEffect, useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ProgressChartProps {
  viewed: number;
  total: number;
}

export default function ProgressChart({ viewed, total }: ProgressChartProps) {
  const remaining = total - viewed;
  const percentage = Math.round((viewed / total) * 100);

  const data = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [viewed, remaining],
        backgroundColor: ['#4af08a', '#2a2f42'],
        borderColor: ['#4af08a', '#2a2f42'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1e2130',
        titleColor: '#e2e8f0',
        bodyColor: '#94a3b8',
        borderColor: '#2a2f42',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
      },
    },
    cutout: '75%',
  };

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 100 }}
      className="relative"
      style={{ width: '200px', height: '200px' }}
    >
      <Doughnut data={data} options={options} />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl font-bold"
          style={{ color: 'var(--green)' }}
        >
          {percentage}%
        </motion.div>
        <div className="text-xs" style={{ color: 'var(--text3)' }}>
          {viewed} of {total}
        </div>
      </div>
    </motion.div>
  );
}
