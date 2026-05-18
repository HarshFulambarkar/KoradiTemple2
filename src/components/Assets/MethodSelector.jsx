import React from "react";

export default function MethodSelector({ onChange }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="text-lg font-semibold mb-2">Depreciation Method</h3>
      <select
        className="border rounded p-2 w-full"
        onChange={(e) => onChange && onChange(e.target.value)}
      >
        <option value="straight-line">Straight Line</option>
        <option value="declining-balance">Declining Balance</option>
        <option value="sum-of-years">Sum of Years Digits</option>
      </select>
    </div>
  );
}