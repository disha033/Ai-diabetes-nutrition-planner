import React, { useState, useCallback } from 'react';
import { UserData, NutritionPlan, Language } from './types';
import { generateNutritionPlan, generateVisualForMeal } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import ProfilePage from './pages/ProfilePage';
import PlanPage from './pages/PlanPage';
import { LocalizationProvider, useLocalization } from './localization';

type Route = '/login' | '/register' | '/profile' | '/plan';

const AppContainer: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [route, setRoute] = useState<Route>('/login');
  
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [nutritionPlan, setNutritionPlan] = useState<NutritionPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { language, setLanguage } = useLocalization();

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    setNutritionPlan(null); // Clear plan so user must regenerate in new language
    if(isAuthenticated) {
      setRoute('/profile');
    }
  };

  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    setCurrentUserEmail(email);
    setRoute('/profile');
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUserEmail(null);
    setUserData(null);
    setNutritionPlan(null);
    setError(null);
    setRoute('/login');
  };

  const handleNavigate = (newRoute: Route) => {
    if (isAuthenticated) {
      setRoute(newRoute);
    }
  };

  const handleFormSubmit = useCallback(async (formData: UserData) => {
    setIsLoading(true);
    setError(null);
    setNutritionPlan(null);
    setUserData(formData);
    setRoute('/plan'); // Navigate to plan page to show loading spinner

    try {
      const plan = await generateNutritionPlan(formData, language);
      
      if (formData.literacyLevel === 'Low/Visual Learner') {
        const imageGenerationPromises = plan.weeklyPlan.flatMap(day => [
          { day: day.day, meal: 'breakfast', prompt: day.breakfast.visualPrompt },
          { day: day.day, meal: 'lunch', prompt: day.lunch.visualPrompt },
          { day: day.day, meal: 'dinner', prompt: day.dinner.visualPrompt },
          { day: day.day, meal: 'snack', prompt: day.snack.visualPrompt },
        ]).filter(item => item.prompt).map(async item => {
          const imageUrl = await generateVisualForMeal(item.prompt);
          return { ...item, imageUrl };
        });

        const generatedImages = await Promise.all(imageGenerationPromises);

        generatedImages.forEach(({ day, meal, imageUrl }) => {
          const dayPlan = plan.weeklyPlan.find(d => d.day === day);
          if (dayPlan) {
            (dayPlan[meal as keyof typeof dayPlan] as any).imageUrl = imageUrl;
          }
        });
      }
      
      setNutritionPlan(plan);
    } catch (err) {
      console.error(err);
      setError('plan.error');
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  const renderContent = () => {
    if (!isAuthenticated) {
      if (route === '/register') {
        return <RegistrationPage onNavigate={() => setRoute('/login')} />;
      }
      return <LoginPage onLogin={handleLogin} onNavigate={() => setRoute('/register')} />;
    }

    switch (route) {
      case '/profile':
        return <ProfilePage onSubmit={handleFormSubmit} isLoading={isLoading} existingData={userData} currentUserEmail={currentUserEmail} />;
      case '/plan':
        return <PlanPage plan={nutritionPlan} isLoading={isLoading} error={error} />;
      default:
        return <ProfilePage onSubmit={handleFormSubmit} isLoading={isLoading} existingData={userData} currentUserEmail={currentUserEmail} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header 
        isAuthenticated={isAuthenticated} 
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        currentLanguage={language}
        onLanguageChange={handleLanguageChange}
      />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => (
  <LocalizationProvider>
    <AppContainer />
  </LocalizationProvider>
);

export default App;