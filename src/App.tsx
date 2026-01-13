import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import AlphabetLearningPage from "./pages/AlphabetLearningPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import ManageLessonsPage from "./pages/ManageLessonsPage";
import ManageAudioFilesPage from "./pages/ManageAudioFilesPage";
import ManageLettersPage from "./pages/ManageLettersPage"; // Import new page
import { LetterProvider } from "./context/LetterContext"; // Import LetterProvider

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LetterProvider> {/* Wrap with LetterProvider */}
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/learn/alphabet" element={<AlphabetLearningPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/manage-lessons" element={<ManageLessonsPage />} />
              <Route path="/admin/manage-audio" element={<ManageAudioFilesPage />} />
              <Route path="/admin/manage-letters" element={<ManageLettersPage />} /> {/* New route */}
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </LetterProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;