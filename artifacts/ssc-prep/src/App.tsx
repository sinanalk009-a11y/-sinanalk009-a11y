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
import MiniDoraThemePicker from "./components/MiniDoraThemePicker";
import DoraLoveLetter from "./components/DoraLoveLetter";
import TortoiseAI from "./components/TortoiseAI";
import BottomNav from "./components/BottomNav";
import { storage } from "./lib/storage";
import { applyTheme, getThemeById } from "./lib/themes";
import { isDoraActive, shouldShowDoraWelcome, dismissDoraWelcome, applyDoraTheme } from "./lib/doraMode";

function AppRoutes() {
  const [location] = useLocation();
  const [currentSubject, setCurrentSubject] = useState<string | undefined>();
  const [doraActive, setDoraActive] = useState(isDoraActive());

  const hideNav = location.startsWith("/paper/") || location === "/focus" || location === "/revision";

  useEffect(() => {
    const interval = setInterval(() => setDoraActive(isDoraActive()), 2000);
    return () => clearInterval(interval);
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

type AppScreen = 'loading' | 'onboarding' | 'dora-welcome' | 'dora-theme' | 'app';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('loading');

  useEffect(() => {
    const profile = storage.getProfile();

    // Apply saved theme (Dora overrides if active)
    if (isDoraActive()) {
      applyDoraTheme();
    } else {
      const savedTheme = localStorage.getItem("selected_theme") || "midnight";
      applyTheme(getThemeById(savedTheme));
    }

    // Determine initial screen
    if (!profile?.name) {
      setScreen('onboarding');
    } else if (isDoraActive() && shouldShowDoraWelcome()) {
      setScreen('dora-welcome');
    } else {
      setScreen('app');
    }

    // Listen for dora activation from Settings page
    function onDoraActivated() {
      applyDoraTheme();
      setScreen('dora-welcome');
    }
    window.addEventListener('dora-activated', onDoraActivated);
    return () => window.removeEventListener('dora-activated', onDoraActivated);
  }, []);

  if (screen === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <div className="text-3xl animate-spin">🐢</div>
      </div>
    );
  }

  if (screen === 'onboarding') {
    return <Onboarding onComplete={() => setScreen('app')} />;
  }

  if (screen === 'dora-welcome') {
    return (
      <MiniDoraWelcome
        onDismiss={() => {
          dismissDoraWelcome();
          setScreen('dora-theme');
        }}
      />
    );
  }

  if (screen === 'dora-theme') {
    return (
      <MiniDoraThemePicker
        onPick={() => setScreen('app')}
      />
    );
  }

  return (
    <Router base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AppRoutes />
    </Router>
  );
}
