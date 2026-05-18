import { useState } from "react";
import PageMeta from "../../../components/common/PageMeta";
import TopNavigation from "../../../components/Assets/TopNavigation";
import QRGenerator from "../../../components/Assets/QRGenerator";
import BulkQRGeneration from "../../../components/Assets/BulkQRGeneration";
import QRPreview from "../../../components/Assets/QRPreview";
import Button from "../../../components/ui/button/Button";

export default function QRGeneration() {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [qrSettings, setQrSettings] = useState({
    size: 200,
    format: "png",
    includeLogo: true,
    includeDetails: true
  });

  return (
    <>
      <PageMeta
        title="QR Code Generation | Koradi Temple Admin"
        description="Generate QR codes for assets"
      />
      
      <TopNavigation 
        title="QR Code Generation" 
        subtitle="Generate and print QR codes for assets"
      >
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            Print QR Codes
          </Button>
          <Button size="sm">
            Download All
          </Button>
        </div>
      </TopNavigation>

      <div className="grid grid-cols-12 gap-6">
        {/* QR Generator Form */}
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Generate QR Code</h3>
            <QRGenerator 
              selectedAssets={selectedAssets}
              setSelectedAssets={setSelectedAssets}
              settings={qrSettings}
              onSettingsChange={setQrSettings}
            />
          </div>
        </div>

        {/* QR Preview Area */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">QR Code Preview</h3>
            <QRPreview 
              selectedAssets={selectedAssets}
              settings={qrSettings}
            />
          </div>
        </div>

        {/* Bulk Generation */}
        <div className="col-span-12">
          <BulkQRGeneration />
        </div>
      </div>
    </>
  );
}