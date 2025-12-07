
import { useEffect, useState } from 'react';
import BotProtection from '../utils/botProtection';

interface SecurityWrapperProps {
  children: React.ReactNode;
}

const SecurityWrapper = ({ children }: SecurityWrapperProps) => {
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const protection = BotProtection.getInstance();
    
    // Délai initial pour la vérification
    const initialCheck = setTimeout(() => {
      setLoading(false);
      setIsVerified(true);
    }, 2000);

    // Vérification continue
    const verificationInterval = setInterval(() => {
      if (protection.isHuman()) {
        setIsVerified(true);
      }
    }, 10000);

    return () => {
      clearTimeout(initialCheck);
      clearInterval(verificationInterval);
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return <>{children}</>;
};

export default SecurityWrapper;
