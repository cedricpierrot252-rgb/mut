import { useState } from "react";
import { ChevronDown } from "lucide-react";
const LoginTabs = () => {
  const [activeTab, setActiveTab] = useState("identifiant");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const tabs = [{
    id: "identifiant",
    label: "Identifiant / Mot de passe"
  }, {
    id: "certificat",
    label: "Certificat Électronique"
  }, {
    id: "safetrans",
    label: "SAFETRANS"
  }];
  const activeTabLabel = tabs.find(tab => tab.id === activeTab)?.label || "Identifiant / Mot de passe";
  return <div className="border-b border-gray-200">
      {/* Desktop version */}
      <nav className="hidden sm:flex justify-center space-x-8">
        {tabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`py-4 px-6 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.id ? "border-blue-900 text-blue-900" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}`}>
            {tab.label}
          </button>)}
      </nav>

      {/* Mobile dropdown version */}
      <div className="sm:hidden relative">
        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-full flex items-center justify-between py-4 text-sm font-semibold text-blue-900 border-b-2 border-blue-900 px-[32px]">
          <span>{activeTabLabel}</span>
          <ChevronDown className="px-0 py-0 mx-[55px]" />
        </button>
        
        {isDropdownOpen && <div className="absolute top-full left-0 right-0 bg-white border-l border-r border-b border-gray-200 z-50 shadow-lg">
            {tabs.filter(tab => tab.id !== activeTab).map(tab => <button key={tab.id} onClick={() => {
          setActiveTab(tab.id);
          setIsDropdownOpen(false);
        }} className="w-full text-left py-3 px-6 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-900 transition-colors">
                {tab.label}
              </button>)}
          </div>}
      </div>
    </div>;
};
export default LoginTabs;