
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

interface LoadingAnimationProps {
  onComplete: () => void;
}

const LoadingAnimation = ({ onComplete }: LoadingAnimationProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1.25; // Pour 8 secondes (100 / 1.25 = 80 intervals * 100ms = 8000ms)
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-xs w-full mx-4 pointer-events-auto">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Connexion en cours
        </h2>
        
        <Progress value={progress} className="w-full mb-3 [&>div]:bg-blue-500" />
        
        <p className="text-sm text-gray-600 text-center">
          Veuillez patienter
        </p>
      </div>
    </div>
  );
};

export default LoadingAnimation;
