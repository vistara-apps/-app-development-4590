import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateRecommendations = async (userPreferences) => {
  try {
    const prompt = `Based on the user's real estate preferences: ${JSON.stringify(userPreferences)}, 
    generate 3 personalized property recommendations with titles and descriptions. 
    Format as JSON array with objects containing 'title' and 'description' fields.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a real estate AI assistant. Provide helpful, personalized property recommendations based on user preferences."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    });

    const response = completion.choices[0].message.content;
    
    try {
      return JSON.parse(response);
    } catch {
      // Fallback if JSON parsing fails
      return [
        {
          title: "Perfect Starter Home",
          description: "Based on your preferences, we found properties in your price range with the features you're looking for."
        },
        {
          title: "Great Investment Opportunity",
          description: "Properties in up-and-coming neighborhoods that match your criteria and show strong appreciation potential."
        },
        {
          title: "Dream Home Match",
          description: "Luxury properties that exceed your requirements while staying within your specified location preferences."
        }
      ];
    }
  } catch (error) {
    console.error('Error generating recommendations:', error);
    return [
      {
        title: "Personalized Recommendations",
        description: "Our AI is analyzing market data to find properties that match your specific preferences and budget."
      }
    ];
  }
};

export const generateMarketAnalysis = async (location) => {
  try {
    const prompt = `Generate a brief market analysis for real estate in ${location}. 
    Include current trends, average prices, and market outlook. Keep it concise and informative.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a real estate market analyst. Provide accurate, data-driven market insights."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 500
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating market analysis:', error);
    return "Market analysis temporarily unavailable. Please try again later.";
  }
};