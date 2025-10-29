
import React from 'react';
import { ProductionData } from '../types';
import TrashIcon from './icons/TrashIcon';

interface ProductionTableProps {
  rows: ProductionData[];
  onDelete: (id: number) => void;
}

const ProductionTable: React.FC<ProductionTableProps> = ({ rows, onDelete }) => {
  const headerClasses = 'px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider';
  const cellClasses = 'px-4 sm:px-6 py-4 whitespace-nowrap text-sm';

  return (
    <div className="overflow-x-auto">
      <div className="align-middle inline-block min-w-full">
        <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className={headerClasses}>
                  생산량
                </th>
                <th scope="col" className={headerClasses}>
                  불량량
                </th>
                <th scope="col" className={headerClasses}>
                  수율 (%)
                </th>
                <th scope="col" className={headerClasses}>
                  불량률 (%)
                </th>
                <th scope="col" className={headerClasses}>
                  불량 종류
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Delete</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    데이터를 추가해주세요.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                    <td className={`${cellClasses} text-gray-900`}>{row.productionVolume.toLocaleString()}</td>
                    <td className={`${cellClasses} text-red-600`}>{row.defectiveVolume.toLocaleString()}</td>
                    <td className={`${cellClasses} text-green-600 font-medium`}>{row.yieldRate.toFixed(2)}</td>
                    <td className={`${cellClasses} text-red-600 font-medium`}>{row.defectRate.toFixed(2)}</td>
                    <td className={`${cellClasses} text-gray-700`}>{row.defectType}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => onDelete(row.id)}
                        className="text-red-500 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 p-1 rounded-full"
                        aria-label={`Delete row ${row.id}`}
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductionTable;
