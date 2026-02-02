import React , {useState} from 'react';
import Icon from './Icon';

const ChecklistTabs = ({ sections }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
      <div className="flex overflow-x-auto border-b border-slate-100 bg-slate-50/50">
        {sections.map((section, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-8 py-5 font-bold text-sm uppercase tracking-widest whitespace-nowrap transition-all border-b-2 ${
              activeTab === i ? 'border-emerald-600 text-emerald-600 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {section.name}
          </button>
        ))}
      </div>
      <div className="p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections[activeTab].items.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
              <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Icon name="check" className="w-3 h-3" />
              </div>
              <span className="text-slate-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChecklistTabs;