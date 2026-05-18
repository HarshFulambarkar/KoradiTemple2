import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import MovementsTimeline from "../../../components/Assets/MovementsTimeline";
import MovementsFilters from "../../../components/Assets/MovementsFilters";
import MovementStats from "../../../components/Assets/MovementStats";
import Button from "../../../components/ui/button/Button";

export default function AssetMovements() {
  const [filters, setFilters] = useState({
    dateRange: "this-month",
    asset: "all",
    department: "all",
    type: "all"
  });

  return (
    <>
      <PageMeta
        title="Asset Movements | Koradi Temple Admin"
        description="Track asset movements across departments"
      />
      
      <TopNavigation 
        title="Asset Movements" 
        subtitle="Track movement history of assets"
      >
        <Button size="sm">
          Record New Movement
        </Button>
      </TopNavigation>

      <div className="space-y-6">
        {/* Movement Statistics */}
        <MovementStats filters={filters} />

        {/* Movement Timeline with Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <MovementsFilters 
            filters={filters} 
            onFilterChange={setFilters} 
          />
          <MovementsTimeline filters={filters} />
        </div>
      </div>
    </>
  );
}