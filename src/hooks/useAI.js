import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'sk-or-v1-demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAI() {
  const [loading, setLoading] = useState(false);

  const generateStoryPrompt = useCallback(async () => {
    setLoading(true);
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a creative writing assistant for a collaborative storytelling platform. Generate engaging, mysterious story prompts that will inspire community collaboration. Make them intriguing but open-ended enough for multiple contributors to add meaningful words. Keep prompts to 1-2 sentences and ensure they're family-friendly and inclusive."
          },
          {
            role: "user",
            content: "Generate a creative story prompt that would be perfect for collaborative writing where each person adds one word at a time."
          }
        ],
        max_tokens: 100,
        temperature: 0.8,
      });

      return response.choices[0]?.message?.content || "A mysterious stranger arrived at the town square, carrying a peculiar object that seemed to glow with an otherworldly light...";
    } catch (error) {
      console.error('AI generation error:', error);
      return "In a world where dreams become reality, our hero discovers a hidden door that leads to...";
    } finally {
      setLoading(false);
    }
  }, []);

  const validateWord = useCallback(async (word, context) => {
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a content moderator for a family-friendly collaborative storytelling platform. Determine if a word is appropriate and makes narrative sense in context. Respond with just 'VALID' or 'INVALID' followed by a brief reason."
          },
          {
            role: "user",
            content: `Context: "${context}"\nProposed word: "${word}"\nIs this word appropriate and does it make narrative sense?`
          }
        ],
        max_tokens: 50,
        temperature: 0.1,
      });

      const result = response.choices[0]?.message?.content || "VALID";
      return result.toLowerCase().includes('valid');
    } catch (error) {
      console.error('Word validation error:', error);
      return true; // Default to allowing words if AI fails
    }
  }, []);

  return {
    generateStoryPrompt,
    validateWord,
    loading
  };
}