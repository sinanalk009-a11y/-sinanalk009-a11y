import { useEffect, useState } from "react";
import { Router, Route, Switch, useLocation } from "wouter";
import HomeTab from "./pages/HomeTab";
import StudyTab from "./pages/StudyTab";
import PapersTab from "./pages/PapersTab";
import TestsTab from "./pages/TestsTab";
import MeTab from "./pages/MeTab";
import Onboarding from "./pages/Onboarding";
import PaperView from "./pages/PaperView";
import SubjectDetail from "./pages/SubjectDetail";
import FocusMode from "./pages/FocusMode";
import Settings from "./pages/Settings";
import PYQSection from "./pages/PYQSection";
import RevisionPage from "./pages/RevisionPage";
import MiniDoraWelcome from "./components/MiniDoraWelcome";
import DoraLoveLetter from "./components/DoraLoveLetter";
import TortoiseAI from "./components/TortoiseAI";
import BottomNav from "./components/BottomNav";
import { storage } from "./lib/storage";
import { applyTheme, getThemeById } from "./lib/themes";
import { isDoraActive, shouldShowDoraWelcome } from "./lib/doraMode";

function AppRoutes() {
  const [location] = useLocation();
  const [currentSubject, setCurrentSubject] = useState<string | undefined>();
  const [doraActive, setDoraActive] = useState(isDoraActive());

  const hideNav = location.startsWith("/paper/") || location === "/focus" || location === "/revision";

  // Listen for theme changes (when user activates/deactivates Dora from Settings)
  useEffect(() => {
    function onStorage() { setDoraActive(isDoraActive()); }
    window.addEventListener("storage", onStorage);
    // Also poll locally since same-tab storage events don't fire
    const interval = setInterval(() => setDoraActive(isDoraActive()), 1000);
    return () => { window.removeEventListener("storage", onStorage); clearInterval(interval); };
  }, []);

  return (
    <div className="min-h-screen pb-20" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Switch>
        <Route path="/" component={HomeTab} />
        <Route path="/study">
          <StudyTab onSubjectChange={setCurrentSubject} />
        </Route>
        <Route path="/study/:subjectKey" component={SubjectDetail} />
        <Route path="/papers" component={PapersTab} />
        <Route path="/paper/:id" component={PaperView} />
        <Route path="/pyq" component={PYQSection} />
        <Route path="/tests" component={TestsTab} />
        <Route path="/me" component={MeTab} />
        <Route path="/focus" component={FocusMode} />
        <Route path="/settings" component={Settings} />
        <Route path="/revision" component={RevisionPage} />
      </Switch>
      {!hideNav && <BottomNav />}
      {!hideNav && <TortoiseAI currentSubject={currentSubject} />}
      {doraActive && !hideNav && <DoraLoveLetter />}
    </div>
  );
}

export default function App() {
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  const [showDoraWelcome, setShowDoraWelcome] = useState(false);

  useEffect(() => {
    const profile = storage.getProfile();
    setOnboarded(!!profile?.name);
    const savedTheme = localStorage.getItem("selected_theme") || "midnight";
    applyTheme(getThemeById(savedTheme));

    if (isDoraActive() && shouldShowDoraWelcome()) {
      setShowDoraWelcome(true);
    }
  }, []);

  if (onboarded === null) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <div className="text-3xl animate-spin">🐢</div>
      </div>
    );
  }

  if (!onboarded) {
    return <Onboarding onComplete={() => setOnboarded(true)} />;
  }

  if (showDoraWelcome) {
    return <MiniDoraWelcome onDismiss={() => setShowDoraWelcome(false)} />;
  }

  return (
    <Router base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AppRoutes />
    </Router>
  );
}
