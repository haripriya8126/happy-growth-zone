import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PlayPage from "./pages/PlayPage";
import LearnPage from "./pages/LearnPage";
import EmotionsPage from "./pages/EmotionsPage";
import MusicPage from "./pages/MusicPage";
import ParentsPage from "./pages/ParentsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/play" element={<PlayPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/emotions" element={<EmotionsPage />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/parents" element={<ParentsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
