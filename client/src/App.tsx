import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "./pages/home";
import RoutinesIndex from "./pages/routines";
import RoutinePage from "./pages/routine";
import ProductPage from "./pages/product";
import EducationIndex from "./pages/education";
import GuidePage from "./pages/guide";
import AboutPage from "./pages/about";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/routines" component={RoutinesIndex} />
      <Route path="/routines/:slug" component={RoutinePage} />
      <Route path="/products/:slug" component={ProductPage} />
      <Route path="/education" component={EducationIndex} />
      <Route path="/education/:slug" component={GuidePage} />
      <Route path="/about" component={AboutPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
