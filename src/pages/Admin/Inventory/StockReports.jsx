import React from "react";
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";

export default function StockReports() {
  return (
    <div className="p-6">
      <PageMeta title="Stock Reports | Temple ERP" />

      {/* Single White Card containing Breadcrumb, Title, and Report Cards */}
      <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">
        {/* Breadcrumb */}
        <PageBreadcrumb pageTitle="Items Master" />

        {/* Page Title */}
        <h1 className="text-2xl font-bold mb-4">Stock Reports</h1>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
            <h2 className="font-semibold mb-2">Current Stock Report</h2>
            <p>View the current stock level of all items.</p>
          </div>

          <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
            <h2 className="font-semibold mb-2">Item-wise Stock Report</h2>
            <p>Check stock availability for each item.</p>
          </div>

          <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
            <h2 className="font-semibold mb-2">Location-wise Stock Report</h2>
            <p>See stock distribution across locations.</p>
          </div>

          <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
            <h2 className="font-semibold mb-2">Daily Sale Report</h2>
            <p>View the daily sales for each item.</p>
          </div>

          <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
            <h2 className="font-semibold mb-2">Purchase Report</h2>
            <p>Check all purchase transactions.</p>
          </div>

          <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
            <h2 className="font-semibold mb-2">Stock Movement History</h2>
            <p>Audit all stock movements in the system.</p>
          </div>
        </div>
      </div>
    </div>
  );
}