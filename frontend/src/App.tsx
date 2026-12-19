"use client";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Landing from "@/screens/Landing";
import Login from "@/screens/Login";
import Signup from "@/screens/Signup";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Jobs from "@/screens/Jobs";
import CurrentJobs from "@/screens/CurrentJobs";
import PostJob from "@/screens/PostJob";
import History from "@/screens/History";
import Profile from "@/screens/Profile";
import OrderDetailsRequester from "@/screens/OrderDetailsRequester";
import OrderDetailsRunner from "@/screens/OrderDetailsRunner";
import NotFound from "@/screens/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Sonner position="bottom-right" richColors closeButton />
        <BrowserRouter>
          <Routes>
            <Route path="/landing" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/jobs" replace />} />
              <Route path="jobs" element={<Jobs />} />
              <Route path="current-jobs" element={<CurrentJobs />} />
              <Route path="post-job" element={<PostJob />} />
              <Route path="history" element={<History />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="/order/:id/requester" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<OrderDetailsRequester />} />
            </Route>
            <Route path="/order/:id/runner" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<OrderDetailsRunner />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>;
}
