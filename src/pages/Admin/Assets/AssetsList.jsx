import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import AssetsTable from "../../../components/Assets/AssetsTable";
import AssetFilters from "../../../components/Assets/AssetFilters";
import AssetStats from "../../../components/Assets/AssetStats";
import Button from "../../../components/ui/button/Button";

export default function AssetsList() {
  const [filters, setFilters] = useState({
    category: "all",
    status: "all",
    department: "all",
    search: ""
  });

  return (
    <>
      <PageMeta
        title="Assets List | Koradi Temple Admin"
        description="View and manage all temple assets"
      />
      
      <TopNavigation 
        title="Assets Master" 
        subtitle="View and manage all registered assets"
      >
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            Export List
          </Button>
          <Button size="sm" to="/assets/add">
            Add New Asset
          </Button>
        </div>
      </TopNavigation>

      <div className="space-y-6">
        {/* Statistics Cards */}
        <AssetStats filters={filters} />

        {/* Filters Section */}
        <AssetFilters filters={filters} onFilterChange={setFilters} />

        {/* Assets Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
          <AssetsTable filters={filters} />
        </div>
      </div>
    </>
  );
}