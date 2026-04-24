import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLanding from "./pages/AppLanding";
import AppEncode from "./pages/AppEncode";
import AppDecode from "./pages/AppDecode";
import AppAnalyze from "./pages/AppAnalyze";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLanding />} />
          <Route path="/app" element={<AppEncode />} />
          <Route path="/app/decode" element={<AppDecode />} />
          <Route path="/app/analyze" element={<AppAnalyze />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
