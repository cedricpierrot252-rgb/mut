
import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Settings, CheckCircle } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CompletionPage = () => {
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsCompleted(true);
          // Ouvrir le site officiel du Crédit Mutuel dans un nouvel onglet après 2 secondes
          setTimeout(() => {
            window.open("https://www.creditmutuel.fr", "_blank");
          }, 2000);
          return 100;
        }
        return prev + 0.5; // Pour 20 secondes (100 / 0.5 = 200 intervals * 100ms = 20000ms)
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-24 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full mx-4 text-center">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto mb-4 relative">
              {/* Roue dentée extérieure bleue */}
              <div className="absolute inset-0 w-24 h-24 animate-spin" style={{ animationDuration: '4s' }}>
                <Settings className="w-24 h-24 text-blue-500" />
              </div>
              
              {/* Roue dentée intérieure qui tourne en sens inverse */}
              <div className="absolute inset-3 w-18 h-18 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '3s' }}>
                <Settings className="w-18 h-18 text-blue-400" />
              </div>
              
              {/* Roue dentée encore plus petite au centre */}
              <div className="absolute inset-6 w-12 h-12 animate-spin" style={{ animationDuration: '2s' }}>
                <Settings className="w-12 h-12 text-blue-600" />
              </div>
              
              {/* Progression circulaire principale */}
              <svg className="w-24 h-24 transform -rotate-90 absolute inset-0" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="transparent"
                  className="text-gray-300"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 35}`}
                  strokeDashoffset={`${2 * Math.PI * 35 * (1 - progress / 100)}`}
                  className="text-blue-500 transition-all duration-100"
                  strokeLinecap="round"
                />
              </svg>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-blue-500 bg-white rounded-full w-16 h-16 flex items-center justify-center">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>
          </div>
          
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {isCompleted ? "Mise à jour terminée" : "Traitement en cours"}
          </h2>
          
          {!isCompleted && (
            <p className="text-sm text-gray-600">
              Veuillez patienter
            </p>
          )}

          {isCompleted && (
            <div className="animate-fade-in">
              <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm text-green-600 font-medium">
                Merci d'avoir effectué la mise à jour
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Redirection en cours...
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CompletionPage;
