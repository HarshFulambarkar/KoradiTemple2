import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import AssetForm from "../../../components/Assets/AssetForm";
import Button from "../../../components/ui/button/Button";

export default function AddAsset() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subCategory: "",
    model: "",
    serialNumber: "",
    purchaseDate: "",
    purchaseCost: "",
    currentValue: "",
    department: "",
    location: "",
    status: "active",
    condition: "good",
    warrantyExpiry: "",
    vendor: "",
    notes: "",
    images: []
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <>
      <PageMeta
        title="Add New Asset | Koradi Temple Admin"
        description="Register a new temple asset"
      />
      
      <TopNavigation 
        title="Add New Asset" 
        subtitle="Register a new asset in the system"
      />

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <AssetForm 
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
        />
        
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button variant="outline" to="/assets/list">
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Save Asset
          </Button>
        </div>
      </div>
    </>
  );
}