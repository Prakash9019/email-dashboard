import React, { useState } from 'react';
import { 
  ArrowLeft, Send, Edit3, Users, Type, Layout, Clock, CheckCircle2, X 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Reusable Component for each "Step" in the list
const StepCard = ({ icon: Icon, title, subtitle, isOpen, onToggle, isCompleted, value }) => {
  return (
    <div className={`bg-white rounded-2xl p-4 mb-4 shadow-sm border transition-all ${isOpen ? 'ring-2 ring-blue-100 border-blue-500' : 'border-gray-100 hover:border-gray-300'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
             {isCompleted ? <CheckCircle2 size={20} /> : <Icon size={20} />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{title}</h3>
            {!isOpen && <p className="text-sm text-gray-500">{value || subtitle}</p>}
          </div>
        </div>
        
        {!isOpen && (
           <button 
             onClick={onToggle}
             className="px-4 py-1.5 rounded-full border border-gray-200 text-sm font-medium hover:bg-gray-50 flex items-center gap-2"
           >
             + Add
           </button>
        )}
      </div>

      {/* Expanded Content Area */}
      {isOpen && (
        <div className="mt-6 pl-14 animate-fadeIn">
          <label className="block text-sm font-medium text-gray-700 mb-2">
             {title === 'Campaign Name' ? 'Campaign name' : title}
          </label>
          
          {title === 'Campaign Name' && (
            <div className="relative">
              <input 
                type="text" 
                defaultValue="sinan@promotion.com" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
              />
              <span className="absolute right-3 top-3.5 text-xs text-gray-400">24/60</span>
            </div>
          )}

          {/* Placeholder input for other steps just to show structure */}
          {title !== 'Campaign Name' && (
             <div className="p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-center text-sm text-gray-500">
               Configuration for {title} goes here...
             </div>
          )}

          <div className="flex gap-3 mt-4">
             <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-200">
               Save
             </button>
             <button onClick={onToggle} className="px-6 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
               Cancel
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function CreateCampaign() {
  const navigate = useNavigate();
  const [openStep, setOpenStep] = useState('Campaign Name'); // Track which accordion is open

  const steps = [
    { id: 1, title: 'Campaign Name', subtitle: 'Give your campaign a name', icon: Edit3 },
    { id: 2, title: 'Sender', subtitle: 'Who is sending this email campaign?', icon: Users },
    { id: 3, title: 'Recipients', subtitle: 'The people who receive your campaign', icon: Users },
    { id: 4, title: 'Subjects', subtitle: 'Add a subject line for this campaign', icon: Type },
    { id: 5, title: 'Template', subtitle: 'Design the content for your email', icon: Layout },
    { id: 6, title: 'Send time', subtitle: 'When should we send this campaign?', icon: Clock },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto w-full">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 text-gray-600 font-medium hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={20} /> Save Draft
        </button>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-blue-700 shadow-lg shadow-blue-200">
          <Send size={18} /> Send
        </button>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Campaign</h1>

      {/* Accordion Steps */}
      <div className="space-y-4">
        {steps.map((step) => (
          <StepCard 
            key={step.id}
            {...step}
            isOpen={openStep === step.title}
            onToggle={() => setOpenStep(openStep === step.title ? null : step.title)}
          />
        ))}
      </div>
    </div>
  );
}