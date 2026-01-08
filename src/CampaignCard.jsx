// import React from 'react';
// import { MoreHorizontal, Clock, FileText, Send, PauseCircle, PlayCircle, XCircle } from 'lucide-react';

// export default function CampaignCard({ data }) {
//   // Helper to render status badge and color
//   const getStatusStyle = (status) => {
//     switch (status) {
//       case 'Scheduled': return 'text-purple-600 bg-purple-50 border-purple-100';
//       case 'Draft': return 'text-gray-500 bg-gray-50 border-gray-100';
//       case 'Published': return 'text-green-600 bg-green-50 border-green-100';
//       case 'Sending': return 'text-orange-500 bg-orange-50 border-orange-100';
//       case 'Suspended': return 'text-red-500 bg-red-50 border-red-100';
//       default: return 'text-gray-500';
//     }
//   };

//   const StatusIcon = ({ status }) => {
//      if (status === 'Scheduled') return <Clock size={14} className="mr-1" />;
//      if (status === 'Draft') return <FileText size={14} className="mr-1" />;
//      if (status === 'Sending') return <Send size={14} className="mr-1" />;
//      if (status === 'Suspended') return <XCircle size={14} className="mr-1" />;
//      if (status === 'Published') return <PlayCircle size={14} className="mr-1" />;
//      return null;
//   };

//   return (
//     <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3 hover:shadow-md transition-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      
//       {/* Left: Thumbnail & Title */}
//       <div className="flex items-start gap-4 min-w-[300px]">
//         <div className="w-16 h-12 bg-gray-100 rounded-md overflow-hidden flex-shrink-0 border border-gray-200">
//            {/* Placeholder for email preview image */}
//            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">IMG</div>
//         </div>
//         <div>
//           <div className="flex items-center gap-2">
//             <h4 className="font-semibold text-gray-900 text-sm">New Year 2025 Specials Offer</h4>
//             <span className="text-xs text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full hidden">Draft</span>
//           </div>
//           <p className="text-xs text-gray-400 mt-0.5">Created by <span className="underline decoration-dotted">Sinan Chengoli</span></p>
          
//           <div className={`mt-2 inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getStatusStyle(data.status)}`}>
//             <StatusIcon status={data.status} />
//             {data.status === 'Scheduled' && `Scheduled at ${data.date}`}
//             {data.status === 'Draft' && 'Draft'}
//             {data.status === 'Published' && 'Published'}
//             {data.status === 'Sending' && 'Sending...'}
//             {data.status === 'Suspended' && 'Suspended'}
//           </div>

//            {/* Action Buttons for Specific States */}
//            {data.status === 'Sending' && (
//              <button className="ml-2 bg-blue-600 text-white text-xs px-2 py-1 rounded hover:bg-blue-700">Pause</button>
//            )}
//         </div>
//       </div>

//       {/* Middle: Contacts Stats */}
//       <div className="flex flex-col gap-1 text-sm md:border-l md:border-r border-gray-100 px-4 min-w-[180px]">
//         <div className="flex justify-between text-gray-600">
//           <span className="flex items-center gap-1"><span className="text-gray-400">User</span> Leads For Nanis</span>
//           <span className="font-semibold">43,534</span>
//         </div>
//         <div className="flex justify-between text-gray-600">
//           <span className="flex items-center gap-1"><span className="text-gray-400">UserX</span> Excluded Contacts</span>
//           <span className="font-semibold">75</span>
//         </div>
//       </div>

//       {/* Right: Metrics */}
//       <div className="flex-1 flex justify-between items-center gap-6 px-2 overflow-x-auto">
//         <div className="text-center">
//           <div className="text-sm font-bold text-gray-900">56% <span className="text-xs font-normal text-gray-500">5,535</span></div>
//           <div className="text-xs text-gray-400">Email Sent</div>
//         </div>
//         <div className="text-center">
//           <div className="text-sm font-bold text-gray-900">24% <span className="text-xs font-normal text-gray-500">4,533</span></div>
//           <div className="text-xs text-gray-400">Opens</div>
//         </div>
//         <div className="text-center">
//           <div className="text-sm font-bold text-gray-900">84% <span className="text-xs font-normal text-gray-500">1,443</span></div>
//           <div className="text-xs text-gray-400">Clicks</div>
//         </div>
//         <div className="text-center">
//           <div className="text-sm font-bold text-gray-900">6% <span className="text-xs font-normal text-gray-500">42</span></div>
//           <div className="text-xs text-gray-400">Unsubscribed</div>
//         </div>
//         <div className="text-center">
//           <div className="text-sm font-bold text-gray-900">2% <span className="text-xs font-normal text-gray-500">9</span></div>
//           <div className="text-xs text-gray-400">Bounces</div>
//         </div>
//       </div>

//     </div>
//   );
// }


import React from 'react';
import { Clock, FileText, Send, PlayCircle, XCircle, User, UserX } from 'lucide-react';

export default function CampaignCard({ data }) {
  
  // -- Helper for styling the status badge --
  const getStatusConfig = (status) => {
    switch (status) {
      case 'Scheduled': 
        return { 
          bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100', 
          icon: <Clock size={12} className="mr-1.5" />, label: `Scheduled at ${data.date}` 
        };
      case 'Draft': 
        return { 
          bg: 'bg-gray-50', text: 'text-gray-500', border: 'border-gray-100', 
          icon: <FileText size={12} className="mr-1.5" />, label: 'Draft' 
        };
      case 'Published': 
        return { 
          bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100', 
          icon: <PlayCircle size={12} className="mr-1.5" />, label: 'Published' 
        };
      case 'Sending': 
        return { 
          bg: 'bg-orange-50', text: 'text-orange-500', border: 'border-orange-100', 
          icon: <Send size={12} className="mr-1.5" />, label: 'Sending...' 
        };
      case 'Suspended': 
        return { 
          bg: 'bg-red-50', text: 'text-red-500', border: 'border-red-100', 
          icon: <XCircle size={12} className="mr-1.5" />, label: 'Suspended' 
        };
      default: return {};
    }
  };

  const statusConfig = getStatusConfig(data.status);

  return (
    <div className="bg-white/70 backdrop-blur-sm p-4 rounded-2xl shadow-soft border border-white mb-3 hover:shadow-md transition-all duration-200 flex items-center justify-between gap-4">
      
      {/* 1. Left Section: Thumbnail & Info (Approx 35% width) */}
      <div className="flex items-start gap-3 w-[35%]">
        {/* Thumbnail */}
        <div className="w-14 h-10 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100 flex items-center justify-center">
           <div className="w-8 h-1 bg-gray-200 rounded-full"></div> {/* Fake Skeleton UI */}
        </div>
        
        {/* Text Details */}
        <div className="flex flex-col">
          <h4 className="font-bold text-gray-800 text-[13px] leading-tight mb-1">New Year 2025 Specials Offer</h4>
          <p className="text-[10px] text-gray-400 mb-1.5">Created by <span className="underline decoration-dotted hover:text-gray-600 cursor-pointer">Sinan Chengoli</span></p>
          
          <div className="flex items-center gap-2">
            <div className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
              {statusConfig.icon}
              {statusConfig.label}
            </div>
            
            {/* Action Buttons for Specific States */}
            {data.status === 'Sending' && (
               <button className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md hover:bg-blue-700 flex items-center gap-1">
                 <PlayCircle size={10} fill="currentColor" /> Pause
               </button>
            )}
             {data.status === 'Suspended' && (
               <div className="bg-red-50 text-red-500 text-[10px] px-2 py-0.5 rounded border border-red-100">Action Required</div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Middle Section: Leads & Excluded (Approx 20% width) */}
      <div className="w-[20%] flex flex-col justify-center gap-1.5 px-4 border-l border-r border-gray-100/50">
        <div className="flex justify-between items-center text-[11px]">
          <span className="flex items-center gap-1.5 text-gray-500 font-medium">
             <User size={12} className="text-gray-400" /> Leads For Nanis
          </span>
          <span className="font-bold text-gray-700">43,534</span>
        </div>
        <div className="flex justify-between items-center text-[11px]">
           <span className="flex items-center gap-1.5 text-gray-500 font-medium">
             <UserX size={12} className="text-gray-400" /> Excluded Contacts
           </span>
          <span className="font-bold text-gray-700">75</span>
        </div>
      </div>

      {/* 3. Right Section: Metrics (Remaining width) */}
      <div className="flex-1 grid grid-cols-5 gap-2 text-center">
        {/* Metric Item */}
        <MetricItem percent="56%" count="5,535" label="Email Sent" />
        <MetricItem percent="24%" count="4,533" label="Opens" />
        <MetricItem percent="84%" count="1,443" label="Clicks" />
        <MetricItem percent="6%" count="42" label="Unsubscribed" />
        <MetricItem percent="2%" count="9" label="Bounces" />
      </div>

    </div>
  );
}

// Small helper for the grid items to keep code clean
const MetricItem = ({ percent, count, label }) => (
  <div className="flex flex-col items-center justify-center">
    <div className="flex items-baseline gap-1 mb-0.5">
      <span className="text-[13px] font-bold text-gray-800">{percent}</span>
      <span className="text-[10px] font-medium text-gray-400">{count}</span>
    </div>
    <span className="text-[10px] text-gray-400 font-medium">{label}</span>
  </div>
);