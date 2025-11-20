import { useState, useEffect } from 'react';
import type { Player } from '../types/Player';

interface PlayerEditFormProps {
  player: Player;
  onSave: (updates: Partial<Player>) => void;
  onCancel: () => void;
}

const PlayerEditForm = ({ player, onSave, onCancel }: PlayerEditFormProps) => {
  const [hits, setHits] = useState<number>(player.hits ?? 0);
  const [home_runs, setHomeRuns] = useState<number>(player.home_runs ?? 0);
  const [rbi, setRbi] = useState<number>(player.rbi ?? 0);
  const [avg, setAvg] = useState<number>(player.avg ?? 0);
  const [games, setGames] = useState<number>(player.games ?? 0);
  const [runs, setRuns] = useState<number>(player.runs ?? 0);

  // Update form fields when player changes
  useEffect(() => {
    setHits(player.hits ?? 0);
    setHomeRuns(player.home_runs ?? 0);
    setRbi(player.rbi ?? 0);
    setAvg(player.avg ?? 0);
    setGames(player.games ?? 0);
    setRuns(player.runs ?? 0);
  }, [player]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Build updates object with only changed fields
    const updates: Partial<Player> = {};
    
    if (hits !== (player.hits ?? 0)) {
      updates.hits = hits;
    }
    if (home_runs !== (player.home_runs ?? 0)) {
      updates.home_runs = home_runs;
    }
    if (rbi !== (player.rbi ?? 0)) {
      updates.rbi = rbi;
    }
    if (avg !== (player.avg ?? 0)) {
      updates.avg = avg;
    }
    if (games !== (player.games ?? 0)) {
      updates.games = games;
    }
    if (runs !== (player.runs ?? 0)) {
      updates.runs = runs;
    }

    // Only call onSave if there are changes
    if (Object.keys(updates).length > 0) {
      onSave(updates);
    } else {
      onCancel(); // No changes, just cancel
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hits */}
        <div>
          <label htmlFor="hits" className="block text-sm font-medium text-gray-700 mb-2">
            Hits
          </label>
          <input
            type="number"
            id="hits"
            value={hits}
            onChange={(e) => setHits(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            min="0"
          />
        </div>

        {/* Home Runs */}
        <div>
          <label htmlFor="home_runs" className="block text-sm font-medium text-gray-700 mb-2">
            Home Runs
          </label>
          <input
            type="number"
            id="home_runs"
            value={home_runs}
            onChange={(e) => setHomeRuns(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            min="0"
          />
        </div>

        {/* RBI */}
        <div>
          <label htmlFor="rbi" className="block text-sm font-medium text-gray-700 mb-2">
            RBI
          </label>
          <input
            type="number"
            id="rbi"
            value={rbi}
            onChange={(e) => setRbi(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            min="0"
          />
        </div>

        {/* AVG */}
        <div>
          <label htmlFor="avg" className="block text-sm font-medium text-gray-700 mb-2">
            Batting Average
          </label>
          <input
            type="number"
            id="avg"
            value={avg}
            onChange={(e) => setAvg(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            min="0"
            max="1"
            step="0.001"
          />
        </div>

        {/* Games */}
        <div>
          <label htmlFor="games" className="block text-sm font-medium text-gray-700 mb-2">
            Games
          </label>
          <input
            type="number"
            id="games"
            value={games}
            onChange={(e) => setGames(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            min="0"
          />
        </div>

        {/* Runs */}
        <div>
          <label htmlFor="runs" className="block text-sm font-medium text-gray-700 mb-2">
            Runs
          </label>
          <input
            type="number"
            id="runs"
            value={runs}
            onChange={(e) => setRuns(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            min="0"
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
};

export default PlayerEditForm;

