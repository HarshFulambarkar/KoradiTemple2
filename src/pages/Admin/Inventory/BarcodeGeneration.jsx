// D:\newkoraditemple_05_03_2026_javascript\src\pages\Inventory\BarcodeGeneration.jsx
import React, { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";

export default function BarcodeGeneration() {
  const [items, setItems] = useState([
    { item_id: 1, item_name: "Prasad Sugar", barcode_number: "1234567890" },
    { item_id: 2, item_name: "Agarbatti", barcode_number: "0987654321" },
    { item_id: 3, item_name: "Saree", barcode_number: "1122334455" },
    { item_id: 4, item_name: "Jewellery", barcode_number: "5566778899" },
    { item_id: 5, item_name: "Shringar", barcode_number: "6677889900" },
  ]);

  const generateBarcodes = (barcode_number) => {
    const barcodes = [];
    for (let i = 0; i < 10; i++) {
      barcodes.push(`${barcode_number}-${i + 1}`);
    }
    return barcodes;
  };

  const handleGenerate = (item) => {
    alert(`Generate barcode form for ${item.item_name}`);
  };

  return (
    <div className="p-6 space-y-6">
      <PageMeta title="Barcode Generation | Temple ERP" />
      <div className="bg-white p-6 rounded-2xl shadow-sm">
      <PageBreadcrumb pageTitle="Barcode Generation" />
      </div>

      {/* 1. Page Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-bold mb-0">Barcode Generation</h1>
      </div>

      {/* 2. Items Table */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Items Table</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-100 text-gray-800">
              <tr>
                <th className="p-3 border">Item</th>
                <th className="p-3 border">Barcode Number</th>
                <th className="p-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.item_id} className="hover:bg-gray-50">
                  <td className="p-3 border text-gray-700 font-medium">{item.item_name}</td>
                  <td className="p-3 border text-gray-600">{item.barcode_number}</td>
                  <td className="p-3 border">
                    <button
                      onClick={() => handleGenerate(item)}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-all"
                    >
                      Generate Barcode
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Barcode Overview */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Barcode Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.item_id} className="border rounded-lg p-4 shadow hover:shadow-lg transition-all">
              <h3 className="font-semibold mb-2">{item.item_name}</h3>
              <div className="grid grid-cols-5 gap-2">
                {generateBarcodes(item.barcode_number).map((bc, idx) => (
                  <div
                    key={idx}
                    className={`p-2 text-center rounded text-white font-bold ${
                      idx % 5 === 0
                        ? "bg-red-500"
                        : idx % 5 === 1
                        ? "bg-green-500"
                        : idx % 5 === 2
                        ? "bg-blue-500"
                        : idx % 5 === 3
                        ? "bg-yellow-500"
                        : "bg-purple-500"
                    }`}
                  >
                    {bc}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}