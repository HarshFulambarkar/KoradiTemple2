// import EcommerceMetrics from "../../components/main/EcommerceMetrics";
// import MonthlySalesChart from "../../components/main/MonthlySalesChart";
// import StatisticsChart from "../../components/main/StatisticsChart";
// import MonthlyTarget from "../../components/main/MonthlyTarget";
// import RecentOrders from "../../components/main/RecentOrders";
// import DemographicCard from "../../components/main/DemographicCard";

// export default function Home() {
//   return (
//     <div className="grid grid-cols-12 gap-4 md:gap-6">
//       <div className="col-span-12 space-y-6">
//         <EcommerceMetrics />

//         <div className="grid grid-cols-12 gap-4 md:gap-6">
//           <div className="col-span-12 lg:col-span-8">
//             <StatisticsChart />
//           </div>
//           <div className="col-span-12 lg:col-span-4">
//             <MonthlyTarget />
//           </div>
//         </div>

//         <div className="grid grid-cols-12 gap-4 md:gap-6">
//           <div className="col-span-12 lg:col-span-5">
//             <DemographicCard />
//           </div>
//           <div className="col-span-12 lg:col-span-7">
//             <MonthlySalesChart />
//           </div>
//         </div>

//         <div className="col-span-12">
//           <RecentOrders />
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CurrencyRupeeIcon } from "@heroicons/react/24/outline";
import MonthlySalesChart from "../../../components/main/MonthlySalesChart";
import StatisticsChart from "../../../components/main/StatisticsChart";
import MonthlyTarget from "../../../components/main/MonthlyTarget";
import PageMeta from "../../../components/common/PageMeta";

import {
  BoxCubeIcon,
  DollarLineIcon,
  TaskIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  DownloadIcon,
  UserIcon
} from "../../../icons";

const Home = () => {

  const [selectedDate, setSelectedDate] = useState("today");

  /* ---------------- FESTIVALS ---------------- */

  const festivals = [
  { name: "Chaitra Navratri and Gudi Padwa", date: "2026-03-19" },
  { name: "Gudipadwa", date: "2026-03-19" },
  { name: "Ram Navami", date: "2026-03-26" },
  { name: "Hanuman Jayanti", date: "2026-04-02" },
  { name: "Guru Purnima", date: "2026-07-29" }
];

  const today = new Date();
  today.setHours(0,0,0,0);

  const upcomingFestival = festivals
    .map(f => {
      const festivalDate = new Date(f.date);
      festivalDate.setHours(0,0,0,0);

      const diff = Math.ceil((festivalDate - today) / (1000 * 60 * 60 * 24));

      return { ...f, daysLeft: diff };
    })
    .filter(f => f.daysLeft >= 0)
    .sort((a,b)=>a.daysLeft-b.daysLeft)[0];

  /* ---------------- QUICK STATS ---------------- */

  const quickStats = [
    {
      title: "Total Donations Today",
      value: "₹1,23,456",
      icon: <DollarLineIcon className="w-6 h-6" />,
      change: "+12%",
      bgColor: "bg-green-50"
    },
    {
      title: "VIP Bookings Today",
      value: "89",
      icon: <TaskIcon className="w-6 h-6" />,
      change: "+8%",
      bgColor: "bg-purple-50"
    },
    {
      title: "Items Sold Today",
      value: "156",
      icon: <BoxCubeIcon className="w-6 h-6" />,
      change: "+5%",
      bgColor: "bg-blue-50"
    },
    {
      title: "Active Devotees",
      value: "1,234",
      icon: <UserIcon className="w-6 h-6" />,
      change: "+3%",
      bgColor: "bg-orange-50"
    }
  ];

  /* ---------------- ERP MODULES ---------------- */
  const moduleStats = [

{
title: "Inventory Management",
icon: <BoxCubeIcon className="w-8 h-8" />,
color: "bg-blue-500",

stats: [
{ label: "Total Items", value: "1,234", change: "+5%", trend: "up" },
{ label: "Low Stock", value: "23", change: "-2", trend: "down" },
{ label: "Today's Movements", value: "156", change: "+12", trend: "up" }
],

barData: [
{ name: "Mon", value: 30 },
{ name: "Tue", value: 45 },
{ name: "Wed", value: 20 },
{ name: "Thu", value: 50 },
{ name: "Fri", value: 40 }
],

pieData: [
{ name: "Used", value: 500 },
{ name: "Available", value: 600 },
{ name: "Maintenance", value: 134 }
]

},

{
title: "Donation Management",
icon: <CurrencyRupeeIcon className="w-8 h-8 text-green-600" />,
color: "bg-green-500",

stats: [
{ label: "Today's Collection", value: "₹1,23,456", change: "+8%", trend: "up" },
{ label: "Monthly Total", value: "₹12,45,678", change: "+15%", trend: "up" },
{ label: "Total Donors", value: "5,678", change: "+120", trend: "up" }
],

barData: [
{ name: "Mon", value: 20000 },
{ name: "Tue", value: 35000 },
{ name: "Wed", value: 15000 },
{ name: "Thu", value: 40000 },
{ name: "Fri", value: 30000 }
],

pieData: [
{ name: "Online", value: 600 },
{ name: "Offline", value: 300 },
{ name: "Donation Box", value: 200 }
]

},

{
title: "Ticket Booking",
icon: <TaskIcon className="w-8 h-8" />,
color: "bg-purple-500",

stats: [
{ label: "Today's Bookings", value: "234", change: "+18", trend: "up" },
{ label: "VIP Darshan", value: "89", change: "+5", trend: "up" },
{ label: "Festival Tickets", value: "1,245", change: "+200", trend: "up" }
],

barData: [
{ name: "Mon", value: 40 },
{ name: "Tue", value: 70 },
{ name: "Wed", value: 50 },
{ name: "Thu", value: 90 },
{ name: "Fri", value: 65 }
],

pieData: [
{ name: "VIP", value: 120 },
{ name: "General", value: 200 },
{ name: "Special", value: 80 }
]

},
{
title: "Assets Management",
icon: <BoxCubeIcon className="w-8 h-8" />,
color: "bg-orange-500",

stats: [
{ label: "Total Assets", value: "342", change: "+6", trend: "up" },
{ label: "Active Assets", value: "298", change: "+4", trend: "up" },
{ label: "Maintenance", value: "44", change: "-2", trend: "down" }
],

barData: [
{ name: "Mon", value: 15 },
{ name: "Tue", value: 20 },
{ name: "Wed", value: 18 },
{ name: "Thu", value: 25 },
{ name: "Fri", value: 22 }
],

pieData: [
{ name: "Temple Equipment", value: 120 },
{ name: "Vehicles", value: 60 },
{ name: "Furniture", value: 80 },
{ name: "Other", value: 82 }
]

}

];

  /* ---------------- INVENTORY ALERTS ---------------- */

  const inventoryAlerts = [
    { item: "Incense Sticks", stock: 20, min: 50 },
    { item: "Ghee Bottles", stock: 40, min: 60 },
    { item: "Flowers Pack", stock: 35, min: 50 }
  ];

  /* ---------------- ASSETS ---------------- */

  const assets = [
    { name: "Temple Bell", location: "Main Hall", condition: "Good" },
    { name: "Generator", location: "Power Room", condition: "Maintenance" },
    { name: "CCTV Camera", location: "Gate Entrance", condition: "Active" }
  ];

  /* ---------------- DEVOTEES ---------------- */

  const devotees = [
    { city: "Nagpur", devotees: 540 },
    { city: "Wardha", devotees: 230 },
    { city: "Chandrapur", devotees: 120 },
    { city: "Amravati", devotees: 80 }
  ];

  /* ---------------- DONATIONS ---------------- */

  const recentDonations = [
    { id:"DN001",name:"Rajesh Sharma",amount:"₹5000",mode:"ONLINE"},
    { id:"DN002",name:"Amit Verma",amount:"₹2500",mode:"CASH"},
    { id:"DN003",name:"Priya Singh",amount:"₹10000",mode:"ONLINE"}
  ];

  /* ---------------- BOOKINGS ---------------- */

  const bookings = [
    { id:"BK001",name:"Rahul Joshi",date:"05 Mar 2026",slot:"Morning"},
    { id:"BK002",name:"Anita Deshmukh",date:"05 Mar 2026",slot:"Evening"},
    { id:"BK003",name:"Vikas Patel",date:"06 Mar 2026",slot:"Morning"}
  ];

  /* ---------------- EXPORT ---------------- */

  const exportCSV=(data,file)=>{
    const csv=[Object.keys(data[0]).join(","),...data.map(r=>Object.values(r).join(","))].join("\n");
    const blob=new Blob([csv]);
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;a.download=file;a.click();
  };

  const exportExcel=(data,file)=>{
    const csv=[Object.keys(data[0]).join("\t"),...data.map(r=>Object.values(r).join("\t"))].join("\n");
    const blob=new Blob([csv],{type:"application/vnd.ms-excel"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;a.download=file;a.click();
  };

  return (
    <>
<PageMeta title="Koradi Temple ERP Dashboard" description="Temple ERP"/>

<div className="grid grid-cols-12 gap-6">

{/* HEADER */}

<div className="col-span-12 flex justify-between items-center">

<div>
<h1 className="text-2xl font-bold">Shri Koradi Temple Dashboard</h1>
<p className="text-gray-500">Temple Digital Management System</p>
</div>

<div className="flex gap-3">

<select
value={selectedDate}
onChange={(e)=>setSelectedDate(e.target.value)}
className="border px-3 py-2 rounded">

<option value="today">Today</option>
<option value="week">Week</option>
<option value="month">Month</option>

</select>

<button className="border p-2 rounded">
<DownloadIcon className="w-5 h-5"/>
</button>

</div>

</div>

{/* QUICK STATS */}

<div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

{quickStats.map((stat,i)=>(

<div key={i} className={`${stat.bgColor} p-4 rounded`}>

<div className="flex justify-between">

<div className="bg-white p-2 rounded">
{stat.icon}
</div>

<span className="text-green-600 text-sm">
{stat.change}
</span>

</div>

<h3 className="text-xl font-bold mt-2">{stat.value}</h3>
<p className="text-sm text-gray-500">{stat.title}</p>

</div>

))}

</div>

{/* MODULES */}

<div className="col-span-12 xl:col-span-8 space-y-6">

{moduleStats.map((module,i)=>(

<div key={i} className="bg-white shadow rounded">

<div className={`${module.color} h-2`}/>

<div className="p-6">

<div className="flex items-center gap-3 mb-4">
{module.icon}
<h2 className="font-semibold">{module.title}</h2>
</div>

<div className="grid grid-cols-3 gap-4">

{module.stats.map((s,idx)=>(

<div key={idx}>

<p className="text-xs text-gray-500">{s.label}</p>
<p className="font-bold">{s.value}</p>

<p className={`text-xs flex items-center gap-1 ${
s.trend==="up"?"text-green-600":"text-red-600"
}`}>

{s.trend==="up"
?<ArrowUpIcon className="w-3 h-3"/>
:<ArrowDownIcon className="w-3 h-3"/>}

{s.change}

</p>

</div>

))}

</div>

</div>

</div>

))}

<StatisticsChart/>

</div>

{/* RIGHT SIDE */}

<div className="col-span-12 xl:col-span-4 space-y-6">

{/* NEXT FESTIVAL */}

<div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-6 rounded">

<h3 className="text-lg font-semibold">Next Festival</h3>

<div className="text-3xl font-bold">{upcomingFestival?.name}</div>

<div className="text-5xl font-bold">{upcomingFestival?.daysLeft} Days</div>

<p>
Starting {new Date(upcomingFestival?.date).toDateString()}
</p>

<Link
to="/festival"
className="bg-white text-orange-600 px-4 py-2 mt-3 inline-block rounded">

Manage Festival

</Link>

</div>

{/* UPCOMING FESTIVALS */}

<div className="bg-white shadow rounded p-6">

<h3 className="font-semibold mb-4">Upcoming Festivals</h3>

{festivals.map((f,i)=>{

const diff=Math.ceil((new Date(f.date)-today)/(1000*60*60*24));

return(

<div key={i} className="flex justify-between border-b py-2">

<span>{f.name}</span>

<span className="text-orange-600 text-sm">
{diff} days
</span>

</div>

)

})}

</div>

{/* INVENTORY ALERT */}

<div className="bg-white shadow rounded p-6">

<h3 className="font-semibold mb-4">Inventory Alerts</h3>

{inventoryAlerts.map((i,idx)=>(

<div key={idx} className="flex justify-between mb-2">

<span>{i.item}</span>
<span className="text-red-500 text-sm">{i.stock}/{i.min}</span>

</div>

))}

</div>

<MonthlyTarget/>




</div>

{/* ASSETS */}

<div className="col-span-12 xl:col-span-6 bg-white p-6 rounded shadow">

<h3 className="font-semibold mb-4">Temple Assets</h3>

{assets.map((a,i)=>(

<div key={i} className="flex justify-between border-b py-2">

<span>{a.name}</span>
<span>{a.location}</span>

<span className="bg-green-100 px-2 text-xs rounded">
{a.condition}
</span>

</div>

))}

</div>

{/* DEVOTEES */}

<div className="col-span-12 xl:col-span-6 bg-white p-6 rounded shadow">

<h3 className="font-semibold mb-4">Devotee Demographics</h3>

{devotees.map((d,i)=>(

<div key={i} className="flex justify-between border-b py-2">

<span>{d.city}</span>
<span>{d.devotees}</span>

</div>

))}

</div>

{/* CHARTS */}

<div className="col-span-12 xl:col-span-12">
<MonthlySalesChart/>
</div>



{/* DONATIONS */}

<div className="col-span-12 xl:col-span-6 bg-white p-6 rounded shadow">

<div className="flex justify-between mb-4">

<h3 className="font-semibold">Recent Donations</h3>

<div className="flex gap-2">

<button
onClick={()=>exportCSV(recentDonations,"donations.csv")}
className="bg-blue-500 text-white text-xs px-3 py-1 rounded">

CSV

</button>

<button
onClick={()=>exportExcel(recentDonations,"donations.xls")}
className="bg-green-500 text-white text-xs px-3 py-1 rounded">

Excel

</button>

</div>

</div>

{recentDonations.map((d,i)=>(

<div key={i} className="flex justify-between border-b py-2">

<span>{d.name}</span>
<span>{d.amount}</span>

<span className="bg-blue-100 px-2 text-xs rounded">
{d.mode}
</span>

</div>

))}

</div>

{/* BOOKINGS */}

<div className="col-span-12 xl:col-span-6 bg-white p-6 rounded shadow">

<div className="flex justify-between mb-4">

<h3 className="font-semibold">VIP Bookings</h3>

<div className="flex gap-2">

<button
onClick={()=>exportCSV(bookings,"bookings.csv")}
className="bg-blue-500 text-white text-xs px-3 py-1 rounded">

CSV

</button>

<button
onClick={()=>exportExcel(bookings,"bookings.xls")}
className="bg-green-500 text-white text-xs px-3 py-1 rounded">

Excel

</button>

</div>

</div>

{bookings.map((b,i)=>(

<div key={i} className="flex justify-between border-b py-2">

<span>{b.name}</span>
<span>{b.date}</span>

<span className="bg-purple-100 px-2 text-xs rounded">
{b.slot}
</span>

</div>

))}

</div>

</div>

</>
);
};

export default Home;
