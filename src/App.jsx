import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// Public Pages
import Hero from "./pages/Hero";
import About from "./pages/About";
import Modules from "./pages/Modules";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Footer from "./pages/Footer";
import Navbar from "./pages/Menus";
import AboutMandir from "./pages/AboutMandir";
import Darshan from "./pages/Darshan";
import Contact from "./pages/Contact";

import SignIn from "./pages/Admin/AuthPages/SignIn";
import SignUp from "./pages/Admin/AuthPages/SignUp";
import NotFound from "./pages/Admin/OtherPage/NotFound";
import UserProfiles from "./pages/Admin/UserProfiles";
import Videos from "./pages/Admin/UiElements/Videos";
import Images from "./pages/Admin/UiElements/Images";
import Alerts from "./pages/Admin/UiElements/Alerts";
import Badges from "./pages/Admin/UiElements/Badges";
import Avatars from "./pages/Admin/UiElements/Avatars";
import Buttons from "./pages/Admin/UiElements/Buttons";
import LineChart from "./pages/Admin/Charts/LineChart";
import BarChart from "./pages/Admin/Charts/BarChart";
import Calendar from "./pages/Admin/Calendar";
import BasicTables from "./pages/Admin/Tables/BasicTables";
import FormElements from "./pages/Admin/Forms/FormElements";
import Blank from "./pages/Admin/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";

{
  /* Dashboard imports */
}
import Home from "./pages/Admin/Dashboard/Home";
import AssetsHome from "./pages/Admin/Assets/AssetsHome";
import InventoryHome from "./pages/Admin/Inventory/InventoryHome";
import TicketsHome from "./pages/Admin/Tickets/TicketsHome";
import DonationHome from "./pages/Admin/Donation/DonationHome";

{
  /* Donation imports */
}
import OnlineDonations from "./pages/Admin/Donation/OnlineDonation";
import DonationDonors from "./pages/Admin/Donation/Donors";
import DonationReceipts from "./pages/Admin/Donation/Receipts";
import OfflineDonation from "./pages/Admin/Donation/OfflineDonation";
import AddOfflineDonation from "./pages/Admin/Donation/AddOfflineDonation";
import CsrDonations from "./pages/Admin/Donation/CsrDonations";
import DonationReport from "./pages/Admin/Donation/DonationReports";
import GeoAnalytics from "./pages/Admin/Donation/GeoAnalytics";

{
  /* Tickets imports */
}
import VipTickets from "./pages/Admin/Tickets/Vip";
import TicketScanner from "./pages/Admin/Tickets/Scanner";
import EntryLogs from "./pages/Admin/Tickets/EntryLogs";
import TicketSlots from "./pages/Admin/Tickets/TicketSlots";
import FestivalTickets from "./pages/Admin/Tickets/FestivalTickets";
import CrowdAanalytics from "./pages/Admin/Tickets/CrowdAnalytics";
import NewAttractions from "./pages/Admin/Tickets/Attractions";
import TicketReports from "./pages/Admin/Tickets/TicketReports";
import OnlineTickets from "./pages/Admin/Tickets/OnlineBooking";
import OfflineTickets from "./pages/Admin/Tickets/OfflineBookings";
import AddOfflineTickets from "./pages/Admin/Tickets/AddOfflineBooking";
import TicketTypes from "./pages/Admin/Tickets/TicketTypes";

import ItemsMaster from "./pages/Admin/Inventory/ItemsMaster";
import AssetAdd from "./pages/Admin/Assets/AddAsset";
import AssetsList from "./pages/Admin/Assets/AssetsList";
import AssetReports from "./pages/Admin/Assets/AssetReports";
import AssetMovements from "./pages/Admin/Assets/AssetMovements";
import DepreciationReports from "./pages/Admin/Assets/DepreciationReports";
import Maintenance from "./pages/Admin/Assets/Maintenance";
import QRGeneration from "./pages/Admin/Assets/QRGeneration";
import StockMovement from "./pages/Admin/Inventory/StockMovement";
import StockReports from "./pages/Admin/Inventory/StockReports";
import LocationManagement from "./pages/Admin/Inventory/LocationManagement";
import BarcodeGeneration from "./pages/Admin/Inventory/BarcodeGeneration";


// =========================
// Homepage Sections
// =========================
function Homepage() {
  return (
    <>
      <Hero />
      <section className="py-8"><About /></section>
      <section className="py-8"><Modules /></section>
      <section className="py-8"><Services /></section>
      <section className="py-8"><Gallery /></section>
    </>
  );
}

// =========================
// Public Layout (Navbar + Footer)
// =========================
function PublicLayout({ children }) {
  return (
    <div
      className="min-h-screen w-full bg-no-repeat bg-cover bg-fixed bg-center relative"
      style={{ backgroundImage: "url('/images/homebg.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/50"></div>

      <div className="relative z-10 font-sans">
        <Navbar />
        {children}
        <Footer />
      </div>
    </div>
  );
}

// =========================
// App Component
// =========================
export default function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* ================= PUBLIC WEBSITE ================= */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <Homepage />
            </PublicLayout>
          }
        />

        <Route
          path="/about-mandir"
          element={
            <PublicLayout>
              <AboutMandir />
            </PublicLayout>
          }
        />

        <Route
          path="/darshan"
          element={
            <PublicLayout>
              <Darshan />
            </PublicLayout>
          }
        />

        <Route
          path="/contact"
          element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          }
        />

        {/* ================= ADMIN PANEL ================= */}
        <Route element={<AppLayout />}>
            <Route path="/admin" element={<Home />} />
            <Route path="/assets/dashboard" element={<AssetsHome />} />
            <Route path="/inventory/dashboard" element={<InventoryHome />} />
            <Route path="/tickets/dashboard" element={<TicketsHome />} />
            <Route path="/donations/dashboard" element={<DonationHome />} />

            {/* Inventory pages */}

            <Route path="/inventory/items" element={<ItemsMaster />} />
            <Route path="/inventory/transactions" element={<StockMovement />} />
            <Route path="/inventory/barcode" element={<BarcodeGeneration />} />
            <Route path="/inventory/reports" element={<StockReports />} />
            <Route path="/inventory/locations" element={<LocationManagement />} />

            {/* Assets pages */}
            <Route path="/assets/list" element={<AssetsList />} />
            <Route path="/assets/reports" element={<AssetReports />} />
            <Route path="/assets/add" element={<AssetAdd />} />
            <Route path="/assets/movements" element={<AssetMovements />} />
            <Route path="/assets/depreciation" element={<DepreciationReports />} />
            <Route path="/assets/maintenance" element={<Maintenance />} />
            <Route path="/assets/qr" element={<QRGeneration />} />

            {/* Donation Pages */}
            <Route path="/donations/online" element={<OnlineDonations />} />
            <Route path="/donations/offline" element={<OfflineDonation />} />
            <Route path="/donations/add" element={<AddOfflineDonation />} />
            <Route path="/donations/csr" element={<CsrDonations />} />
            <Route path="/donations/reports" element={<DonationReport />} />
            <Route path="/donations/geo-analytics" element={<GeoAnalytics />} />
            <Route path="/donations/donors" element={<DonationDonors />} />
            <Route path="/donations/receipts" element={<DonationReceipts />} />

            {/* Tickets Pages */}
            <Route path="/tickets/vip" element={<VipTickets />} />
            <Route path="/tickets/scanner" element={<TicketScanner />} />
            <Route path="/tickets/entry-logs" element={<EntryLogs />} />
            <Route path="/tickets/slots" element={<TicketSlots />} />
            <Route
              path="/tickets/festival-tickets"
              element={<FestivalTickets />}
            />
            <Route path="/tickets/analytics" element={<CrowdAanalytics />} />
            <Route path="/tickets/attractions" element={<NewAttractions />} />
            <Route path="/tickets/reports" element={<TicketReports />} />
            <Route path="/tickets/online" element={<OnlineTickets />} />
            <Route path="/tickets/offline" element={<OfflineTickets />} />
            <Route path="/tickets/add" element={<AddOfflineTickets />} />
            <Route path="/tickets/types" element={<TicketTypes />} />

            {/* Others Page */}
            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/blank" element={<Blank />} />

            {/* Forms */}
            <Route path="/form-elements" element={<FormElements />} />

            {/* Tables */}
            <Route path="/basic-tables" element={<BasicTables />} />

            {/* Ui Elements */}
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/avatars" element={<Avatars />} />
            <Route path="/badge" element={<Badges />} />
            <Route path="/buttons" element={<Buttons />} />
            <Route path="/images" element={<Images />} />
            <Route path="/videos" element={<Videos />} />

            {/* Charts */}
            <Route path="/line-chart" element={<LineChart />} />
            <Route path="/bar-chart" element={<BarChart />} />
          </Route>

        {/* ================= AUTH ================= */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* ================= 404 ================= */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}