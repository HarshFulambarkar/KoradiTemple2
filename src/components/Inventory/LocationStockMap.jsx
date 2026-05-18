import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';

const LocationStockMap = () => {
  const data = [
    { location: 'Main Store', current: 8500, capacity: 10000, utilization: 85 },
    { location: 'Prasad Counter', current: 3200, capacity: 4000, utilization: 80 },
    { location: 'Flower Market', current: 1800, capacity: 2000, utilization: 90 },
    { location: 'Oil Storage', current: 950, capacity: 1500, utilization: 63 },
    { location: 'Book Shop', current: 4500, capacity: 5000, utilization: 90 },
    { location: 'Godown A', current: 2800, capacity: 3500, utilization: 80 },
  ];

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart outerRadius={90} data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="location" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar
            name="Utilization %"
            dataKey="utilization"
            stroke="#8884d8"
            fill="#8884d8"
            fillOpacity={0.6}
          />
          <Tooltip />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
      
      <div className="mt-4 grid grid-cols-2 gap-2">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between p-2 border-b">
            <span className="font-medium">{item.location}</span>
            <span className="text-sm">
              {item.current.toLocaleString()} / {item.capacity.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationStockMap;