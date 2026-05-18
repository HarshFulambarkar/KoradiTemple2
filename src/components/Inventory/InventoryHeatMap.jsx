import React from 'react';

const InventoryHeatMap = () => {
  const categories = ['Prasad', 'Flowers', 'Oil', 'Incense', 'Clothes', 'Books'];
  const locations = ['Store A', 'Store B', 'Store C', 'Store D', 'Store E'];
  
  const getColor = (value) => {
    if (value > 80) return 'bg-red-500';
    if (value > 60) return 'bg-orange-500';
    if (value > 40) return 'bg-yellow-500';
    if (value > 20) return 'bg-green-500';
    return 'bg-blue-500';
  };

  const data = [
    [95, 45, 30, 75, 85],
    [65, 85, 55, 35, 45],
    [25, 35, 75, 65, 55],
    [75, 55, 45, 85, 35],
    [45, 75, 85, 55, 65],
    [55, 25, 65, 45, 75],
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr>
            <th className="p-2"></th>
            {locations.map((loc, i) => (
              <th key={i} className="p-2 text-sm font-medium">{loc}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {categories.map((cat, i) => (
            <tr key={i}>
              <td className="p-2 font-medium text-sm">{cat}</td>
              {data[i].map((value, j) => (
                <td key={j} className="p-1">
                  <div className={`${getColor(value)} p-2 rounded text-center text-white text-xs font-bold`}>
                    {value}%
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="mt-4 flex items-center justify-center space-x-4">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="ml-1 text-xs">0-20%</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="ml-1 text-xs">21-40%</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span className="ml-1 text-xs">41-60%</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-orange-500 rounded"></div>
          <span className="ml-1 text-xs">61-80%</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="ml-1 text-xs">81-100%</span>
        </div>
      </div>
    </div>
  );
};

export default InventoryHeatMap;