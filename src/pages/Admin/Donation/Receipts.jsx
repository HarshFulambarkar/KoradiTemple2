import { useState } from "react";
import {
  DocumentArrowDownIcon,
  PrinterIcon,
  EnvelopeIcon,
  MagnifyingGlassIcon,
  CalendarIcon,
  BanknotesIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

const ReceiptGeneration = () => {
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [receiptFormat, setReceiptFormat] = useState("detailed");

  const recentDonations = [
    { id: "DON001", donor: "Rajesh Sharma", amount: "₹5,000", date: "2024-03-15", pan: "ABCDE1234F", receiptNo: "RCPT/2024/001" },
    { id: "DON002", donor: "Priya Patel", amount: "₹11,000", date: "2024-03-15", pan: "XYZPD7890G", receiptNo: "RCPT/2024/002" },
    { id: "DON003", donor: "Amit Kumar", amount: "₹2,500", date: "2024-03-14", pan: "LMNOP5678H", receiptNo: "RCPT/2024/003" },
  ];

  const receiptTemplates = [
    { id: "detailed", name: "Detailed Receipt", description: "Complete donation details with PAN" },
    { id: "simple", name: "Simple Receipt", description: "Basic donation information" },
    { id: "tax", name: "Tax Receipt", description: "80G compliant receipt" },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Receipt Generation</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Generate and manage donation receipts</p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
            <PrinterIcon className="w-4 h-4 mr-2" />
            Print
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
            <DocumentArrowDownIcon className="w-4 h-4 mr-2" />
            Generate Bulk
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Receipt Generation Form */}
        <div className="lg:col-span-1 space-y-6">
          {/* Select Donation */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Select Donation</h2>
            
            <div className="relative mb-4">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by donation ID or donor name..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {recentDonations.map((donation) => (
                <div
                  key={donation.id}
                  onClick={() => setSelectedDonation(donation)}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedDonation?.id === donation.id
                      ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900 dark:text-white">{donation.id}</span>
                    <span className="text-sm text-brand-600 dark:text-brand-400">{donation.amount}</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{donation.donor}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-500">{donation.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Receipt Format */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Receipt Format</h2>
            
            <div className="space-y-3">
              {receiptTemplates.map((template) => (
                <label key={template.id} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="receiptFormat"
                    value={template.id}
                    checked={receiptFormat === template.id}
                    onChange={(e) => setReceiptFormat(e.target.value)}
                    className="w-4 h-4 text-brand-600"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{template.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{template.description}</p>
                  </div>
                </label>
              ))}
            </div>

            <button className="w-full mt-6 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
              Generate Receipt
            </button>
          </div>
        </div>

        {/* Right Column - Receipt Preview */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Receipt Preview</h2>
              <div className="flex gap-2">
                <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                  <PrinterIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                  <EnvelopeIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                  <DocumentArrowDownIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>

            {/* Receipt Template */}
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8">
              {selectedDonation ? (
                <div className="space-y-6">
                  {/* Header */}
                  <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Shree Koradi Temple Trust</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Koradi, Nagpur - 441111</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Receipt No: {selectedDonation.receiptNo}</p>
                  </div>

                  {/* Donation Details */}
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Date:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedDonation.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Received with thanks from:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedDonation.donor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">PAN:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedDonation.pan}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                      <span className="font-bold text-lg text-gray-900 dark:text-white">{selectedDonation.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Amount in words:</span>
                      <span className="text-gray-900 dark:text-white">Five Thousand Rupees Only</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="flex justify-between items-center">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Donor's Signature</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">For Shree Koradi Temple Trust</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Authorized Signatory</p>
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-500 dark:text-gray-500 mt-4">
                      This receipt is valid under 80G of Income Tax Act
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <BanknotesIcon className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">Select a donation to preview receipt</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptGeneration;