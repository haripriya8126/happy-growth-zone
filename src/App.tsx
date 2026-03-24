import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RewardProvider } from "@/contexts/RewardContext";
import Index from "./pages/Index";
import PlayPage from "./pages/PlayPage";
import LearnPage from "./pages/LearnPage";
import PhonicsPage from "./pages/PhonicsPage";
import AbacusPage from "./pages/AbacusPage";
import EmotionsPage from "./pages/EmotionsPage";
import MusicPage from "./pages/MusicPage";
import ParentsPage from "./pages/ParentsPage";
import TalentPage from "./pages/TalentPage";
import SingingPage from "./pages/SingingPage";
import DancingPage from "./pages/DancingPage";
import PaintingPage from "./pages/PaintingPage";
import RecognitionPage from "./pages/RecognitionPage";
import MoodTrackerPage from "./pages/MoodTrackerPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <RewardProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/play" element={<PlayPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/learn/phonics" element={<PhonicsPage />} />
            <Route path="/learn/abacus" element={<AbacusPage />} />
            <Route path="/emotions" element={<EmotionsPage />} />
            <Route path="/music" element={<MusicPage />} />
            <Route path="/parents" element={<ParentsPage />} />
            <Route path="/talent" element={<TalentPage />} />
            <Route path="/talent/singing" element={<SingingPage />} />
            <Route path="/talent/dancing" element={<DancingPage />} />
            <Route path="/talent/painting" element={<PaintingPage />} />
            <Route path="/recognition" element={<RecognitionPage />} />
            <Route path="/mood" element={<MoodTrackerPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </RewardProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
