
import { Home, Search } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 mobile-fix">
      <div className="flex items-center justify-between w-full px-4 sm:px-6 py-4 mobile-container">
        <div className="flex items-center space-x-2 sm:space-x-4 w-full">
          <img 
            alt="Crédit Mutuel" 
            src="/lovable-uploads/14f43668-5b75-47c6-a8ef-c4e111475079.png" 
            className="h-6 sm:h-8 object-scale-down flex-shrink-0" 
          />
          
          <div className="flex items-center space-x-2 sm:space-x-4 ml-auto">
            {/* Hide Home button on mobile */}
            <button className="hidden sm:block p-2 rounded-full border border-gray-300 hover:bg-gray-50 flex-shrink-0">
              <Home className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 flex-shrink-0">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
