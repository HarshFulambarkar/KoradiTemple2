// D:\newkoraditemple_05_03_2026_javascript\src\pages\Inventory\StockMovement.jsx
import React, { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";

export default function StockMovement() {
  const [transactions, setTransactions] = useState([
    { trans_id: 1, item_name: "Prasad Sugar", from_location: "Store", to_location: "Godown", quantity: 50, trans_type: "PURCHASE", scanned_by: "Admin", trans_date: "05-03-2026" },
    { trans_id: 2, item_name: "Agarbatti", from_location: "Godown", to_location: "Sale Counter", quantity: 100, trans_type: "TRANSFER", scanned_by: "Admin", trans_date: "05-03-2026" },
    { trans_id: 3, item_name: "Saree", from_location: "Store", to_location: "Godown", quantity: 20, trans_type: "PURCHASE", scanned_by: "Admin", trans_date: "05-03-2026" },
    { trans_id: 4, item_name: "Jewellery", from_location: "Godown", to_location: "Sale Counter", quantity: 10, trans_type: "TRANSFER", scanned_by: "Admin", trans_date: "05-03-2026" },
    { trans_id: 5, item_name: "Shringar", from_location: "Store", to_location: "Godown", quantity: 30, trans_type: "PURCHASE", scanned_by: "Admin", trans_date: "05-03-2026" },
  ]);

  const handleAddStock = () => {
    alert("Open Add Stock Form Here!");
  };

  const handleExportExcel = () => {
    // Convert transactions to CSV
    const headers = ["Item", "From Location", "To Location", "Quantity", "Type", "Scanned By", "Date"];
    const rows = transactions.map(tr => [
      tr.item_name,
      tr.from_location,
      tr.to_location,
      tr.quantity,
      tr.trans_type,
      tr.scanned_by,
      tr.trans_date
    ]);

    let csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "stock_movements.csv");
    document.body.appendChild(link); // Required for Firefox
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6">
      <PageMeta title="Stock Movement | Temple ERP" />
      <PageBreadcrumb pageTitle="Items Master" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Stock Movement</h1>
        <div className="flex gap-2">
          <button
            onClick={handleAddStock}
            className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition-all"
          >
            Add Stock
          </button>
          <button
            onClick={handleExportExcel}
            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition-all"
          >
            Export Excel
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="p-3 border">Item</th>
              <th className="p-3 border">From</th>
              <th className="p-3 border">To</th>
              <th className="p-3 border">Quantity</th>
              <th className="p-3 border">Type</th>
              <th className="p-3 border">Scanned By</th>
              <th className="p-3 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tr, idx) => (
              <tr
                key={tr.trans_id}
                className={idx % 2 === 0 ? "bg-white hover:bg-gray-50" : "bg-gray-50 hover:bg-gray-100"}
              >
                <td className="p-3 border text-gray-700 font-medium">{tr.item_name}</td>
                <td className="p-3 border text-gray-600">{tr.from_location}</td>
                <td className="p-3 border text-gray-600">{tr.to_location}</td>
                <td className="p-3 border text-gray-700">{tr.quantity}</td>
                <td className="p-3 border text-gray-700 font-semibold">{tr.trans_type}</td>
                <td className="p-3 border text-gray-700">{tr.scanned_by}</td>
                <td className="p-3 border text-gray-500">{tr.trans_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}