
import React from 'react';
import { ProductionData } from '../types';

interface SummaryProps {
  rows: ProductionData[];
}

const SummaryCard: React.FC<{ title: string; value: string; color: string; }> = ({ title, value, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex-1">
        <h3 className="text-sm font-medium text-gray-500 truncate">{title}</h3>
        <p className={`mt-1 text-3xl font-semibold ${color}`}>{value}</p>
    </div>
);


const Summary: React.FC<SummaryProps> = ({ rows }) => {
  const totalProduction = rows.reduce((sum, row) => sum + row.productionVolume, 0);
  const totalDefective = rows.reduce((sum, row) => sum + row.defectiveVolume, 0);
  
  const overallYieldRate = totalProduction > 0 ? ((totalProduction - totalDefective) / totalProduction) * 100 : 0;
  const overallDefectRate = totalProduction > 0 ? (totalDefective / totalProduction) * 100 : 0;

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">전체 요약</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SummaryCard title="총 생산량" value={totalProduction.toLocaleString()} color="text-gray-900" />
          <SummaryCard title="총 불량량" value={totalDefective.toLocaleString()} color="text-red-600" />
          <SummaryCard title="전체 수율" value={`${overallYieldRate.toFixed(2)}%`} color="text-green-600" />
          <SummaryCard title="전체 불량률" value={`${overallDefectRate.toFixed(2)}%`} color="text-red-600" />
      </div>
    </div>
  );
};

export default Summary;
