import { useState } from 'react';

export const useMealParser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const parseMeal = async (content: string, userCulture?: string) => {
    setLoading(true);
    setError(null);
    try {
      // For local development with Expo, use the IP address of your machine
      // This is a placeholder; in production, use a proper URL.
      const response = await fetch('http://localhost:3000/api/meal-parser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, userCulture }),
      });

      if (!response.ok) {
        throw new Error('Failed to parse meal');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { parseMeal, loading, error, result };
};
