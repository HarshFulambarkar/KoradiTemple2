// D:\newkoraditemple_05_03_2026_javascript\src\pages\Inventory\LocationManagement.jsx
import React, { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";

export default function LocationManagement() {
  const [locations, setLocations] = useState([
    { location_id: 1, location_name: "Store" },
    { location_id: 2, location_name: "Godown" },
    { location_id: 3, location_name: "Sale Counter" },
    { location_id: 4, location_name: "SOLD" },
  ]);

  return (
    <div className="p-6">
      <PageMeta title="Location Management" />
      <h1 className="text-2xl font-bold mb-4">Location Management</h1>

      <button className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Add New Location
      </button>

      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Location Name</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {locations.map((loc) => (
              <tr key={loc.location_id}>
                <td className="p-2 border">{loc.location_name}</td>
                <td className="p-2 border flex gap-2">
                  <button className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600">
                    Edit
                  </button>
                  <button className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}