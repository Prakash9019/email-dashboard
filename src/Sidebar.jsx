import React from 'react';
import { 
  LayoutDashboard, Inbox, BarChart2, FileText, Users, 
  Layers, Folder, Settings, HelpCircle, Mail, Globe, 
  Zap, MessageSquare, Rss, Share2, Split, ChevronDown
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active, badge, count }) => (
  <div className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer mb-0.5 transition-colors ${active ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:bg-white/60 hover:text-gray-900'}`}>
    <div className="flex items-center gap-3">
      <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'} />
      <span className={`text-[13px] ${active ? 'font-bold' : 'font-medium'}`}>{label}</span>
    </div>
    {badge && <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>}
    {count && <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{count}</span>}
  </div>
);

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-[#F3F5F8]/50 backdrop-blur-xl border-r border-white/40 flex flex-col fixed left-0 top-0 overflow-y-auto z-50">
      {/* Logo Area */}
      <div className="p-6 flex items-center gap-2.5 mb-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">N</div>
        <span className="font-bold text-xl tracking-tight text-gray-900">Nanis</span>
        <span className="text-[10px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded font-bold ml-auto border border-orange-200">Pro</span>
      </div>

      <div className="flex-1 px-4 space-y-6">
        <div>
          <h3 className="px-3 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">General</h3>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem icon={Inbox} label="Inbox" badge />
          <SidebarItem icon={BarChart2} label="Analytics" />
          <SidebarItem icon={FileText} label="Templates" />
          <SidebarItem icon={Users} label="Contacts" />
          <SidebarItem icon={Layers} label="Integrations" />
          <SidebarItem icon={Folder} label="File Manager" />
        </div>

        <div>
          <h3 className="px-3 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Campaigns</h3>
          <SidebarItem icon={Mail} label="Email" active />
          <SidebarItem icon={Globe} label="Website" />
          <SidebarItem icon={Zap} label="Automation" />
          <SidebarItem icon={MessageSquare} label="SMS" />
          <SidebarItem icon={Rss} label="RSS" />
          <SidebarItem icon={Share2} label="Social Media" />
          <SidebarItem icon={Split} label="A/B Testing" />
        </div>

        <div>
          <h3 className="px-3 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Folders</h3>
          <SidebarItem icon={Folder} label="Dubai Event" count="3" />
          <SidebarItem icon={Folder} label="UK Promotions" count="3" />
          <div className="px-3 py-2 text-blue-600 text-[13px] font-bold cursor-pointer hover:underline pl-9">
             + New Folders
          </div>
        </div>
      </div>

      {/* Bottom Upgrade Card */}
      <div className="p-4 mt-auto">
        <div className="bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-[13px] text-gray-800">Salesync LLC</span>
            <span className="text-[10px] bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded font-bold border border-orange-100">Pro</span>
          </div>
          <p className="text-[11px] text-gray-400 mb-3">Free Trial Version</p>
          <div className="w-full h-1.5 bg-gray-200 rounded-full mb-1 overflow-hidden">
            <div className="w-3/4 h-full bg-blue-600 rounded-full"></div>
          </div>
          <div className="text-right text-[10px] text-gray-400 mb-3 font-medium">4 days left</div>
          <button className="w-full bg-blue-600 text-white text-[12px] py-2 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Upgrade to Pro
          </button>
        </div>

        <div className="mt-4 space-y-0.5">
          <SidebarItem icon={Settings} label="Settings" />
          <SidebarItem icon={HelpCircle} label="Help & Support" />
        </div>
      </div>
    </div>
  );
}