import React, { useState } from 'react';
import { 
  LayoutDashboard, Inbox, BarChart2, FileText, Users, Link2, FolderOpen, 
  Mail, Globe, Zap, Smartphone, Rss, Share2, SplitSquareHorizontal, 
  Settings, HelpCircle, Plus, Search, Bell, User, 
  PauseCircle, CheckCircle, Clock, Send, XCircle, FileEdit
} from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Utility ---
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- Mock Data ---
const campaigns = [
  {
    id: 1,
    title: "New Year 2025 Specials Offer",
    creator: "Sinan Chengoli",
    status: "Scheduled",
    date: "Scheduled at July 19, 2025 at 8:00 PM GMT",
    leads: "43,534",
    excluded: "75",
    stats: { sent: "56%", sentNum: "5,535", open: "24%", openNum: "4,533", click: "84%", clickNum: "1,443", unsub: "6%", unsubNum: "42", bounce: "2%", bounceNum: "9" }
  },
  {
    id: 2,
    title: "New Year 2025 Specials Offer",
    creator: "Sinan Chengoli",
    status: "Draft",
    leads: "43,534",
    excluded: "75",
    stats: { sent: "56%", sentNum: "5,535", open: "24%", openNum: "4,533", click: "84%", clickNum: "1,443", unsub: "6%", unsubNum: "42", bounce: "2%", bounceNum: "9" }
  },
  {
    id: 3,
    title: "New Year 2025 Specials Offer",
    creator: "Sinan Chengoli",
    status: "Published",
    leads: "43,534",
    excluded: "75",
    stats: { sent: "56%", sentNum: "5,535", open: "24%", openNum: "4,533", click: "84%", clickNum: "1,443", unsub: "6%", unsubNum: "42", bounce: "2%", bounceNum: "9" }
  },
  {
    id: 4,
    title: "New Year 2025 Specials Offer",
    creator: "Sinan Chengoli",
    status: "Sending",
    leads: "43,534",
    excluded: "75",
    stats: { sent: "56%", sentNum: "5,535", open: "24%", openNum: "4,533", click: "84%", clickNum: "1,443", unsub: "6%", unsubNum: "42", bounce: "2%", bounceNum: "9" }
  },
  {
    id: 5,
    title: "New Year 2025 Specials Offer",
    creator: "Sinan Chengoli",
    status: "Suspended",
    leads: "43,534",
    excluded: "75",
    stats: { sent: "56%", sentNum: "5,535", open: "24%", openNum: "4,533", click: "84%", clickNum: "1,443", unsub: "6%", unsubNum: "42", bounce: "2%", bounceNum: "9" }
  },
];

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, badge }) => (
  <div className={cn(
    "flex items-center gap-3 px-3 py-2 text-[13px] font-medium rounded-lg cursor-pointer transition-all mb-0.5",
    active ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"
  )}>
    <Icon size={18} strokeWidth={2} />
    <span className="flex-1">{label}</span>
    {badge && <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{badge}</span>}
  </div>
);

const Sidebar = () => {
  return (
    <div className="w-60 h-screen bg-white flex flex-col border-r border-gray-100 fixed left-0 top-0 overflow-y-auto z-50 font-sans">
      {/* Brand */}
      <div className="p-5 flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">N</div>
        <span className="font-bold text-xl text-gray-900 tracking-tight">Nanis</span>
        <span className="ml-auto text-orange-500 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide">Pro</span>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 mt-2">
        <div className="text-[11px] font-semibold text-gray-400 px-3 mb-2 uppercase tracking-wide">General</div>
        <SidebarItem icon={LayoutDashboard} label="Dashboard" />
        <SidebarItem icon={Inbox} label="Inbox" />
        <SidebarItem icon={BarChart2} label="Analytics" />
        <SidebarItem icon={FileText} label="Templates" />
        <SidebarItem icon={Users} label="Contacts" />
        <SidebarItem icon={Link2} label="Integrations" />
        <SidebarItem icon={FolderOpen} label="File Manager" />

        <div className="text-[11px] font-semibold text-gray-400 px-3 mb-2 mt-6 uppercase tracking-wide">Campaigns</div>
        <SidebarItem icon={Mail} label="Email" active />
        <SidebarItem icon={Globe} label="Website" />
        <SidebarItem icon={Zap} label="Automation" />
        <SidebarItem icon={Smartphone} label="SMS" />
        <SidebarItem icon={Rss} label="RSS" />
        <SidebarItem icon={Share2} label="Social Media" />
        <SidebarItem icon={SplitSquareHorizontal} label="A/B Testing" />
        
        <div className="text-[11px] font-semibold text-gray-400 px-3 mb-2 mt-6 uppercase tracking-wide">Folders</div>
        <SidebarItem icon={FolderOpen} label="Dubai Event" badge="3" />
        <SidebarItem icon={FolderOpen} label="UK Promotions" badge="3" />
        <button className="w-full text-left px-3 py-2 text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">+ New Folders</button>
      </div>

      {/* Footer Profile */}
      <div className="p-3 mx-3 mb-4 mt-2 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-gray-100">
        <div className="flex justify-between items-center mb-1">
          <span className="font-bold text-sm text-gray-800">Salesync LLC</span>
          <span className="text-[9px] font-bold text-orange-500 bg-orange-50 border border-orange-100 px-1.5 py-0.5 rounded">PRO</span>
        </div>
        <div className="text-[11px] text-gray-400 mb-2">Free Trial Version</div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full mb-2 overflow-hidden">
          <div className="w-2/3 h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
        </div>
        <div className="text-[11px] text-gray-400 mb-3 font-medium">4 days left</div>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold py-2 rounded-lg flex items-center justify-center gap-1 transition-colors shadow-sm shadow-blue-200">
          <Zap size={12} fill="currentColor" /> Upgrade to Pro
        </button>
      </div>

      <div className="px-3 pb-6 space-y-0.5">
        <SidebarItem icon={Settings} label="Settings" />
        <SidebarItem icon={HelpCircle} label="Help & Support" />
      </div>
    </div>
  );
};

const StatusBadge = ({ status, date }) => {
  const styles = {
    Scheduled: "bg-[#EEF2FF] text-[#4F46E5] border border-[#E0E7FF]", 
    Draft: "bg-gray-50 text-gray-600 border border-gray-200",
    Published: "bg-[#ECFDF5] text-[#059669] border border-[#D1FAE5]", 
    Sending: "bg-[#FFFBEB] text-[#D97706] border border-[#FEF3C7]", 
    Suspended: "bg-[#FEF2F2] text-[#DC2626] border border-[#FEE2E2]", 
  };

  const icons = {
    Scheduled: <Clock size={12} />,
    Draft: <FileEdit size={12} />,
    Published: <CheckCircle size={12} />,
    Sending: <Send size={12} />,
    Suspended: <XCircle size={12} />,
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <span className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold", styles[status])}>
        {icons[status]}
        {status === "Sending" ? "Sending..." : status}
      </span>
      {date && <span className="text-[10px] text-[#6366F1] font-medium ml-1">{date}</span>}
    </div>
  );
};

const StatColumn = ({ label, percentage, count }) => (
  <div className="flex flex-col">
    <div className="flex items-end gap-2 mb-1">
      <span className="text-[17px] font-bold text-gray-900 leading-none">{percentage}</span>
      <span className="text-[10px] font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-md leading-none">{count}</span>
    </div>
    <span className="text-[11px] font-medium text-gray-400">{label}</span>
  </div>
);

const CampaignCard = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl p-5 mb-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-6">
      
      {/* 1. Thumbnail & Info */}
      <div className="flex items-start gap-4 w-[300px] shrink-0">
        <div className="w-24 h-16 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center relative overflow-hidden shrink-0">
           {/* CSS-only Thumbnail graphic */}
            <div className="absolute inset-2 flex flex-col gap-1.5 opacity-40">
               <div className="w-full h-1.5 bg-gray-300 rounded-full"></div>
               <div className="w-2/3 h-1.5 bg-gray-300 rounded-full"></div>
               <div className="mt-auto w-full h-6 bg-blue-100 rounded border border-blue-200"></div>
            </div>
        </div>
        <div className="flex flex-col gap-1 pt-0.5">
          <h3 className="text-[13px] font-bold text-gray-900 leading-tight">{data.title}</h3>
          <p className="text-[11px] text-gray-400 mb-1">Created by <span className="border-b border-dotted border-gray-400 hover:text-gray-600 cursor-pointer">{data.creator}</span></p>
          <div className="flex items-center gap-2">
             <StatusBadge status={data.status} date={data.date} />
             {data.status === 'Sending' && (
                 <button className="bg-[#2563EB] hover:bg-blue-700 text-white text-[10px] font-semibold px-2 py-1 rounded-full inline-flex items-center gap-1 transition-colors">
                    <PauseCircle size={10} fill="currentColor" className="text-white" /> Pause
                 </button>
             )}
          </div>
        </div>
      </div>

      {/* 2. Divider */}
      <div className="w-px h-12 bg-gray-100"></div>

      {/* 3. Audience Section */}
      <div className="flex flex-col gap-2 w-[160px] shrink-0">
        <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium underline decoration-dotted decoration-gray-300 underline-offset-2">
                <User size={12} className="text-gray-400"/> Leads For Nanis
            </span>
            <span className="text-xs font-bold text-gray-900">{data.leads}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium underline decoration-dotted decoration-gray-300 underline-offset-2">
                <User size={12} className="text-gray-300"/> Excluded Contacts
            </span>
            <span className="text-xs text-gray-400 font-medium">{data.excluded}</span>
        </div>
      </div>

      {/* 4. Divider */}
      <div className="w-px h-12 bg-gray-100"></div>

      {/* 5. Stats Grid */}
      <div className="flex-1 grid grid-cols-5 gap-4">
        <StatColumn label="Email Sent" percentage={data.stats.sent} count={data.stats.sentNum} />
        <StatColumn label="Opens" percentage={data.stats.open} count={data.stats.openNum} />
        <StatColumn label="Clicks" percentage={data.stats.click} count={data.stats.clickNum} />
        <StatColumn label="Unsubscribed" percentage={data.stats.unsub} count={data.stats.unsubNum} />
        <StatColumn label="Bounces" percentage={data.stats.bounce} count={data.stats.bounceNum} />
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('All');
  
  const tabs = [
    { name: 'All', count: 142 },
    { name: 'Draft', count: 2 },
    { name: 'Published', count: 74 },
    { name: 'Scheduled', count: 7 },
    { name: 'Sending', count: 10 },
    { name: 'Suspended', count: 4 },
  ];

  return (
    <div className="min-h-screen bg-[#F2F4F8] text-gray-900 font-sans selection:bg-blue-100">
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="ml-60 p-8 max-w-[1600px]">
        
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Email</h1>
            
            <div className="flex items-center gap-3">
                 {/* Search */}
                 <div className="relative group">
                     <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                     <input 
                        type="text" 
                        placeholder="Search Campaigns, Users..." 
                        className="pl-10 pr-4 h-10 w-[280px] bg-white border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 shadow-sm placeholder:text-gray-400 text-gray-600 transition-all" 
                     />
                 </div>

                 {/* Icons */}
                 <button className="h-10 w-10 flex items-center justify-center bg-white rounded-full border-none shadow-sm text-gray-500 hover:text-gray-700 transition-colors hover:shadow-md">
                    <Bell size={18} />
                 </button>

                 {/* Team */}
                 <div className="flex items-center gap-2 bg-white pl-1.5 pr-4 h-10 rounded-full shadow-sm cursor-pointer hover:shadow-md transition-all">
                     <div className="flex -space-x-2">
                        <img src="https://i.pravatar.cc/100?img=12" className="w-7 h-7 rounded-full border-2 border-white" alt=""/>
                        <img src="https://i.pravatar.cc/100?img=32" className="w-7 h-7 rounded-full border-2 border-white" alt=""/>
                     </div>
                     <span className="text-sm font-semibold text-gray-700">Invite</span>
                 </div>

                 {/* Primary Button */}
                 <button className="bg-[#2563EB] hover:bg-blue-700 text-white pl-4 pr-5 h-10 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all hover:shadow-blue-500/30 hover:-translate-y-0.5">
                    <Plus size={18} /> Email Campaign
                 </button>
            </div>
        </div>

        {/* FILTERS */}
        <div className="flex items-center gap-1 mb-6">
            {tabs.map(tab => (
                <button 
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={cn(
                        "px-4 py-1.5 rounded-full text-[13px] font-medium transition-all flex items-center gap-2",
                        activeTab === tab.name 
                            ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-100" 
                            : "bg-transparent text-gray-500 hover:bg-white/50"
                    )}
                >
                    {tab.name}
                    <span className={cn(
                        "text-[10px] font-bold px-1.5 py-0.5 rounded-[4px]",
                        activeTab === tab.name ? "bg-gray-100 text-gray-600" : "bg-gray-200/50 text-gray-500"
                    )}>{tab.count}</span>
                </button>
            ))}
        </div>

        {/* CAMPAIGN LIST */}
        <div className="flex flex-col space-y-3">
            {campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} data={campaign} />
            ))}
            {/* Duplicate last two to match screenshot scroll effect */}
            <CampaignCard data={campaigns[0]} />
        </div>

      </div>
    </div>
  );
}

export default App;