import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { BottomNav } from './components/BottomNav';
import { Onboarding } from './screens/Onboarding';
import { Dashboard } from './screens/Dashboard';
import { Meditation } from './screens/Meditation';
import { SpiritualChat } from './screens/SpiritualChat';
import { AnnualPlan } from './screens/AnnualPlan';
import { Community } from './screens/Community';
import { Profile } from './screens/Profile';
import { BibleReader } from './screens/BibleReader';
import { Screen } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.ONBOARDING);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.ONBOARDING:
        return <Onboarding onComplete={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.DASHBOARD:
        return <Dashboard onNavigate={setCurrentScreen} />;
      case Screen.MEDITATION:
        return <Meditation onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.CHAT:
        return <SpiritualChat />;
      case Screen.PLAN:
        return <AnnualPlan />;
      case Screen.COMMUNITY:
        return <Community />;
      case Screen.PROFILE:
        return <Profile />;
      case Screen.BIBLE:
        return <BibleReader />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  const shouldShowNav = currentScreen !== Screen.ONBOARDING && currentScreen !== Screen.MEDITATION;

  return (
    <Layout>
      {renderScreen()}
      {shouldShowNav && (
        <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
    </Layout>
  );
}

export default App;