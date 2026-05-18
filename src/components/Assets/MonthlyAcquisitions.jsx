import React from "react";

export default function MonthlyAcquisitions() {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">
        Monthly Asset Acquisitions
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Month</th>
            <th className="py-2">Assets Added</th>
            <th className="py-2">Value</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-b">
            <td className="py-2">January</td>
            <td>25</td>
            <td>₹1,50,000</td>
          </tr>

          <tr className="border-b">
            <td className="py-2">February</td>
            <td>18</td>
            <td>₹90,000</td>
          </tr>

          <tr className="border-b">
            <td className="py-2">March</td>
            <td>30</td>
            <td>₹2,10,000</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}