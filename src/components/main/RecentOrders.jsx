import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";

// Recent donations data
const recentDonations = [
  {
    id: 1,
    donorName: "Rahul Sharma",
    amount: "₹5,000",
    type: "General Donation",
    mode: "ONLINE",
    status: "SUCCESS",
    date: "2024-03-15",
    city: "Nagpur",
  },
  {
    id: 2,
    donorName: "Priya Patel",
    amount: "₹2,100",
    type: "VIP Darshan",
    mode: "ONLINE",
    status: "SUCCESS",
    date: "2024-03-15",
    city: "Mumbai",
  },
  {
    id: 3,
    donorName: "Amit Deshmukh",
    amount: "₹11,000",
    type: "Annadan",
    mode: "OFFLINE",
    status: "SUCCESS",
    date: "2024-03-14",
    city: "Pune",
  },
  {
    id: 4,
    donorName: "Sneha Reddy",
    amount: "₹25,000",
    type: "Temple Development",
    mode: "ONLINE",
    status: "SUCCESS",
    date: "2024-03-14",
    city: "Hyderabad",
  },
  {
    id: 5,
    donorName: "Kailash Joshi",
    amount: "₹1,500",
    type: "General Donation",
    mode: "OFFLINE",
    status: "PENDING",
    date: "2024-03-13",
    city: "Indore",
  },
  {
    id: 6,
    donorName: "Meena Kumari",
    amount: "₹3,200",
    type: "Festival Donation",
    mode: "ONLINE",
    status: "SUCCESS",
    date: "2024-03-13",
    city: "Delhi",
  },
];

export default function RecentDonations() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recent Donations
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            Filter
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            View All
          </button>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Donor Name / City
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Donation Type
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Amount
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Mode
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Status
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Date
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {recentDonations.map((donation) => (
              <TableRow key={donation.id}>
                <TableCell className="py-3">
                  <div>
                    <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                      {donation.donorName}
                    </p>
                    <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                      {donation.city}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {donation.type}
                </TableCell>

                <TableCell className="py-3 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {donation.amount}
                </TableCell>

                <TableCell className="py-3">
                  <Badge
                    size="sm"
                    color={donation.mode === "ONLINE" ? "success" : "warning"}
                  >
                    {donation.mode}
                  </Badge>
                </TableCell>

                <TableCell className="py-3">
                  <Badge
                    size="sm"
                    color={
                      donation.status === "SUCCESS"
                        ? "success"
                        : donation.status === "PENDING"
                        ? "warning"
                        : "error"
                    }
                  >
                    {donation.status}
                  </Badge>
                </TableCell>

                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {donation.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}