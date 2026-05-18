import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoxIconLine,
  GroupIcon,
  DollarLineIcon,
  CalenderIcon,
} from "../../icons";
import Badge from "../ui/badge/Badge";

export default function EcommerceMetrics() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-4 lg:gap-6">
      {/* Total Devotees */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] sm:p-5 md:p-6">
        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <GroupIcon className="text-gray-800 size-5 sm:size-6 dark:text-white/90" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mt-3 sm:mt-4 md:mt-5 gap-2">
          <div>
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Total Devotees
            </span>
            <h4 className="mt-1 sm:mt-2 font-bold text-gray-800 text-sm sm:text-base md:text-lg dark:text-white/90">
              20,160
            </h4>
          </div>
          <Badge color="success" className="w-fit sm:w-auto">
            <ArrowUpIcon className="size-3 sm:size-3.5" />
            <span className="text-xs sm:text-sm">+15.3%</span>
          </Badge>
        </div>
      </div>

      {/* Total Donations */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] sm:p-5 md:p-6">
        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <DollarLineIcon className="text-gray-800 size-5 sm:size-6 dark:text-white/90" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mt-3 sm:mt-4 md:mt-5 gap-2">
          <div>
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Total Donations
            </span>
            <h4 className="mt-1 sm:mt-2 font-bold text-gray-800 text-sm sm:text-base md:text-lg dark:text-white/90">
              ₹42,85,500
            </h4>
          </div>
          <Badge color="success" className="w-fit sm:w-auto">
            <ArrowUpIcon className="size-3 sm:size-3.5" />
            <span className="text-xs sm:text-sm">+8.2%</span>
          </Badge>
        </div>
      </div>

      {/* VIP Tickets Sold */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] sm:p-5 md:p-6">
        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <TicketIcon className="text-gray-800 size-5 sm:size-6 dark:text-white/90" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mt-3 sm:mt-4 md:mt-5 gap-2">
          <div>
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              VIP Tickets (Navratri)
            </span>
            <h4 className="mt-1 sm:mt-2 font-bold text-gray-800 text-sm sm:text-base md:text-lg dark:text-white/90">
              3,450
            </h4>
          </div>
          <Badge color="success" className="w-fit sm:w-auto">
            <ArrowUpIcon className="size-3 sm:size-3.5" />
            <span className="text-xs sm:text-sm">+24.7%</span>
          </Badge>
        </div>
      </div>

      {/* Today's Collection */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] sm:p-5 md:p-6">
        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <CalenderIcon className="text-gray-800 size-5 sm:size-6 dark:text-white/90" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mt-3 sm:mt-4 md:mt-5 gap-2">
          <div>
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Today's Collection
            </span>
            <h4 className="mt-1 sm:mt-2 font-bold text-gray-800 text-sm sm:text-base md:text-lg dark:text-white/90">
              ₹1,28,450
            </h4>
          </div>
          <Badge color="error" className="w-fit sm:w-auto">
            <ArrowDownIcon className="size-3 sm:size-3.5" />
            <span className="text-xs sm:text-sm">-3.2%</span>
          </Badge>
        </div>
      </div>
    </div>
  );
}

// Custom Ticket Icon component (responsive)
const TicketIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20 12C20 13.1 20.9 14 22 14V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V14C3.1 14 4 13.1 4 12C4 10.9 3.1 10 2 10V6C2 4.9 2.9 4 4 4H20C21.1 4 22 4.9 22 6V10C20.9 10 20 10.9 20 12Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 7V12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M9 10H15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);