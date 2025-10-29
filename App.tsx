
import React, { useState } from 'react';
import { ProductionData } from './types';
import ProductionTable from './components/ProductionTable';
import Summary from './components/Summary';
import PlusIcon from './components/icons/PlusIcon';

const App: React.FC = () => {
  const [rows, setRows] = useState<ProductionData[]>([
    { id: 1, productionVolume: 1000, defectiveVolume: 50, defectType: '스크래치', yieldRate: 95.00, defectRate: 5.00 },
    { id: 2, productionVolume: 1250, defectiveVolume: 15, defectType: '도색 불량', yieldRate: 98.80, defectRate: 1.20 },
  ]);
  const [productionVolume, setProductionVolume] = useState('');
  const [defectiveVolume, setDefectiveVolume] = useState('');
  const [defectType, setDefectType] = useState('');
  const [error, setError] = useState('');

  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();
    const prodVol = parseInt(productionVolume, 10);
    const defVol = parseInt(defectiveVolume, 10);

    if (isNaN(prodVol) || isNaN(defVol) || !defectType.trim()) {
      setError('모든 필드를 올바르게 입력해주세요.');
      return;
    }
    if (prodVol < 0 || defVol < 0) {
      setError('생산량과 불량량은 음수일 수 없습니다.');
      return;
    }
    if (defVol > prodVol) {
      setError('불량량이 생산량보다 많을 수 없습니다.');
      return;
    }

    const yieldRate = prodVol > 0 ? ((prodVol - defVol) / prodVol) * 100 : 0;
    const defectRate = prodVol > 0 ? (defVol / prodVol) * 100 : 0;

    const newRow: ProductionData = {
      id: Date.now(),
      productionVolume: prodVol,
      defectiveVolume: defVol,
      defectType: defectType.trim(),
      yieldRate,
      defectRate,
    };

    setRows(prevRows => [...prevRows, newRow]);
    
    // Reset form
    setProductionVolume('');
    setDefectiveVolume('');
    setDefectType('');
    setError('');
  };

  const handleDeleteRow = (id: number) => {
    setRows(rows.filter(row => row.id !== id));
  };

  const InputField: React.FC<{label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, type?: string}> = 
    ({label, value, onChange, placeholder, type = 'number'}) => (
      <div className="flex-1 min-w-[150px]">
        <label htmlFor={label} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
        <input
          type={type}
          id={label}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
      </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">생산 수율 트래커</h1>
          <p className="mt-2 text-gray-600">생산 데이터를 입력하고 수율 및 불량률을 관리하세요.</p>
        </header>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <form onSubmit={handleAddRow} className="flex flex-wrap items-end gap-4">
            <InputField 
              label="생산량" 
              value={productionVolume} 
              onChange={(e) => setProductionVolume(e.target.value)} 
              placeholder="예: 1000"
            />
            <InputField 
              label="불량량" 
              value={defectiveVolume} 
              onChange={(e) => setDefectiveVolume(e.target.value)} 
              placeholder="예: 50"
            />
            <InputField 
              label="불량 종류" 
              value={defectType} 
              onChange={(e) => setDefectType(e.target.value)} 
              placeholder="예: 스크래치"
              type="text"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 h-10 px-6 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
            >
              <PlusIcon className="w-5 h-5" />
              <span>추가</span>
            </button>
          </form>
          {error && <p className="text-red-500 mt-3 text-sm">{error}</p>}
        </div>
        
        <ProductionTable rows={rows} onDelete={handleDeleteRow} />

        <Summary rows={rows} />
      </div>
    </div>
  );
};

export default App;
