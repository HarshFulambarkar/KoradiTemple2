import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import ReportGenerator from "../../../components/Assets/ReportGenerator";
import SavedReports from "../../../components/Assets/SavedReports";
import ReportCharts from "../../../components/Assets/ReportCharts";
import Button from "../../../components/ui/button/Button";

export default function AssetReports() {
  const [reportType, setReportType] = useState("inventory");
  const [dateRange, setDateRange] = useState("this-month");

  return (
    <>
      <PageMeta
        title="Asset Reports | Koradi Temple Admin"
        description="Generate comprehensive asset reports"
      />
      
      <TopNavigation 
        title="Asset Reports" 
        subtitle="Generate and analyze asset reports"
      >
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            Schedule Report
          </Button>
          <Button size="sm">
            Generate Report
          </Button>
        </div>
      </TopNavigation>

      <div className="grid grid-cols-12 gap-6">
        {/* Report Generator */}
        <div className="col-span-12 lg:col-span-4">
          <ReportGenerator 
            reportType={reportType}
            setReportType={setReportType}
            dateRange={dateRange}
            setDateRange={setDateRange}
          />
        </div>

        {/* Report Preview */}
        <div className="col-span-12 lg:col-span-8">
          <ReportCharts 
            reportType={reportType}
            dateRange={dateRange}
          />
        </div>

        {/* Saved Reports */}
        <div className="col-span-12">
          <SavedReports />
        </div>
      </div>
    </>
  );
}