import React, { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { NutritionPlan, Meal } from '../types';
import NutritionPlanDisplay from '../components/NutritionPlanDisplay';
import LoadingSpinner from '../components/LoadingSpinner';
import { useLocalization } from '../localization';

interface PlanPageProps {
  plan: NutritionPlan | null;
  isLoading: boolean;
  error: string | null;
}

const PlanPage: React.FC<PlanPageProps> = ({ plan, isLoading, error }) => {
  const { t } = useLocalization();
  const [isDownloadMenuOpen, setDownloadMenuOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };
  
  const handleDownloadPdf = async () => {
    setDownloadMenuOpen(false);
    const planElement = document.getElementById('print-area');
    if (planElement) {
        const canvas = await html2canvas(planElement, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('nutrition-plan.pdf');
    }
  };

  const handleDownloadCsv = () => {
    setDownloadMenuOpen(false);
    if (!plan) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Day,Meal,Name,Description\n";
    
    const escapeCsvCell = (cellData: string) => `"${cellData.replace(/"/g, '""')}"`;

    plan.weeklyPlan.forEach(dailyPlan => {
        const meals: { name: string, meal: Meal }[] = [
            { name: t('display.meal.breakfast'), meal: dailyPlan.breakfast },
            { name: t('display.meal.lunch'), meal: dailyPlan.lunch },
            { name: t('display.meal.dinner'), meal: dailyPlan.dinner },
            { name: t('display.meal.snack'), meal: dailyPlan.snack },
        ];
        meals.forEach(item => {
            const row = [
                dailyPlan.day,
                item.name,
                item.meal.name,
                escapeCsvCell(item.meal.description)
            ].join(',');
            csvContent += row + "\n";
        });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "nutrition-plan.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg min-h-[70vh] flex flex-col">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 no-print">
         <h2 className="text-3xl font-extrabold text-gray-800 mb-4 md:mb-0">{t('plan.title')}</h2>
         {plan && !isLoading && (
            <div className="flex items-center space-x-3">
                <div className="relative">
                    <button 
                        onClick={() => setDownloadMenuOpen(!isDownloadMenuOpen)}
                        className="flex items-center px-5 py-2.5 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 text-sm font-semibold transition-colors"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        {t('plan.download')}
                    </button>
                    {isDownloadMenuOpen && (
                        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                            <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                <button onClick={handleDownloadPdf} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">PDF</button>
                                <button onClick={handleDownloadCsv} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Excel (CSV)</button>
                            </div>
                        </div>
                    )}
                </div>
                <button 
                    onClick={handlePrint}
                    className="flex items-center px-5 py-2.5 bg-teal-600 text-white rounded-full hover:bg-teal-700 text-sm font-semibold transition-colors"
                >
                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                    {t('plan.print')}
                </button>
            </div>
         )}
       </div>
      {isLoading && <LoadingSpinner />}
      {error && <div className="text-red-500 bg-red-100 p-4 rounded-md">{t(error)}</div>}
      {plan && !isLoading && <NutritionPlanDisplay plan={plan} />}
      {!plan && !isLoading && !error && (
        <div className="flex-grow flex items-center justify-center bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-center">
            {t('plan.empty')}
          </p>
        </div>
      )}
    </div>
  );
};

export default PlanPage;
