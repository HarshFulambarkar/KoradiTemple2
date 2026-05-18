import React from "react";

export default function TopNavigation() {
  return (
    <div className="w-full bg-white shadow-md px-6 py-3 flex justify-between items-center">

      <h1 className="text-xl font-semibold text-gray-700">
        Temple ERP - Assets Management
      </h1>

      <div className="flex items-center gap-4">

        <input
          type="text"
          placeholder="Search..."
          className="border rounded px-3 py-1"
        />

        <button className="bg-blue-500 text-white px-3 py-1 rounded">
          Notifications
        </button>

        <div className="bg-gray-200 px-3 py-1 rounded">
          Admin
        </div>

      </div>

    </div>
  );
}