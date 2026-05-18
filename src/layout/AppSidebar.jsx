import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

// Assume these icons are imported from an icon library
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
} from "../icons";
import { useSidebar } from "../context/SidebarContext";
import SidebarWidget from "./SidebarWidget";

// Define custom icons at the top BEFORE they are used
const HeartIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"
      fill="currentColor"
    />
  </svg>
);

const TicketIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20 12C20 13.1 19.1 14 18 14C16.9 14 16 13.1 16 12C16 10.9 16.9 10 18 10C19.1 10 20 10.9 20 12ZM22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4H20C21.1 4 22 4.9 22 6ZM20 6H4V18H20V6Z"
      fill="currentColor"
    />
    <path
      d="M18 12C18 10.9 17.1 10 16 10V8C17.66 8 19 9.34 19 11C19 12.66 17.66 14 16 14V12C17.1 12 18 11.1 18 12Z"
      fill="currentColor"
    />
  </svg>
);

const SettingsIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19.14 12.94C19.18 12.64 19.2 12.33 19.2 12C19.2 11.68 19.18 11.36 19.13 11.06L21.16 9.48C21.34 9.34 21.39 9.07 21.28 8.87L19.36 5.55C19.24 5.33 18.99 5.26 18.77 5.33L16.38 6.29C15.88 5.91 15.35 5.59 14.76 5.35L14.4 2.81C14.36 2.57 14.16 2.4 13.92 2.4H10.08C9.84 2.4 9.64 2.57 9.6 2.81L9.24 5.35C8.65 5.59 8.12 5.92 7.62 6.29L5.23 5.33C5.01 5.25 4.76 5.33 4.64 5.55L2.72 8.87C2.6 9.08 2.65 9.34 2.84 9.48L4.87 11.06C4.82 11.36 4.8 11.69 4.8 12C4.8 12.31 4.82 12.64 4.87 12.94L2.84 14.52C2.66 14.66 2.61 14.93 2.72 15.13L4.64 18.45C4.76 18.67 5.01 18.74 5.23 18.67L7.62 17.71C8.12 18.09 8.65 18.41 9.24 18.65L9.6 21.19C9.65 21.43 9.85 21.6 10.09 21.6H13.93C14.17 21.6 14.37 21.43 14.41 21.19L14.77 18.65C15.36 18.41 15.89 18.09 16.39 17.71L18.78 18.67C19 18.75 19.25 18.67 19.37 18.45L21.29 15.13C21.4 14.92 21.35 14.66 21.17 14.52L19.14 12.94ZM12 15.6C10.02 15.6 8.4 13.98 8.4 12C8.4 10.02 10.02 8.4 12 8.4C13.98 8.4 15.6 10.02 15.6 12C15.6 13.98 13.98 15.6 12 15.6Z"
      fill="currentColor"
    />
  </svg>
);

const navItems = [
  {
    icon: <GridIcon />,
    name: "Main Dashboard",
    path: "/",
  },
  {
    icon: <BoxCubeIcon />, // Using BoxCubeIcon for Inventory
    name: "Inventory Management",
    subItems: [
      { name: "Dashboard", path: "/inventory/dashboard", pro: false },
      { name: "Items Master", path: "/inventory/items", pro: false },
      { name: "Stock Movement", path: "/inventory/transactions", pro: false },
      { name: "Barcode Generation", path: "/inventory/barcode", pro: false },
      { name: "Stock Reports", path: "/inventory/reports", pro: false },
      { name: "Location Management", path: "/inventory/locations", pro: false },
    ],
  },
  {
    icon: <PieChartIcon />, // Using PieChartIcon for Assets
    name: "Assets Management",
    subItems: [
      { name: "Dashboard", path: "/assets/dashboard", pro: false },
      { name: "Assets Master", path: "/assets/list", pro: false },
      { name: "Add New Asset", path: "/assets/add", pro: false },
      { name: "Asset Movements", path: "/assets/movements", pro: false },
      { name: "Maintenance", path: "/assets/maintenance", pro: false },
      { name: "QR Code Generation", path: "/assets/qr", pro: false },
      { name: "Asset Reports", path: "/assets/reports", pro: false },
      {
        name: "Depreciation Reports",
        path: "/assets/depreciation",
        pro: false,
      },
    ],
  },
  {
    icon: <HeartIcon />, // Using inline Heart icon (you'll need to create this)
    name: "Donation Management",
    subItems: [
      { name: "Dashboard", path: "/donations/dashboard", pro: false },
      { name: "Online Donations", path: "/donations/online", pro: false },
      { name: "Offline Donations", path: "/donations/offline", pro: false },
      { name: "Add Offline Donation", path: "/donations/add", pro: false },
      { name: "Donors Master", path: "/donations/donors", pro: false },
      { name: "CSR Donations", path: "/donations/csr", pro: false },
      { name: "Receipt Generation", path: "/donations/receipts", pro: false },
      { name: "Donation Reports", path: "/donations/reports", pro: false },
      { name: "Geo Analytics", path: "/donations/geo-analytics", pro: false },
    ],
  },
  {
    icon: <TicketIcon className="w-5 h-5" />, // Using inline Ticket icon (you'll need to create this)
    name: "Ticket Management",
    subItems: [
      { name: "Dashboard", path: "/tickets/dashboard", pro: false },
      { name: "VIP Darshan", path: "/tickets/vip", pro: false },
      {
        name: "Festival Tickets",
        path: "/tickets/festival-tickets",
        pro: false,
      },
      { name: "Attractions", path: "/tickets/attractions", pro: false },
      { name: "Slot Management", path: "/tickets/slots", pro: false },
      { name: "Ticket Types", path: "/tickets/types", pro: false },
      { name: "Online Bookings", path: "/tickets/online", pro: false },
      { name: "Offline Bookings", path: "/tickets/offline", pro: false },
      { name: "Add Offline Booking", path: "/tickets/add", pro: false },
      { name: "QR Scanner", path: "/tickets/scanner", pro: false },
      { name: "Entry Logs", path: "/tickets/entry-logs", pro: false },
      { name: "Crowd Analytics", path: "/tickets/analytics", pro: false },
      { name: "Ticket Reports", path: "/tickets/reports", pro: false },
    ],
  },
];

const reportsItems = [
  {
    icon: <ListIcon />, // Using ListIcon for Reports
    name: "Reports & Analytics",
    subItems: [
      {
        name: "Daily Collection",
        path: "/reports/daily-collection",
        pro: false,
      },
      { name: "Inventory Reports", path: "/reports/inventory", pro: false },
      { name: "Assets Reports", path: "/reports/assets", pro: false },
      { name: "Donation Reports", path: "/reports/donations", pro: false },
      { name: "Ticket Reports", path: "/reports/tickets", pro: false },
      { name: "Audit Trail", path: "/reports/audit", pro: false },
      { name: "Mismatch Reports", path: "/reports/mismatch", pro: false },
      { name: "Financial Summary", path: "/reports/financial", pro: false },
    ],
  },
];

const adminItems = [
  {
    icon: <UserCircleIcon />, // Using UserCircleIcon for User Management
    name: "User Management",
    subItems: [
      { name: "Users List", path: "/admin/users", pro: false },
      { name: "Roles & Permissions", path: "/admin/roles", pro: false },
      { name: "Activity Logs", path: "/admin/activity-logs", pro: false },
    ],
  },
  {
    icon: <SettingsIcon className="w-5 h-5" />, // Using inline Settings icon (you'll need to create this)
    name: "System Settings",
    subItems: [
      { name: "General Settings", path: "/settings/general", pro: false },
      { name: "Barcode Settings", path: "/settings/barcode", pro: false },
      { name: "QR Settings", path: "/settings/qr", pro: false },
      { name: "Payment Gateway", path: "/settings/payment", pro: false },
      { name: "SMS/Email Templates", path: "/settings/templates", pro: false },
      { name: "Backup & Restore", path: "/settings/backup", pro: false },
    ],
  },
];

const AppSidebar = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [subMenuHeight, setSubMenuHeight] = useState({});
  const subMenuRefs = useRef({});

  const isActive = useCallback(
    (path) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    let submenuMatched = false;
    ["main", "reports", "admin"].forEach((menuType) => {
      const items =
        menuType === "main"
          ? navItems
          : menuType === "reports"
          ? reportsItems
          : adminItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType,
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index, menuType) => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items, menuType) => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={`menu-item-icon-size  ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      className={`menu-dropdown-item ${
                        isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      {subItem.name}
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            pro
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
               <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="श्री महालक्ष्मी जगदंबा"
            className="h-20 w-18 rounded-full"
          />
          <h1 className="text-lg md:text-lg font-bold text-orange-800">
            श्री महालक्ष्मी जगदंबा
          </h1>
        </div>
            </>
          ) : (
            <img
            src="/logo.png"
            alt="श्री महालक्ष्मी जगदंबा"
            className="h-20 w-18 rounded-full"
          />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Main Menu"
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>

            <div className="">
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Reports"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(reportsItems, "reports")}
            </div>

            <div className="">
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Administration"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(adminItems, "admin")}
            </div>
          </div>
        </nav>
        {/* {isExpanded || isHovered || isMobileOpen ? <SidebarWidget /> : null} */}
      </div>
    </aside>
  );
};

export default AppSidebar;
