import React, { useState, useEffect } from 'react';
import { UserData } from '../types';
import { DIABETES_TYPES, ACTIVITY_LEVELS, INCOME_LEVELS, LITERACY_LEVELS } from '../constants';
import { useLocalization } from '../localization';

interface UserInputFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
  existingData: UserData | null;
}

const initialFormData: UserData = {
  age: 35,
  weight: '70kg',
  height: '170cm',
  diabetesType: 'Type 2',
  bloodSugar: '140 mg/dL',
  dietaryHabits: 'I usually eat rice, some vegetables, and occasionally chicken. I like sweet tea.',
  activityLevel: 'Lightly Active',
  allergies: '',
  location: 'Rural village in Kenya',
  income: 'Low',
  literacyLevel: 'Basic',
};

const UserInputForm: React.FC<UserInputFormProps> = ({ onSubmit, isLoading, existingData }) => {
  const [formData, setFormData] = useState<UserData>(existingData || initialFormData);
  const { t } = useLocalization();

  useEffect(() => {
    if (existingData) {
      setFormData(existingData);
    }
  }, [existingData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'age' ? parseInt(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Health Profile Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">{t('form.healthProfile')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-600">{t('form.age')}</label>
            <input type="number" name="age" id="age" value={formData.age} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" required />
          </div>
          <div>
            <label htmlFor="diabetesType" className="block text-sm font-medium text-gray-600">{t('form.diabetesType')}</label>
            <select name="diabetesType" id="diabetesType" value={formData.diabetesType} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500">
              {DIABETES_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-600">{t('form.weight')}</label>
            <input type="text" name="weight" id="weight" value={formData.weight} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" required />
          </div>
          <div>
            <label htmlFor="height" className="block text-sm font-medium text-gray-600">{t('form.height')}</label>
            <input type="text" name="height" id="height" value={formData.height} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" required />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="bloodSugar" className="block text-sm font-medium text-gray-600">{t('form.bloodSugar')}</label>
            <input type="text" name="bloodSugar" id="bloodSugar" value={formData.bloodSugar} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" required />
          </div>
           <div className="md:col-span-2">
            <label htmlFor="activityLevel" className="block text-sm font-medium text-gray-600">{t('form.activityLevel')}</label>
            <select name="activityLevel" id="activityLevel" value={formData.activityLevel} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500">
              {ACTIVITY_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="dietaryHabits" className="block text-sm font-medium text-gray-600">{t('form.dailyMeals')}</label>
            <textarea name="dietaryHabits" id="dietaryHabits" value={formData.dietaryHabits} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" required></textarea>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="allergies" className="block text-sm font-medium text-gray-600">{t('form.allergies')}</label>
            <input type="text" name="allergies" id="allergies" value={formData.allergies} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" />
          </div>
        </div>
      </div>

      {/* Socioeconomic Profile Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">{t('form.contextualProfile')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="location" className="block text-sm font-medium text-gray-600">{t('form.location')}</label>
            <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500" required />
          </div>
          <div>
            <label htmlFor="income" className="block text-sm font-medium text-gray-600">{t('form.income')}</label>
            <select name="income" id="income" value={formData.income} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500">
              {INCOME_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="literacyLevel" className="block text-sm font-medium text-gray-600">{t('form.planFormat')}</label>
            <select name="literacyLevel" id="literacyLevel" value={formData.literacyLevel} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500">
              {LITERACY_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-300 disabled:cursor-not-allowed"
      >
        {isLoading ? t('form.generatingButton') : t('form.generateButton')}
      </button>
    </form>
  );
};

export default UserInputForm;
