import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import DepreciationChart from "../../../components/Assets/DepreciationChart";
import DepreciationTable from "../../../components/Assets/DepreciationTable";
import DepreciationSummary from "../../../components/Assets/DepreciationSummary";
import MethodSelector from "../../../components/Assets/MethodSelector";

export default function DepreciationReports() {
  const [method, setMethod] = useState("straight-line");
  const [year, setYear] = useState(new Date().getFullYear());

  return (
    <>
      <PageMeta
        title="Depreciation Reports | Koradi Temple Admin"
        description="Track asset depreciation over time"
      />
      
      <TopNavigation 
        title="Depreciation Reports" 
        subtitle="Monitor asset value depreciation"
      />

      <div className="space-y-6">
        {/* Method Selector */}
        <MethodSelector 
          method={method}
          setMethod={setMethod}
          year={year}
          setYear={setYear}
        />

        {/* Summary Cards */}
        <DepreciationSummary 
          method={method}
          year={year}
        />

        {/* Depreciation Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Depreciation Trend</h3>
          <DepreciationChart 
            method={method}
            year={year}
          />
        </div>

        {/* Depreciation Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Depreciation Schedule</h3>
          <DepreciationTable 
            method={method}
            year={year}
          />
        </div>
      </div>
    </>
  );
}