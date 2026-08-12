import {
  FiGrid,
  FiUsers,
  FiMapPin,
  FiLock,
  FiCalendar,
  FiCreditCard,
  FiFileText,
  FiBell,
  FiImage,
  FiSettings,
  FiMail,
  FiDollarSign,
} from "react-icons/fi";



export const navItems = [
  { title: "Dashboard", icon: FiGrid, active: true, href: "/admin/dashboard", },
  { title: "Members", icon: FiUsers, href: "/admin/members", },
  { title: "Seats", icon: FiMapPin, href: "/admin/seats", },
  { title: "Lockers", icon: FiLock, href: "/admin/lockers", },
  { title: "Bookings", icon: FiCalendar, href: "/admin/bookings", },
  { title: "Payments", icon: FiCreditCard, href: "/admin/payments", },
  { title: "Invoices", icon: FiFileText, href: "/admin/invoices", },
  { title: "Notices", icon: FiBell, href: "/admin/notices", },
  { title: "Gallery", icon: FiImage, href: "/admin/gallery", },
  { title: "Settings", icon: FiSettings, href: "/admin/settings", },
  { title: "Contact", icon: FiMail, href: "/admin/contact", },
];

  // Stats Card Data
 export const stats = [
    {
      title: "Total Members",
      value: "1,248",
      change: "+12% this month",
      icon: FiUsers,
      color: "bg-blue-500/10 text-blue-600",
      border: "border-blue-500/20",
    },
    {
      title: "Active Bookings",
      value: "84",
      change: "88% occupancy rate",
      icon: FiCalendar,
      color: "bg-emerald-500/10 text-emerald-600",
      border: "border-emerald-500/20",
    },
    {
      title: "Available Seats",
      value: "16 / 100",
      change: "Zone A & B full",
      icon: FiMapPin,
      color: "bg-amber-500/10 text-amber-600",
      border: "border-amber-500/20",
    },
    {
      title: "Available Lockers",
      value: "12 / 50",
      change: "High demand today",
      icon: FiLock,
      color: "bg-purple-500/10 text-purple-600",
      border: "border-purple-500/20",
    },
    {
      title: "Today's Revenue",
      value: "₹12,450",
      change: "+18% vs yesterday",
      icon: FiDollarSign,
      color: "bg-indigo-500/10 text-indigo-600",
      border: "border-indigo-500/20",
    },
  ];

  // Mock Data
 export const recentBookings = [
    { id: "BK-1092", name: "Aarav Sharma", seat: "Seat A-12", duration: "Full Day", status: "Active" },
    { id: "BK-1091", name: "Priya Patel", seat: "Seat B-04", duration: "Half Day (Morning)", status: "Completed" },
    { id: "BK-1090", name: "Rohan Verma", seat: "Seat C-08", duration: "Monthly Pass", status: "Active" },
  ];

 export const recentPayments = [
    { id: "TXN-8821", name: "Sneha Kapur", amount: "₹2,500", method: "UPI", date: "10:45 AM" },
    { id: "TXN-8820", name: "Vikram Singh", amount: "₹1,200", method: "Card", date: "09:30 AM" },
    { id: "TXN-8819", name: "Ananya Das", amount: "₹3,000", method: "Cash", date: "Yesterday" },
  ];

 export const contactQueries = [
    { id: "QRY-301", name: "Rahul Mehta", topic: "Locker Renewal Issue", time: "2 hrs ago", unread: true },
    { id: "QRY-300", name: "Neha Gupta", topic: "Group Study Room Inquiry", time: "5 hrs ago", unread: false },
  ];

export const members = [
  {
    id: 1,
    name: "Rahul Kumar",
    phone: "9876543210",
    gender: "Male",
    role: "Member",
    status: "Active",
    createdAt: "12 Aug 2026",
  },
  {
    id: 2,
    name: "Priya Sharma",
    phone: "9812345678",
    gender: "Female",
    role: "Member",
    status: "Active",
    createdAt: "14 Aug 2026",
  },
  {
    id: 3,
    name: "Amit Patel",
    phone: "9765432109",
    gender: "Male",
    role: "Admin",
    status: "Active",
    createdAt: "01 Jun 2026",
  },
  {
    id: 4,
    name: "Sneha Verma",
    phone: "9988776655",
    gender: "Female",
    role: "Member",
    status: "Expired",
    createdAt: "10 Mar 2026",
  },
  {
    id: 5,
    name: "Vikram Singh",
    phone: "9876123450",
    gender: "Male",
    role: "Member",
    status: "Pending",
    createdAt: "20 Aug 2026",
  },
  {
    id: 6,
    name: "Ananya Roy",
    phone: "9123456789",
    gender: "Female",
    role: "Member",
    status: "Active",
    createdAt: "05 Jul 2026",
  },
  {
    id: 7,
    name: "Mohammad Ali",
    phone: "9845012345",
    gender: "Male",
    role: "Member",
    status: "Active",
    createdAt: "18 Aug 2026",
  },
  {
    id: 8,
    name: "Pooja Hegde",
    phone: "9711223344",
    gender: "Female",
    role: "Member",
    status: "Expired",
    createdAt: "15 Jan 2026",
  },
  {
    id: 9,
    name: "Rohan Das",
    phone: "9654321870",
    gender: "Male",
    role: "Staff",
    status: "Active",
    createdAt: "01 Feb 2026",
  },
  {
    id: 10,
    name: "Kavya Nair",
    phone: "9445566778",
    gender: "Female",
    role: "Member",
    status: "Inactive",
    createdAt: "28 Feb 2026",
  },
];