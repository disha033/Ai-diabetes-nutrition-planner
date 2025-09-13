import { GoogleGenAI, Type } from "@google/genai";
import { UserData, NutritionPlan, Language } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const planSchema = {
  type: Type.OBJECT,
  properties: {
    weeklyPlan: {
      type: Type.ARRAY,
      description: "A 7-day meal plan.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING, description: "Day of the week (e.g., Monday)." },
          breakfast: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the meal." },
              description: { type: Type.STRING, description: "Description and portion size." },
              visualPrompt: { type: Type.STRING, description: "A simple visual description for an image AI." }
            },
            required: ["name", "description", "visualPrompt"]
          },
          lunch: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the meal." },
              description: { type: Type.STRING, description: "Description and portion size." },
              visualPrompt: { type: Type.STRING, description: "A simple visual description for an image AI." }
            },
            required: ["name", "description", "visualPrompt"]
          },
          dinner: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the meal." },
              description: { type: Type.STRING, description: "Description and portion size." },
              visualPrompt: { type: Type.STRING, description: "A simple visual description for an image AI." }
            },
            required: ["name", "description", "visualPrompt"]
          },
          snack: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the meal." },
              description: { type: Type.STRING, description: "Description and portion size." },
              visualPrompt: { type: Type.STRING, description: "A simple visual description for an image AI." }
            },
            required: ["name", "description", "visualPrompt"]
          },
        },
        required: ["day", "breakfast", "lunch", "dinner", "snack"]
      }
    },
    generalTips: {
      type: Type.ARRAY,
      description: "General diabetes management tips.",
      items: { type: Type.STRING }
    }
  },
  required: ["weeklyPlan", "generalTips"]
};

export const generateNutritionPlan = async (userData: UserData, language: Language): Promise<NutritionPlan> => {
    const languageName = language === 'en' ? 'English' : 'Hindi';

    const prompt = `
    You are an expert nutritionist and medical professional specializing in diabetes management for underserved communities, particularly in regions like Africa. Your task is to create a personalized, accessible, and practical 7-day nutrition plan for an individual with the following profile:

    **Health Profile:**
    - Age: ${userData.age}
    - Weight: ${userData.weight}
    - Height: ${userData.height}
    - Diabetes Type: ${userData.diabetesType}
    - Recent Blood Sugar: ${userData.bloodSugar}
    - Current Diet: ${userData.dietaryHabits}
    - Activity Level: ${userData.activityLevel}
    - Allergies: ${userData.allergies || 'None specified'}

    **Socioeconomic Profile:**
    - Location: ${userData.location}
    - Income Level: ${userData.income}

    **Instructions:**
    1. The plan must be tailored to the user's health needs for diabetes management, focusing on low-glycemic foods.
    2. **Crucially**, the ingredients must be affordable, locally sourced, and commonly available in the user's specified location (${userData.location}).
    3. Meal preparations must be simple and require minimal cooking equipment.
    4. Provide a plan for 7 days (Monday to Sunday), including Breakfast, Lunch, Dinner, and one Snack per day.
    5. For each meal, provide a simple name, a description with estimated portion sizes (using common measures like 'a handful', 'one cup', 'a small bowl'), and a short, simple, visual description suitable for an image generation AI. This visual prompt should reflect how the food is typically served in a rural African context, considering common utensils, plates (e.g., simple ceramic bowls, enamel plates), and serving styles. (e.g., "A bowl of millet porridge with a few groundnuts sprinkled on top, served in a simple clay bowl", "A small enamel plate with grilled tilapia, a mound of sukuma wiki (collard greens), and one boiled sweet potato").
    6. Include a "General Tips" section with 3-5 simple, actionable pieces of advice for managing their diet and diabetes.
    7. **Language**: Generate the entire response, including all meal names, descriptions, portion sizes, and general tips, in **${languageName}**.

    Return the response in the specified JSON format.
  `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: planSchema,
        },
    });

    const jsonString = response.text.trim();
    try {
        const parsedPlan: NutritionPlan = JSON.parse(jsonString);
        return parsedPlan;
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonString);
        throw new Error("The AI returned an invalid plan format. Please try again.");
    }
};

export const generateVisualForMeal = async (prompt: string): Promise<string> => {
    const fullPrompt = `A clear, simple, photo-realistic image of: ${prompt}. The food should be on a simple plate or in a bowl, with a plain white background. Bright, natural lighting.`;
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }

    throw new Error('Image generation failed.');
};
