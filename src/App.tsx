import { useState, useEffect, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MetaPixel } from "./components/MetaPixel";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import { CookieConsent } from "./components/CookieConsent";
import { ConsentProvider } from "./contexts/ConsentContext";
import { initAttribution, setupGlobalAttributionLinkHandler } from "./utils/attribution";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";

// Lazy-load non-landing routes so heavy modules (TipTap, Quill, Charts, Admin)
// never bloat the initial mobile bundle for https://constil.com/
const SmartConstructionPage = lazy(() => import("./pages/SmartConstructionPage"));
const ClientManagementPage = lazy(() => import("./pages/ClientManagementPage"));
const ConstructionEstimatingPage = lazy(() => import("./pages/ConstructionEstimatingPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));
const InvoiceManagementPage = lazy(() => import("./pages/InvoicesManagementPage"));
const EstimatesSoftwarePage = lazy(() => import("./pages/EstimatesSoftwarePage"));
const ClientManagementSoftwarePage = lazy(() => import("./pages/ClientManagementSoftwarePage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const PaymentTrackingManagementPage = lazy(() => import("./pages/PaymentTrackingManagementPage"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const BlogDashboard = lazy(() => import("./pages/admin/BlogDashboard"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy-load delayed overlays (they open at 4s / 7s, so they don't need to be in the initial bundle)
const LeadCaptureModal = lazy(() =>
  import("./components/LeadCaptureModal").then((m) => ({ default: m.LeadCaptureModal }))
);
const SalesBotWidget = lazy(() =>
  import("./components/SalesBotWidget").then((m) => ({ default: m.SalesBotWidget }))
);

const queryClient = new QueryClient();

const PreserveQueryNavigate = ({ to }: { to: string }) => {
  const location = useLocation();
  return <Navigate to={`${to}${location.search}`} replace />;
};

const App = () => {
  const [hasConsent, setHasConsent] = useState(false);
  const [mountDelayedWidgets, setMountDelayedWidgets] = useState(false);

  useEffect(() => {
    // Capture and persist attribution parameters on arrival
    initAttribution();
    // Intercept outbound links to app.constil.com to decorate with campaign UTMs & fbclid
    const cleanup = setupGlobalAttributionLinkHandler();

    // Defer loading delayed modal/chat chunks until after initial paint
    const timer = setTimeout(() => setMountDelayedWidgets(true), 1000);

    return () => {
      cleanup();
      clearTimeout(timer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <ConsentProvider hasConsent={hasConsent}>
            <MetaPixel hasConsent={hasConsent} />
            <GoogleAnalytics hasConsent={hasConsent} />
            {mountDelayedWidgets && (
              <Suspense fallback={null}>
                <LeadCaptureModal />
                <SalesBotWidget />
              </Suspense>
            )}
            <Suspense fallback={<div className="min-h-screen bg-background" />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/smart-construction" element={<SmartConstructionPage />} />
                <Route path="/client-management" element={<ClientManagementPage />} />
                <Route path="/construction-estimating" element={<ConstructionEstimatingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/invoices-management-software" element={<InvoiceManagementPage />} />
                <Route path="/estimates-software" element={<EstimatesSoftwarePage />} />
                <Route path="/client-management-software" element={<ClientManagementSoftwarePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/blogs" element={<Blog />} />
                <Route path="/blog" element={<PreserveQueryNavigate to="/blogs" />} />
                <Route path="/blogs/:slug" element={<BlogDetail />} />
                <Route path="/blog/:slug" element={<PreserveQueryNavigate to="/blogs" />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/payment-tracking-software" element={<PaymentTrackingManagementPage />} />
                <Route path="/payment_tracking" element={<PreserveQueryNavigate to="/payment-tracking-software" />} />
                <Route path="/estimates_software" element={<PreserveQueryNavigate to="/estimates-software" />} />
                <Route path="/invoices_management" element={<PreserveQueryNavigate to="/invoices-management-software" />} />
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<BlogDashboard />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/privacy" element={<PreserveQueryNavigate to="/privacy-policy" />} />
                <Route path="/privacypolicy" element={<PreserveQueryNavigate to="/privacy-policy" />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ConsentProvider>
          <CookieConsent onConsentChange={setHasConsent} />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
