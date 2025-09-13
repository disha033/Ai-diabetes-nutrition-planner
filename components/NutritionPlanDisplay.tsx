import React, { useState } from 'react';
import { NutritionPlan, DailyPlan, Meal } from '../types';
import { useLocalization } from '../localization';

interface NutritionPlanDisplayProps {
  plan: NutritionPlan;
}

const MealIcon: React.FC<{ mealType: string }> = ({ mealType }) => {
    const icons: { [key: string]: JSX.Element } = {
      breakfast: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      lunch: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0c-.454-.303-.977-.454-1.5-.454V5.73c0-1.293 1.043-2.336 2.333-2.336h12.334c1.29 0 2.333 1.043 2.333 2.336v9.816z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a1 1 0 11-2 0 1 1 0 012 0z" />
        </svg>
      ),
      dinner: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ),
      snack: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
            <path d="M10 3.25a2 2 0 104 0 2 2 0 00-4 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 8c-1.5 0-3 1-3 2.5s1.5 2.5 3 2.5 3-1 3-2.5-1.5-2.5-3-2.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

      ),
    };
    return icons[mealType] || <div className="h-6 w-6" />;
};

const MealCard: React.FC<{ mealType: string; mealName: string; meal: Meal }> = ({ mealType, mealName, meal }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
        <div className="p-6">
            <div className="flex items-center space-x-3 text-teal-600 mb-3">
                <MealIcon mealType={mealType} />
                <h4 className="font-bold text-lg">{mealName}</h4>
            </div>
            {meal.imageUrl && (
                <img src={meal.imageUrl} alt={meal.name} className="w-full h-40 object-cover rounded-lg mb-4" />
            )}
            <div className="pl-1">
                <p className="font-semibold text-xl text-gray-800 mb-1">{meal.name}</p>
                <p className="text-gray-600 text-sm">{meal.description}</p>
            </div>
        </div>
    </div>
);

const DayPlan: React.FC<{ dayPlan: DailyPlan }> = ({ dayPlan }) => {
    const { t } = useLocalization();
    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 border-l-4 border-teal-500 pl-4">{dayPlan.day}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MealCard mealType="breakfast" mealName={t('display.meal.breakfast')} meal={dayPlan.breakfast} />
                <MealCard mealType="lunch" mealName={t('display.meal.lunch')} meal={dayPlan.lunch} />
                <MealCard mealType="dinner" mealName={t('display.meal.dinner')} meal={dayPlan.dinner} />
                <MealCard mealType="snack" mealName={t('display.meal.snack')} meal={dayPlan.snack} />
            </div>
        </div>
    );
};

const NutritionPlanDisplay: React.FC<NutritionPlanDisplayProps> = ({ plan }) => {
  const [activeTab, setActiveTab] = useState('plan');
  const { t } = useLocalization();

  return (
    <div className="w-full h-full flex flex-col" id="print-area">
      <div className="border-b border-gray-200 no-print">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('plan')}
            className={`
              ${ activeTab === 'plan' ? 'border-teal-500 text-teal-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }
              whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-lg focus:outline-none transition-colors duration-200
            `}
          >
            {t('display.tabPlan')}
          </button>
          <button
            onClick={() => setActiveTab('tips')}
            className={`
              ${ activeTab === 'tips' ? 'border-teal-500 text-teal-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }
              whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-lg focus:outline-none transition-colors duration-200
            `}
          >
            {t('display.tabTips')}
          </button>
        </nav>
      </div>
      
      <div className="py-8 flex-grow overflow-y-auto pr-2">
        {activeTab === 'plan' && (
          <div className="space-y-12">
            {plan.weeklyPlan.map(dayPlan => (
              <DayPlan key={dayPlan.day} dayPlan={dayPlan} />
            ))}
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('display.tipsTitle')}</h3>
             <ul className="space-y-4">
              {plan.generalTips.map((tip, index) => (
                <li key={index} className="flex items-start">
                    <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-3 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700 text-lg">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default NutritionPlanDisplay;
