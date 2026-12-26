import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ContactPage from "@/pages/ContactPage";
import AuraBrand from "@/pages/projects/AuraBrand";
import NexGenSaaS from "@/pages/projects/NexGenSaaS";
import LuminaryLaunch from "@/pages/projects/LuminaryLaunch";
import VibeGrid from "@/pages/projects/VibeGrid";
import STC from "@/pages/projects/STC";
import SauceTheCity from "@/pages/projects/SauceTheCity";
import NewRange from "@/pages/projects/NewRange";
import AIAutomationHub from "@/pages/projects/AIAutomationHub";
import Web3WalletTracker from "@/pages/projects/Web3WalletTracker";
import Web3DexDemo from "@/pages/projects/Web3DexDemo";
import RwaVaultDemo from "@/pages/projects/RwaVaultDemo";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/project/aura" component={AuraBrand} />
      <Route path="/project/nexgen" component={NexGenSaaS} />
      <Route path="/project/luminary" component={LuminaryLaunch} />
      <Route path="/project/vibe" component={VibeGrid} />
      <Route path="/project/stc" component={STC} />
      <Route path="/project/sauce" component={SauceTheCity} />
      <Route path="/project/newrange" component={NewRange} />
      <Route path="/project/ai-hub" component={AIAutomationHub} />
      <Route path="/project/web3-tracker" component={Web3WalletTracker} />
      <Route path="/project/web3-dex" component={Web3DexDemo} />
      <Route path="/project/rwa-vault" component={RwaVaultDemo} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster theme="dark" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
