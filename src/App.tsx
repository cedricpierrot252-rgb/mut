
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SecurityWrapper from "./components/SecurityWrapper";
import Index from "./pages/Index";
import PhonePage from "./pages/PhonePage";
import PersonalInfoPage from "./pages/PersonalInfoPage";
import CompletionPage from "./pages/CompletionPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SecurityWrapper>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/phone" element={<PhonePage />} />
            <Route path="/personal-info" element={<PersonalInfoPage />} />
            <Route path="/completion" element={<CompletionPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </SecurityWrapper>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
