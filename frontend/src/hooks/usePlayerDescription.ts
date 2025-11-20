import { useState, useEffect } from 'react';
import { getPlayerDescription } from '../services/api';

interface UsePlayerDescriptionReturn {
  description: string | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Custom hook for fetching player descriptions
 * 
 * @param playerId - The ID of the player
 * @param enabled - Whether to fetch the description (default: true)
 * @returns Object with description, loading, error, and refetch function
 */
export function usePlayerDescription(
  playerId: number | null,
  enabled: boolean = true
): UsePlayerDescriptionReturn {
  const [description, setDescription] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDescription = async () => {
    if (!playerId || !enabled) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await getPlayerDescription(playerId);
      setDescription(response.description);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load description');
      setDescription(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (playerId && enabled) {
      setDescription(null);
      setError(null);
      fetchDescription();
    }
  }, [playerId, enabled]);

  const refetch = async () => {
    await fetchDescription();
  };

  return {
    description,
    loading,
    error,
    refetch,
  };
}

