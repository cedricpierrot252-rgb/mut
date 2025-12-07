
import Header from "../components/Header";
import LoginTabs from "../components/LoginTabs";
import LoginForm from "../components/LoginForm";
import SecurityTip from "../components/SecurityTip";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50 mobile-fix">
      <Header />
      
      <main className="pt-24 mobile-fix py-8">
        <div className="text-center mb-8 container-mobile">
          <h1 className="text-4xl font-bold text-blue-900 mb-8">Se connecter</h1>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm mobile-container">
          <LoginTabs />
          <LoginForm />
        </div>

        <SecurityTip />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
