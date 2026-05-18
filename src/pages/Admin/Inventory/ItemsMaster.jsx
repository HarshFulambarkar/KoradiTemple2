// D:\newkoraditemple_05_03_2026_javascript\src\pages\Inventory\ItemsMaster.jsx
import React, { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import ToggleSwitch from "../../../components/form/form-elements/ToggleSwitch";

export default function ItemsMaster() {
  const [formData, setFormData] = useState({
    item_name: "",
    category: "",
    barcode_number: "",
    unit_price: "",
    status: true, // true = Active
  });

  const categories = [
    "Food",
    "Pooja Material",
    "Decorations",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggle = (value) => {
    setFormData((prev) => ({ ...prev, status: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting Item:", formData);
    // API call can go here
  };

  return (
    <>
      <PageMeta title="Items Master | Temple ERP" description="Inventory Items" />
      <PageBreadcrumb pageTitle="Items Master" />

      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">Add New Item</h1>
        <p className="mb-6 text-gray-600">Fill in the item details below to add a new inventory item.</p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Item Name */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Item Name</label>
            <input
              type="text"
              name="item_name"
              value={formData.item_name}
              onChange={handleChange}
              placeholder="Enter Item Name"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-500 transition-all"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Barcode Number */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Barcode Number</label>
            <input
              type="text"
              name="barcode_number"
              value={formData.barcode_number}
              onChange={handleChange}
              placeholder="Enter Barcode"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-green-500 transition-all"
              required
            />
          </div>

          {/* Unit Price */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Unit Price</label>
            <input
              type="number"
              name="unit_price"
              value={formData.unit_price}
              onChange={handleChange}
              placeholder="Enter Price"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-red-400 focus:border-red-500 transition-all"
              required
            />
          </div>

          {/* Status */}
          <div className="flex items-center gap-3 md:col-span-2">
            <label className="block font-medium text-gray-700">Status</label>
            <ToggleSwitch value={formData.status} onChange={handleToggle} />
            <span className={`font-medium ${formData.status ? "text-green-600" : "text-red-600"}`}>
              {formData.status ? "Active" : "Inactive"}
            </span>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 bg-blue-500 text-white font-bold rounded-lg shadow hover:bg-blue-600 hover:shadow-lg transition-all"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </>
  );
}