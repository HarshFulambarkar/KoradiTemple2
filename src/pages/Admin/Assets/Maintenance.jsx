import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import MaintenanceSchedule from "../../../components/Assets/MaintenanceSchedule";
import UpcomingMaintenance from "../../../components/Assets/UpcomingMaintenance";
import MaintenanceHistory from "../../../components/Assets/MaintenanceHistory";
import MaintenanceStats from "../../../components/Assets/MaintenanceStats";
import Button from "../../../components/ui/button/Button";

export default function Maintenance() {
  const [view, setView] = useState("schedule");

  return (
    <>
      <PageMeta
        title="Asset Maintenance | Koradi Temple Admin"
        description="Schedule and track asset maintenance"
      />
      
      <TopNavigation 
        title="Asset Maintenance" 
        subtitle="Schedule and manage maintenance tasks"
      >
        <div className="flex gap-3">
          <Button 
            variant={view === "schedule" ? "primary" : "outline"} 
            size="sm"
            onClick={() => setView("schedule")}
          >
            Schedule
          </Button>
          <Button 
            variant={view === "history" ? "primary" : "outline"} 
            size="sm"
            onClick={() => setView("history")}
          >
            History
          </Button>
          <Button size="sm">
            Schedule Maintenance
          </Button>
        </div>
      </TopNavigation>

      <div className="space-y-6">
        {/* Maintenance Statistics */}
        <MaintenanceStats />

        {view === "schedule" ? (
          <>
            {/* Upcoming Maintenance */}
            <UpcomingMaintenance />
            
            {/* Maintenance Schedule */}
            <MaintenanceSchedule />
          </>
        ) : (
          /* Maintenance History */
          <MaintenanceHistory />
        )}
      </div>
    </>
  );
}