import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import HomePage from "@/pages/home";
import BuyPage from "@/pages/buy";
import SellPage from "@/pages/sell";
import RentPage from "@/pages/rent";
import PropertiesPage from "@/pages/properties";
import PropertyDetailPage from "@/pages/property-detail";
import PropertyManagementPage from "@/pages/property-management";
import LeasingPage from "@/pages/leasing";
import ContactPage from "@/pages/contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/buy" component={BuyPage} />
      <Route path="/sell" component={SellPage} />
      <Route path="/rent" component={RentPage} />
      <Route path="/properties" component={PropertiesPage} />
      <Route path="/properties/:id" component={PropertyDetailPage} />
      <Route path="/property-management" component={PropertyManagementPage} />
      <Route path="/leasing" component={LeasingPage} />
      <Route path="/contact" component={ContactPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    const handleClick = (e: MouseEvent | TouchEvent) => {
      const clickedEl = e.target as HTMLElement;
      const target = clickedEl.closest('button, a, [role="button"], [role="tab"], [role="menuitem"], [role="link"], input[type="submit"], .cursor-pointer');
      if (!target) return;
      if (target.tagName === 'A' && !target.getAttribute('href')) return;
      const glowEl = target as HTMLElement;
      glowEl.classList.remove("glow-click");
      void glowEl.offsetWidth;
      glowEl.classList.add("glow-click");
      const cleanup = () => glowEl.classList.remove("glow-click");
      glowEl.addEventListener("animationend", cleanup, { once: true });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <TooltipProvider>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Router />
        </main>
        <Footer />
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
